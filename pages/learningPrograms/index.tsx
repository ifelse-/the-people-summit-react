import React, { useState, useContext, useEffect } from "react";
import Style from "./index.module.css";


import { Context } from '../../context';
import { Modal, notification } from "antd";
import { Layout } from "../../components";

const LearningPrograms = () => {
  const [openModal, setOpenModal] = useState(false)
  const [openModal2, setOpenModal2] = useState(false)
  const [bulP, setBulP] = useState(false)
  const [text, setText] = useState([])
  const [emailSuscription, setEmailSuscription] = useState('')

  const { suscriptionSendingBlue, parraf, verifySuscribedUser } = useContext( Context );
  const { parrafLearningPrograms } = parraf

  useEffect(() => {
    if(parrafLearningPrograms.id){
      setText(JSON.parse(parrafLearningPrograms.text))
    }
  },[parrafLearningPrograms]) 

  return (
    <Layout title="Learning Programs | Hacking HR LAB">
      <div className={Style["container-first-learningPrograms"]} id="learning-programs">
        <div className={Style["container-title-learningPrograms"]}>
          <h1 id={`${text[1]?.slice(0,20)}1`}>{text[1]} <span id={`${text[2]?.slice(0,20)}2`}>{text[2]}</span></h1>
          <div className={Style["img-line"]}></div>
          <div className={Style["parraf-learningPrograms"]}>
            <p id={`${text[3]?.slice(0,20)}3`}>{text[3]}</p>
          </div>
          <div className={Style["icon-arrow-down"]}></div>
        </div>
      </div>

      <div className={Style["background"]}>
        <div className={Style["container-learningPrograms"]}>
          <div className={Style["card-learningPrograms"]}>
            <div className={Style["main-content"]}>
              <div className={Style["container-letter"]} id={`${text[4]?.slice(0,20)}4`}>{text[4]}</div>
              <h3 className={Style["title"]}  id={`${text[5]?.slice(0,20)}5`}>{text[5]}</h3>
              <p className={Style["parraf"]}  id={`${text[6]?.slice(0,20)}6`}>{text[6]}</p>
            </div>
            <div className={Style["container-btn-more"]}>
              <span>Learn more</span>
              <div></div>
            </div>
          </div>

          <div className={Style["card-learningPrograms"]}>
            <div className={Style["main-content"]}>
              <div className={Style["container-letter"]} id={`${text[7]?.slice(0,20)}7`}>{text[7]}</div>
              <h3 className={Style["title"]} id={`${text[8]?.slice(0,20)}8`}>{text[8]}</h3>
              <p className={Style["parraf"]}  id={`${text[9]?.slice(0,20)}9`}>{text[9]}</p>
            </div>
            <div className={Style["container-btn-more"]}>
              <span>Learn more</span>
              <div></div>
            </div>
          </div>

          <div className={Style["card-learningPrograms"]}>
            <div className={Style["main-content"]}>
              <div className={Style["container-letter"]} id={`${text[10]?.slice(0,20)}10`}>{text[10]}</div>
              <h3 className={Style["title"]} id={`${text[11]?.slice(0,20)}11`}>{text[11]}</h3>
              <p className={Style["parraf"]} id={`${text[12]?.slice(0,20)}12`}>{text[12]}</p>
            </div>
            <div className={Style["container-btn-more"]}>
              <span>Learn more</span>
              <div></div>
            </div>
          </div>

          <div className={Style["card-learningPrograms"]}>
            <div className={Style["main-content"]}>
              <div className={Style["container-letter"]} id={`${text[13]?.slice(0,20)}13`}>{text[13]}</div>
              <h3 className={Style["title"]} id={`${text[14]?.slice(0,20)}14`}>{text[14]}</h3>
              <p className={Style["parraf"]} id={`${text[15]?.slice(0,20)}15`}>{text[15]}</p>
            </div>
            <div className={Style["container-btn-more"]}>
              <span>Learn more</span>
              <div></div>
            </div>
          </div>

          <div className={Style["card-learningPrograms"]}>
            <div className={Style["main-content"]}>
              <div className={Style["container-letter"]} id={`${text[16]?.slice(0,20)}16`}>{text[16]}</div>
              <h3 className={Style["title"]} id={`${text[17]?.slice(0,20)}17`}>{text[17]}</h3>
              <p className={Style["parraf"]} id={`${text[18]?.slice(0,20)}18`}>{text[18]}</p>
            </div>
            <div className={Style["container-btn-more"]}>
              <span>Learn more</span>
              <div></div>
            </div>
          </div>

          <div className={Style["card-learningPrograms"]}>
            <div className={Style["main-content"]}>
              <div className={Style["container-letter"]} id={`${text[19]?.slice(0,20)}19`}>{text[19]}</div>
              <h3 className={Style["title"]} id={`${text[20]?.slice(0,20)}20`}>{text[20]}</h3>
              <p className={Style["parraf"]}  id={`${text[21]?.slice(0,20)}21`}>{text[21]}</p>
            </div>
            <div className={Style["container-btn-more"]}>
              <span>Learn more</span>
              <div></div>
            </div>
          </div>

          <div className={Style["card-learningPrograms"]}>
            <div className={Style["main-content"]}>
              <div className={Style["container-letter"]} id={`${text[22]?.slice(0,20)}22`}>{text[22]}</div>
              <h3 className={Style["title"]} id={`${text[23]?.slice(0,20)}23`}>{text[23]}</h3>
              <p className={Style["parraf"]} id={`${text[24]?.slice(0,20)}24`}>{text[24]}</p>
            </div>
            <div className={Style["container-btn-more"]}>
              <span>Learn more</span>
              <div></div>
            </div>
          </div>

          <div className={Style["card-learningPrograms"]}>
            <div className={Style["main-content"]}>
              <div className={Style["container-letter"]} id={`${text[25]?.slice(0,20)}25`}>{text[25]}</div>
              <h3 className={Style["title"]} id={`${text[26]?.slice(0,20)}26`}>{text[26]}</h3>
              <p className={Style["parraf"]} id={`${text[27]?.slice(0,20)}27`}>{text[27]}</p>
            </div>
            <div className={Style["container-btn-more"]}>
              <span>Learn more</span>
              <div></div>
            </div>
          </div>

          <div className={Style["card-learningPrograms"]}>
            <div className={Style["main-content"]}>
              <div className={Style["container-letter"]} id={`${text[28]?.slice(0,20)}28`}>{text[28]}</div>
              <h3 className={Style["title"]} id={`${text[29]?.slice(0,20)}29`}>{text[29]}</h3>
              <p className={Style["parraf"]} id={`${text[30]?.slice(0,20)}30`}>{text[30]}</p>
            </div>
            <div className={Style["container-btn-more"]}>
              <span>Learn more</span>
              <div></div>
            </div>
          </div>
        </div>
      </div>

      <div className={Style["container-third-learningPrograms"]}>
        <h1 id={`${text[32]?.slice(0,20)}32`}>
          <span id={`${text[31]?.slice(0,20)}31`}>{text[31]}</span> {text[32]}
        </h1>
        <h1 id={`${text[33]?.slice(0,20)}33`}>{text[33]}</h1>
        <div className={Style["line-six-title"]}></div>
        <p id={`${text[34]?.slice(0,20)}34`}>{text[34]}</p>
        <div className={Style["container-form-six"]}>
          <div className={Style["inputpersonalice6"]}>
            <div></div>
            <input id={`${text[35]?.slice(0,20)}35`} placeholder={text[35]} onChange={(e) => setEmailSuscription(e.target.value)} value={emailSuscription}></input>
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
          }} id={`${text[36]?.slice(0,20)}36`}>{text[36]}</div>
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
    </Layout>
  );
};

export default LearningPrograms;
