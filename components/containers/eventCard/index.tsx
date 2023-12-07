import React, {useState,useEffect,useContext,useRef} from "react"
import Style from "./index.module.css"
import moment from "moment";
import Image from "next/image";
import {Avatar,Space,Dropdown,Modal} from "antd";
import { Context } from '../../../context';
import downloadDropdownOptions from "../downloadDropdownOptions";
import {getCheckoutSession} from "../../../api/module/stripe"
import { loadStripe } from "@stripe/stripe-js";

import { DownOutlined, CloseCircleFilled, CheckOutlined } from '@ant-design/icons'
import LoginModal from "../../antdComponents/LoginModal";
import IconLogo from "../../../public/img/logo-sidebar.svg";
import {
  convertToLocalTime,
} from "../../../utils/format";

import {CustomButton} from '../../index'
import Link from "next/link";
import { INTERNAL_LINKS } from "../../../enum";

const EventCard = ({event,onAttend}) => {

  const [selectCalendar,setSelectCalendar] = useState(false)
  const [heightCard, setHeightCard] = useState('0px')
  const [modal, setModal] = useState(false);
  const [bulPopup, setBulPopup] = useState('')
  const [stripe, setStripe] = useState(null)
  const [attendedBul, setAttendedBul] = useState(false);
  const [eventLoginBul, setEventLoginBul] = useState(undefined)
  const calendarContainer = useRef(null)

  const { userProfile, council } = useContext(Context)

  const { allCouncilEvents } = council

  const getEventStatus = (data) => {
    let userId = userProfile.id
    if(data.status){
      let res = data.status[userId];
  
      // const last = data.startAndEndTimes[data.startAndEndTimes?.length - 1];
    
      // if (res === "going") {
      //   res = moment().isBefore((last || {}).endTime) ? res : "past";
      // } else if (!res) {
      //   res = moment().isBefore((last || {}).endTime) ? "attend" : "";
      // }

      return res ? res : 'attend';
    }else{
      return data.status
    }
  };

  useEffect(() => {
    if(userProfile.id !== -1){
      let bul = getEventStatus(event)
      if(bul !== '' && bul !== ' '){
        setAttendedBul(bul === 'going') 
      }
      
    }
  },[userProfile])

  useEffect(() => {
    const instanceStripe = async () => {
      try{
        let stripeD = await loadStripe(process.env.NEXT_PUBLIC_APP_STRIPE_PK_KEY);
        setStripe(stripeD)
      }catch(er){
        console.log(er)
      }
    };

    instanceStripe();
  },[])

  const filterInvalidDates = (data) => {
    let newTime = data?.filter((time) => {
      return time !== null;
    });

    return newTime;
  };

  const functionOnClickCalendar = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const cardCalendar = calendarContainer.current
    setHeightCard(`${cardCalendar.clientHeight + 20}px`);
    setTimeout(() => {
      setSelectCalendar(!selectCalendar);
    }, 100);
  };

  const onAttendInter = async () => {

    if (userProfile.percentOfCompletion !== 100) {
      setBulPopup("You must complete your profile before registering for this event.")
      return 
    }

    if (event?.ticket === "premium") {
      if (userProfile && userProfile?.memberShip === "premium") {
        onAttend(true,() => {
          setHeight()
          setAttendedBul(true)
        });
      } else {
        setBulPopup("Upgrade to a PREMIUM Membership and get unlimited access to the LAB features")
        return 
      }
    } else if (event?.ticket === "fee") {
      const userTimezone = moment.tz.guess();

      try {
        const sessionData = await getCheckoutSession({
          prices: [{
              price_data: {
                currency: "usd",
                product_data: {
                  name: event.title,
                },
                unit_amount: `${event.ticketFee}00`,
              },
          },],
          isPaidEvent: true,
          event: { ...event, userTimezone },
          callback_url: window.location.href,
        });

        stripe.redirectToCheckout({sessionId: sessionData.data.id,})
      } catch (error) {
        console.log(error);
      }
    } else {
      onAttend(true, () => {
        setHeight()
        setAttendedBul(true)
      });
    }
  };

  const onCancelAttend = (e:any) => {
    e.preventDefault();
    e.stopPropagation();
    onAttend(false,() => {
      setHeight()
      setAttendedBul(false)
    });
  };

  const inspectBul = (bul:boolean) => {
    setHeight()
    if (!bul) {
      onAttendInter();
    } else {
      setBulPopup('This event is sold out.')
    }
  };

  let userTimezone = moment.tz.guess();

  const period2 = `${convertToLocalTime(
    event?.startDate,event?.timezone
  ).format("MMMM DD, YYYY")} - ${convertToLocalTime(
    event?.endDate,event?.timezone
  ).format("MMMM DD, YYYY")}`

  let newArrayUsers = event.users?.filter((item, index) => {
    return event.users.indexOf(item) === index;
  });

  const members = event.usersData ? [...event.usersData.slice(0, 3), { type: "finish" }].map(
    (u, index) => {
      if (u?.type === "finish" && newArrayUsers.length > 3) {
        return (
          <Avatar
            key={index}
            size={45}
            style={{fontSize: "1rem", position: "absolute", border: "4px solid white", boxSizing: "content-box", fontWeight: "bold", left: `${30 * index}px`, color: "black", zIndex: `${1 * index}`}}
          >
            +{newArrayUsers.length - 3}
          </Avatar>
        );
      } else {
        if (u?.type === "finish") {
          return (
            <div
              key={index}
              style={{ display: "none" }}
            ></div>
          );
        } else {
          return u?.img ? (
            <Avatar
              key={index}
              style={{ position: "absolute", left: `${30 * index}px`, boxSizing: "content-box", border: "4px solid white", zIndex: `${1 * index}` }}
              size={45}
              src={u?.img}
            />
          ) : (
            <Avatar
              key={index}
              size={45}
              style={{fontSize: "1rem",  position: "absolute", boxSizing: "content-box", fontWeight: "bold", border: "4px solid white", left: `${30 * index}px`, zIndex: `${1 * index}`}}
            >
              {u?.abbrName}
            </Avatar>
          );
        }
      }
    }
  ) : (<div></div>)

  const functionFilterEventCouncil = () => {
    if (
      event?.relationEventCouncil !== -1 ||
      event?.relationEventCouncil
    ) {
      const _event = allCouncilEvents?.find(
        (eve:any) => eve?.id === Number(event?.relationEventCouncil)
      );
      return _event;
    }
    return "";
  };

  const setHeight = () => {
    setTimeout(() => {
      const cardCalendar = calendarContainer.current
      if(cardCalendar){
        setHeightCard(`${cardCalendar?.clientHeight + 20}px`);
      }
    }, 200);
  }

  useEffect(() => {
    if(userProfile.id !== -1 && eventLoginBul !== undefined){
      inspectBul(eventLoginBul)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[userProfile])
  

  return (<>
    <Link href={event?.slug ? `${INTERNAL_LINKS.EVENTS}/${event.slug}` : `${event.id}`} style={{width:'100%', color:'black'}} passHref>
      <div className={Style["card-event"]}>
        <div className={Style["part-date"]}>
          <h3>
            {moment(event?.startDate)?.format("MMMM")}
          </h3>
          <h3>
            {moment(event?.startDate)?.format("DD")}
            {moment(event?.startDate)?.format("DD") !==
              moment(event?.endDate)?.format("DD") &&
              `-${moment(event?.endDate)?.format("DD")}`}
          </h3>
        </div>
        <div className={Style["part-titles"]}>
          <h2>{event?.title}</h2>
          <div className={Style["event-by"]}>
            <span>Event by:</span> <p>(Hacking HR)</p>
          </div>
          <div className={Style["event-dates"]}>
            <span>Event Dates:</span> <p>{period2}</p>
          </div>
        </div>
        <div className={Style["part-avatar-buttons"]}>
          {/* <div className={Style["content-users"]}>
            {members}
          </div> */}
          {attendedBul ? (
            <div style={{display: "flex",width: "100%",height: "auto",justifyContent: "center",alignItems: "center",marginLeft:'20px'}}>
              <div className={Style["going-group-part"]}>
                <div className={Style["going-label"]} style={{ marginRight: "0px" }}>
                  <CheckOutlined />
                  <span>I&apos;m going</span>
                </div>
                <CustomButton
                  className={Style["not-going-btn"]}
                  text="Not going"
                  size="sm"
                  type="remove"
                  remove={true}
                  onClick={onCancelAttend}
                />
              </div>
            </div>
          ) : (
            <CustomButton
              text="Register Here"
              type="primary"
              size="sm2"
              style={{ padding: "5px", width: "150px", height: "40px" }}
              onClick={(e:any) => {
                e.preventDefault()
                e.stopPropagation()

                if(userProfile?.id !== -1){
                  inspectBul(event?.bulCloseEvent)
                }else{
                  setEventLoginBul(event?.bulCloseEvent)
                  setModal(true)
                }
              }}
            />
          )}
          <div onClick={(e) => functionOnClickCalendar(e)} style={!selectCalendar ? {background:'white'} : {background:'#fe552153'}} className={Style["container-btn-calendar"]}>
            <div className={Style["calendar-events-btn"]}></div>
            </div>
        </div>
        <div className={Style["content-calendar"]} style={{ height: !selectCalendar ? "0px" : heightCard }}>
          <div style={{width: "100%", height: "auto", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column"}} ref={calendarContainer}>
            <h5 className={Style["event-card-topic-title"]}>
              {event?.startAndEndTimes?.length > 1 ? " Calendar days: " : " Calendar day: "}
            </h5>
            {(attendedBul) ? (
              <Space direction="vertical" style={{ marginBottom: "1rem", marginTop: "20px" }}>
                {filterInvalidDates(event?.startAndEndTimes)?.map((time:any, index) => {
                    const startTime = convertToLocalTime( time?.startTime, event?.timezone);
                    const endTime = convertToLocalTime( time?.endTime, event?.timezone);
                    const items = downloadDropdownOptions(
                      startTime,
                      endTime,
                      index,
                      time?.link,
                      event,
                      functionFilterEventCouncil(),
                      undefined
                    )

                    return (
                      <div className="d-flex" key={index}>
                        <Space size="middle" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                          {`${startTime?.format("MMMM DD")} From ${startTime?.format("HH:mm a")} to ${endTime?.format("HH:mm a")} (${userTimezone})`}
                        </Space>
                        <Dropdown menu={{items}}>
                            <p className="ant-dropdown-link" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                              {event?.startAndEndTimes.length > 1 ? `Download Calendar Day ${index + 1}: ${moment(startTime)?.format("MMM DD")}` : "Download Calendar"}
                              <DownOutlined />
                            </p>
                          </Dropdown>
                      </div>
                    );
                  }
                )}
              </Space>
            ) : (
              <Space direction="vertical" style={{ marginBottom: "1rem", marginTop: "20px" }}>
                {filterInvalidDates(event?.startAndEndTimes)?.map((time, index) => {
                    const startTime = convertToLocalTime( time?.startTime, event?.timezone);
                    const endTime = convertToLocalTime( time?.endTime, event?.timezone);

                    return (
                      <div className="d-flex" key={index}>
                        <Space size="middle" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                          {`${startTime?.format("MMMM DD")} From ${startTime?.format("HH:mm a")} to ${endTime?.format("HH:mm a")} (${userTimezone})`}
                        </Space>
                      </div>
                    );
                  }
                )}
              </Space>
            )}
          </div>

        </div>
      </div>
    </Link>
    <LoginModal openModal={modal} closeModal={setModal} isLoginBul={true} />
    <Modal
        className={Style["custom-modal"]}
        centered
        onCancel={(e:any) => {e.preventDefault();e.stopPropagation();setBulPopup('');}}
        open={bulPopup !== ''}
        closable={true}
        footer={[]}
        width="500px"
        style={{ top: "100px" }}
        // title={
        //   <div className={Style["custom-modal-title"]}>
        //     <div className={Style["custom-modal-logo"]}>
        //       <Image fill={true} src={IconLogo} alt="custom-logo" />
        //     </div>
        //   </div>
        // }
        closeIcon={<CloseCircleFilled className={Style["custom-modal-close"]} />}
      >
        <div className={Style["library-claim-modal"]}>
          <p style={{ textAlign: "center", fontSize: "18px" }}>{bulPopup}</p>
        </div>
    </Modal>
  </>)
}

export default EventCard;