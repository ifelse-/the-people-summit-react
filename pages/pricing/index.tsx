import React, { useState, useContext, useEffect } from "react";
import Style from "./index.module.css";

import { GetStaticProps, NextPage } from "next";
import { Context } from '../../context';

import { Modal,notification } from "antd";
import { Layout } from "../../components";
import {LoginModal} from "../../components";
import { CASE_PARRAF } from "../../enum";
import { getOneParrafEndPoint } from "../../api";

const Pricing: NextPage<any> = ({parrafPricing}) => {
  const [openModal, setOpenModal] = useState(false)
  const [openModal2, setOpenModal2] = useState(false)
  const [bulP, setBulP] = useState(false)
  const [text, setText] = useState([])
  const [modal, setModal] = useState(false)
  const [isLoginBul, setIsLoginBul] = useState(true)
  const [emailSuscription, setEmailSuscription] = useState('')

  const { suscriptionSendingBlue, parraf, verifySuscribedUser } = useContext( Context );
  // const { parrafPricing } = parraf

  const UserRegistered = () => localStorage.getItem('user_registered');

  useEffect(() => {
    if(parrafPricing.id){
      setText(JSON.parse(parrafPricing.text))
    }
  },[parrafPricing])

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('Free Access To The Hacking HR Lab | Premium And Corporate Plans')}&imageUrl=${encodeURIComponent(JSON.parse(parrafPricing.text)['imagepreviuw'])}&width=${encodeURIComponent(1600)}`

  return (
    <Layout title="Free Access To The Hacking HR Lab | Premium And Corporate Plans" image={imageUrl} description={`${JSON.parse(parrafPricing.text)['metaheader']}`} canonical='https://hackinghrlab.io/pricing'>
      <h1 className="h1-hidden" style={{opacity: '0', position: 'absolute' }} >Free, Premium, And Corporate Plans</h1>
      <div className={Style["container-first-pricing"]} id="about">
        <div className={Style["container-h1-first-pricing"]}>
          <h2 id={`${text[1]?.slice(0,20)}1`}>{text[1]}</h2>
          <div className={Style["img-line"]}></div>
          {/* <div className={Style["container-p-first-contact"]}>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
              industry&lsquo;s standard dummy text ever since the 1500s.
            </p>
          </div> */}
        </div>
      </div>
      <div className={Style["container-second-pricing"]}>
        <div className={Style["container-pricing"]}>
          <div className={Style["subcontainer-pricing"]}>
            <div className={Style["container-h3-icon"]}>
              <h3 id={`${text[2]?.slice(0,20)}2`}>{text[2]}</h3> <div className={Style["subcontainer-pricing-icon"]}></div>
            </div>
            <p id={`${text[3]?.slice(0,20)}3`}>{text[3]}</p>
          </div>
          <div className={Style["subcontainer-1-pricing"]}>
            <div className={Style["subcontainer-1-cards"]}>
              <div className={Style["subcontainer-1-cards-main-content"]}>
                <h5 id={`${text[4]?.slice(0,20)}4`}>{text[4]}</h5>
                <h3 id={`${text[5]?.slice(0,20)}5`}>{text[5]}</h3>
                <p id={`${text[6]?.slice(0,20)}6`}>{text[6]}</p>
              </div>
              <div onClick={() => {const value = UserRegistered(); setModal(true); setIsLoginBul(value !== null && value === 'true')}} className={Style["subcontainer-1-cards-button"]}>
                {/* <Button>Get Started</Button> */}
                <p id={`${text[7]?.slice(0,20)}7`}>{text[7]}</p>
              </div>
            </div>

            <div className={Style["subcontainer-1-cards"]}>
              <div className={Style["container-arrow-img"]}></div>

              <div className={Style["subcontainer-1-cards-main-content"]}>
                <h5 id={`${text[8]?.slice(0,20)}8`}>{text[8]}</h5>
                <div>
                  <h3 id={`${text[9]?.slice(0,20)}9`}>{text[9]}</h3>
                  <span id={`${text[10]?.slice(0,20)}10`}>{text[10]}</span>
                </div>
                <ul>
                  <li id={`${text[11]?.slice(0,20)}11`}>{text[11]}</li>
                  <li id={`${text[12]?.slice(0,20)}12`}>{text[12]}</li>
                  <li id={`${text[13]?.slice(0,20)}13`}>{text[13]}</li>
                </ul>
              </div>
              <div onClick={() => {const value = UserRegistered(); setModal(true); setIsLoginBul(value !== null && value === 'true')}} className={Style["subcontainer-1-cards-button"]}>
                <p id={`${text[14]?.slice(0,20)}14`}>{text[14]}</p>
              </div>
            </div>

            <div className={Style["subcontainer-1-cards"]}>
              <div className={Style["container-figure-img"]}></div>
              <div className={Style["subcontainer-1-cards-main-content"]}>
                <h5 id={`${text[15]?.slice(0,20)}15`}>{text[15]}</h5>
                <div>
                  <h3 id={`${text[16]?.slice(0,20)}16`}>{text[16]}</h3>
                  <span className={Style["span-2"]} id={`${text[17]?.slice(0,20)}17`}>{text[17]}</span>
                </div>
                <ul>
                  <li id={`${text[18]?.slice(0,20)}18`}>{text[18]}</li>
                  <li id={`${text[19]?.slice(0,20)}19`}>{text[19]}</li>
                  <li id={`${text[20]?.slice(0,20)}20`}>{text[20]}</li>
                  <li id={`${text[21]?.slice(0,20)}21`}>{text[21]}</li>
                </ul>
              </div>
              <div onClick={() => {const value = UserRegistered(); setModal(true); setIsLoginBul(value !== null && value === 'true')}} className={Style["subcontainer-1-cards-button"]}>
                <p id={`${text[22]?.slice(0,20)}22`}>{text[22]}</p>
              </div>
            </div>
          </div>
        </div>
        {/* <div className={Style["effect-background"]}></div> */}
      </div>

      <div className={Style["container-third-pricing"]}>
        <h2 id={`${text[24]?.slice(0,20)}24`}>
          <span id={`${text[23]?.slice(0,20)}23`}>{text[23]}</span> {text[24]}
        </h2>
        <h2 id={`${text[25]?.slice(0,20)}25`}>{text[25]}</h2>
        <div className={Style["line-six-title"]}></div>
        <p id={`${text[26]?.slice(0,20)}26`}>{text[26]}</p>
        <div className={Style["container-form-six"]}>
          <div className={Style["inputpersonalice6"]}>
            <div></div>
            <input  id={`${text[27]?.slice(0,20)}27`}  placeholder={text[27]} onChange={(e) => setEmailSuscription(e.target.value)}></input>
            <p style={bulP ?
              {opacity:'1', color:"#e61e47", fontSize:'16px', fontWeight:'400', marginLeft:'20px', transition:'all 0.5s ease-in-out'} :
              {opacity:'0', color:"#e61e47", fontSize:'16px', fontWeight:'400', marginLeft:'20px', transition:'all 0.5s ease-in-out'}
            }>Email is required</p>
          </div>
          <div className={Style["button-six-seg"]} onClick={() => {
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
          }} id={`${text[28]?.slice(0,20)}28`}>{text[28]}</div>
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
    </Layout>
  );
};

export const getStaticProps: GetStaticProps = async () => {

  const response:any = await getOneParrafEndPoint( CASE_PARRAF["/pricing"], true);

  return {
    props: {
      parrafPricing: response.data.parraf
    }
  };
};

export default Pricing;
