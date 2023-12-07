import React, { useEffect, useState, useRef } from "react";
import CustomButton from '../CustomButton'
import { Input } from "antd";
import moment from "moment";
import Style from "./index.module.css";

const InputBlog = ({functionData = () => {}, onChange = () => {}, style}:any) => {
  const [textModal, setTextModal] = useState("");
  const [Link, setDataInputModal] = useState("");
  const [rangeForLink, setRangeForLink] = useState(null);

  let clockCtrlZ = useRef(null)

  let arrayReset:any = []
  let bulUl:any = false;
  let bulOl:any = false;
  let bulBlockquote:any = false;
  let bulCode:any = false;
  let bulA:any = false;
  let isEdit:any = false;
  let bulFigcaption:any = false
  let filesAdd:any = {}
  let range:any;
  let seleccion:any;

  const onChangeInformation = (containerInput,bul = false) => {
    try{
      onChange({
        data: () => elementResponse(containerInput),
        functionReplaceImage: (images) => replaceImagesResponse(images,containerInput),
        functionValueDefault: (data) => valueDefaultTransform(data,containerInput),
        reset: () => resetInput(containerInput)
      })

      clearTimeout(clockCtrlZ.current)

      if(!bul){
        clockCtrlZ.current = setTimeout(() => {
          try{
            const divReset = document.createElement("div");
            divReset.innerHTML = elementResponse(containerInput).body
            let arrayZ = JSON.parse(localStorage.getItem('contentZ')) ? JSON.parse(localStorage.getItem('contentZ')) : []
    
            if(arrayZ.length > 300){
              arrayZ.shift();
            }
            
            if(divReset.children[0]){
              if(arrayZ[arrayZ.length-1] !== divReset.children[0].innerHTML){
                arrayZ.push(divReset.children[0].innerHTML) 
              } 
            }
    
            localStorage.setItem('contentZ',JSON.stringify(arrayZ))
          }catch(er){
            console.log(er)
          }
        }, 200);
      }
    }catch(er){
      console.log(er)
    }
  }

  const selectSituation = () => {
    try {
      arrayReset.forEach((a) => {
        // a.className = "container-button";
        bulUl = false
        bulOl = false
        bulBlockquote = false
        bulCode = false
        bulA = false
      })

      range = document?.getSelection()?.getRangeAt(0);
      seleccion = window.getSelection();

      if(range){
        const firstSon = range.startContainer.parentNode
        const secondSon = range.endContainer.parentNode

        const contenedor = document.createElement("div"); 
        contenedor.appendChild(range.cloneContents());

        const htmlSeleccionado = contenedor.innerHTML;

        if(firstSon.tagName === "B" || firstSon.parentElement.tagName === "B" || firstSon.parentElement.parentElement.tagName === "B"
        || secondSon.tagName === "B" || secondSon.parentElement.tagName === "B" || secondSon.parentElement.parentElement.tagName === "B"){
          // arrayReset[0].className = "container-button-active"
        }
        if(firstSon.tagName === 'I' || firstSon.parentElement.tagName === "I" || firstSon.parentElement.parentElement.tagName === "I"
        || secondSon.tagName === 'I' || secondSon.parentElement.tagName === "I" || secondSon.parentElement.parentElement.tagName === "I"){
          // arrayReset[1].className = "container-button-active"
        }
        if(firstSon.tagName === "A" || firstSon.parentElement.tagName === "A" || firstSon.parentElement.parentElement.tagName === "A" || htmlSeleccionado.includes('</a>')
        || secondSon.tagName === "A" || secondSon.parentElement.tagName === "A" || secondSon.parentElement.parentElement.tagName === "A" || htmlSeleccionado.includes('</a>')){
          // arrayReset[7].className = "container-button-active"
          bulA = true
        }
        if(firstSon.tagName === "UL" || firstSon.parentElement.tagName === "UL" || firstSon.parentElement.parentElement.tagName === "UL" || firstSon.parentElement.parentElement.parentElement.tagName === "UL" || firstSon.parentElement.parentElement.parentElement.parentElement.tagName === "UL" || firstSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "UL"
        || secondSon.tagName === "UL" || secondSon.parentElement.tagName === "UL" || secondSon.parentElement.parentElement.tagName === "UL" || secondSon.parentElement.parentElement.parentElement.tagName === "UL" || secondSon.parentElement.parentElement.parentElement.parentElement.tagName === "UL" || secondSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "UL"){
          // arrayReset[2].className = "container-button-active"
          bulUl = true
        }
        if(firstSon.tagName === "OL" || firstSon.parentElement.tagName === "OL" || firstSon.parentElement.parentElement.tagName === "OL" || firstSon.parentElement.parentElement.parentElement.tagName === "OL" || firstSon.parentElement.parentElement.parentElement.parentElement.tagName === "OL" || firstSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "OL"
        || secondSon.tagName === "OL" || secondSon.parentElement.tagName === "OL" || secondSon.parentElement.parentElement.tagName === "OL" || secondSon.parentElement.parentElement.parentElement.tagName === "OL" || secondSon.parentElement.parentElement.parentElement.parentElement.tagName === "OL" || secondSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "OL"){
          // arrayReset[3].className = "container-button-active"
          bulOl = true
        }
        if(firstSon.tagName === "BLOCKQUOTE" || firstSon.parentElement.tagName === "BLOCKQUOTE" || firstSon.parentElement.parentElement.tagName === "BLOCKQUOTE" || firstSon.parentElement.parentElement.parentElement.tagName === "BLOCKQUOTE" || firstSon.parentElement.parentElement.parentElement.parentElement.tagName === "BLOCKQUOTE" || firstSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "BLOCKQUOTE"
        || secondSon.tagName === "BLOCKQUOTE" || secondSon.parentElement.tagName === "BLOCKQUOTE" || secondSon.parentElement.parentElement.tagName === "BLOCKQUOTE" || secondSon.parentElement.parentElement.parentElement.tagName === "BLOCKQUOTE" || secondSon.parentElement.parentElement.parentElement.parentElement.tagName === "BLOCKQUOTE" || secondSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "BLOCKQUOTE"){
          // arrayReset[4].className = "container-button-active"
          bulBlockquote = true
        }
        if(firstSon.tagName === "PRE" || firstSon.parentElement.tagName === "PRE" || firstSon.parentElement.parentElement.tagName === "PRE" || firstSon.parentElement.parentElement.parentElement.tagName === "PRE" || firstSon.parentElement.parentElement.parentElement.parentElement.tagName === "PRE" || firstSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "PRE"
        || secondSon.tagName === "PRE" || secondSon.parentElement.tagName === "PRE" || secondSon.parentElement.parentElement.tagName === "PRE" || secondSon.parentElement.parentElement.parentElement.tagName === "PRE" || secondSon.parentElement.parentElement.parentElement.parentElement.tagName === "PRE" || secondSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "PRE"){
          // arrayReset[5].className = "container-button-active"
          bulCode = true
        }
        if(firstSon.tagName === "H2" || firstSon.parentElement.tagName === "H2" || firstSon.parentElement.parentElement.tagName === "H2" || firstSon.parentElement.parentElement.parentElement.tagName === "H2" || firstSon.parentElement.parentElement.parentElement.parentElement.tagName === "H2" || firstSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "H2"
        || secondSon.tagName === "H2" || secondSon.parentElement.tagName === "H2" || secondSon.parentElement.parentElement.tagName === "H2" || secondSon.parentElement.parentElement.parentElement.tagName === "H2" || secondSon.parentElement.parentElement.parentElement.parentElement.tagName === "H2" || secondSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "H2"){
          arrayReset[10].value = "h2"
        }
        if(firstSon.tagName === "H3" || firstSon.parentElement.tagName === "H3" || firstSon.parentElement.parentElement.tagName === "H3" || firstSon.parentElement.parentElement.parentElement.tagName === "H3" || firstSon.parentElement.parentElement.parentElement.parentElement.tagName === "H3" || firstSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "H3"
        || secondSon.tagName === "H3" || secondSon.parentElement.tagName === "H3" || secondSon.parentElement.parentElement.tagName === "H3" || secondSon.parentElement.parentElement.parentElement.tagName === "H3" || secondSon.parentElement.parentElement.parentElement.parentElement.tagName === "H3" || secondSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "H3"){
          arrayReset[10].value = "h3"
        }
        if(firstSon.tagName === "P" || firstSon.parentElement.tagName === "P" || firstSon.parentElement.parentElement.tagName === "P" || firstSon.parentElement.parentElement.parentElement.tagName === "P" || firstSon.parentElement.parentElement.parentElement.parentElement.tagName === "P" || firstSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "P"
        || secondSon.tagName === "P" || secondSon.parentElement.tagName === "P" || secondSon.parentElement.parentElement.tagName === "P" || secondSon.parentElement.parentElement.parentElement.tagName === "P" || secondSon.parentElement.parentElement.parentElement.parentElement.tagName === "P" || secondSon.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === "P"){
          arrayReset[10].value = "normal"
        }
      }
      
    } catch (e) {
      console.log(e);
    }
  };

  // const escapeRegExp = (text) => {
  //   return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // }

  const onKeyDownHandler = (e, containerInput) => {
    try{
      
      onChangeInformation(containerInput)
      const newP = document.createElement("p");
      newP.setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
      newP.setAttribute("data-placeholder", "Write here");

      if (!containerInput?.children[0]) {
        containerInput.appendChild(newP);
      }

      if(e.type === 'keydown'){
        let key = e.keyCode || e.charCode

        if (key === 8) {
          const tag = agroupInformationSelectForTheUser(containerInput)
          if(tag[0].father.textContent === '' && (tag[0].father.previousSibling.className === 'divider-container' || tag[0].father.previousSibling.className === 'container-insert' || tag[0].father.previousSibling.tagName === 'FIGURE')){
            tag[0].father.previousSibling.remove()
          }
        }
      }

      if(e.type === 'keyup'){

        let key = e.keyCode || e.charCode

        if(key === 8 || key === 13){

          const children = containerInput?.children;
          for (let i = 0; i < children.length; i++) {
            let reg = /@/
            if(!reg.test(children[i].id)){
              children[i].id = `child-position-${i}`
            }
            
            if(children[i].tagName === 'DIV' && children[i].className !== 'divider-container' && children[i].className !== 'container-insert'){
              newP.innerHTML = `<br/>`
              children[i].parentElement.insertBefore(newP, children[i])
              children[i+1].remove()
            }
          }
        }
      }

      if(e.type === 'keydown' && e.key === 'Enter' && seleccion.focusNode.parentElement.tagName === "CODE"){
        
        e.preventDefault();
        e.stopPropagation()

        let elemento = seleccion.focusNode.parentElement;
        let contenidoActual = elemento.textContent;
    

        let puntoInsercion = range.endOffset;

        let textoAntes = contenidoActual.substring(0, puntoInsercion);
        let textoDespues = contenidoActual.substring(puntoInsercion);
        let nuevoContenido = textoAntes + "\n" + textoDespues;

        elemento.textContent = nuevoContenido;

        let nuevoRange = document.createRange();
        nuevoRange.setStart(elemento.childNodes[0], puntoInsercion + 1);
        nuevoRange.collapse(true);
        seleccion.removeAllRanges();
        seleccion.addRange(nuevoRange);
    
      }

      if(e.type === 'keydown' && e.key === 'Enter' && seleccion.focusNode.parentElement.tagName === "FIGCAPTION"){
        
        e.preventDefault();
        e.stopPropagation()

        let elemento = seleccion.focusNode.parentElement.parentElement;
        const newP = document.createElement("p");
        newP.setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
        newP.setAttribute("data-placeholder", "Write here");
        containerInput.insertBefore(newP,elemento.nextSibling)

      }

      if((e.type === 'keydown' && e.key === 'Enter' && seleccion.focusNode.parentElement.tagName === "FIGURE")){
        
        e.preventDefault();
        e.stopPropagation()

        let elemento = seleccion.focusNode.parentElement;
        const newP = document.createElement("p");
        newP.setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
        newP.setAttribute("data-placeholder", "Write here");
        containerInput.insertBefore(newP,elemento.nextSibling)

      }

      if(e.ctrlKey && e.type === 'keydown' && e.key === 'v'){

        if(seleccion.focusNode){
          if(seleccion.focusNode.tagName === 'FIGCAPTION'){
            bulFigcaption = seleccion.focusNode
          }
        }
        let elemento = (seleccion.focusNode.parentElement.id === "container-input-blog")
          ? seleccion.focusNode
          : (seleccion.focusNode.parentElement.parentElement.id === "container-input-blog") 
            ? seleccion.focusNode.parentElement
            : (seleccion.focusNode.parentElement.parentElement.parentElement.id === "container-input-blog") 
              ? seleccion.focusNode.parentElement.parentElement
              : (seleccion.focusNode.parentElement.parentElement.parentElement.parentElement.id === "container-input-blog") 
                ? seleccion.focusNode.parentElement.parentElement.parentElement
                : (seleccion.focusNode.parentElement.parentElement.parentElement.parentElement.parentElement.id === "container-input-blog") 
                  && seleccion.focusNode.parentElement.parentElement.parentElement.parentElement

        const newP = document.createElement("p");
        newP.setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
        newP.setAttribute("data-placeholder", "Write here");
        containerInput.insertBefore(newP,elemento.nextSibling)
        
        newP.focus()
        let rangoFinish = document.createRange();
    
        rangoFinish.setStart(newP, 0);
        rangoFinish.collapse(true);

        seleccion.removeAllRanges();
        seleccion.addRange(rangoFinish);

        if((elemento.textContent === '' || elemento.textContent === ' ') && (seleccion.focusNode.parentElement.tagName === "FIGURE" || seleccion.focusNode.parentElement.tagName === "FIGCAPTION")){
          elemento.remove()
        }
      }

      if(e.type === 'paste'){

        if(bulFigcaption !== false){
          let text = (e.originalEvent || e).clipboardData.getData('text');
          bulFigcaption.innerHTML = text.split('\n')[0]
        }
        
        //formatting system when pasting documents
        setTimeout(() => {
          try{
            const children = containerInput.querySelectorAll('*');
            for (let i = 0; i < children.length; i++) {
              let estilo = window.getComputedStyle(children[i]);
              let fontWeight = estilo.getPropertyValue('font-weight');
              let fontStyle = estilo.getPropertyValue('font-style');
              if(children[i].tagName === 'P'){
                children[i].setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
                children[i].setAttribute("data-placeholder", "Write here");
                if(/\n/.test(children[i].textContent)){
                  const newDiv:any = document.createElement("div");
                  const fragmento = document.createDocumentFragment();

                  let newP = `<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${children[i].innerHTML.replaceAll('\n','</p><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">').replace(/ {3,}/g, '</p><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">')}</p>`

                  newDiv.innerHTML = newP

                  for (const child of newDiv.children) {
                    const clonedChild = child.cloneNode(true);
                    fragmento.appendChild(clonedChild);
                  }
          
                  if(children[i].parentElement){
                    children[i].replaceWith(fragmento)
                  }
                }
              }
              if(children[i].tagName === 'UL' || children[i].tagName === 'OL' || children[i].tagName === 'LI'){
                children[i].setAttribute("style", "");
                children[i].removeAttribute('class');;
              }
              if(children[i].tagName === 'FIGURE'){
                children[i].setAttribute("style",'margin:10px 0px; display: flex; flex-direction: column; width: 100%; justify-content: flex-start; height: auto;')
              }
              if(children[i].tagName === "BLOCKQUOTE"){
                children[i].setAttribute("class", "blockquote-style");
                children[i].setAttribute("style","border-left: 2px solid #56687a; padding-left: 5px; text-align: left; color: #56687a;")
              }
              if(children[i].tagName === "STRONG"){
                children[i].removeAttribute('style');
                children[i].removeAttribute('class');
                const nuevoB = document.createElement('b');
                nuevoB.textContent = children[i].textContent;
                if(children[i].parentNode){
                  children[i].parentNode.replaceChild(nuevoB, children[i]);
                }
              }
              if(children[i].tagName === "EM"){
                children[i].removeAttribute('style');
                children[i].removeAttribute('class');
                const nuevoI = document.createElement('i');
                nuevoI.textContent = children[i].textContent;
                if(children[i].parentNode){
                  children[i].parentNode.replaceChild(nuevoI, children[i]); 
                }
              }
              if(children[i].tagName === "H2" || children[i].tagName === "H3"){
                children[i].setAttribute("style","padding-top: 5px; padding-bottom: 5px; margin-top:20px !important; margin-bottom:20px !important;")
                const childrens = children[i].querySelectorAll('*');

                for(let y = 0; y < childrens.length; y++){
                  const texto = document.createTextNode(childrens[y].textContent);
                  if(children[i]){
                    children[i].replaceChild(texto, childrens[y]);
                  }
                  
                }
              }
              if(children[i].tagName === "H1"){
                children[i].removeAttribute('style');
                children[i].removeAttribute('class');
                const nuevoH2 = document.createElement('H2');
                nuevoH2.textContent = children[i].textContent;
                nuevoH2.setAttribute("style","padding-top: 5px; padding-bottom: 5px; margin-top:20px !important; margin-bottom:20px !important;")
                if(children[i].parentNode){
                  children[i].parentNode.replaceChild(nuevoH2, children[i]);
                }
              }
              if(children[i].tagName === "PRE"){
                children[i].setAttribute("class", "code-style")
                children[i].setAttribute("style","white-space: pre-wrap; color: #fff; font-size: 16px; line-height: 16px; background: #293138; border-radius: 15px; display: block; white-space: pre; overflow-x: auto;")
              }
              if((parseInt(fontWeight) >= 650 || fontWeight === 'bold') && !['UL', 'OL', 'DIV', 'FIGURE', 'BLOCKQUOTE', 'PRE','LI','A','H2','H3'].includes(children[i].tagName)){
                children[i].removeAttribute('style');
                children[i].removeAttribute('class');
              }
              if((parseInt(fontWeight) >= 650 || fontWeight === 'bold') && !['UL', 'OL', 'DIV', 'FIGURE', 'BLOCKQUOTE', 'PRE','LI','A','H2','H3'].includes(children[i].tagName)){
                children[i].removeAttribute('style');
                children[i].removeAttribute('class');
                const nuevoB = document.createElement('b');
                nuevoB.textContent = children[i].textContent;
                if(children[i].parentNode){
                  children[i].parentNode.replaceChild(nuevoB, children[i]);
                }
              }
              if(fontStyle === 'italic' && !['UL', 'OL', 'DIV', 'FIGURE', 'BLOCKQUOTE', 'PRE','LI','A','H2','H3'].includes(children[i].tagName)){
                children[i].removeAttribute('style');
                children[i].removeAttribute('class');
              }
              if(fontStyle === 'italic' && !['UL', 'OL', 'DIV', 'FIGURE', 'BLOCKQUOTE', 'PRE','LI','A','H2','H3'].includes(children[i].tagName)){
                children[i].removeAttribute('style');
                children[i].removeAttribute('class');
                const nuevoI = document.createElement('i');
                nuevoI.textContent = children[i].textContent;
                if(children[i].parentNode){
                  children[i].parentNode.replaceChild(nuevoI, children[i]);
                }
              }
              if((fontStyle !== 'italic' || parseInt(fontWeight) < 650 || fontWeight !== 'bold') && !['P', 'UL', 'OL', 'DIV', 'FIGURE', 'BLOCKQUOTE', 'PRE','LI','A','H2','H3'].includes(children[i].tagName)){
                children[i].removeAttribute('style');
                children[i].removeAttribute('class');
              }
            }
            setTimeout(() => {
              try{
                const children = containerInput.querySelectorAll('*');
                for (let i = 0; i < children.length; i++) {
                  if(['P', 'BLOCKQUOTE'].includes(children[i].tagName)){
                    const childrens = children[i].querySelectorAll('*');

                    for(let y = 0; y < childrens.length; y++){
                      if(!['B', 'I','A'].includes(childrens[y].tagName)){
                        const texto = document.createTextNode(childrens[y].textContent);
                        if(childrens[y].parentNode){
                          childrens[y].parentNode.replaceChild(texto, childrens[y]);
                        }
                      }
                    }
                  }
                  if(['UL', 'OL'].includes(children[i].tagName)){
                    const childrens = children[i].children;
                    for(let y = 0; y < childrens.length; y++){
                      if(!['LI'].includes(childrens[y].tagName)){
                        const nuevoLi = document.createElement('li');
                        nuevoLi.textContent = childrens[y].textContent;
                        if(children[y].parentNode){
                          childrens[y].parentNode.replaceChild(nuevoLi, childrens[y]);
                        }
                      }
                    }
                  }
                  if(children[i].tagName === "H2"){
                    const childrens = children[i].children;
                    for(let y = 0; y < childrens.length; y++){
                      const texto = document.createTextNode(childrens[y].textContent);
                      if(childrens[y].parentNode){
                        childrens[y].parentNode.replaceChild(texto, childrens[y]);
                      }
                    }
                  }
                }
                setTimeout(() => {
                  try{
                    const children = containerInput.querySelectorAll('*');
                    for (let i = 0; i < children.length; i++) {
                      if(['B'].includes(children[i].tagName)){
                        if(children[i].textContent === '' || children[i].textContent === ' '){
                          children[i].remove()
                        }
                      }
                    }
                    setTimeout(() => {
                      try{
                        const children = containerInput.querySelectorAll('*');
                        bulFigcaption = false
                        for (let i = 0; i < children.length; i++) {
                          if(['P'].includes(children[i].tagName)){
                            if((children[i].textContent === '' || children[i].textContent === ' ') && i !== 0){
                              children[i].remove()
                            }
                          }
                          if(['LI'].includes(children[i].tagName)){
                            if(children[i].children[0] === undefined){
                              children[i].innerHTML = `<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${children[i].textContent}</p>`
                            }else{
                              if(children[i].children[0].tagName !== 'P'){
                                children[i].innerHTML = `<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${children[i].textContent}</p>`
                              }
                            }
                          }
                        }
                      }catch(er){
                        console.log(er)
                      }
                    }, 50);
                  }catch(er){
                    console.log(er)
                  }
                  
                }, 50);
              }catch(er){
                console.log(er)
              }
            }, 100);
          }catch(er){
            console.log(er)
          }
          
        }, 100);
      }
    }catch(er){
      console.log(er)
    }
  };

  const ctrlZFunction = (e,containerInput) => {
    try{
      if(e.type === 'keydown' && e.ctrlKey && e.key === 'z'){

        e.preventDefault();
        e.stopPropagation();

        let contentZ = JSON.parse(localStorage.getItem('contentZ'))
      
        if(contentZ[contentZ.length - 2] !== undefined){
          containerInput.innerHTML = contentZ[contentZ.length - 2];

          contentZ.pop()

          localStorage.setItem('contentZ',JSON.stringify(contentZ))
        }
      }
    }catch(er){
      console.log(er)
    }
  }

  const filterWidthsElements = (container) => {
    try{
      let figureData = container.querySelectorAll("figure");

      for(let i = 0; i < figureData.length; i++){

        figureData[i].style.cssText = `margin:10px 0px; display: flex; flex-direction: column; width: 100%; justify-content: center; align-items:center; height: auto;`;
        figureData[i].children[0].style.width = (figureData[i].children[0].className === "container-image-expand") ? "50%" : "100%";
        // figureData[i].children[0].children[1].children[0].style.cssText = `filter: none; height: auto; width: 100%;"height: auto; width: 100%;`

      }
      
      return container.outerHTML
    }catch(er){
      console.log(er)
    }
  }

  const filterElements = (element) => {
    try{
      let newElement = element.replaceAll(`<div class="btn-delete-divider"></div>`,"<div id='replace-diivider' style='display:none;'></div>")
      newElement = newElement.replaceAll(`<div class="container-image-buttons"`,`<div style="display:none;" class="container-image-buttons"`)
      return newElement
    }catch(er){
      console.log(er)
    }
  }

  const processExec = (type, complement) => {
    if (complement) {
      document.execCommand(type, true, complement);
    } else {
      document.execCommand(type);
    }
  };

  const processModalA = (text) => {
    try{
      const containerInput = document.getElementById("container-input-blog");
      if(bulA){

        const selection = window.getSelection();
        const selectedAnchors = [];

        for (let i = 0; i < selection.rangeCount; i++) {
            const range = selection.getRangeAt(i);
            const container:any = range.commonAncestorContainer;

            // Verifica si el elemento contiene enlaces <a>
            if (container.nodeType === Node.ELEMENT_NODE) {
                const anchorElements = container.getElementsByTagName('a');
                for (const anchor of anchorElements) {
                    // Verifica si la selección incluye este enlace
                    if (selection.containsNode(anchor, true)) {
                        selectedAnchors.push(anchor);
                    }
                }
            }
        }

        for(let i = 0; i < selectedAnchors.length; i++){
          const texto = document.createTextNode(selectedAnchors[i].textContent);
          selectedAnchors[i].parentNode.replaceChild(texto, selectedAnchors[i]);
        }

        onChangeInformation(containerInput)
        
      }else{
        setRangeForLink(document.getSelection().getRangeAt(0));
        setTextModal(text);
        onChangeInformation(containerInput)
      }
      
    }catch(er){
      console.log(er)
    }
  };

  const processModalInsert = (text) => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      setRangeForLink(document.getSelection().getRangeAt(0));
      setTextModal(text);
      onChangeInformation(containerInput)
    }catch(er){
      console.log(er)
    }
  };

  const createLink = () => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      document.getSelection().removeAllRanges();
      document.getSelection().addRange(rangeForLink);
      processExec("createLink", Link);
      setTextModal("");
      onChangeInformation(containerInput)
    }catch(er){
      console.log(er)
    }
    
  };

  const deleteDivider = (e) => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      e.target.parentNode.remove();
      onChangeInformation(containerInput)
    }catch(er){
      console.log(er)
    }
  };

  const generateDivider = () => {
    try{
      const Id = moment().format("YYYYMMDDhhmmssSSS");
      const containerInput   = document.getElementById("container-input-blog");

      seleccion = window.getSelection();

      let elemento = (seleccion.focusNode.parentElement.id === "container-input-blog")
        ? seleccion.focusNode
        : (seleccion.focusNode.parentElement.parentElement.id === "container-input-blog") 
          ? seleccion.focusNode.parentElement
          : (seleccion.focusNode.parentElement.parentElement.parentElement.id === "container-input-blog") 
            ? seleccion.focusNode.parentElement.parentElement
            : (seleccion.focusNode.parentElement.parentElement.parentElement.parentElement.id === "container-input-blog") 
              ? seleccion.focusNode.parentElement.parentElement.parentElement
              : (seleccion.focusNode.parentElement.parentElement.parentElement.parentElement.parentElement.id === "container-input-blog") 
                && seleccion.focusNode.parentElement.parentElement.parentElement.parentElement

      const newP = document.createElement("p");
      newP.setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
      newP.setAttribute("data-placeholder", "Write here");
      containerInput.insertBefore(newP,elemento.nextSibling)
      
      newP.focus()
      let rangoFinish = document.createRange();
  
      rangoFinish.setStart(newP, 0);
      rangoFinish.collapse(true);

      seleccion.removeAllRanges();
      seleccion.addRange(rangoFinish);

      if(seleccion){
        if(seleccion.focusNode){
          if((elemento.textContent === '' || elemento.textContent === ' ') && (seleccion.focusNode.parentElement.tagName === "FIGURE" || seleccion.focusNode.parentElement.tagName === "FIGCAPTION")){
            elemento.remove()
          }
        }
        
      }

      document.execCommand(
        "insertHTML",
        true,
        `<div id=${Id} contenteditable="false" readonly class="divider-container" style="position: relative; display: flex; flex-direction: column; padding: 12px 0;"><hr readonly class="hr-divider" style="margin: 0;" /><div class="btn-delete-divider"></div></div><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" contenteditable="true" data-placeholder="Write here"></p>`
      );

      newP.remove()
  
      const setEventToDeleteDivider = () => {
        const container = document.getElementById(Id);
  
        if (container) {
          container.children[1].addEventListener("click", deleteDivider);
        } else {
          setTimeout(() => {
            setEventToDeleteDivider();
          }, 200);
        }
      };
      setEventToDeleteDivider(); 
    }catch(er){
      console.log(er)
    }
  };

  const getBase64 = (file) => {
    try{
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
      });
    }catch(er){
      console.log(er)
    }
  }

  const expandImage = (id) => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const containerImageExpandSelect = document.getElementById(id);

      containerImageExpandSelect.style.width = (containerImageExpandSelect.className === "container-image-expand")
        ? `${containerInput.clientWidth - 40}px`
        : `${(containerInput.clientWidth / 2) - 40}px`

      containerImageExpandSelect.className = (containerImageExpandSelect.className === "container-image-expand")
        ? "container-image-expand-2"
        : "container-image-expand"

      onChangeInformation(containerInput)

    }catch(er){
      console.log(er)
    }
    
  }

  const addChangesImage = () => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const containerImageModal:any = document.getElementById("modal-container-image");
      const linkImage:any = document.getElementById("link-text-related");
      const altImage:any = document.getElementById("alt-text-related");
      const codeImage:any = document.getElementById("code-text-related")
      const imageSelectedC:any = document.getElementById(codeImage.value);

      imageSelectedC.alt = (altImage.value === "" || altImage.value === " ") ? "#" : altImage.value
      imageSelectedC.parentElement.href = linkImage.value
      altImage.value = ''
      linkImage.value = ''
      containerImageModal.style.display = "none"
      onChangeInformation(containerInput)
    }catch(er){
      console.log(er)
    }
  }

  const editImage = (id,IdImage) => {
    try{
      const containerInput:any   = document.getElementById("container-input-blog");
      const containerImageModal:any = document.getElementById("modal-container-image");
      const codeImage:any = document.getElementById("code-text-related")
      const imageModal:any = document.getElementById("image-modal");
      const linkImage:any = document.getElementById("link-text-related");
      const altImage:any = document.getElementById("alt-text-related");
      const imageSelectedC:any = document.getElementById(IdImage);

      containerImageModal.style.display = "block"
      imageModal.src = filesAdd[id].replaceBody
      codeImage.value = IdImage
      altImage.value = (imageSelectedC.alt === "#") ? "" : imageSelectedC.alt
      linkImage.value = (imageSelectedC.parentElement.href === "http://localhost:3001/blog-user#") 
        ? ""
        : imageSelectedC.parentElement.href
      
      onChangeInformation(containerInput)
    }catch(er){
      console.log(er)
    }
    
  }
  
  const cancelModalImage = () => {
    try{
      const containerImageModal:any = document.getElementById("modal-container-image");
      const linkImage:any = document.getElementById("link-text-related");
      const altImage:any = document.getElementById("alt-text-related");

      containerImageModal.style.display = "none"
      altImage.value = ''
      linkImage.value = ''
    }catch(er){
      console.log(er)
    }
    
  }

  const deleteImage = (id) => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const containerImageSelect = document.getElementsByClassName(id);

      containerImageSelect[0].remove()
      delete filesAdd[id]
      onChangeInformation(containerInput)
    }catch(er){
      console.log(er)
    }
    
  }
  
  const deleteInsert = (id) => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const containerInsertSelect = document.getElementById(id);

      containerInsertSelect.remove()
      onChangeInformation(containerInput)
    }catch(er){
      console.log(er)
    }
    
  }

  const setEventActionsInsert = (Id1,IdContainerInsert) => {
    try{
      const container1 = document.getElementById(Id1);
      const containerInsert = document.getElementById(IdContainerInsert);


      if (container1 && containerInsert) {

        const containerInput   = document.getElementById("container-input-blog"); 

        const newP = document.createElement("p");
        newP.setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
        newP.setAttribute("data-placeholder", "Write here");
        containerInput.insertBefore(newP,containerInsert.nextSibling)

        container1.addEventListener("click", () => deleteInsert(IdContainerInsert));

      } else {
        setTimeout(() => {
          setEventActionsInsert(Id1,IdContainerInsert);
        }, 200);
      }
    }catch(er){
      console.log(er)
    }
  };

  const createInsert = () => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      document.getSelection().removeAllRanges();
      document.getSelection().addRange(rangeForLink);

      const IdContainerInsert = moment().format("@YYYYMMDDhhmmssSSS-container-video@");
      const Id1 = moment().format("YYYYMMDDhhmmssSSS-1");
      const regexYoutube = /(youtube\.com)/;
      const regexVimeo = /(vimeo\.com)/;

      let linkFormated = ""

      var div = document.createElement('div');
      div.innerHTML = Link;

      if(div.children[0]){

        if(div.children[0].tagName === 'IFRAME'){
          let iframe = div.querySelector('iframe');
          let enlace = iframe.getAttribute('src');
          linkFormated = enlace;
        }
       

      }else{

        if(regexYoutube.test(Link)){
          const regexYoutubeVerify = /^https:\/\/www\.youtube\.com\/embed\/[a-zA-Z0-9_-]+(?:\?si=[a-zA-Z0-9_-]+)?$/
          if(regexYoutubeVerify.test(Link)){
            linkFormated = Link
          }else{
            const code = Link.match(/watch\?v=([^&]+)/)
            linkFormated = `https://www.youtube.com/embed/${code[1]}`
          }
        }
        if(regexVimeo.test(Link)){
          const code = Link.match(/\d+/g);
          linkFormated = `https://player.vimeo.com/video/${code[1]}`
        }

      }

      seleccion = window.getSelection();

      let elemento = (seleccion.focusNode.parentElement.id === "container-input-blog")
        ? seleccion.focusNode
        : (seleccion.focusNode.parentElement.parentElement.id === "container-input-blog") 
          ? seleccion.focusNode.parentElement
          : (seleccion.focusNode.parentElement.parentElement.parentElement.id === "container-input-blog") 
            ? seleccion.focusNode.parentElement.parentElement
            : (seleccion.focusNode.parentElement.parentElement.parentElement.parentElement.id === "container-input-blog") 
              ? seleccion.focusNode.parentElement.parentElement.parentElement
              : (seleccion.focusNode.parentElement.parentElement.parentElement.parentElement.parentElement.id === "container-input-blog") 
                && seleccion.focusNode.parentElement.parentElement.parentElement.parentElement

      const newP = document.createElement("p");
      newP.setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
      newP.setAttribute("data-placeholder", "Write here");
      containerInput.insertBefore(newP,elemento.nextSibling)
      
      newP.focus()
      let rangoFinish = document.createRange();
  
      rangoFinish.setStart(newP, 0);
      rangoFinish.collapse(true);

      seleccion.removeAllRanges();
      seleccion.addRange(rangoFinish);

      if(seleccion){
        if(seleccion.focusNode){
          if((elemento.textContent === '' || elemento.textContent === ' ') && (seleccion.focusNode.parentElement.tagName === "FIGURE" || seleccion.focusNode.parentElement.tagName === "FIGCAPTION")){
            elemento.remove()
          } 
        }
      }
      
      document.execCommand(
        "insertHTML",
        true,
        //format case html
        //<div class="container-insert" id="${IdContainerInsert}" style="width:100%; height:auto;">
        //  <div style="position: relative; padding-bottom: 60%; height: 0; overflow: hidden;">
        //    <div class="container-image-buttons">
        //      <div class="container-image-buttons-inter">
        //        <button type="button" aria-label="Borrar imagen" id="${Id1}">
        //          <li-icon aria-hidden="true" type="maximize" size="small">
        //            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="16" height="16" focusable="false">
        //              <path d="M8 6.59L6.59 8 3 4.41V7H1V1h6v2H4.41zM13 9v2.59L9.41 8 8 9.41 11.59 13H9v2h6V9z"></path>
        //            </svg>
        //          </li-icon>
        //        </button>
        //      </div>
        //    </div>
        //    <iframe src="" style="position: absolute; top:0; left: 0; width: 100%; height: 100%;" title="Hacking Hr Video Player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen>
        //    </iframe>
        //  </div>
        //</div>
        //<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" contenteditable="true" data-placeholder="Write here"></p>
        `<div class="container-insert" id="${IdContainerInsert}" style="width:100%; height:auto;"><div style="position: relative; padding-bottom: 60%; height: 0; overflow: hidden;"><div class="container-image-buttons"><div class="container-image-buttons-inter"><button type="button" aria-label="Borrar imagen" id="${Id1}"><li-icon aria-hidden="true" type="cancel" size="small"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="16" height="16" focusable="false"><path d="M14 3.41L9.41 8 14 12.59 12.59 14 8 9.41 3.41 14 2 12.59 6.59 8 2 3.41 3.41 2 8 6.59 12.59 2z"></path></svg></li-icon></button></div></div><iframe src="${linkFormated}" style="position: absolute; top:0; left: 0; width: 100%; height: 100%;" title="Hacking Hr Video Player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`
      );

      newP.remove()      

      setTextModal("")
      setEventActionsInsert(Id1,IdContainerInsert);
      onChangeInformation(containerInput)
    }catch(er){
      console.log(er)
    }
  }

  const setEventActionsImage = (Id1,Id2,Id3,IdExpand,IdContainerImage,IdImage) => {
    try{
      const buttonImage:any = document.getElementById("button-image");

      const container1:any = document.getElementById(Id1);
      const container2:any = document.getElementById(Id2);
      const container3:any = document.getElementById(Id3);
      buttonImage.value = "";

      if (container1 && container2 && container3) {
        container1.addEventListener("click", () => expandImage(IdExpand));
        container2.addEventListener("click", () => editImage(IdContainerImage,IdImage));
        container3.addEventListener("click", () => deleteImage(IdContainerImage));
      } else {
        setTimeout(() => {
          setEventActionsImage(Id1,Id2,Id3,IdExpand,IdContainerImage,IdImage);
        }, 200);
      }
    }catch(er){
      console.log(er)
    }
  };

  const generateImage = async (inputFile,containerInput) => {
    try{
      const IdContainerImage = moment().format("@YYYYMMDDhhmmssSSS-container-image@");
      const Id1 = moment().format("YYYYMMDDhhmmssSSS-1");
      const Id2 = moment().format("YYYYMMDDhhmmssSSS-2");
      const Id3 = moment().format("YYYYMMDDhhmmssSSS-3");
      const IdImage = moment().format("YYYYMMDDhhmmssSSS-image");
      const IdExpand = moment().format("YYYYMMDDhhmmssSSS-expand");

      if(inputFile.files[0]){
        const file = inputFile.files[0]
        const base64FormatFile = await getBase64(inputFile.files[0])

        const fileBlob = new Blob([file], { type: file.type });

        const urlStatic = URL.createObjectURL(fileBlob) 

        filesAdd = {
          ...filesAdd,
          [IdContainerImage]: {
            data: base64FormatFile,
            replaceBody: urlStatic
          }
        }

        seleccion = window.getSelection();

        let elemento = (seleccion.focusNode.parentElement.id === "container-input-blog")
          ? seleccion.focusNode
          : (seleccion.focusNode.parentElement.parentElement.id === "container-input-blog") 
            ? seleccion.focusNode.parentElement
            : (seleccion.focusNode.parentElement.parentElement.parentElement.id === "container-input-blog") 
              ? seleccion.focusNode.parentElement.parentElement
              : (seleccion.focusNode.parentElement.parentElement.parentElement.parentElement.id === "container-input-blog") 
                ? seleccion.focusNode.parentElement.parentElement.parentElement
                : (seleccion.focusNode.parentElement.parentElement.parentElement.parentElement.parentElement.id === "container-input-blog") 
                  && seleccion.focusNode.parentElement.parentElement.parentElement.parentElement

        const newP = document.createElement("p");
        newP.setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
        newP.setAttribute("data-placeholder", "Write here");
        containerInput.insertBefore(newP,elemento.nextSibling)
        
        newP.focus()
        let rangoFinish = document.createRange();
    
        rangoFinish.setStart(newP, 0);
        rangoFinish.collapse(true);

        seleccion.removeAllRanges();
        seleccion.addRange(rangoFinish);

        if(seleccion){
          if(seleccion.focusNode){
            if((elemento.textContent === '' || elemento.textContent === ' ') && (seleccion.focusNode.parentElement.tagName === "FIGURE" || seleccion.focusNode.parentElement.tagName === "FIGCAPTION")){
              elemento.remove()
            }
          }
          
        }

        document.execCommand(
          "insertHTML",
          true,
          //format case html
          // `<figure class="container-image ${IdContainerImage}" style="margin:10px 0px; display: flex; flex-direction: column; width: 100%; justify-content: center; align-items:center; height: auto;">
          //   <div class="container-image-expand" contenteditable="false" style="width: 284px; display: flex; justify-content: center; align-items: center; margin: 0 auto; overflow: hidden; position: relative; transition: all 0.5s ease-in-out;" id="${IdExpand}">
          //     <div class="container-image-buttons">
          //       <div class="container-image-buttons-inter">
          //         <button type="button" aria-label="Cambiar tamaño de la imagen" id="${Id1}">
          //           <li-icon aria-hidden="true" type="maximize" size="small">
          //             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="16" height="16" focusable="false">
          //               <path d="M8 6.59L6.59 8 3 4.41V7H1V1h6v2H4.41zM13 9v2.59L9.41 8 8 9.41 11.59 13H9v2h6V9z"></path>
          //             </svg>
          //           </li-icon>
          //         </button>
          //         <button type="button" aria-label="Editar imagen" id="${Id2}">
          //           <li-icon aria-hidden="true" type="edit" size="small">
          //             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="16" height="16" focusable="false">
          //               <path d="M14.13 1.86a3 3 0 00-4.17 0l-7 7L1 15l6.19-2 6.94-7a3 3 0 000-4.16zm-8.36 9.71l-1.35-1.34L9.64 5 11 6.35z"></path>
          //             </svg>
          //           </li-icon>
          //         </button>
          //         <button type="button" aria-label="Borrar imagen" id="${Id3}">
          //           <li-icon aria-hidden="true" type="cancel" size="small">
          //             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="16" height="16" focusable="false">
          //               <path d="M14 3.41L9.41 8 14 12.59 12.59 14 8 9.41 3.41 14 2 12.59 6.59 8 2 3.41 3.41 2 8 6.59 12.59 2z"></path>
          //             </svg>
          //           </li-icon>
          //         </button>
          //       </div>
          //     </div>
          //     <a style="width: 100%; height: auto; padding: 0px; margin: 0px;" href="#">
          //      <img id="${IdImage}" src="${URL.createObjectURL(fileBlob)}" alt="#" style="filter: none; height: auto; width: 100%;"height: auto; width: 100%;" />
          //     </a>
          //   </div>
          //   <figcaption style="color: rgba(0, 0, 0, 0.6); font-size: 14px; margin-top: 2px; line-height: 12px; text-align: center; height: 20px; width: 100%;" tabxindex="0" data-placeholder="Write here"></figcaption>
          // </figure>
          // <p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px;" contenteditable="true" data-placeholder="Write here"></p>`
          `<figure class="container-image ${IdContainerImage}" style="margin:10px 0px; display: flex; flex-direction: column; width: 100%; justify-content: center; align-items:center; height: auto;"><div class="container-image-expand" contenteditable="false" style="width: ${(containerInput.clientWidth / 2) - 40}px; display: flex; justify-content: center; align-items: center; margin: 0 auto; overflow: hidden; position: relative; transition: all 0.5s ease-in-out;" id="${IdExpand}"><div class="container-image-buttons"><div class="container-image-buttons-inter"><button type="button" aria-label="Cambiar tamaño de la imagen" id="${Id1}"><li-icon aria-hidden="true" type="maximize" size="small"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="16" height="16" focusable="false"><path d="M8 6.59L6.59 8 3 4.41V7H1V1h6v2H4.41zM13 9v2.59L9.41 8 8 9.41 11.59 13H9v2h6V9z"></path></svg></li-icon></button><button type="button" aria-label="Editar imagen" id="${Id2}"><li-icon aria-hidden="true" type="edit" size="small"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="16" height="16" focusable="false"><path d="M14.13 1.86a3 3 0 00-4.17 0l-7 7L1 15l6.19-2 6.94-7a3 3 0 000-4.16zm-8.36 9.71l-1.35-1.34L9.64 5 11 6.35z"></path></svg></li-icon></button><button type="button" aria-label="Borrar imagen" id="${Id3}"><li-icon aria-hidden="true" type="cancel" size="small"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="16" height="16" focusable="false"><path d="M14 3.41L9.41 8 14 12.59 12.59 14 8 9.41 3.41 14 2 12.59 6.59 8 2 3.41 3.41 2 8 6.59 12.59 2z"></path></svg></li-icon></button></div></div><a style="width: 100%; height: auto; padding: 0px; margin: 0px;" href="#"><img id="${IdImage}" src="${urlStatic}" alt="#" style="filter: none; height: auto; width: 100%;" /></a></div><figcaption style="color: rgba(0, 0, 0, 0.6); font-size: 14px; margin-top: 2px; line-height: 12px; text-align: center; height: 20px; width: 100%;" tabxindex="0" data-placeholder="Write here"></figcaption></figure><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" contenteditable="true" data-placeholder="Write here"></p>`
        );

        newP.remove()

        const children = containerInput?.children;
        for (let i = 0; i < children.length; i++) {
          if(children[i].tagName === "P"){
            if(children[i].children[0]){
              if(children[i].children[0].tagName === "P"){
                children[i].children[0].remove()
              }
            }
            
          }
        }
      }

      setEventActionsImage(Id1,Id2,Id3,IdExpand,IdContainerImage,IdImage);
    }catch(er){
      console.log(er)
    }
    
  };
  
  const formatErrors = async () => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const children = containerInput.querySelectorAll('*');
      for (let i = 0; i < children.length; i++) {
        if(['P'].includes(children[i].tagName)){
          let estilo = window.getComputedStyle(children[i]);

          let color = estilo.getPropertyValue('color');
          let fontSize = estilo.getPropertyValue('font-size');
          let lineHeight = estilo.getPropertyValue('line-height');
          let marginTop = estilo.getPropertyValue('margin-top');
          let marginBottom = estilo.getPropertyValue('margin-bottom');

          if(color === 'rgba(0, 0, 0, 0.9)' && fontSize === '14px' && lineHeight === '16px' && marginTop === '20px' && marginBottom === '20px'){
            children[i].setAttribute("style", "color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;");
          }

          if(children[i].textContent === '' || children[i].textContent === ' '){
            children[i].remove()
          }
        }
      }
    }catch(er){
      console.log(er)
    }
    
  }

  const findParent = (container, pElement) => {
    try{
      let parent = pElement.parentElement;
    
      while (parent) {
        if (parent === container) {
          return pElement;
        }
        pElement = pElement.parentElement
        parent = parent.parentElement;
      }
    
      return null; 
    }catch(er){
      console.log(er)
    }
    
  }

  const agroupInformationSelectForTheUser = (container) => {
    try{
      const selectedElements = window.getSelection();
      const selectedArray = [];
    
      if (selectedElements.rangeCount > 0) {
        const range = selectedElements.getRangeAt(0);
    
        if ((range.startContainer === range.endContainer) && (range.startContainer.nodeName === 'P' || range.startContainer.nodeName === 'CODE' || range.startContainer.nodeName === 'H2' || range.startContainer.nodeName === 'H3')) {
          selectedArray.push(range.startContainer);
        } else {
          const pElements = Array.from(container.querySelectorAll('p'));
          const codeElements = Array.from(container.querySelectorAll('code'));
          const h2Elements = Array.from(container.querySelectorAll('h2'));
          const h3Elements = Array.from(container.querySelectorAll('h3'));
          selectedArray.push(
            ...pElements.filter((p:any) => range.intersectsNode(p)),
            ...codeElements.filter((code:any) => range.intersectsNode(code)),
            ...h2Elements.filter((h2:any) => range.intersectsNode(h2)),
            ...h3Elements.filter((h3:any) => range.intersectsNode(h3))
          );
        }
      }

      const groupedElements = [];

      for (const pElement of selectedArray) {
        const parent = findParent(container, pElement);

        const existingGroup = groupedElements.find(group => group.father === parent);

        if (existingGroup) {
          existingGroup.children.push({ son: pElement, position: Array.from(parent.children).indexOf(findParent(parent,pElement)) });
        } else {
          const group = {
            father: parent,
            children: (['P','CODE','H2','H3'].includes(parent.tagName)) ? null : [{ son: pElement, position: Array.from(parent.children).indexOf(findParent(parent,pElement)) }]
          };
          groupedElements.push(group);
        }
        
      }

      return groupedElements 

    }catch(er){
      console.log(er)
    }
  }

  const mantainAllTagsCases = (father,textFixed,child) => {
    try{

      if(father.tagName === 'UL'){
        let textFixUl = textFixed.slice(0, -5);
        textFixed = textFixed.endsWith('</ul>')
          ? `${textFixUl}${child.outerHTML}</ul>`
          : `${textFixed}<ul>${child.outerHTML}</ul>`
      }

      if(father.tagName === 'OL'){
        let textFixOl = textFixed.slice(0, -5);
        textFixed = textFixed.endsWith('</ol>')
          ? `${textFixOl}${child.outerHTML}</ol>`
          : `${textFixed}<ol>${child.outerHTML}</ol>`
      }

      if(father.tagName === 'BLOCKQUOTE'){
        let textFixBlockquote = textFixed.slice(0, -13);
        textFixed = textFixed.endsWith('</blockquote>')
          ? `${textFixBlockquote}${child.outerHTML}</blockquote>`
          : `${textFixed}<blockquote class="blockquote-style" style="border-left: 2px solid rgb(86, 104, 122); padding-left: 5px; text-align: left; color: rgb(86, 104, 122);">${child.outerHTML}</blockquote>`
      }

      if(father.tagName === 'PRE'){
        let textFixPre = textFixed.slice(0, -6);
        textFixed = textFixed.endsWith('</pre>')
          ? `${textFixPre}${child.outerHTML}</pre>`
          : `${textFixed}<pre class="code-style" style="white-space: pre-wrap; color: #fff; font-size: 16px; line-height: 16px; background: #293138; border-radius: 15px; display: block; white-space: pre; overflow-x: auto;">${child.outerHTML}</pre>`
      }

      return textFixed
    }catch(er){
      console.log(er)
    }
  }

  const deleteUl = () => {
    try{

      const selection = window.getSelection();
      const selectedLi = [];

      for (let i = 0; i < selection.rangeCount; i++) {
          const range = selection.getRangeAt(i);
          const container:any = range.commonAncestorContainer;
          let containerFix = container.tagName === 'UL'
            ? container
            : container.parentElement.tagName === 'LI'
              ? container.parentElement
              : container.parentElement.parentElement.tagName === 'LI'
                ? container.parentElement.parentElement
                : container.parentElement.parentElement.parentElement.tagName === 'LI'
                  ? container.parentElement.parentElement.parentElement 
                  : container.parentElement.parentElement.parentElement.parentElement.tagName === 'LI'
                    ? container.parentElement.parentElement.parentElement.parentElement
                    : container.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === 'LI'
                      ? container.parentElement.parentElement.parentElement.parentElement.parentElement
                      : container

          if (containerFix.nodeType === Node.ELEMENT_NODE) {
            if(containerFix.tagName !== 'LI'){
              const liElements = containerFix.getElementsByTagName('li');
              for (const li of liElements) {
                if (selection.containsNode(li, true)) {
                  if(li.getElementsByTagName('p')[0]){
                    selectedLi.push(li.getElementsByTagName('p')[0]);
                  }
                  if(li.getElementsByTagName('h2')[0]){
                    selectedLi.push(li.getElementsByTagName('h2')[0]);
                  }
                  if(li.getElementsByTagName('h3')[0]){
                    selectedLi.push(li.getElementsByTagName('h3')[0]);
                  }
                  if(li.getElementsByTagName('code')[0]){
                    selectedLi.push(li.getElementsByTagName('code')[0]);
                  } 
                }
              }
            }else{
              if(containerFix.getElementsByTagName('p')[0]){
                selectedLi.push(containerFix.getElementsByTagName('p')[0]);
              }
              if(containerFix.getElementsByTagName('h2')[0]){
                selectedLi.push(containerFix.getElementsByTagName('h2')[0]);
              }
              if(containerFix.getElementsByTagName('h3')[0]){
                selectedLi.push(containerFix.getElementsByTagName('h3')[0]);
              }
              if(containerFix.getElementsByTagName('code')[0]){
                selectedLi.push(containerFix.getElementsByTagName('code')[0]);
              } 
            }
            
          }
      }

      const findParent = (element,type) => {
        let parent = element.closest(type);
        let position = parent ? Array.from(parent.querySelectorAll('p')).indexOf(element) : null;
        return parent ? { parent, position } : { parent: null, position: null };
      }

      const ulLiMap = new Map();

      selectedLi.map(li => {
        const {parent,position} = findParent(li,'ul');

        if (parent) {
          if (!ulLiMap.has(parent)) { ulLiMap.set(parent, []); }
          ulLiMap.get(parent).push({ son: li, position });
        }
      })

      const UlFixed = Array.from(ulLiMap.entries()).map(e => ({
        father: e[0],
        children: e[1]
      }))

      UlFixed.map(item => {
        const fragmento = document.createDocumentFragment();
        const newDiv:any = document.createElement("div");
        const { father, children } = item;
        const childs = father.children
        let textFixed = ``

        for(let i = 0; i < childs.length; i++){
          if(children.map(a => a.son).indexOf(childs[i].getElementsByTagName('p')[0]) !== -1){
            textFixed = `${textFixed}${childs[i].getElementsByTagName('p')[0].outerHTML}`
          }else{
            let textFixUl = textFixed.slice(0, -5);
            textFixed = textFixed.endsWith('</ul>')
              ? `${textFixUl}${childs[i].outerHTML}</ul>`
              : `${textFixed}<ul>${childs[i].outerHTML}</ul>`
          }
        }

        newDiv.innerHTML = textFixed
        
        for (const child of newDiv.children) {
          const clonedChild = child.cloneNode(true);
          fragmento.appendChild(clonedChild);
        }
        
        if(father.parentElement){
          father.replaceWith(fragmento)
        }

      })

    }catch(er){
      console.log(er)
    }
  }

  const createUl = (container) => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const startSon = (bulUl || bulCode || bulBlockquote || bulOl)
        ? range.startContainer.parentNode
        : range.startContainer.parentNode.tagName === "P"
          ? range.startContainer.parentNode
          : range.startContainer.parentNode.parentNode.tagName === "P"
            ? range.startContainer.parentNode.parentNode
            : range.startContainer.parentNode.parentNode.parentNode.tagName === "P"
              ? range.startContainer.parentNode.parentNode.parentNode 
              : range.startContainer.parentNode.parentNode.parentNode.parentNode.tagName === "P"
                ? range.startContainer.parentNode.parentNode.parentNode.parentNode
                : range.startContainer.parentNode
      const endSon = (bulUl || bulCode || bulBlockquote || bulOl)
        ? range.endContainer.parentNode
        : range.endContainer.parentNode.tagName === "P"
          ? range.endContainer.parentNode
          : range.endContainer.parentNode.parentNode.tagName === "P"
            ? range.endContainer.parentNode.parentNode
            : range.endContainer.parentNode.parentNode.parentNode.tagName === "P"
              ? range.endContainer.parentNode.parentNode.parentNode 
              : range.endContainer.parentNode.parentNode.parentNode.parentNode.tagName === "P"
                ? range.endContainer.parentNode.parentNode.parentNode.parentNode
                : range.endContainer.parentNode

      if(startSon.id !== "father-input-blog" && endSon.id !== "father-input-blog" && startSon.id !== "container-input-blog" && endSon.id !== "container-input-blog"){
        if(bulUl){

          deleteUl()
          formatErrors()
          onChangeInformation(containerInput)

        }else{

          const groupedElements = agroupInformationSelectForTheUser(container)
          const newDiv:any = document.createElement("div");
          const fragmento = document.createDocumentFragment();
          
          groupedElements.map((item,index) => {
            
            const { father, children } = item;
            const childs = father.children
            let textFixed = ``
    
            if(['P','CODE','H2','H3'].includes(father.tagName)){

              textFixed = newDiv.innerHTML.endsWith('</ul>')
              ? `<li><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${father.innerHTML}</p></li></ul>`
              : `<ul><li><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${father.innerHTML}</p></li></ul>`
          
              newDiv.innerHTML = `${(newDiv.innerHTML.endsWith('</ul>') ? newDiv.innerHTML.slice(0, -5) : newDiv.innerHTML )}${textFixed}`
            
            }else{
              let bulWithoutEnd = false

              for(let i = 0; i < childs.length; i++){
                let caseChildP = (childs[i].tagName === 'P') ? childs[i] : childs[i].getElementsByTagName('p')[0];
                let caseChildCode = (childs[i].tagName === 'CODE') ? childs[i] : childs[i].getElementsByTagName('code')[0];
                let caseChildH2 = (childs[i].tagName === 'H2') ? childs[i] : childs[i].getElementsByTagName('h2')[0];
                let caseChildH3 = (childs[i].tagName === 'H3') ? childs[i] : childs[i].getElementsByTagName('h3')[0];
                
                if(children.map(a => a.son).indexOf(caseChildP) !== -1 || children.map(a => a.son).indexOf(caseChildCode) !== -1 || children.map(a => a.son).indexOf(caseChildH2) !== -1 || children.map(a => a.son).indexOf(caseChildH3) !== -1){
                  let itemSelected;
                  if(children.map(a => a.son).indexOf(caseChildCode) !== -1){itemSelected = caseChildCode.innerHTML};
                  if(children.map(a => a.son).indexOf(caseChildP) !== -1){itemSelected = caseChildP.innerHTML};   
                  if(children.map(a => a.son).indexOf(caseChildH2) !== -1){itemSelected = caseChildH2.innerHTML};   
                  if(children.map(a => a.son).indexOf(caseChildH3) !== -1){itemSelected = caseChildH3.innerHTML};    

                  let textFixUl = textFixed.slice(0, -5);
                  bulWithoutEnd = (newDiv.innerHTML.endsWith('</ul>') && textFixed === ``) ? true : false
                  textFixed = (textFixed.endsWith('</ul>') || (newDiv.innerHTML.endsWith('</ul>') && textFixed === ``))
                    ? `${textFixUl}<li><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${itemSelected}</p></li></ul>`
                    : `${textFixed}<ul><li><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${itemSelected}</p></li></ul>`

                }else{

                  textFixed = mantainAllTagsCases(father,textFixed,childs[i])

                }
              }

              newDiv.innerHTML = `${bulWithoutEnd ? newDiv.innerHTML.slice(0, -5) : newDiv.innerHTML}${textFixed}`

            }

            if(index !== 0){
              father.remove()
            }

          })

          for (const child of newDiv.children) {
            const clonedChild = child.cloneNode(true);
            fragmento.appendChild(clonedChild);
          }

          if(groupedElements[0].father.parentElement){
            groupedElements[0].father.replaceWith(fragmento)
          }

          formatErrors()
          onChangeInformation(containerInput)
        
        }
      }
    }catch(er){
      console.log(er)
    }
  }

  const deleteOl = () => {
    try{

      const selection = window.getSelection();
      const selectedLi = [];

      for (let i = 0; i < selection.rangeCount; i++) {
          const range = selection.getRangeAt(i);
          const container:any = range.commonAncestorContainer;
          let containerFix = container.tagName === 'OL'
            ? container
            : container.parentElement.tagName === 'LI'
              ? container.parentElement
              : container.parentElement.parentElement.tagName === 'LI'
                ? container.parentElement.parentElement
                : container.parentElement.parentElement.parentElement.tagName === 'LI'
                  ? container.parentElement.parentElement.parentElement 
                  : container.parentElement.parentElement.parentElement.parentElement.tagName === 'LI'
                    ? container.parentElement.parentElement.parentElement.parentElement
                    : container.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === 'LI'
                      ? container.parentElement.parentElement.parentElement.parentElement.parentElement
                      : container

          if (containerFix.nodeType === Node.ELEMENT_NODE) {
            if(containerFix.tagName !== 'LI'){
              const liElements = containerFix.getElementsByTagName('li');
              for (const li of liElements) {
                if (selection.containsNode(li, true)) {
                  if(li.getElementsByTagName('p')[0]){
                    selectedLi.push(li.getElementsByTagName('p')[0]);
                  }
                  if(li.getElementsByTagName('h2')[0]){
                    selectedLi.push(li.getElementsByTagName('h2')[0]);
                  }
                  if(li.getElementsByTagName('h3')[0]){
                    selectedLi.push(li.getElementsByTagName('h3')[0]);
                  }
                  if(li.getElementsByTagName('code')[0]){
                    selectedLi.push(li.getElementsByTagName('code')[0]);
                  } 
                }
              }
            }else{
              if(containerFix.getElementsByTagName('p')[0]){
                selectedLi.push(containerFix.getElementsByTagName('p')[0]);
              }
              if(containerFix.getElementsByTagName('h2')[0]){
                selectedLi.push(containerFix.getElementsByTagName('h2')[0]);
              }
              if(containerFix.getElementsByTagName('h3')[0]){
                selectedLi.push(containerFix.getElementsByTagName('h3')[0]);
              }
              if(containerFix.getElementsByTagName('code')[0]){
                selectedLi.push(containerFix.getElementsByTagName('code')[0]);
              } 
            }
            
          }
      }

      const findParent = (element,type) => {
        let parent = element.closest(type);
        let position = parent ? Array.from(parent.querySelectorAll('p')).indexOf(element) : null;
        return parent ? { parent, position } : { parent: null, position: null };
      }

      const olLiMap = new Map();

      selectedLi.map(li => {
        const {parent,position} = findParent(li,'ol');

        if (parent) {
          if (!olLiMap.has(parent)) { olLiMap.set(parent, []); }
          olLiMap.get(parent).push({ son: li, position });
        }
      })

      const OlFixed = Array.from(olLiMap.entries()).map(e => ({
        father: e[0],
        children: e[1]
      }))

      OlFixed.map(item => {
        const fragmento = document.createDocumentFragment();
        const newDiv:any = document.createElement("div");
        const { father, children } = item;
        const childs = father.children
        let textFixed = ``

        for(let i = 0; i < childs.length; i++){
          if(children.map(a => a.son).indexOf(childs[i].getElementsByTagName('p')[0]) !== -1){
            textFixed = `${textFixed}${childs[i].getElementsByTagName('p')[0].outerHTML}`
          }else{
            let textFixOl = textFixed.slice(0, -5);
            textFixed = textFixed.endsWith('</ol>')
              ? `${textFixOl}${childs[i].outerHTML}</ol>`
              : `${textFixed}<ol>${childs[i].outerHTML}</ol>`
          }
        }

        newDiv.innerHTML = textFixed
        
        for (const child of newDiv.children) {
          const clonedChild = child.cloneNode(true);
          fragmento.appendChild(clonedChild);
        }
        
        if(father.parentElement){
          father.replaceWith(fragmento)
        }

      })

    }catch(er){
      console.log(er)
    }
  }

  const createOl = (container) => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const startSon = (bulUl || bulCode || bulBlockquote || bulOl)
        ? range.startContainer.parentNode
        : range.startContainer.parentNode.tagName === "P"
          ? range.startContainer.parentNode
          : range.startContainer.parentNode.parentNode.tagName === "P"
            ? range.startContainer.parentNode.parentNode
            : range.startContainer.parentNode.parentNode.parentNode.tagName === "P"
              ? range.startContainer.parentNode.parentNode.parentNode 
              : range.startContainer.parentNode.parentNode.parentNode.parentNode.tagName === "P"
                ? range.startContainer.parentNode.parentNode.parentNode.parentNode
                : range.startContainer.parentNode
      const endSon = (bulUl || bulCode || bulBlockquote || bulOl)
        ? range.endContainer.parentNode
        : range.endContainer.parentNode.tagName === "P"
          ? range.endContainer.parentNode
          : range.endContainer.parentNode.parentNode.tagName === "P"
            ? range.endContainer.parentNode.parentNode
            : range.endContainer.parentNode.parentNode.parentNode.tagName === "P"
              ? range.endContainer.parentNode.parentNode.parentNode 
              : range.endContainer.parentNode.parentNode.parentNode.parentNode.tagName === "P"
                ? range.endContainer.parentNode.parentNode.parentNode.parentNode
                : range.endContainer.parentNode

      if(startSon.id !== "father-input-blog" && endSon.id !== "father-input-blog" && startSon.id !== "container-input-blog" && endSon.id !== "container-input-blog"){
        if(bulOl){

          deleteOl()
          formatErrors()
          onChangeInformation(containerInput)
  
        }else{
          
          const groupedElements = agroupInformationSelectForTheUser(container)
          const newDiv:any = document.createElement("div");
          const fragmento = document.createDocumentFragment();

          groupedElements.map((item,index) => {
            
            const { father, children } = item;
            const childs = father.children
            let textFixed = ``
    
            if(['P','CODE','H2','H3'].includes(father.tagName)){

              textFixed = newDiv.innerHTML.endsWith('</ol>')
              ? `<li><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${father.innerHTML}</p></li></ol>`
              : `<ol><li><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${father.innerHTML}</p></li></ol>`
          
              newDiv.innerHTML = `${(newDiv.innerHTML.endsWith('</ol>') ? newDiv.innerHTML.slice(0, -5) : newDiv.innerHTML )}${textFixed}`
            
            }else{
              let bulWithoutEnd = false

              for(let i = 0; i < childs.length; i++){
                let caseChildP = (childs[i].tagName === 'P') ? childs[i] : childs[i].getElementsByTagName('p')[0];
                let caseChildCode = (childs[i].tagName === 'CODE') ? childs[i] : childs[i].getElementsByTagName('code')[0];
                let caseChildH2 = (childs[i].tagName === 'H2') ? childs[i] : childs[i].getElementsByTagName('h2')[0];
                let caseChildH3 = (childs[i].tagName === 'H3') ? childs[i] : childs[i].getElementsByTagName('h3')[0];
                
                if(children.map(a => a.son).indexOf(caseChildP) !== -1 || children.map(a => a.son).indexOf(caseChildCode) !== -1 || children.map(a => a.son).indexOf(caseChildH2) !== -1 || children.map(a => a.son).indexOf(caseChildH3) !== -1){
                  let itemSelected;
                  if(children.map(a => a.son).indexOf(caseChildCode) !== -1){itemSelected = caseChildCode.innerHTML};
                  if(children.map(a => a.son).indexOf(caseChildP) !== -1){itemSelected = caseChildP.innerHTML};   
                  if(children.map(a => a.son).indexOf(caseChildH2) !== -1){itemSelected = caseChildH2.innerHTML};   
                  if(children.map(a => a.son).indexOf(caseChildH3) !== -1){itemSelected = caseChildH3.innerHTML};   

                  let textFixUl = textFixed.slice(0, -5);
                  bulWithoutEnd = (newDiv.innerHTML.endsWith('</ol>') && textFixed === ``) ? true : false
                  textFixed = (textFixed.endsWith('</ol>') || (newDiv.innerHTML.endsWith('</ol>') && textFixed === ``))
                    ? `${textFixUl}<li><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${itemSelected}</p></li></ol>`
                    : `${textFixed}<ol><li><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${itemSelected}</p></li></ol>`

                }else{

                  textFixed = mantainAllTagsCases(father,textFixed,childs[i])

                }
              }

              newDiv.innerHTML = `${bulWithoutEnd ? newDiv.innerHTML.slice(0, -5) : newDiv.innerHTML}${textFixed}`

            }

            if(index !== 0){
              father.remove()
            }

          })

          for (const child of newDiv.children) {
            const clonedChild = child.cloneNode(true);
            fragmento.appendChild(clonedChild);
          }

          if(groupedElements[0].father.parentElement){
            groupedElements[0].father.replaceWith(fragmento)
          }

          formatErrors()
          onChangeInformation(containerInput)
        
        }      
      }
  
    }catch(er){
      console.log(er)
    }
  }

  const deleteBlockquote = () => {
    try{
     
      const selection = window.getSelection();
      const selectedBlock = [];

      for (let i = 0; i < selection.rangeCount; i++) {
          const range = selection.getRangeAt(i);
          const container:any = range.commonAncestorContainer;
          let containerFix = container.tagName === 'BLOCKQUOTE'
            ? container
            : container.parentElement.tagName === 'BLOCKQUOTE'
              ? container.parentElement
              : container.parentElement.parentElement.tagName === 'BLOCKQUOTE'
                ? container.parentElement.parentElement
                : container.parentElement.parentElement.parentElement.tagName === 'BLOCKQUOTE'
                  ? container.parentElement.parentElement.parentElement 
                  : container.parentElement.parentElement.parentElement.parentElement.tagName === 'BLOCKQUOTE'
                    ? container.parentElement.parentElement.parentElement.parentElement
                    : container.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === 'BLOCKQUOTE'
                      ? container.parentElement.parentElement.parentElement.parentElement.parentElement
                      : container

          if (containerFix.nodeType === Node.ELEMENT_NODE) {
            if(containerFix.tagName !== 'P'){
              const pElements = containerFix.getElementsByTagName('p');
              for (const pT of pElements) {
                if (selection.containsNode(pT, true)) {
                    selectedBlock.push(pT);
                }
              }
            }
            
          }
      }

      const findParent = (element,type) => {
        let parent = element.closest(type);
        let position = parent ? Array.from(parent.querySelectorAll('p')).indexOf(element) : null;
        return parent ? { parent, position } : { parent: null, position: null };
      }

      const ulBlockMap = new Map();

      selectedBlock.map(p => {
        const {parent,position} = findParent(p,'blockquote');

        if (parent) {
          if (!ulBlockMap.has(parent)) { ulBlockMap.set(parent, []); }
          ulBlockMap.get(parent).push({ son: p, position });
        }
      })

      const BlockFixed = Array.from(ulBlockMap.entries()).map(e => ({
        father: e[0],
        children: e[1]
      }))

      BlockFixed.map(item => {
        const fragmento = document.createDocumentFragment();
        const newDiv:any = document.createElement("div");
        const { father, children } = item;
        const childs = father.children
        let textFixed = ``

        for(let i = 0; i < childs.length; i++){
          const child = childs[i].tagName === 'P' ? childs[i] : childs[i].getElementsByTagName('p')[0]
          if(children.map(a => a.son).indexOf(child) !== -1){
            textFixed = `${textFixed}${child.outerHTML}`
          }else{
            let textFixBlock = textFixed.slice(0, -5);
            textFixed = textFixed.endsWith('</blockquote>')
              ? `${textFixBlock}${childs[i].outerHTML}</blockquote>`
              : `${textFixed}<blockquote class="blockquote-style" style="border-left: 2px solid rgb(86, 104, 122); padding-left: 5px; text-align: left; color: rgb(86, 104, 122);">${childs[i].outerHTML}</blockquote>`
          }
        }

        newDiv.innerHTML = textFixed
        
        for (const child of newDiv.children) {
          const clonedChild = child.cloneNode(true);
          fragmento.appendChild(clonedChild);
        }
        
        if(father.parentElement){
          father.replaceWith(fragmento)
        }

      })

    }catch(er){
      console.log(er)
    }
  }

  const createBlockquote = (container) => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const startSon = (bulUl || bulCode || bulBlockquote || bulOl)
        ? range.startContainer.parentNode
        : range.startContainer.parentNode.tagName === "P"
          ? range.startContainer.parentNode
          : range.startContainer.parentNode.parentNode.tagName === "P"
            ? range.startContainer.parentNode.parentNode
            : range.startContainer.parentNode.parentNode.parentNode.tagName === "P"
              ? range.startContainer.parentNode.parentNode.parentNode 
              : range.startContainer.parentNode.parentNode.parentNode.parentNode.tagName === "P"
                ? range.startContainer.parentNode.parentNode.parentNode.parentNode
                : range.startContainer.parentNode
      const endSon = (bulUl || bulCode || bulBlockquote || bulOl)
        ? range.endContainer.parentNode
        : range.endContainer.parentNode.tagName === "P"
          ? range.endContainer.parentNode
          : range.endContainer.parentNode.parentNode.tagName === "P"
            ? range.endContainer.parentNode.parentNode
            : range.endContainer.parentNode.parentNode.parentNode.tagName === "P"
              ? range.endContainer.parentNode.parentNode.parentNode 
              : range.endContainer.parentNode.parentNode.parentNode.parentNode.tagName === "P"
                ? range.endContainer.parentNode.parentNode.parentNode.parentNode
                : range.endContainer.parentNode

      if(startSon.id !== "father-input-blog" && endSon.id !== "father-input-blog" && startSon.id !== "container-input-blog" && endSon.id !== "container-input-blog"){
        if(bulBlockquote){

          deleteBlockquote()
          formatErrors()
          onChangeInformation(containerInput)

        }else{
          
          const groupedElements = agroupInformationSelectForTheUser(container)
          const newDiv:any = document.createElement("div");
          const fragmento = document.createDocumentFragment();

          groupedElements.map((item,index) => {
            
            const { father, children } = item;
            const childs = father.children
            let textFixed = ``
    
            if(['P','CODE','H2','H3'].includes(father.tagName)){

              textFixed = newDiv.innerHTML.endsWith('</blockquote>')
              ? `<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${father.innerHTML}</p></blockquote>`
              : `<blockquote class="blockquote-style" style="border-left: 2px solid rgb(86, 104, 122); padding-left: 5px; text-align: left; color: rgb(86, 104, 122);"><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${father.innerHTML}</p></blockquote>`
          
              newDiv.innerHTML = `${(newDiv.innerHTML.endsWith('</blockquote>') ? newDiv.innerHTML.slice(0, -13) : newDiv.innerHTML )}${textFixed}`
            
            }else{
              let bulWithoutEnd = false

              for(let i = 0; i < childs.length; i++){
                let caseChildP = (childs[i].tagName === 'P') ? childs[i] : childs[i].getElementsByTagName('p')[0];
                let caseChildCode = (childs[i].tagName === 'CODE') ? childs[i] : childs[i].getElementsByTagName('code')[0];
                let caseChildH2 = (childs[i].tagName === 'H2') ? childs[i] : childs[i].getElementsByTagName('h2')[0];
                let caseChildH3 = (childs[i].tagName === 'H3') ? childs[i] : childs[i].getElementsByTagName('h3')[0];
                
                if(children.map(a => a.son).indexOf(caseChildP) !== -1 || children.map(a => a.son).indexOf(caseChildCode) !== -1 || children.map(a => a.son).indexOf(caseChildH2) !== -1 || children.map(a => a.son).indexOf(caseChildH3) !== -1){
                  let itemSelected;
                  if(children.map(a => a.son).indexOf(caseChildCode) !== -1){itemSelected = caseChildCode.innerHTML};
                  if(children.map(a => a.son).indexOf(caseChildP) !== -1){itemSelected = caseChildP.innerHTML};   
                  if(children.map(a => a.son).indexOf(caseChildH2) !== -1){itemSelected = caseChildH2.innerHTML};   
                  if(children.map(a => a.son).indexOf(caseChildH3) !== -1){itemSelected = caseChildH3.innerHTML};     

                  let textFixUl = textFixed.slice(0, -13);
                  bulWithoutEnd = (newDiv.innerHTML.endsWith('</blockquote>') && textFixed === ``) ? true : false
                  textFixed = (textFixed.endsWith('</blockquote>') || (newDiv.innerHTML.endsWith('</blockquote>') && textFixed === ``))
                    ? `${textFixUl}<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${itemSelected}</p></blockquote>`
                    : `${textFixed}<blockquote class="blockquote-style" style="border-left: 2px solid rgb(86, 104, 122); padding-left: 5px; text-align: left; color: rgb(86, 104, 122);"><p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${itemSelected}</p></blockquote>`

                }else{

                  textFixed = mantainAllTagsCases(father,textFixed,childs[i])

                }
              }

              newDiv.innerHTML = `${bulWithoutEnd ? newDiv.innerHTML.slice(0, -13) : newDiv.innerHTML}${textFixed}`

            }

            if(index !== 0){
              father.remove()
            }

          })

          for (const child of newDiv.children) {
            const clonedChild = child.cloneNode(true);
            fragmento.appendChild(clonedChild);
          }

          if(groupedElements[0].father.parentElement){
            groupedElements[0].father.replaceWith(fragmento)
          }

          formatErrors()
          onChangeInformation(containerInput)

        }
      }

    }catch(er){
      console.log(er)
    } 
  }

  const deleteCode = () => {
    try{
      const selection = window.getSelection();
      const selectedCode = [];

      for (let i = 0; i < selection.rangeCount; i++) {
          const range = selection.getRangeAt(i);
          const container:any = range.commonAncestorContainer;
          let containerFix:any = container.tagName === 'PRE'
            ? container
            : container.parentElement.tagName === 'CODE'
              ? container.parentElement
              : container.parentElement.parentElement.tagName === 'CODE'
                ? container.parentElement.parentElement
                : container.parentElement.parentElement.parentElement.tagName === 'CODE'
                  ? container.parentElement.parentElement.parentElement 
                  : container.parentElement.parentElement.parentElement.parentElement.tagName === 'CODE'
                    ? container.parentElement.parentElement.parentElement.parentElement
                    : container.parentElement.parentElement.parentElement.parentElement.parentElement.tagName === 'CODE'
                      ? container.parentElement.parentElement.parentElement.parentElement.parentElement
                      : container

          if (containerFix.nodeType === Node.ELEMENT_NODE) {
            if(containerFix.tagName !== 'CODE'){
              const codeElements = containerFix.getElementsByTagName('code');
              for (const code of codeElements) {
                const codeSelect = code.tagName === 'CODE' ? code : code.getElementsByTagName('code')[0]
                if (selection.containsNode(code, true)) {
                    selectedCode.push(codeSelect);
                }
              }
            }else{
              const codeSelect = containerFix.tagName === 'CODE' ? containerFix : containerFix.getElementsByTagName('code')[0]
              selectedCode.push(codeSelect);
            }
            
          }
      }

      const findParent = (element,type) => {
        let parent = element.closest(type);
        let position = parent ? Array.from(parent.querySelectorAll('code')).indexOf(element) : null;
        return parent ? { parent, position } : { parent: null, position: null };
      }

      const ulCodeMap = new Map();

      selectedCode.map(code => {
        const {parent,position} = findParent(code,'pre');

        if (parent) {
          if (!ulCodeMap.has(parent)) { ulCodeMap.set(parent, []); }
          ulCodeMap.get(parent).push({ son: code, position });
        }
      })

      const CodeFixed = Array.from(ulCodeMap.entries()).map(e => ({
        father: e[0],
        children: e[1]
      }))

      CodeFixed.map(item => {
        const fragmento = document.createDocumentFragment();
        const newDiv:any = document.createElement("div");
        const { father } = item;
        const childs = father.children
        let textFixed = ``

        for(let i = 0; i < childs.length; i++){
          const codeSelect = childs[i].tagName === 'CODE' ? childs[i] : childs[i].getElementsByTagName('code')[0]

          textFixed = `${textFixed}<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${codeSelect.innerHTML}</p>`

        }

        newDiv.innerHTML = textFixed
        
        for (const child of newDiv.children) {
          const clonedChild = child.cloneNode(true);
          fragmento.appendChild(clonedChild);
        }
        
        if(father.parentElement){
          father.replaceWith(fragmento)
        }

      })

    }catch(er){
      console.log(er)
    }
  }

  const createCode = (container) => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const startSon = (bulUl || bulCode || bulBlockquote || bulOl)
        ? range.startContainer.parentNode
        : range.startContainer.parentNode.tagName === "P"
          ? range.startContainer.parentNode
          : range.startContainer.parentNode.parentNode.tagName === "P"
            ? range.startContainer.parentNode.parentNode
            : range.startContainer.parentNode.parentNode.parentNode.tagName === "P"
              ? range.startContainer.parentNode.parentNode.parentNode 
              : range.startContainer.parentNode.parentNode.parentNode.parentNode.tagName === "P"
                ? range.startContainer.parentNode.parentNode.parentNode.parentNode
                : range.startContainer.parentNode
      const endSon = (bulUl || bulCode || bulBlockquote || bulOl)
        ? range.endContainer.parentNode
        : range.endContainer.parentNode.tagName === "P"
          ? range.endContainer.parentNode
          : range.endContainer.parentNode.parentNode.tagName === "P"
            ? range.endContainer.parentNode.parentNode
            : range.endContainer.parentNode.parentNode.parentNode.tagName === "P"
              ? range.endContainer.parentNode.parentNode.parentNode 
              : range.endContainer.parentNode.parentNode.parentNode.parentNode.tagName === "P"
                ? range.endContainer.parentNode.parentNode.parentNode.parentNode
                : range.endContainer.parentNode

      if(startSon.id !== "father-input-blog" && endSon.id !== "father-input-blog" && startSon.id !== "container-input-blog" && endSon.id !== "container-input-blog"){
        if(bulCode){

          deleteCode()
          formatErrors()
          onChangeInformation(containerInput)
  
        }else{
          
           const groupedElements = agroupInformationSelectForTheUser(container)
          const newDiv:any = document.createElement("div");
          const fragmento = document.createDocumentFragment();
          
          groupedElements.map((item,index) => {
            
            const { father, children } = item;
            const childs = father.children
            let textFixed = ``
    
            if(['P','CODE','H2','H3'].includes(father.tagName)){

              textFixed = newDiv.innerHTML.endsWith('</pre>')
              ? `<code>${father.innerHTML}</code></pre>`
              : `<pre class="code-style" style="white-space: pre-wrap; color: #fff; font-size: 16px; line-height: 16px; background: #293138; border-radius: 15px; display: block; white-space: pre; overflow-x: auto;"><code>${father.innerHTML}</code></pre>`
          
              newDiv.innerHTML = `${(newDiv.innerHTML.endsWith('</pre>') ? newDiv.innerHTML.slice(0, -6) : newDiv.innerHTML )}${textFixed}`
            
            }else{
              let bulWithoutEnd = false

              for(let i = 0; i < childs.length; i++){
                let caseChildP = (childs[i].tagName === 'P') ? childs[i] : childs[i].getElementsByTagName('p')[0];
                let caseChildCode = (childs[i].tagName === 'CODE') ? childs[i] : childs[i].getElementsByTagName('code')[0];
                let caseChildH2 = (childs[i].tagName === 'H2') ? childs[i] : childs[i].getElementsByTagName('h2')[0];
                let caseChildH3 = (childs[i].tagName === 'H3') ? childs[i] : childs[i].getElementsByTagName('h3')[0];
                
                if(children.map(a => a.son).indexOf(caseChildP) !== -1 || children.map(a => a.son).indexOf(caseChildCode) !== -1 || children.map(a => a.son).indexOf(caseChildH2) !== -1 || children.map(a => a.son).indexOf(caseChildH3) !== -1){
                  let itemSelected;
                  if(children.map(a => a.son).indexOf(caseChildCode) !== -1){itemSelected = caseChildCode.innerHTML};
                  if(children.map(a => a.son).indexOf(caseChildP) !== -1){itemSelected = caseChildP.innerHTML};   
                  if(children.map(a => a.son).indexOf(caseChildH2) !== -1){itemSelected = caseChildH2.innerHTML};   
                  if(children.map(a => a.son).indexOf(caseChildH3) !== -1){itemSelected = caseChildH3.innerHTML};       

                  let textFixUl = textFixed.slice(0, -6);
                  bulWithoutEnd = (newDiv.innerHTML.endsWith('</pre>') && textFixed === ``) ? true : false
                  textFixed = (textFixed.endsWith('</pre>') || (newDiv.innerHTML.endsWith('</pre>') && textFixed === ``))
                    ? `${textFixUl}<code>${itemSelected}</code></pre>`
                    : `${textFixed}<pre class="code-style" style="white-space: pre-wrap; color: #fff; font-size: 16px; line-height: 16px; background: #293138; border-radius: 15px; display: block; white-space: pre; overflow-x: auto;"><code>${itemSelected}</code></pre>`
                }else{

                  textFixed = mantainAllTagsCases(father,textFixed,childs[i])

                }
              }

              newDiv.innerHTML = `${bulWithoutEnd ? newDiv.innerHTML.slice(0, -6) : newDiv.innerHTML}${textFixed}`

            }

            if(index !== 0){
              father.remove()
            }

          })

          for (const child of newDiv.children) {
            const clonedChild = child.cloneNode(true);
            fragmento.appendChild(clonedChild);
          }

          if(groupedElements[0].father.parentElement){
            groupedElements[0].father.replaceWith(fragmento)
          }

          formatErrors()
          onChangeInformation(containerInput)
        
        }      
      }

    }catch(er){
      console.log(er)
    }
  }

  const createParraf = () => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const startSon = range.startContainer.parentNode
      const endSon =  range.endContainer.parentNode

      if(startSon.id !== "father-input-blog" && endSon.id !== "father-input-blog" && startSon.id !== "container-input-blog" && endSon.id !== "container-input-blog"){

        const groupedElements = agroupInformationSelectForTheUser(containerInput)
        const newDiv:any = document.createElement("div");
        const fragmento = document.createDocumentFragment();

        groupedElements.map((item,index) => {
          
          const { father, children } = item;
          const childs = father.children
          let textFixed = ``
  
          if(['P','CODE','H2','H3'].includes(father.tagName)){

            textFixed = `${textFixed}<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${father.innerHTML}</p>`
          
          }else{

            for(let i = 0; i < childs.length; i++){
              let caseChildP = (childs[i].tagName === 'P') ? childs[i] : childs[i].getElementsByTagName('p')[0];
              let caseChildCode = (childs[i].tagName === 'CODE') ? childs[i] : childs[i].getElementsByTagName('code')[0];
              let caseChildH2 = (childs[i].tagName === 'H2') ? childs[i] : childs[i].getElementsByTagName('h2')[0];
              let caseChildH3 = (childs[i].tagName === 'H3') ? childs[i] : childs[i].getElementsByTagName('h3')[0];
              
              if(children.map(a => a.son).indexOf(caseChildP) !== -1 || children.map(a => a.son).indexOf(caseChildCode) !== -1 || children.map(a => a.son).indexOf(caseChildH2) !== -1 || children.map(a => a.son).indexOf(caseChildH3) !== -1){
                let itemSelected;
                if(children.map(a => a.son).indexOf(caseChildCode) !== -1){itemSelected = caseChildCode.innerHTML};
                if(children.map(a => a.son).indexOf(caseChildP) !== -1){itemSelected = caseChildP.innerHTML};   
                if(children.map(a => a.son).indexOf(caseChildH2) !== -1){itemSelected = caseChildH2.innerHTML};   
                if(children.map(a => a.son).indexOf(caseChildH3) !== -1){itemSelected = caseChildH3.innerHTML};     

                textFixed = `${textFixed}<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here">${itemSelected}</p>`

              }else{

                textFixed = mantainAllTagsCases(father,textFixed,childs[i])

              }
            }
          }

          newDiv.innerHTML = `${newDiv.innerHTML}${textFixed}`

          if(index !== 0){
            father.remove()
          }

        })

        for (const child of newDiv.children) {
          const clonedChild = child.cloneNode(true);
          fragmento.appendChild(clonedChild);
        }

        if(groupedElements[0].father.parentElement){
          groupedElements[0].father.replaceWith(fragmento)
        }

        formatErrors()
        onChangeInformation(containerInput)

      }
    }catch(er){
      console.log(er)
    }
  }

  const createH2 = () => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const startSon = range.startContainer.parentNode
      const endSon =  range.endContainer.parentNode

      if(startSon.id !== "father-input-blog" && endSon.id !== "father-input-blog" && startSon.id !== "container-input-blog" && endSon.id !== "container-input-blog"){

        const groupedElements = agroupInformationSelectForTheUser(containerInput)
        const newDiv:any = document.createElement("div");
        const fragmento = document.createDocumentFragment();

        groupedElements.map((item,index) => {
          
          const { father, children } = item;
          const childs = father.children
          let textFixed = ``
  
          if(['P','CODE','H2','H3'].includes(father.tagName)){

            textFixed = `${textFixed}<h2 style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:10px !important; margin-bottom:10px !important; ">${father.innerHTML}</h2>`
          
          }else{

            for(let i = 0; i < childs.length; i++){
              let caseChildP = (childs[i].tagName === 'P') ? childs[i] : childs[i].getElementsByTagName('p')[0];
              let caseChildCode = (childs[i].tagName === 'CODE') ? childs[i] : childs[i].getElementsByTagName('code')[0];
              let caseChildH2 = (childs[i].tagName === 'H2') ? childs[i] : childs[i].getElementsByTagName('h2')[0];
              let caseChildH3 = (childs[i].tagName === 'H3') ? childs[i] : childs[i].getElementsByTagName('h3')[0];
              
              if(children.map(a => a.son).indexOf(caseChildP) !== -1 || children.map(a => a.son).indexOf(caseChildCode) !== -1 || children.map(a => a.son).indexOf(caseChildH2) !== -1 || children.map(a => a.son).indexOf(caseChildH3) !== -1){
                let itemSelected;
                if(children.map(a => a.son).indexOf(caseChildCode) !== -1){itemSelected = caseChildCode.innerHTML};
                if(children.map(a => a.son).indexOf(caseChildP) !== -1){itemSelected = caseChildP.innerHTML};   
                if(children.map(a => a.son).indexOf(caseChildH2) !== -1){itemSelected = caseChildH2.innerHTML};   
                if(children.map(a => a.son).indexOf(caseChildH3) !== -1){itemSelected = caseChildH3.innerHTML};     

                textFixed = `${textFixed}<h2 style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:10px !important; margin-bottom:10px !important; ">${itemSelected}</h2>`

              }else{

                textFixed = mantainAllTagsCases(father,textFixed,childs[i])

              }
            }
          }

          newDiv.innerHTML = `${newDiv.innerHTML}${textFixed}`

          if(index !== 0){
            father.remove()
          }

        })

        for (const child of newDiv.children) {
          const clonedChild = child.cloneNode(true);
          fragmento.appendChild(clonedChild);
        }

        if(groupedElements[0].father.parentElement){
          groupedElements[0].father.replaceWith(fragmento)
        }

        formatErrors()
        onChangeInformation(containerInput)

      }
    }catch(er){
      console.log(er)
    }
  }

  const createH3 = () => {
    try{
      const containerInput   = document.getElementById("container-input-blog");
      const startSon = range.startContainer.parentNode
      const endSon =  range.endContainer.parentNode

      if(startSon.id !== "father-input-blog" && endSon.id !== "father-input-blog" && startSon.id !== "container-input-blog" && endSon.id !== "container-input-blog"){

        const groupedElements = agroupInformationSelectForTheUser(containerInput)
        const newDiv:any = document.createElement("div");
        const fragmento = document.createDocumentFragment();

        groupedElements.map((item,index) => {
          
          const { father, children } = item;
          const childs = father.children
          let textFixed = ``
  
          if(['P','CODE','H2','H3'].includes(father.tagName)){

            textFixed = `${textFixed}<h3 style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:10px !important; margin-bottom:10px !important; ">${father.innerHTML}</h3>`
          
          }else{

            for(let i = 0; i < childs.length; i++){
              let caseChildP = (childs[i].tagName === 'P') ? childs[i] : childs[i].getElementsByTagName('p')[0];
              let caseChildCode = (childs[i].tagName === 'CODE') ? childs[i] : childs[i].getElementsByTagName('code')[0];
              let caseChildH2 = (childs[i].tagName === 'H2') ? childs[i] : childs[i].getElementsByTagName('h2')[0];
              let caseChildH3 = (childs[i].tagName === 'H3') ? childs[i] : childs[i].getElementsByTagName('h3')[0];
              
              if(children.map(a => a.son).indexOf(caseChildP) !== -1 || children.map(a => a.son).indexOf(caseChildCode) !== -1 || children.map(a => a.son).indexOf(caseChildH2) !== -1 || children.map(a => a.son).indexOf(caseChildH3) !== -1){
                let itemSelected;
                if(children.map(a => a.son).indexOf(caseChildCode) !== -1){itemSelected = caseChildCode.innerHTML};
                if(children.map(a => a.son).indexOf(caseChildP) !== -1){itemSelected = caseChildP.innerHTML};   
                if(children.map(a => a.son).indexOf(caseChildH2) !== -1){itemSelected = caseChildH2.innerHTML};   
                if(children.map(a => a.son).indexOf(caseChildH3) !== -1){itemSelected = caseChildH3.innerHTML};     

                textFixed = `${textFixed}<h3 style"color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:10px !important; margin-bottom:10px !important; ">${itemSelected}</h3>`

              }else{

                textFixed = mantainAllTagsCases(father,textFixed,childs[i])

              }
            }

          }

          newDiv.innerHTML = `${newDiv.innerHTML}${textFixed}`

          if(index !== 0){
            father.remove()
          }

        })

        for (const child of newDiv.children) {
          const clonedChild = child.cloneNode(true);
          fragmento.appendChild(clonedChild);
        }

        if(groupedElements[0].father.parentElement){
          groupedElements[0].father.replaceWith(fragmento)
        }

        formatErrors()
        onChangeInformation(containerInput)

      }
    }catch(er){
      console.log(er)
    }
  } 

  const swiftCase = (e,container) => {
     if(e.target.options[e.target.selectedIndex].textContent === 'normal'){
      createParraf()
     }
     if(e.target.options[e.target.selectedIndex].textContent === 'h2'){
      createH2()
     }
     if(e.target.options[e.target.selectedIndex].textContent === 'h3'){
      createH3()
     }
  }

  const elementResponse = (containerInput) => {
    const containerR = document.createElement("div");
    containerR.style.cssText =  `width:100%; height:auto; position:relative;`
    containerR.innerHTML = `${containerInput.innerHTML}`
    let filesAddEdit = {}

    if(isEdit){
      Object.keys(filesAdd).map(e => {
        const { replaceBody, data } = filesAdd[e];
        const isBase64 = data.startsWith('data:image/') && data.includes('base64,');
        const isBlob = replaceBody.startsWith('blob:http://localhost:3001/');

        if(isBase64 && isBlob){
          filesAddEdit[e] = filesAdd[e]
        }
      })
    }
    return {
      body: filterElements(filterWidthsElements(containerR)),
      images: isEdit ? filesAddEdit : filesAdd
    }
  }

  const replaceImagesResponse = (images,containerInput) => {
    try{
      const containerR = document.createElement("div");
      containerR.style.cssText =  `width:100%; height:auto;`
      containerR.innerHTML = containerInput.innerHTML

      let containerResponse:any = filterElements(filterWidthsElements(containerR))

      for(let i = 0; i < Object.values(images)?.length; i++){
        let data1:any = Object.values(images)[i]
        containerResponse = containerResponse.replaceAll(data1.replaceBody, data1.data)
      } 

      return containerResponse
    }catch(er){
      console.log(er)
    }
  }

  const valueDefaultTransform = (data,containerInput) => {  
    try{
      if(data !== "" && data !== undefined ){
        isEdit = true

        let newElement = data.replaceAll("<div id='replace-diivider' style='display:none;'></div>",`<div class="btn-delete-divider"></div>`)
        newElement = newElement.replaceAll(`<div style="display:none;" class="container-image-buttons"`,`<div class="container-image-buttons"`)
                               .replaceAll(`class="container-image-expand" contenteditable="false" style="width: 50%;`,`class="container-image-expand" contenteditable="false" style="width: ${(containerInput.clientWidth / 2) - 40}px;`)
                               .replaceAll(`class="container-image-expand-2" contenteditable="false" style="width: 100%;`,`class="container-image-expand-2" contenteditable="false" style="width: ${containerInput.clientWidth - 40}px;`)
                               .replaceAll(`<div id="container-see-start" style="position:absolute; top:0px; height:10px; width:100%; left:0px;"></div>`,"")
                               .replaceAll(`<div id="container-see-finish" style="position:absolute; bottom:0px; height:10px; width:100%; left:0px;"></div>`,"")

        //update codes
        const containerCodes = document.createElement("div");
        containerCodes.innerHTML = newElement

        let figureData:any = containerCodes.querySelectorAll("figure")
        let insertData = containerCodes.querySelectorAll(".container-insert")

        for(let i = 0; i < figureData.length; i++){

          const eR = /@(.*?)@/;
          let firstCode = figureData[i].className
          const IdContainerImage:any = firstCode.match(eR) ? firstCode.match(eR)[0] : firstCode.match(eR)
          const IdExpand = figureData[i].children[0].id
          const IdImage = figureData[i].children[0].children[1].children[0].id
          const Id1 = figureData[i].children[0].children[0].children[0].children[0].id
          const Id2 = figureData[i].children[0].children[0].children[0].children[1].id
          const Id3 = figureData[i].children[0].children[0].children[0].children[2].id
          
          filesAdd = {
            ...filesAdd,
            [IdContainerImage]: {
              data: figureData[i].children[0].children[1].children[0].src,
              replaceBody: figureData[i].children[0].children[1].children[0].src
            }
          }

          setEventActionsImage(Id1,Id2,Id3,IdExpand,IdContainerImage,IdImage);
        }

        for(let i = 0; i < insertData.length; i++){

          const eR = /@(.*?)@/;
          let firstCode = insertData[i].id
          const IdContainerImage = firstCode.match(eR) ? firstCode.match(eR)[0] : firstCode.match(eR)
          const Id1 = insertData[i].children[0].children[0].children[0].children[0].id

          setEventActionsInsert(Id1,IdContainerImage);
        }

        containerInput.innerHTML = newElement
        onChangeInformation(containerInput)
      }
    }catch(er){
      console.log(er)
    }
    
  }

  const resetInput = (containerInput) => {
    containerInput.innerHTML = '<p style="color: rgba(0,0,0,0.9); font-size: 14px; line-height: 16px; margin-top:20px !important; margin-bottom:20px !important;" data-placeholder="Write here"></p>'
    onChangeInformation(containerInput,true)
  }

  useEffect(() => {
    const containerInput   = document.getElementById("container-input-blog");
    const buttonBold       = document.getElementById(     "button-bold"    );
    const buttonItalic     = document.getElementById(    "button-italic"   );
    const buttonList       = document.getElementById(     "button-list"    );
    const buttonListN      = document.getElementById(    "button-listN"    );
    const buttonBlockquote = document.getElementById(  "button-blockquote" );
    const buttonCode       = document.getElementById(     "button-code"    );
    const buttonDivider    = document.getElementById(    "button-divider"  );
    const buttonLink       = document.getElementById(     "button-link"    );
    const buttonInsert     = document.getElementById(    "button-insert"   );
    const buttonImage      = document.getElementById(    "button-image"    );
    const inputCase        = document.getElementById(     "input-case"     );

    arrayReset = [buttonBold,buttonItalic,buttonList,buttonListN,buttonBlockquote,buttonCode,buttonDivider,buttonLink,buttonInsert,buttonImage,inputCase]

    let eventosContainer = ["keyup", "keydown", "mousedown", "mouseup","paste"];

    functionData({
      data: () => elementResponse(containerInput),
      functionReplaceImage: (images) => replaceImagesResponse(images,containerInput),
      functionValueDefault: (data) => valueDefaultTransform(data,containerInput),
      reset: () => resetInput(containerInput)
    })

    const searchContainerInputExist = () => {
      if (containerInput) {
        document.addEventListener        (  "selectionchange"   , selectSituation                                  );
        document.addEventListener        (     "keydown"        , (e)  => ctrlZFunction(e, containerInput))
        buttonBold.addEventListener      (    "mousedown"       , ()  => processExec("bold",'')                       );
        buttonItalic.addEventListener    (    "mousedown"       , ()  => processExec("italic",'')                     );
        buttonDivider.addEventListener   (    "mousedown"       , ()  => generateDivider()           );
        buttonLink.addEventListener      (    "mousedown"       , ()  => processModalA("Add link")                 );
        buttonList.addEventListener      (    "mousedown"       , ()  => createUl(containerInput)                  );
        buttonListN.addEventListener     (    "mousedown"       , ()  => createOl(containerInput)                  );
        buttonBlockquote.addEventListener(    "mousedown"       , ()  => createBlockquote(containerInput)          ); 
        buttonCode.addEventListener      (    "mousedown"       , ()  => createCode(containerInput)                );
        inputCase.addEventListener       (     "change"         , (e) => swiftCase(e,containerInput)               );
        buttonImage.addEventListener     (     "change"         , ()  => generateImage(buttonImage,containerInput) );
        buttonInsert.addEventListener    (     "mousedown"      , ()  => processModalInsert("Insert video"))

        for (let i in eventosContainer) {
          containerInput.addEventListener(eventosContainer[i], (e) => onKeyDownHandler(e, containerInput));
        }

      } else {
        setTimeout(() => {
          searchContainerInputExist();
        }, 100);
      }
    };

    searchContainerInputExist();
  }, []);

  return (
    <div className={Style["container-blog-input"]} id="father-input-blog" style={style}>
      <div className={Style["container-buttons"]}>
        <div className={Style["container-button"]}>
          <select className={Style["select-button"]} style={{border:'none',borderWidth:'0px'}} id="input-case">
            <option>normal</option>
            <option>h2</option>
            <option>h3</option>
          </select>
        </div>
        <div className={Style["container-button"]} id="button-bold">
          <div className={Style["button-bold"]}></div>
        </div>
        <div className={Style["container-button"]} id="button-italic">
          <div className={Style["button-italic"]}></div>
        </div>
        <div className={Style["container-button"]} id="button-list">
          <div className={Style["button-list"]}></div>
        </div>
        <div className={Style["container-button"]} id="button-listN">
          <div className={Style["button-listN"]}></div>
        </div>
        <div className={Style["container-button"]} id="button-blockquote">
          <div className={Style["button-blockquote"]}></div>
        </div>
        <div className={Style["container-button"]} id="button-code">
          <div className={Style["button-code"]}></div>
        </div>
        <div className={Style["container-button"]} id="button-divider" title="Divider">
          <div className={Style["button-divider"]}></div>
        </div>
        <div className={Style["container-button"]} id="button-link" title="Link">
          <div className={Style["button-link"]}></div>
        </div>
        <div className={Style["container-button"]} id="button-insert">
          <div className={Style["button-insert"]}></div>
        </div>
        <div className={Style["container-button"]}>
          <div className={Style["button-image"]}>
            <input type="file" id="button-image" style={{marginLeft:'-3px',height:'35px',opacity:"0",width:"40px"}}></input>
          </div>
        </div>
      </div>
      <div
        className={Style["container-html-editable"]}
        contentEditable="true"
        id="container-input-blog"
        translate="no"
        tabIndex={0}
        spellCheck="true"
        suppressContentEditableWarning={true}
        data-gramm="false"
      >
        <p style={{color: "rgba(0,0,0,0.9)", fontSize: "14px", lineHeight: "16px", marginBottom: '20px', marginTop: '20px'}} data-placeholder="Write here" id="child-position-0"></p>
      </div>
      {textModal !== "" && (
        <div className={Style["container-modals"]}>
          <div className={Style["container-distribution"]}>
            <div className={Style["container-header"]}>{textModal}</div>
            <div className={Style["container-input"]}>
              <Input
                style={{ height: "10px" }}
                autoFocus={true}
                onChange={(e:any) => setDataInputModal(e)}
              />
            </div>
            <div className={Style["container-buttons-modal"]}>
              <CustomButton
                text="cancel"
                size="sm"
                onClick={() => setTextModal("")}
              />
              <CustomButton
                text="ok"
                size="sm"
                style={{ marginLeft: "10px" }}
                onClick={() => {
                  if(textModal === "Add link"){
                    createLink();
                  }
                  if(textModal === "Insert video"){
                    createInsert(); 
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
      <div className={Style["container-modals-image"]} id="modal-container-image">
        <div className={Style["container-distribution"]}>
          <div className={Style["container-header"]}>
            <h2>Edit</h2>
            <svg style={{cursor:'pointer'}} onClick={() => cancelModalImage()} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="16" height="16" focusable="false">
              <path d="M14 3.41L9.41 8 14 12.59 12.59 14 8 9.41 3.41 14 2 12.59 6.59 8 2 3.41 3.41 2 8 6.59 12.59 2z"></path>
            </svg>
          </div>
          <div className={Style["container-input"]}>
            <h3>Add link</h3>
            <p>It will be possible to click on the image and it will lead to the link.</p>
            <input id="link-text-related"></input>
            <h3>Add alternative text</h3>
            <p>The text you add here is intended for visually impaired users only. It will not be displayed in the article.</p>
            <input id="alt-text-related"></input>
            <input style={{position:'absolute',opacity:"0",left:'1000px'}} id="code-text-related"></input>
            <img id="image-modal" alt="il-modal" />
            <div></div>
          </div>
          <div className={Style["container-buttons-modal"]}>
            <CustomButton
              text="cancel"
              size="sm"
              onClick={() => cancelModalImage()}
            />
            <CustomButton
              text="ok"
              size="sm"
              style={{ marginLeft: "10px" }}
              onClick={() => addChangesImage()}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputBlog;
