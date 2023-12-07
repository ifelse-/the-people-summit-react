import { useContext, useEffect, useState } from "react";
import cloneDeep from "lodash/cloneDeep";

import { Context } from '../../context';
import {notification, Modal} from "antd";
import {CustomButton} from "../../components"
import moment from "moment";

import {
  getEventPeriod,
  getEventDescription,
  convertToLocalTime,
} from "../../utils/format";

import { GetStaticProps, NextPage } from "next";
import Style from "./index.module.css";
import {CloseCircleFilled } from '@ant-design/icons'
import { Layout, EventCard } from "../../components";
import IconLogo from "../../public/img/logo-sidebar.svg";
import { getOneParrafEndPoint, getAllEvents } from "../../api";
import { CASE_PARRAF } from "../../enum";

const Events: NextPage<any> = ({parrafEvents,eventProps}) => {
  const [openModal, setOpenModal] = useState(false)
  const [emailSuscription, setEmailSuscription] = useState('')
  const [text, setText] = useState([])
  const [openModal2, setOpenModal2] = useState(false)
  const [bulP, setBulP] = useState(false)
  const [loading, setLoading] = useState(false)
  const [bulChange,setBulChange] = useState(false)
  const [allEvents, setAllEvents] = useState<any>([])
  const [allEventsUsersSketch, setAllEventsUsersSketch] = useState<any>([])

  const { event, attendToGlobalConference, suscriptionSendingBlue, getAllCouncilEvents, getAllEvent, addToMyEventList, removeFromMyEventList, verifySuscribedUser, userProfile } = useContext( Context );
  const { allEvents:eve, allEventsUsersSketch:ske} = event
  const { allEventsP, allEventsUsersSketchP } = eventProps

  useEffect(() => {
    setAllEvents(allEventsP)
  },[allEventsP])

  useEffect(() => {
    setAllEventsUsersSketch(allEventsUsersSketchP)
  },[allEventsUsersSketchP])

  useEffect(() => {
    if(bulChange){
      setAllEvents(eve)
    }
  },[eve])

  useEffect(() => {
    if(bulChange){
      setAllEventsUsersSketch(ske)
    }
  },[ske])

  useEffect(() => {
    if(parrafEvents.id){
      setText(JSON.parse(parrafEvents.text))
    }
  },[parrafEvents]) 

  
  const [bulModal, setBulModal] = useState(false);

  useEffect(() => {
    getAllCouncilEvents()
    getAllEvent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[userProfile])

  const addMyEvents = (event:any,callback= () => {}) => {
    setBulChange(true)
    event.imageEmail = "";
    const timezone = moment.tz.guess();
    let type = ''
    let callbackD:any = () => {}

    if (event.going) {
      type = "events"
      callbackD = (e:any, textCloseToRegister:any) => {
        if (textCloseToRegister === "closeToRegister") {
          notification.info({
            message: "Limited Registration",
            description: "Registration for this event is limited.",
          });
        } else {
          notification.success({
            message: "Event successfully added",
            description: "An email has been sent to you with more information.",
          });
        }

        verifySuscribedUser({email:userProfile?.email, callback: (data) => {
          if(data){
            setBulModal(true)
          }
        }});
        callback()
      }
      
      addToMyEventList({payload: {event, timezone, type, callback:callbackD}});

      if (event.isAnnualConference === 1) { attendToGlobalConference(); }
    } else {
      type = "events"
      callbackD = () => {
        callback()
      }

      removeFromMyEventList({payload: {event, type, callback:callbackD}});
      if (event?.isAnnualConference === 1) {
        attendToGlobalConference();
      }
    }
  };

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('Hacking HR | Events And Conferences For HR Professionals')}&imageUrl=${encodeURIComponent(JSON.parse(parrafEvents.text)['imagepreviuw'])}&width=${encodeURIComponent(1600)}`

  return (
    <Layout title="Hacking HR | Events And Conferences For HR Professionals" image={imageUrl} description={`${JSON.parse(parrafEvents.text)['metaheader']}`} canonical="https://hackinghrlab.io/events">
      <h1 className="h1-hidden" style={{opacity: '0', position: 'absolute' }} >HR for HR: Conferences And Events</h1>
      <div className={Style["container-first-events"]} id="events">
        <div className={Style["container-h1-first-events"]}>
          <h2 id={`${text[1]?.slice(0,20)}1`}>{text[1]} <span id={`${text[2]?.slice(0,20)}2`}>{text[2]}</span>
          </h2>
          <div className={Style["img-line"]}></div>
          <div className={Style["container-p-first-events"]}>
            <p id={`${text[3]?.slice(0,20)}3`}>{text[3]}</p>
          </div>
        </div>
      </div>
      <div className={Style["container-second-events"]}>
        <div className={Style["container-events"]}>
          {allEvents.map((e,index) => (
            <EventCard 
              event={{...e,usersData: allEventsUsersSketch[e.id]}} 
              onAttend={(bul:boolean,callback) => addMyEvents({...e, going: bul},callback)} 
              key={index}
            />
          ))}
        </div>
      </div>

      <div className={Style["container-third-events"]}>
        <h2 id={`${text[5]?.slice(0,20)}5`}>
          <span id={`${text[4]?.slice(0,20)}4`}>{text[4]}</span> {text[5]}
        </h2>
        <h2 id={`${text[6]?.slice(0,20)}6`}>{text[6]}</h2>
        <div className={Style["line-six-title"]}></div>
        <p id={`${text[7]?.slice(0,20)}7`}>{text[7]}</p>
        <div className={Style["container-form-six"]}>
          <div className={Style["inputpersonalice6"]}>
            <div></div>
            <input  id={`${text[8]?.slice(0,20)}8`} placeholder={text[8]} onChange={(e) => setEmailSuscription(e.target.value)} value={emailSuscription}></input>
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
          }} id={`${text[9]?.slice(0,20)}9`}>{text[9]}</div>
        </div>
      </div>
      <Modal
        className={Style["custom-modal"]}
        wrapClassName={Style["custom-modal-wrap"]}
        title={
          <div className={Style["custom-modal-title"]}>
            <h3>Thank you for registering to attend this event!</h3>
            <div className={Style["custom-modal-logo"]}>
              {/* <img src={IconLogo} alt="custom-logo" /> */}
            </div>
          </div>
        }
        centered
        onCancel={() => setBulModal(false)}
        open={bulModal}
        closable={true}
        footer={[]}
        width={"400px"}
        closeIcon={<CloseCircleFilled className={Style["custom-modal-close"]} />}
      >
        <p>
          Please keep in mind that you must be subscribed to our email list to
          get information (updates, links to connect, etc.) about the event. If
          you are not subscribed to our email list you will not receive further
          information about the event.
        </p>
        <div style={{display:'flex', width:'100%',height:'auto',flexDirection:'row',justifyContent:'center',alignItems:'center',marginTop:'20px'}}>
          <CustomButton
            key="Cancel"
            text="Cancel"
            type="third"
            size="xs"
            className="button-modal"
            style={{ padding: "0px 10px", marginLeft: "10px" }}
            onClick={() => {
              setBulModal(false);
            }}
          />
          <CustomButton
            key="Subscribe to email list"
            text="Subscribe to email list"
            type="primary"
            size="xs"
            loading={loading}
            className="button-modal"
            style={{ padding: "0px 10px", marginLeft: "10px" }}
            onClick={() => {
              setLoading(true)
              suscriptionSendingBlue({email: userProfile.email,callback:() => {
                setLoading(false)
                setBulModal(false);
                setOpenModal(true)
              }});
            }}
          />
        </div>
      </Modal>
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

export const getStaticProps: GetStaticProps = async () => {

  const response:any = await getOneParrafEndPoint( CASE_PARRAF["/events"], true);
  const response2:any = await getAllEvents(true)
  
  let events = response2.data.events.map((item) => {
    return {
      ...item,
      key: item.id,
      date: moment(item.startDate).utc().format("YYYY.MM.DD h:mm a"),
      date2: moment(item.endDate).utc().format("YYYY.MM.DD h:mm a"),
      period: getEventPeriod(
        item.startDate,
        item.endDate,
        item.timezone
      ),
      period2: `${convertToLocalTime(item?.startDate, item?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(item?.endDate, item?.timezone).format("MMMM DD, YYYY")}`,
      about: getEventDescription(item.description),
      status: item.status,
    }
  }).sort((a, b) => {
    return moment(a.startDate).isAfter(moment(b.startDate)) ? 1 : -1;
  })

  let users = response2.data.users

  return {
    props: {
      parrafEvents: response.data.parraf,
      eventProps: {
        allEventsP: cloneDeep(events), 
        allEventsUsersSketchP: users
      }
    }
  };
};

export default Events;
