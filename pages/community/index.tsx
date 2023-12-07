import React, {useState, useContext, useEffect} from "react";
import Style from "./index.module.css";
import Image from "next/image";

import { Modal } from "antd";

import { Layout, CouncilMembers } from "../../components";
import { notification } from "antd";
import { Context } from '../../context';
import { GetStaticProps, NextPage } from "next";

import community1 from "../../public/img/imagencommunity-1.jpeg";
import community2 from "../../public/img/imagencommunity-2.jpeg";
import community3 from "../../public/img/imagencommunity-3.jpg";

import {LoginModal} from "../../components";
import { getOneParrafEndPoint, getCouncilMembersFromAPI } from "../../api";
import { CASE_PARRAF } from "../../enum";

const Community: NextPage<any> = ({parrafCommunity,councilProps}) => {
  const [openModal, setOpenModal] = useState(false)
  const [openModal2, setOpenModal2] = useState(false)
  const [emailSuscription, setEmailSuscription] = useState('')
  const [bulP, setBulP] = useState(false)
  const [modal, setModal] = useState(false)
  const [isLoginBul, setIsLoginBul] = useState(true)
  const [text, setText] = useState([])

  const { suscriptionSendingBlue, parraf, verifySuscribedUser } = useContext( Context );
  // const { parrafCommunity } = parraf

  useEffect(() => {
    if(parrafCommunity.id){
      setText(JSON.parse(parrafCommunity.text))
    }
  },[parrafCommunity])

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('Human Resources Learning Programs And Community | Hacking HR Lab')}&imageUrl=${encodeURIComponent(JSON.parse(parrafCommunity.text)['imagepreviuw'])}&width=${encodeURIComponent(1600)}`

  const UserRegistered = () => localStorage.getItem('user_registered');

  return (
    <Layout title="Human Resources Learning Programs And Community | Hacking HR Lab" image={imageUrl} description={`${JSON.parse(parrafCommunity.text)['metaheader']}`} canonical={'https://hackinghrlab.io/community'}>
      <h1 className="h1-hidden" style={{opacity: '0', position: 'absolute' }} >Training Programs For HR Professionals</h1>
      <div className={Style["container-first-community"]} id="about">
        <div className={Style["container-h1-first-community"]}>
          <h2 id={`${text[1]?.slice(0,20)}1`}>{text[1]}</h2>
          <h2 id={`${text[2]?.slice(0,20)}2`}>{text[2]}</h2>
          <div className={Style["line"]}></div>
          <div className={Style["container-p-first-community"]} id={`${text[3]?.text?.slice(0,20)}3`} dangerouslySetInnerHTML={{ __html: text[3]?.text }}></div>
          <div style={{cursor:'pointer'}} className={Style["bottom"]} id={`${text[4]?.slice(0,20)}4`} onClick={() => {const value = UserRegistered(); setModal(true); setIsLoginBul(value !== null && value === 'true')}}>{text[4]}</div>
        </div>
        <div className={Style["container-img-first-community"]}>
          <div className={Style["image1community"]}>
            <Image fill={true} objectFit="cover" src={community2} alt={"community1"} />
          </div>
          <div className={Style["image2community"]}>
            <Image fill={true} objectFit="cover" src={community3} alt={"community2"} />
          </div>
          <div className={Style["image3community"]}>
            <Image fill={true} objectFit="cover" src={community1} alt={"community3"} />
          </div>
        </div>
      </div>
      <div className={Style["container-five-segment"]} id="howitworks">
        <div className={Style["container-image-five"]}></div>
        <div className={Style["container-content-five"]}>
          <div className={Style["container-text-five"]}>
            <h2 id={`${text[5]?.slice(0,20)}5`}>{text[5]}</h2>
            <div></div>
          </div>
          <p className={Style["parraf-five"]} id={`${text[6]?.slice(0,20)}6`}>{text[6]}</p>
          <div className={Style["container-list-five"]}>
            <div className={Style["list-five"]}>
              <div></div>
              <h3 id={`${text[7]?.slice(0,20)}7`}>{text[7]}</h3>
            </div>
            <p id={`${text[8]?.slice(0,20)}8`}>{text[8]}</p>
            <div className={Style["list-five"]}>
              <div></div>
              <h3 id={`${text[9]?.slice(0,20)}9`}>{text[9]}</h3>
            </div>
            <p id={`${text[10]?.slice(0,20)}10`}>{text[10]}</p>
            <div className={Style["list-five"]}>
              <div></div>
              <h3 id={`${text[11]?.slice(0,20)}11`}>{text[11]}</h3>
            </div>
            <p id={`${text[12]?.slice(0,20)}12`}>{text[12]}</p>
          </div>
          <div className={Style["container-button-five"]}>
            <div style={{cursor:'pointer'}} className={Style["button-five"]} onClick={() => {const value = UserRegistered(); setModal(true); setIsLoginBul( value !== null && value === 'true')}} id={`${text[13]?.slice(0,20)}13`}>{text[13]}</div>
          </div>
        </div>
      </div>
      <div className={Style["container-third-community"]} id="community">
        <div className={Style["container-third-community-text"]}>
          <div className={Style["container-third-community-text-distribution"]}>
            <h2 id={`${text[14]?.slice(0,20)}14`}>{text[14]} <span id={`${text[15]?.slice(0,20)}15`}>{text[15]}</span></h2>
            <div></div>
          </div>
          <div className={Style["line-h1-design"]}></div>
        </div>

        <div className={Style["container-main-community"]}>
          <div className={Style["main-community-item"]}>
            <div className={Style["content-grid-card-item-community"]}>
              <div className={Style["title-card-item-community"]}>
                <span id={`${text[16]?.slice(0,20)}16`}>{text[16]}</span>
              </div>
              <div className={Style["content-card-item-community"]} id={`${text[17]?.slice(0,20)}17`}>{text[17]}</div>
            </div>
            {/* <div className={Style["button-content-card-item-community"]} /> */}
          </div>
          <div className={Style["main-community-item"]}>
            <div className={Style["content-grid-card-item-community"]}>
              <div className={Style["title-card-item-community"]}>
                <span id={`${text[18]?.slice(0,20)}18`}>{text[18]}</span>
              </div>
              <div className={Style["content-card-item-community"]} id={`${text[20]?.slice(0,20)}20`}>
                <span id={`${text[19]?.slice(0,20)}19`}>{text[19]}</span> {text[20]}
              </div>
            </div>
            {/* <div className={Style["button-content-card-item-community"]} /> */}
          </div>
          <div className={Style["main-community-item"]}>
            <div className={Style["content-grid-card-item-community"]}>
              <div className={Style["title-card-item-community"]}>
                <span id={`${text[21]?.slice(0,20)}21`}>{text[21]}</span>
              </div>
              <div className={Style["content-card-item-community"]} id={`${text[22]?.slice(0,20)}22`}>{text[22]}</div>
            </div>
            {/* <div className={Style["button-content-card-item-community"]} /> */}
          </div>
          <div className={Style["main-community-item"]}>
            <div className={Style["content-grid-card-item-community"]}>
              <div className={Style["title-card-item-community"]}>
                <span id={`${text[23]?.slice(0,20)}23`}>{text[23]}</span>
              </div>
              <div className={Style["content-card-item-community"]} id={`${text[24]?.slice(0,20)}24`}>{text[24]}</div>
            </div>
            {/* <div className={Style["button-content-card-item-community"]} /> */}
          </div>
          <div className={Style["main-community-item"]}>
            <div className={Style["content-grid-card-item-community"]}>
              <div className={Style["title-card-item-community"]}>
                <span id={`${text[25]?.slice(0,20)}25`}>{text[25]}</span>
              </div>
              <div className={Style["content-card-item-community"]} id={`${text[26]?.slice(0,20)}26`}>{text[26]}</div>
            </div>
            {/* <div className={Style["button-content-card-item-community"]} /> */}
          </div>
        </div>

        {/* old code */}
        {/* <div className={Style["container-table-community"]}>
          <div className={Style["row-table-community"]}>
            <div className={Style["column1-community"]}>
              <span>HR Leaders, HR Practitioners, HR Experts, HRBPs, Insiders and HR Vendors</span>
            </div>
            <div className={Style["column2-community"]}>
              <span>Learning programs and Events:</span> design your own learning path by picking the HR topics and
              skills of your choice and have access to specific resources for upskilling and reskilling, and claim your
              HR credits after completing a milestone.
            </div>
          </div>
          <div className={Style["row-table-community"]}>
            <div className={Style["column1-community"]}>HR Leaders</div>
            <div className={Style["column2-community"]}>
              <span>Project X</span> is a cohort-based, skill-focused learning program designed to help you learn or
              improve your knowledge in the specific cohort-skills.
            </div>
          </div>
          <div className={Style["row-table-community"]}>
            <div className={Style["column1-community"]}>HRBPs Council</div>
            <div className={Style["column2-community"]}>
              <span>HR Business Partners Community</span>
            </div>
          </div>
          <div className={Style["row-table-community"]}>
            <div className={Style["column1-community"]}>Insiders</div>
            <div className={Style["column2-community"]}>
              A channel to share your content (videos, resources, events, podcasts) that we amplify in the Hacking HR
              LAB.
            </div>
          </div>
          <div className={Style["row-table-community"]}>
            <div className={Style["column1-community"]}>HR Vendors</div>
            <div className={Style["column2-community"]}>
              Opportunities to advertise your products, Matchmaking tools, Special sponsorships and partnerships.
            </div>
          </div>
        </div> */}
      </div>
      <div className={Style["container-council"]} id="council">
        <div className={Style["container-council-text"]}>
          <div className={Style["container-council-text-distribution"]}>
            <h2 id={`${text[27]?.slice(0,20)}27`}>{text[27]}</h2>
            <div></div>
          </div>
          <div className={Style["container-text-initial"]} id={`${text[28]?.text?.slice(0,20)}28`} dangerouslySetInnerHTML={{ __html: text[28]?.text }}></div>
          {/* <p id={`${text[28]?.slice(0,20)}28`}>{text[28]}</p> */}
        </div>
        <div className={Style["container-council-cards"]}>
          <CouncilMembers council={councilProps} />
        </div>
        <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
          <div className={Style["container-button-council"]}>
            <div style={{cursor:'pointer'}} className={Style["button-council"]} onClick={() => {const value = UserRegistered(); setModal(true); setIsLoginBul(value !== null && value === 'true')}}>JOIN EXPERTS COUNCIL</div>
          </div>
        </div>
      </div>
      <div className={Style["container-six-segment"]}>
        <h2 id={`${text[30]?.slice(0,20)}30`}>
          <span id={`${text[29]?.slice(0,20)}29`}>{text[29]}</span> {text[30]}
        </h2>
        <h2 id={`${text[31]?.slice(0,20)}31`}>{text[31]}</h2>
        <div className={Style["line-six-title"]}></div>
        <p id={`${text[32]?.slice(0,20)}32`}>{text[32]}</p>
        <div className={Style["container-form-six"]}>
          <div className={Style["inputpersonalice6"]}>
            <div></div>
            <input  id={`${text[33]?.slice(0,20)}33`} placeholder={text[33]} onChange={(e) => setEmailSuscription(e.target.value)} value={emailSuscription}></input>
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
          }} id={`${text[34]?.slice(0,20)}34`}>{text[34]}</div>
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

  const response:any = await getOneParrafEndPoint( CASE_PARRAF["/community"], true);
  const response2:any = await getCouncilMembersFromAPI(true);

  return {
    props: {
      parrafCommunity: response.data.parraf,
      councilProps: response2.data.councilMembers
    }
  };
};

export default Community;
