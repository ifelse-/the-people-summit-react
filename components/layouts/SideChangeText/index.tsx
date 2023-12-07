import React, { useState, useContext, useEffect, useRef, use } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import axios from "axios";
import moment from "moment";
import { useRouter } from "next/router";
import { Input, List,Radio,notification,Checkbox } from "antd";

import { Context } from '../../../context';

import { CASE_PARRAF, INTERNAL_LINKS } from "../../../enum";
import { CustomButton, InputBlog } from "../../index";
import {ImageUpload} from "../../../components"
import Style from "./index.module.css";
import { NextPage } from 'next';

interface Props {
  children?: any,
}

type TabPosition = 'page' | 'header' | 'footer' | 'metaheader' | 'imagepreview' | 'firstPicture' | 'secondPicture' ;

const SideChangeText:NextPage<Props> = ({children}) => {
  const [textPage, setTextPage] = useState([])
  const [textFirstPicture, setTextFirstPicture] = useState<any>([])
  const [textSecondPicture, setTextSecondPicture] = useState<any>([])
  const [textHeader, setTextHeader] = useState([])
  const [textFooter, setTextFooter] = useState([])
  const [bulAutomatic, setBulAutomatic] = useState<any>('false')
  const [typeSpecific, setTypeSpecific] = useState('')
  const [value, setValue] = useState(1);
  const [mode, setMode] = useState<TabPosition>('page');
  const [textToEdit, setTextToEdit] = useState('')
  const [selectText,  setSelectText] = useState({})
  const [bulInputBlog, setBulInputBlog] = useState(false)
  const [funcBodyInput,setFuncBodyInput] = useState<any>({})
  const [textMetaDescriptions, setTextMetaDescriptions] = useState('')
  const [loadData, setLoadData] = useState(false)
  const [textImage, setTextImage] = useState('')
  const [bulCancelUpdate, setBulCancelUpdate] = useState(true)
  const [funcChange, setfuncChange] = useState<any>({})
  const [defaultText, setDefaultText] = useState({
    page:'',
    header:'',
    footer:'',
    firstPicture: '',
    secondPicture: '',
  })
  let router = useRouter()
  let clock:any = useRef(null)
  let clock2:any = useRef(null)
  let clock3:any = useRef(null)
  let clock4:any = useRef(null)
  let clock5:any = useRef(null)

  const { editParraf, getOneParraf, getImagesCarg, parraf, next,getAllEvent, setChangesParraf, blog, event, searchBlogPost } = useContext(Context)

  const { parrafHeader, parrafFooter, parrafFirstPicture, parrafSeconfPicture } = parraf
  const { allEvents } = event
  const { blogsPosts } = blog
  const { bulSideBar } = next

  const orderBlogPostConfirm = (blogs) => {

    let arrayOrderTime = blogs.sort((a, b) => {

      let aTime = moment(a.createdAt, "YYYYMMDDHHmm").format("YYYYMMDDHHmm")
      let bTime = moment(b.createdAt, "YYYYMMDDHHmm").format("YYYYMMDDHHmm")

      return Number(bTime) - Number(aTime)

    })

    return arrayOrderTime.filter((blogPost) => blogPost.status === "published" && blogPost.statusRequest === "accepted" && (blogPost.ChannelId === 84 || blogPost.ChannelId === '84'))
  }

  useEffect(() => {
    if(!allEvents[0]){
      getAllEvent()
    }
  },[allEvents])

  useEffect(() => {
    if(!blogsPosts[0]){
      searchBlogPost({ payload: { filters: {}, page: 1 } });
    }
  },[allEvents])

  useEffect(() => {
    if(clock2.current){
      clearTimeout(clock2.current)
    }
    clock2.current = setTimeout(() => {
      getOneParraf({type:CASE_PARRAF[router.pathname]})
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[router])

  useEffect(() => {
    if(clock4.current){
      clearTimeout(clock4.current)
    }
    clock4.current = setTimeout(() => {
      getOneParraf({type:'parrafFirstPicture'})
      getOneParraf({type:'parrafSeconfPicture'})
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])

  const updateText = () => {
    let typeD:any;
    if(mode === 'page' || mode === 'metaheader'){typeD = CASE_PARRAF[router.pathname]}
    if(mode === 'header'){typeD = 'parrafHeader'}
    if(mode === 'footer'){typeD = 'parrafFooter'}
    if(typeSpecific === 'parrafFirstPicture'){typeD = 'parrafFirstPicture'}
    if(typeSpecific === 'parrafSeconfPicture'){typeD = 'parrafSeconfPicture'}

    setLoadData(true)

    let data = (textImage.startsWith('data:image/') && textImage.includes('base64,')) ? {
      '1':  {data: textImage, type: "gzip"}
    } : {}

    getImagesCarg({data, callback: (e) => {
      setLoadData(false)
      let image = e[1] ? e[1].data : ''
      return editParraf({parraf:{...getTextChange(textToEdit,'',selectText[0],image)},callback: () => {
        notification.success({
          message: "Edit sucessfully",
          placement: 'topLeft'
        });
      },type: typeD})
    }})
  };

  const getTextChange = (text:string,typeC:string, selectC:string, imageCase:string) => {

    if(typeSpecific === 'parrafFirstPicture' || typeC === 'parrafFirstPicture'){
      let dataText = JSON.parse(parrafFirstPicture.text)
      dataText[selectC] = text
      return selectC ? {...parrafFirstPicture, text:JSON.stringify(dataText)} : parrafFirstPicture
    }
    if(typeSpecific === 'parrafSeconfPicture' || typeC === 'parrafSeconfPicture'){
      let dataText = JSON.parse(parrafSeconfPicture.text)
      dataText[selectC] = text
      return selectC ? {...parrafSeconfPicture, text:JSON.stringify(dataText)} : parrafSeconfPicture
    }
    if(mode === 'page'){
      let dataText = JSON.parse(parraf[CASE_PARRAF[router.pathname]].text)
      if(typeof dataText[selectText[0]] === 'object'){
        dataText[selectText[0]] = {text, type: 'inputText'}
        if(imageCase && imageCase !== ''){dataText['imagepreviuw'] =  imageCase}
      }else{
        dataText[selectText[0]] = text
        if(imageCase && imageCase !== ''){dataText['imagepreviuw'] =  imageCase}
      }
      return selectText[0] ? {...parraf[CASE_PARRAF[router.pathname]], text:JSON.stringify(dataText)} : parraf[CASE_PARRAF[router.pathname]]
    }
    if(mode === 'header'){
      let dataText = JSON.parse(parrafHeader.text)
      dataText[selectText[0]] = text
      return {...parrafHeader, text:JSON.stringify(dataText)}
    }
    if(mode === 'footer'){
      let dataText = JSON.parse(parrafFooter.text)
      dataText[selectText[0]] = text
      return {...parrafFooter, text:JSON.stringify(dataText)}
    }
    
    if(mode === 'metaheader'){
      let dataText = JSON.parse(parraf[CASE_PARRAF[router.pathname]].text)
      if(typeof dataText[selectText[0]] === 'object'){
        dataText[selectText[0]] = {text, type: 'inputText'}
        if(imageCase && imageCase !== ''){dataText['imagepreviuw'] =  imageCase}
      }else{
        dataText[selectText[0]] = text
        if(imageCase && imageCase !== ''){dataText['imagepreviuw'] =  imageCase}
      }
      return {...parraf[CASE_PARRAF[router.pathname]], text:JSON.stringify(dataText)}
    }
  }

  useEffect(() => {
    if(clock.current){clearTimeout(clock.current)}
    clock.current = setTimeout(() => {
      if(parraf[CASE_PARRAF[router.pathname]]){
        if(parraf[CASE_PARRAF[router.pathname]].text){
          let type = (mode === 'page' || mode === 'metaheader') ? CASE_PARRAF[router.pathname] : (mode === 'header') ? 'parrafHeader' : 'parrafFooter'
          type = (typeSpecific === '' ? type : typeSpecific)
          setChangesParraf({type, parraf: getTextChange(textToEdit,'',selectText[0],'')})  
        }
      }
    }, 100);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[textToEdit])

  useEffect(() => {
    if(parraf[CASE_PARRAF[router.pathname]]){
      if(parraf[CASE_PARRAF[router.pathname]].id){
        let objectText = Object.entries(JSON.parse(parraf[CASE_PARRAF[router.pathname]].text))
        setTextPage(objectText)
        setTextMetaDescriptions(JSON.parse(parraf[CASE_PARRAF[router.pathname]].text)['metaheader'] ? JSON.parse(parraf[CASE_PARRAF[router.pathname]].text)['metaheader'] : '' )
        setTextImage(JSON.parse(parraf[CASE_PARRAF[router.pathname]].text)['imagepreviuw'] ? JSON.parse(parraf[CASE_PARRAF[router.pathname]].text)['imagepreviuw'] : '' )
        setDefaultText({...defaultText,page: parraf[CASE_PARRAF[router.pathname]].text})
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[router.pathname,parraf])

  useEffect(() => {
    if(parrafHeader){
      if(parrafHeader.text){
        setTextHeader(Object.entries(JSON.parse(parrafHeader.text)))
        setDefaultText({...defaultText,header: parrafHeader.text})
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[parrafHeader])

  useEffect(() => {
    if(parrafFooter){
      if(parrafFooter.text){
        setTextFooter(Object.entries(JSON.parse(parrafFooter.text)))
        setDefaultText({...defaultText,footer: parrafFooter.text})
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[parrafFooter])

  useEffect(() => {
    if(parrafFirstPicture){
      if(parrafFirstPicture.text){
        setTextFirstPicture(Object.entries(JSON.parse(parrafFirstPicture.text)))
        setDefaultText({...defaultText,firstPicture: parrafFirstPicture.text})
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[parrafFirstPicture])

  useEffect(() => {
    if(parrafSeconfPicture){
      if(parrafSeconfPicture.text){
        setTextSecondPicture(Object.entries(JSON.parse(parrafSeconfPicture.text)).filter(e => e[0] !== 'automaticText'))
        setBulAutomatic(JSON.parse(parrafSeconfPicture.text).automaticText)
        setDefaultText({...defaultText,secondPicture: parrafSeconfPicture.text})
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[parrafSeconfPicture])

  useEffect(() => {
    setBulCancelUpdate(true)
  },[])

  useEffect(() => {
    if (clock3.current) {
      clearTimeout(clock3.current);
    }
    clock3.current = setTimeout(() => {
      if(funcChange !== undefined){
        if(typeof funcChange.data === "function" ){
          let responseD = funcChange.data()

          if(bulInputBlog === false){
            const containerWork = document.createElement("div");
            containerWork.innerHTML = textToEdit
            let ps = containerWork.querySelectorAll('p')
            if(ps.length > 0){
              setTextToEdit(JSON.parse(parraf[CASE_PARRAF[router.pathname]].text)[value])
            }
          }

          if(bulInputBlog === true){
            setTextToEdit(responseD.body)
          }
        }
      }
    }, 1500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[bulInputBlog,funcChange])

  const getBlogFirst = () => {
    return `${process.env.NEXT_PUBLIC_BASE_URL}${INTERNAL_LINKS.BLOGS_PAGUE}/${orderBlogPostConfirm(blogsPosts)[0].slug}`
  }

  const getEventOfTheMoment = () => {
    return allEvents[0] ? allEvents[0].slug ? `${process.env.NEXT_PUBLIC_BASE_URL}${INTERNAL_LINKS.BLOGS_PAGUE}/${allEvents[0].slug}` : `${process.env.NEXT_PUBLIC_BASE_URL}/${allEvents[0].id}` : ''
  }

  useEffect(() => {
    if(bulAutomatic === 'true' || bulAutomatic === true){
      let dataA = {
        'automaticText': 'true',
        'blogs': getBlogFirst(),
        'videos':'',
        'quotes':'',
        'events': getEventOfTheMoment(),
      }

      if(clock5.current){
        clearTimeout(clock5.current)
      }
      clock5.current = setTimeout(() => {
        if(!bulCancelUpdate){
          editParraf({parraf:{...parrafSeconfPicture,text:JSON.stringify(dataA)},callback: () => {
            notification.success({
              message: "Edit sucessfully",
              placement: 'topLeft'
            });
          },type: 'parrafSeconfPicture'})
        }
        setBulCancelUpdate(false)
        
      }, 500);
    }
  },[bulAutomatic])

  return (
    <div className={Style["container-pages"]}>
      <div className={!bulSideBar ? Style["container-drawer-open"] : Style["container-drawer"]}>
        <div className={Style["custom-space-drawer"]}>
          <Radio.Group onChange={(e) => {setMode(e.target.value); setValue(1)}} value={mode} style={{ marginBottom: 8 }}>
            <Radio.Button value="page">page</Radio.Button>
            <Radio.Button value="header">header</Radio.Button>
            <Radio.Button value="footer">footer</Radio.Button>
            <Radio.Button value="metaheader">metaHeaders</Radio.Button>
          </Radio.Group>
          <div className={Style["container-text-tab"]}>
            {mode === 'page' && ( <>
              {CASE_PARRAF[router.pathname] === 'parrafHome' && (<>
                <h3>Images Trending</h3>
                <Radio.Group onChange={(e) => {
                  setValue(e.target.value);

                  // setChangesParraf({
                  //   type:'parrafFirstPicture', 
                  //   parraf: getTextChange(textToEdit,'parrafFirstPicture',e.target.value)
                  // })  
                }} value={value}>
                  <List
                    style={{width:'100%'}}
                    itemLayout="horizontal"
                    dataSource={textFirstPicture}
                    renderItem={(item) => (
                      <List.Item style={{width:'100%'}}>
                        <div style={{width:'100%',height:'auto',display:'flex',flexDirection:'column'}}>
                          <h5>{item[0]}</h5>
                          <Radio value={item[0]} onChange={() => {
                            setSelectText(item)
                            setTextToEdit(item[1])
                            setTypeSpecific('parrafFirstPicture')
                          }}>{item[1]}</Radio>
                        </div>
                      </List.Item>
                    )}
                  />
                </Radio.Group>
              </>)}
              {CASE_PARRAF[router.pathname] === 'parrafHome' && (<div style={{display:'flex',flexDirection:'column'}}>
                <h3>Images Carousel</h3>
                <Checkbox checked={bulAutomatic === 'true' || bulAutomatic === true} onChange={(e) => {
                  editParraf({parraf:{...getTextChange(`${e.target.checked}`,'parrafSeconfPicture','automaticText','')},callback: () => {
                        notification.success({
                          message: "Edit sucessfully",
                          placement: 'topLeft'
                        });
                      },type: 'parrafSeconfPicture'})
                }}>Automatic System</Checkbox>
                <Radio.Group onChange={(e) => {
                  setValue(e.target.value);
                  // setChangesParraf({
                  //   type:'parrafSeconfPicture', 
                  //   parraf: getTextChange(textToEdit,'parrafSeconfPicture',e.target.value)
                  // })  
                }} value={value}>
                  <List
                    style={{width:'100%'}}
                    itemLayout="horizontal"
                    dataSource={textSecondPicture}
                    renderItem={(item) => (
                      <List.Item style={{width:'100%'}}>
                        <div style={{width:'100%',height:'auto',display:'flex',flexDirection:'column'}}>
                          <h5>{item[0]}</h5>
                          <Radio value={item[0]} onChange={() => {
                            setSelectText(item)
                            setTextToEdit(item[1])
                            setTypeSpecific('parrafSeconfPicture')
                          }}>{item[1]}</Radio>
                        </div>
                      </List.Item>
                    )}
                  />
                </Radio.Group>
              </div>)}
              <h3>Content Page</h3>
              <Radio.Group onChange={(e) => {
                setValue(e.target.value);
                if(typeof JSON.parse(parraf[CASE_PARRAF[router.pathname]].text)[e.target.value] === 'object'){
                  setBulInputBlog(true)
                }else{
                  setBulInputBlog(false)
                  funcBodyInput.reset()
                }

                setChangesParraf({
                  type:(e.target.value[0] !== undefined) ? e.target.value[0] : CASE_PARRAF[router.pathname], 
                  parraf: getTextChange(textToEdit,e.target.value[0],'','')
                })  
              }} value={value}>
                <List
                  style={{width:'100%'}}
                  itemLayout="horizontal"
                  dataSource={textPage}
                  renderItem={(item) => (
                    <List.Item style={{width:'100%'}}>
                      <Radio value={item[0]} onChange={() => {
                        let dataSelectText = (typeof item[1] === 'object') ? item[1].text : item[1]

                        router.push(`${router.pathname}#${dataSelectText?.slice(0,20)}${item[0]}`)
                        setSelectText(item)
                        setTextToEdit(dataSelectText)
                        setTypeSpecific('')
                        funcBodyInput.functionValueDefault(dataSelectText)
                        setTimeout(() => {
                          const scrollVerticalActual = window.scrollY || window.pageYOffset;
                          const alturaVentana = (window.innerHeight/2 + window.innerHeight/4);
                          const nuevaPosicionScroll = scrollVerticalActual - alturaVentana;
                          if(nuevaPosicionScroll >= 0){
                            window.scrollTo({
                              top: nuevaPosicionScroll,
                            });
                          }else{
                            window.scroll(0,0)
                          }
                        }, 100);
                      }}>{(typeof item[1] === 'object') ? <div dangerouslySetInnerHTML={{ __html: item[1].text }}></div> : item[1]}</Radio>
                    </List.Item>
                  )}
                />
              </Radio.Group>
            </>)}
            {mode === 'header' && (
              <Radio.Group onChange={(e) => {
                setValue(e.target.value);
                setBulInputBlog(false)
                funcBodyInput.reset()
                setTypeSpecific('')
                // setChangesParraf({
                //   type:'parrafHeader', 
                //   parraf: getTextChange(textToEdit,'','')
                // })   
              }} value={value}>
                <List
                  style={{width:'100%'}}
                  itemLayout="horizontal"
                  dataSource={textHeader}
                  renderItem={(item) => (
                    <List.Item style={{width:'100%'}}>
                      <Radio value={item[0]} onChange={() => {
                        setTextToEdit(item[1])
                        setSelectText(item)
                      }}>{item[1]}</Radio>
                    </List.Item>
                  )}
                />
              </Radio.Group>
            )}
            {mode === 'footer' && (
              <Radio.Group onChange={(e) => {
                setValue(e.target.value)
                setBulInputBlog(false)
                setTypeSpecific('')
                funcBodyInput.reset()
                // setChangesParraf({
                //   type:'parrafFooter', 
                //   parraf: getTextChange(textToEdit,'','')
                // }) 
              }} value={value}>
                <List
                  style={{width:'100%'}}
                  itemLayout="horizontal"
                  dataSource={textFooter}
                  renderItem={(item) => (
                    <List.Item style={{width:'100%'}}>
                      <Radio value={item[0]} onChange={() => {
                        router.push(`${router.pathname}#${item[1]?.slice(0,20)}${item[0]}`)
                        setTextToEdit(item[1])
                        setSelectText(item)
                        setTimeout(() => {
                          window.scrollTo({
                            top: 100000000000000000000000000000000000,
                          });
                        }, 10);
                      }}>{item[1]}</Radio>
                    </List.Item>
                  )}
                />
              </Radio.Group>
            )}
            {mode === 'metaheader' && (<>
              <Radio.Group onChange={(e) => {
                setValue(e.target.value); 
                setTypeSpecific('')
              }} value={value}>
                <List
                  style={{width:'100%'}}
                  itemLayout="horizontal"
                  dataSource={[['metaheader',textMetaDescriptions]]}
                  renderItem={(item:any,index) => (
                    <List.Item style={{width:'100%'}}>
                      <div style={{width:'100%',height:'auto',display:'flex',flexDirection:'column'}}>
                        <h1>{item[0]}</h1>
                        <Radio value={index} onChange={() => {
                          setSelectText(item)
                          setTextToEdit(item[1])
                        }}>{item[1]}</Radio>
                      </div>
                    </List.Item>
                  )}
                />
              </Radio.Group>
              <h1>Image Previuw</h1>
              <div>
                <ImageUpload  
                  type="blog-style" 
                  className="image-upload-2" 
                  aspect={755 / 305} 
                  onChange={(e) => setTextImage(e)}
                  value={textImage}
                />
              </div>
            </>)} 
          </div>
        </div>
        <div className={bulInputBlog ? Style["side-footer-in"] : Style["side-footer"]}>
          <div style={{display: 'flex',justifyContent:'center',alignItems:'center',flexDirection:'column'}}>
            <InputBlog style={bulInputBlog ? {opacity: 1,position:'relative'} : {opacity:0,position:'absolute'}} functionData={(e:any) => setFuncBodyInput(e)} onChange={(e:any) => setfuncChange(e)}/>
            <Input style={bulInputBlog ? {opacity: 0,position:'absolute'} : {opacity:1,position:'relative'}} value={textToEdit} onChange={(e:any) => setTextToEdit(e.target.value)} />
            <CustomButton
                className={Style["button-speaker"]}
                text="Update"
                size="sm2"
                loading={loadData}
                type="primary"
                style={{ padding: "5px", width: "180px", height: "40px", marginTop: "10px", borderRadius: "5px" }}
                onClick={() => updateText()}
              />
          </div>
        </div>
      </div>
      <div className={bulSideBar ? Style["container-content-close"] : Style["container-content"]} >
        {children}
      </div>
    </div>
  );
};

export default SideChangeText;