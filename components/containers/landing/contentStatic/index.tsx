import React, { useState, useEffect, useRef, useCallback, useContext } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { Navigation } from "swiper/modules";
import Link from "next/link"

import { Context } from '../../../../context';
import { Modal, notification } from "antd";
import { Layout } from '../../../';

import landing1 from "../../../../public/img/home1.svg";
import landing2 from "../../../../public/img/home2.svg";
import landing3 from "../../../../public/img/home3.svg";
import landing4 from "../../../../public/img/home4.svg";
import landing11 from "../../../../public/img/webook.jpg";
import landing22 from "../../../../public/img/wevideos.jpg";
import landing33 from "../../../../public/img/weevents.jpg";
import landing44 from "../../../../public/img/wequotes.jpg";

import LoginModal from "../../../antdComponents/LoginModal";

// import { CustomButton } from "../../../../components";

// import { STRIPE_PRICES } from "../../../../enum";

import Style from "../index.module.css";

const ContentStatic = ({parrafHomeP}) => {
  const selectDiv = useRef(null);
  const firstSelect = useRef(null);
  const secondSelect = useRef(null);
  const fistContainer = useRef(null);
  const secondContainer = useRef(null);
  const widthTab = useRef(null);
  let clock: any;
  let tabData: any = 0;

  const [openModal, setOpenModal] = useState(false)
  const [emailSuscription, setEmailSuscription] = useState('')
  const [text, setText] = useState([])
  const [bulP, setBulP] = useState(false)
  const [openModal2, setOpenModal2] = useState(false)
  const [text2, setText2] = useState([])
  const [text3, setText3] = useState([])
  const [modal, setModal] = useState(false)
  const [isLoginBul, setIsLoginBul] = useState(true)

  const { suscriptionSendingBlue, parraf, verifySuscribedUser } = useContext( Context );

  const { parrafFirstPicture, parrafSeconfPicture } = parraf

  const UserRegistered = () => localStorage.getItem('user_registered');

  const selectTabs = (e: any, index: any) => {
    clearTimeout(clock);
    tabData = index;
    if (e) {
      selectDiv.current.style.cssText = `left: ${e.target.offsetLeft}px; width: ${e.target.clientWidth}px; display: 'block'`;
      if (tabData === 0) {
        fistContainer.current.style.cssText = `transform: translateY(-40px); background: #FE5621;`;
        fistContainer.current.children[2].style.cssText = `background:white; color:black; transition: all ease-in-out 1s;`;
        secondContainer.current.style.cssText = `transform: translateY(20px); background: #222D52;`;
        secondContainer.current.children[4].style.cssText = `background:#FE5621; color:white; transition: all ease-in-out 1s;`;
      } else {
        fistContainer.current.style.cssText = `transform: translateY(20px); background: #222D52;`;
        fistContainer.current.children[2].style.cssText = `background:#FE5621; color:white; transition: all ease-in-out 1s;`;
        secondContainer.current.style.cssText = `transform: translateY(-40px); background: #FE5621;`;
        secondContainer.current.children[4].style.cssText = `background:white; color:black; transition: all ease-in-out 1s;`;
      }
    }
    clock = setTimeout(() => {
      changeCase(false);
    }, 500);
  };

  useEffect(() => {
    if(parrafHomeP.id){
      setText(JSON.parse(parrafHomeP.text))
    }
  },[parrafHomeP]) 

  useEffect(() => {
    if(parrafFirstPicture.id){
      setText2(JSON.parse(parrafFirstPicture.text))
    }
  },[parrafFirstPicture]) 

  useEffect(() => {
    if(parrafSeconfPicture.id){
      setText3(JSON.parse(parrafSeconfPicture.text))
    }
  },[parrafSeconfPicture]) 

  const changeCase = useCallback((bul: boolean) => {
    clearTimeout(clock);
    if (firstSelect && secondSelect && bul && selectDiv) {
      tabData = tabData === 0 ? 1 : 0;

      if (selectDiv.current) {
        selectDiv.current.style.cssText =
          tabData === 0
            ? `left: ${secondSelect?.current?.offsetLeft}px; width: ${secondSelect?.current?.clientWidth}px; display: 'block'`
            : `left: ${firstSelect?.current?.offsetLeft}px; width: ${firstSelect?.current?.clientWidth}px; display: 'block'`;
      }

      if (fistContainer.current && secondContainer.current) {
        if (tabData !== 0) {
          fistContainer.current.style.cssText = `transform: translateY(-30px); background: #FE5621;`;
          fistContainer.current.children[2].style.cssText = `background:white; color:black; transition: all ease-in-out 1s;`;
          secondContainer.current.style.cssText = `transform: translateY(10px); background: #222D52;`;
          secondContainer.current.children[4].style.cssText = `background:#FE5621; color:white; transition: all ease-in-out 1s;`;
        } else {
          fistContainer.current.style.cssText = `transform: translateY(10px); background: #222D52;`;
          fistContainer.current.children[2].style.cssText = `background:#FE5621; color:white; transition: all ease-in-out 1s;`;
          secondContainer.current.style.cssText = `transform: translateY(-30px); background: #FE5621;`;
          secondContainer.current.children[4].style.cssText = `background:white; color:black; transition: all ease-in-out 1s;`;
        }
      }

      clock = setTimeout(() => {
        changeCase(true);
      }, 2000);
    }

    if (!bul) {
      clock = setTimeout(() => {
        changeCase(true);
      }, 500);
    }
  },[tabData,clock]);

  useEffect(() => {
    changeCase(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('We Are Powering The Future Of HR | Hacking HR Lab')}&imageUrl=${encodeURIComponent(text['imagepreviuw'])}&width=${encodeURIComponent(1600)}`

  return (
    <>
      <h1 className="h1-hidden" style={{opacity: '0', position: 'absolute' }} >Join The Hacking HR Global Community</h1>
      <div className={Style["container-first-segment"]}>
        <div className={Style["container-left-first-segment"]}>
          <div>
            <h2 id={`${text[1]?.slice(0,20)}1`}>{text[1]}</h2>
            <h2 id={`${text[2]?.slice(0,20)}2`}>{text[2]}</h2>
            <div className={Style["line"]}></div>
          </div>
          <div>
            <p id={`${text[3]?.slice(0,20)}3`}>{text[3]}</p>
            <div className={Style["container-community-information"]}>
              <div className={Style["container-community-information-card"]}>
                <p className={Style["text-card-mount"]}>
                  <span id={`${text[4]?.slice(0,20)}4`}>{text[4]}</span>
                </p>
                <p className={Style["text-card-description"]} id={`${text[7]?.slice(0,20)}7`}>{text[7]}</p>
              </div>
              <div className={Style["container-community-information-card"]}>
                <p className={Style["text-card-mount"]} id={`${text[5]?.slice(0,20)}5`} >
                  <span>+</span>{text[5]}
                </p>
                <p className={Style["text-card-description"]} id={`${text[8]?.slice(0,20)}8`} style={{maxWidth:'100px'}}>{text[8]}</p>
              </div>
              <div className={Style["container-community-information-card"]}>
                <p className={Style["text-card-mount"]} id={`${text[6]?.slice(0,20)}6`}>
                  <span>+</span>{text[6]}
                </p>
                <p className={Style["text-card-description"]} id={`${text[9]?.slice(0,20)}9`}>{text[9]}</p>
              </div>
            </div>
          </div>
        </div>
        <div className={Style["container-left-second-segment"]}>
          <div className={Style["container-quit-center"]}>
            <div className={Style["container-text-tranding"]}>
              <p id={`${text[10]?.slice(0,20)}10`}>{text[10]}</p>
              <div></div>
            </div>
          </div>
          <div className={Style["container-images-second-segment"]}>
            <Link legacyBehavior href={text2['topleft'] ? text2['topleft'] : ''} passHref><div style={{ cursor:'pointer'}}><Image style={{transform:'scale(1.01)'}} fill={true} objectFit="cover" src={landing1} alt={text2['alttopleft'] ? text2['alttopleft'] : ''} /></div></Link>
            <Link legacyBehavior href={text2['bottomleft'] ? text2['bottomleft'] : ''} passHref><div style={{ cursor:'pointer'}}><Image style={{transform:'scale(1.01)'}} fill={true} objectFit="cover" src={landing2} alt={text2['altbottomleft'] ? text2['altbottomleft'] : ''} /></div></Link>
            <Link legacyBehavior href={text2['topright'] ? text2['topright'] : ''} passHref><div style={{ cursor:'pointer'}}><Image style={{transform:'scale(1.01)'}} fill={true} objectFit="cover" src={landing3} alt={text2['alttopright'] ? text2['alttopright'] : ''} /></div></Link>
            <Link legacyBehavior href={text2['bottomright'] ? text2['bottomright'] : ''} passHref><div style={{ cursor:'pointer'}}><Image style={{transform:'scale(1.01)'}} fill={true} objectFit="cover" src={landing4} alt={text2['altbottomright'] ? text2['altbottomright'] : ''} /></div></Link>
          </div>
        </div>
      </div>
      <div className={Style["container-second-segment"]}>
        <div className={Style["container-second-segment-text"]}>
          <div>
            <h2 id={`${text[11]?.slice(0,20)}11`}>{text[11]}</h2>
            <div></div>
          </div>
          <p id={`${text[12]?.slice(0,20)}12`}>{text[12]}</p>
        </div>
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={50}
          effect="coverflow"
          grabCursor={true}
          loop={true}
          slidesPerView={"auto"}
          style={{ width: "100%", overflow: "hidden", paddingBottom: "20px" }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 4,
            slideShadows: false,
          }}
        >
          <SwiperSlide className={Style["card-swiper"]}>
            <div className={Style["card-swiper-inter"]}>
              <Link legacyBehavior href={text3['blogs'] ? text3['blogs'] : ''} style={{cursor:'pointer'}} passHref><Image fill={true} objectFit="cover" src={landing11} alt={text3['altblogs'] ? text3['altblogs'] : ''} style={{borderRadius:'30px'}} /></Link>
              <p className={Style["p-swiper"]}>BLOGS</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className={Style["card-swiper"]}>
            <div className={Style["card-swiper-inter"]}>
              <Link legacyBehavior href={text3['videos'] ? text3['videos'] : ''} style={{cursor:'pointer'}} passHref><Image fill={true} objectFit="cover" src={landing22} alt={text3['altvideos'] ? text3['altvideos'] : ''} style={{borderRadius:'30px'}} /></Link>
              <p className={Style["p-swiper"]}>VIDEOS</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className={Style["card-swiper"]}>
            <div className={Style["card-swiper-inter"]}>
              <Link legacyBehavior href={text3['events'] ? text3['events'] : ''} style={{cursor:'pointer'}} passHref><Image fill={true} objectFit="cover" src={landing33} alt={text3['altevents'] ? text3['altevents'] : ''} style={{borderRadius:'30px'}} /></Link>
              <p className={Style["p-swiper"]}>EVENTS</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className={Style["card-swiper"]}>
            <div className={Style["card-swiper-inter"]}>
              <Link legacyBehavior href={text3['quotes'] ? text3['quotes'] : ''} style={{cursor:'pointer'}} passHref><Image fill={true} objectFit="cover" src={landing44} alt={text3['altquotes'] ? text3['altquotes'] : ''} style={{borderRadius:'30px'}} /></Link>
              <p className={Style["p-swiper"]}>QUOTES</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className={Style["card-swiper"]}>
            <div className={Style["card-swiper-inter"]}>
            <Link legacyBehavior href={text3['blogs'] ? text3['blogs'] : ''} style={{cursor:'pointer'}} passHref><Image fill={true} objectFit="cover" src={landing11} alt={text3['altblogs'] ? text3['altblogs'] : ''} style={{borderRadius:'30px'}} /></Link>
              <p className={Style["p-swiper"]}>BLOGS</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className={Style["card-swiper"]}>
            <div className={Style["card-swiper-inter"]}>
            <Link legacyBehavior href={text3['videos'] ? text3['videos'] : ''} style={{cursor:'pointer'}} passHref><Image fill={true} objectFit="cover" src={landing22} alt={text3['altvideos'] ? text3['altvideos'] : ''} style={{borderRadius:'30px'}} /></Link>
              <p className={Style["p-swiper"]}>VIDEOS</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className={Style["card-swiper"]}>
            <div className={Style["card-swiper-inter"]}>
            <Link legacyBehavior href={text3['events'] ? text3['events'] : ''} style={{cursor:'pointer'}} passHref><Image fill={true} objectFit="cover" src={landing33} alt={text3['altevents'] ? text3['altevents'] : ''} style={{borderRadius:'30px'}} /></Link>
              <p className={Style["p-swiper"]}>EVENTS</p>
            </div>
          </SwiperSlide>
          <SwiperSlide className={Style["card-swiper"]}>
            <div className={Style["card-swiper-inter"]}>
            <Link legacyBehavior href={text3['quotes'] ? text3['quotes'] : ''} style={{cursor:'pointer'}} passHref><Image fill={true} objectFit="cover" src={landing44} alt={text3['altquotes'] ? text3['altquotes'] : ''} style={{borderRadius:'30px'}} /></Link>
              <p className={Style["p-swiper"]}>QUOTES</p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      <div className={Style["container-third-segment"]}>
        <div className={Style["container-third-segment-text"]}>
          <div className={Style["container-third-segment-text-distribution"]}>
            <h2 id={`${text[13]?.slice(0,20)}13`}>{text[13]} <span id={`${text[14]?.slice(0,20)}14`}>{text[14]}</span> {text[15]}</h2>
            <div></div>
          </div>
          <div className={Style["line-h1-design"]}></div>
          <p id={`${text[16]?.slice(0,20)}16`}>{text[16]}</p>
        </div>
        <div className={Style["container-information-third-segment"]}>
          <div className={Style["card-third-segment"]}>
            <div className={Style["style-number"]}>
              <div className={Style["style-number-t"]}>1</div>
              <div className={Style["line-third-h"]}></div>
            </div>
            <div className={Style["icon-home-third"]}></div>
            <div className={Style["container-text-card-third"]}>
              <h3 id={`${text[17]?.slice(0,20)}17`}>{text[17]}</h3>
              <p id={`${text[18]?.slice(0,20)}18`}>{text[18]}</p>
            </div>
          </div>
          <div className={Style["card-third-segment"]}>
            <div className={Style["style-number"]}>
              <div className={Style["style-number-t"]}>2</div>
              <div className={Style["line-third-h"]}></div>
            </div>
            <div className={Style["icon-home-third"]}></div>
            <div className={Style["container-text-card-third"]}>
              <h3 id={`${text[19]?.slice(0,20)}19`}>{text[19]}</h3>
              <p id={`${text[20]?.slice(0,20)}20`}>{text[20]}</p>
            </div>
          </div>
          <div className={Style["card-third-segment"]}>
            <div className={Style["style-number"]}>
              <div className={Style["style-number-t"]}>3</div>
            </div>
            <div className={Style["icon-home-third"]}></div>
            <div className={Style["container-text-card-third"]}>
              <h3 id={`${text[21]?.slice(0,20)}21`}>{text[21]}</h3>
              <p id={`${text[22]?.slice(0,20)}22`}>{text[22]}</p>
            </div>
          </div>
        </div>
      </div>
      <div className={Style["container-fourth-segment"]}>
        <div className={Style["container-fourth-segment1"]}>
          <h2 id={`${text[23]?.slice(0,20)}23`}>{text[23]}</h2>
          <div className={Style["container-text-fourth-1"]}>
            <h2 id={`${text[24]?.slice(0,20)}24`}>{text[24]}y</h2>
            <div></div>
          </div>
          <p className={Style["p-fourth-container"]} id={`${text[25]?.slice(0,20)}25`}>{text[25]}</p>
          <div className={Style["tabs-home"]} ref={widthTab}>
            <div className={Style["calc-with-tabs"]}>
              <p
                ref={firstSelect}
                className={tabData === 0 ? Style["select"] : ""}
                onClick={(e) => {
                  selectTabs(e, 0);
                }}
                id={`${text[26]?.slice(0,20)}26`}>{text[26]}</p>
              <p
                ref={secondSelect}
                className={tabData === 1 ? Style["select"] : ""}
                onClick={(e) => {
                  selectTabs(e, 1);
                }}
                id={`${text[27]?.slice(0,20)}27`}>{text[27]}</p>
            </div>
            <div
              className={Style["box-select"]}
              ref={selectDiv}
              style={{ left: "5px", width: "160px", display: "block" }}
            ></div>
          </div>
          <div className={Style["programssvghome"]}></div>
        </div>
        <div className={Style["container-fourth-segment2"]} ref={fistContainer}>
          <h2 id={`${text[28]?.slice(0,20)}28`}>{text[28]}</h2>
          <p id={`${text[29]?.slice(0,20)}29`}>{text[29]}</p>
          <div onClick={() => {const value = UserRegistered(); setModal(true); setIsLoginBul(value !== null && value === 'true')}} id={`${text[30]?.slice(0,20)}30`}>{text[30]}</div>
        </div>
        <div className={Style["container-fourth-segment3"]} style={{height:'650px'}} ref={secondContainer}>
          <div className={Style["container-detail-segment3"]}></div>
          <h2 id={`${text[31]?.slice(0,20)}31`}>{text[31]}</h2>
          <p id={`${text[32]?.slice(0,20)}32`}>{text[32]}</p>
          <div className={Style["container-li-distribution"]}>
            <div className={Style["li-distribution"]}>
              <div></div>
              <p id={`${text[33]?.slice(0,20)}33`}>{text[33]}</p>
            </div>
            <div className={Style["li-distribution"]}>
              <div></div>
              <p id={`${text[34]?.slice(0,20)}34`}>{text[34]}</p>
            </div>
            <div className={Style["li-distribution"]}>
              <div></div>
              <p id={`${text[35]?.slice(0,20)}35`}>{text[35]}</p>
            </div>
            <div className={Style["li-distribution"]}>
              <div></div>
              <p id={`${text[36]?.slice(0,20)}36`}>{text[36]}</p>
            </div>
          </div>
          <div className={Style["button-segment3"]} onClick={() => {const value = UserRegistered(); setModal(true); setIsLoginBul(value !== null && value === 'true')}} id={`${text[37]?.slice(0,20)}37`}>{text[37]}</div>
        </div>
      </div>
      <div className={Style["container-five-segment"]}>
        <div className={Style["container-image-five"]}></div>
        <div className={Style["container-content-five"]}>
          <div className={Style["container-text-five"]}>
            <h2  id={`${text[38]?.slice(0,20)}38`}>{text[38]}</h2>
            <div></div>
          </div>
          <p className={Style["parraf-five"]}  id={`${text[39]?.slice(0,20)}39`}>{text[39]}</p>
          <div className={Style["container-list-five"]}>
            <div className={Style["list-five"]}>
              <div></div>
              <h3  id={`${text[40]?.slice(0,20)}40`}>{text[40]}</h3>
            </div>
            <p  id={`${text[41]?.slice(0,20)}41`}>{text[41]}</p>
            <div className={Style["list-five"]}>
              <div></div>
              <h3 id={`${text[42]?.slice(0,20)}42`}>{text[42]}</h3>
            </div>
            <p id={`${text[43]?.slice(0,20)}43`}>{text[43]}</p>
            <div className={Style["list-five"]}>
              <div></div>
              <h3 id={`${text[44]?.slice(0,20)}44`}>{text[44]}</h3>
            </div>
            <p id={`${text[45]?.slice(0,20)}45`}>{text[45]}</p>
          </div>
          <div className={Style["container-button-five"]}>
            <div className={Style["button-five"]} onClick={() => {const value = UserRegistered(); setModal(true); setIsLoginBul(value !== null && value === 'true')}} id={`${text[46]?.slice(0,20)}46`}>{text[46]}</div>
          </div>
        </div>
      </div>
      <div className={Style["container-six-segment"]}>
        <h2 id={`${text[48]?.slice(0,20)}48`}>
          <span id={`${text[47]?.slice(0,20)}47`}>{text[47]}</span> {text[48]}
        </h2>
        <h2  id={`${text[49]?.slice(0,20)}49`}>{text[49]}</h2>
        <div className={Style["line-six-title"]}></div>
        <p  id={`${text[50]?.slice(0,20)}50`}>{text[50]}</p>
        <div className={Style["container-form-six"]}>
          <div className={Style["inputpersonalice6"]}>
            <div></div>
            <input id={`${text[51]?.slice(0,20)}51`} placeholder={text[51]} onChange={(e) => setEmailSuscription(e.target.value)} value={emailSuscription}></input>
            <p style={bulP ?
              {opacity:'1', color:"#e61e47", fontSize:'16px', fontWeight:'400', marginLeft:'20px', transition:'all 0.5s ease-in-out'} :
              {opacity:'0', color:"#e61e47", fontSize:'16px', fontWeight:'400', marginLeft:'20px', transition:'all 0.5s ease-in-out'}
            }>Email is required</p>
          </div>
          <div id={`${text[52]?.slice(0,20)}52`} className={Style["button-six-seg"]} onClick={() => {
            if(emailSuscription !== ''){
              verifySuscribedUser({email:emailSuscription, callback: (data) => {
                if(data === 'loss'){
                  notification.error({
                    message: "Something went wrong.",
                  });
                }else{
                  if(!data){
                    setOpenModal2(true)
                  }else{
                    suscriptionSendingBlue({email:emailSuscription,callback:() => {
                      setOpenModal(true)
                      setEmailSuscription('')
                    }})
                  }
                }
              }})
            }else{
              setBulP(true)
              setTimeout(() => {
                setBulP(false)
              }, 1500);
            }
          }}>{text[52]}</div>
        </div>
      </div>
      <Modal
        width={"480px"}
        footer={null}
        open={openModal}
        onCancel={() => setOpenModal(false)}
      >
        <div style={{width:'100%',height:'auto',display:'flex',justifyContent:'center',alignItems:'center',padding:'20px',flexDirection:'column'}}>
          <h2 style={{textAlign:'center',marginBottom:'15px'}}>🎉 Thanks for subscribing!</h2>
          <div style={{width:'150px',height:'4px',background:"#F75B27",borderRadius:'2px'}}></div>
          <p style={{marginTop:'15px',fontWeight:'bold',marginBottom:'45px'}}>Expect amazing learning content from Hacking HR!</p>
        </div>
      </Modal>
      <Modal
        width={"480px"}
        footer={null}
        open={openModal2}
        onCancel={() => setOpenModal2(false)}
      >
        <div style={{width:'100%',height:'auto',display:'flex',justifyContent:'center',alignItems:'center',padding:'20px',flexDirection:'column'}}>
          <h2 style={{textAlign:'center',marginBottom:'15px'}}>🎉 You are already subscribed to our newsletter!</h2>
          <div style={{width:'150px',height:'4px',background:"#F75B27",borderRadius:'2px'}}></div>
          <p style={{marginTop:'15px',fontWeight:'bold',marginBottom:'45px'}}>Thanks for being awesome!</p>
        </div>
      </Modal>
      <LoginModal openModal={modal} closeModal={setModal} isLoginBul={isLoginBul} />
    </>
  );
};

export default ContentStatic;
