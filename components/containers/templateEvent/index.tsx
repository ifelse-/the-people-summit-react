import React, { useEffect, useState, useContext, useRef } from "react";
import Image from "next/image";

import { Avatar, Carousel, Collapse, Dropdown, Modal, Space, Tabs, notification } from "antd";
import type { TabsProps } from 'antd';
import { Context } from "../../../context";
import { CaretRightOutlined, CloseCircleFilled, DownOutlined } from "@ant-design/icons";
import { CustomButton } from "../..";
import moment from "moment";
import {LoginModal} from "../../../components"

import { capitalizeWord, convertToLocalTime, getEventPeriod, transformNames } from "../../../utils/format";

import { isEmpty } from "lodash";
import { INTERNAL_LINKS } from "../../../enum";
import MemberSpeakers from "./MembersSpeakers";
import { useRouter } from "next/router";
import clsx from "clsx";
// import ImgCertificateStamp from "../../../public/img/img-certificate-stamp.png";
import ImgHHRLogo from "../../../public/img/img-certificate-logo.png";
import ImgSignature from "../../../public/img/img-signature.png";
import IconLogo from "../../../public/img/logo-sidebar.svg";
import Arrow from "../../../public/img/arrow-conference.svg";
import ObjectCheckbox from "./objectCheckbox";
import TimezoneList from "../../../enum/TimezoneList";
import CollapseComponent from "../../antdComponents/CollapseComponent";
import downloadDropdownOptions from "../downloadDropdownOptions";
import html2canvas from "html2canvas";
import Style from "./index.module.css";
import {getCheckoutSession} from "../../../api/module/stripe"

const { Panel } = Collapse;

const EventTypesData = {
  presentation: "Presentation",
  workshop: "Workshop",
  panel: "Panel",
  "peer-to-peer": "Peer-to-Peer Conversation",
  conference: "Conference",
};

const isBrowser = typeof window !== "undefined";

const TemplateEvent = ({
  match,
  eventData,
  allEventsUsersSketch,
  isAuthenticated,
  isMobile,
  councilEvents,
  allEvents,
  createControlCertificate,
  getAllCertificateType,
}: any) => {
  const [updatedEvent, setUpdatedEvent] = useState(eventData)
  const [canonicalUrl, setCanonicalUrl] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editor, setEditor] = useState("froala");
  const [showFirewall, setShowFirewall] = useState(false);
  const [eventCouncil, setEvent] = useState(undefined);
  const [stripe, setStripe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bulModal4, setBulModal4] = useState(false);
  const [newChangue, setNewChangue] = useState(false);
  const [newChangue2, setNewChangue2] = useState(false);
  const [openModal2, setOpenModal2] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [activeModal, setActiveModal] = useState(false);
  const [bulModal6, setBulModal6] = useState(false);
  const [objectEvent, setObjectEvent] = useState({});
  const [typeRedrect, setTypeRedirect] = useState("nothing");
  const [modal, setModal] = useState(false);
  const [loading3, setLoading3] = useState(false)
  const [bulReset, setBulReset] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [bulPopup, setBulPopup] = useState('')
  const [eventLoginBul, setEventLoginBul] = useState(undefined)
  const [bulOpenFirePopUp, setBulOpenFirePopUp] = useState(false);
  const [bulPopUpDownloadEventCertificate, setBulPopUpDownloadEventCertificate] = useState(false);
  const [dataEvent, setDataEvent] = useState<any>({});
  const [dataEventFire, setDataEventFire] = useState<any>({});
  const certificateRef = useRef(null);
  const [durationEvent, setDurationEvent] = useState(0);
  const [checked, setChecked] = useState(false);
  const [attendedBul, setAttendedBul] = useState(false);
  const [popUp, setPopUp] = useState(false);
  const [currentTab, setCurrentTab] = useState("0");
  const [eventId, setEventId] = useState(null);
  const history = useRouter();
  const [bulModal, setBulModal] = useState(false)

  const { userProfile, verifySuscribedUser,addToMyEventList, removeFromMyEventList,suscriptionSendingBlue, attendToGlobalConference } = useContext( Context );

  const getEventStatus = (data) => {
    let userId = userProfile.id
    if(data.status){
      let res = data.status[userId];
  
      const last = data.startAndEndTimes[data.startAndEndTimes?.length - 1];
    
      if (res === "going") {
        res = moment().isBefore((last || {}).endTime) ? res : "past";
      } else if (!res) {
        res = moment().isBefore((last || {}).endTime) ? "attend" : "";
      }

      return res ? res : 'attend';
    }else{
      return data.status
    }
  };

  useEffect(() => {
    if (userProfile.id !== -1) {
      setAttendedBul(getEventStatus(updatedEvent) !== "attend")
    }
  }, [userProfile, updatedEvent]);

  

  let checkedObject = {};

  let userTimezone = moment.tz.guess();
  let clockAnimation;
  let clockAnimation2;

  useEffect(() => {
    setUpdatedEvent({
      ...eventData,
      usersData: (allEventsUsersSketch && eventData) ? allEventsUsersSketch[eventData.id] : [],
    })
  },[])

  useEffect(() => {
    if(dataEvent.id){
      setUpdatedEvent({
        ...dataEvent,
        usersData: (allEventsUsersSketch && dataEvent) ? allEventsUsersSketch[dataEvent.id] : [],
      })
    }
  },[eventId, dataEvent])

  if (userTimezone.includes("_")) {
    userTimezone = userTimezone?.split("_")?.join(" ");
  }

  let bulStatus = eventCouncil?.status === "active" || eventCouncil?.status === "closed";

  const filterAllEvents = (data: any) => {
    let newDataS = data?.filter((d) => d?.image2 !== null || d?.images[0] !== undefined);

    return newDataS;
  };

  const searchTimeZone = (timezone: any) => {
    let currentTimezone = TimezoneList?.find((item) => item?.value === timezone);

    if (currentTimezone) {
      currentTimezone = currentTimezone?.utc[0] as any;
    } else {
      currentTimezone = timezone;
    }

    return currentTimezone as any;
  };

  const filterUpcoming = (data) => {
    let dataFilter = data?.filter((event) => {
      let dateFilter =
        event?.channel !== null
          ? moment(event?.endDate, "YYYY-MM-DD hh:mm a")?.format("YYYYMMDDHHmm")
          : moment(event?.startAndEndTimes[event?.startAndEndTimes?.length - 1]?.endTime, "YYYY-MM-DD hh:mm a")?.format(
              "YYYYMMDDHHmm"
            );

      let dateNow = moment(moment.utc().add(1, "minute"), "YYYY-MM-DD hh:mm a")
        .tz(searchTimeZone(event?.timezone))
        ?.format("YYYYMMDDHHmm");

      return Number(dateNow) < Number(dateFilter);
    });

    return dataFilter;
  };

  const isPosibleConfirm = () => {
    let confirmData = dataEvent?.Libraries?.filter((data: any) => {
      return checkedObject[data?.id] === true;
    });

    if (confirmData?.length === 0) {
      setChecked(true);
    } else {
      setChecked(false);
    }
  };

  const HandleBulPastEvent = () => {
    let dateFilter =
      updatedEvent?.channel !== null
        ? moment(updatedEvent?.endDate, "YYYY-MM-DD hh:mm a")?.format("YYYYMMDDHHmm")
        : moment(
            updatedEvent?.startAndEndTimes[updatedEvent?.startAndEndTimes?.length - 1]?.endTime,
            "YYYY-MM-DD hh:mm a"
          )?.format("YYYYMMDDHHmm");

    let dateNow = moment(moment.utc().add(1, "minute"), "YYYY-MM-DD hh:mm a")
      .tz(searchTimeZone(updatedEvent?.timezone))
      ?.format("YYYYMMDDHHmm");

    return Number(dateNow) > Number(dateFilter);
  };

  useEffect(() => {
    setEvent(councilEvents);
  }, [councilEvents]);

  const addMyEvents = (event:any) => {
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
        setUpdatedEvent({
          ...updatedEvent,
          status:{[userProfile.id]:'going'}
        })
        verifySuscribedUser({email:userProfile?.email, callback: (data) => {
          if(data){
            setBulModal(true)
          }
        }});
      }

      addToMyEventList({payload: {event, timezone, type, callback:callbackD}});

      if (event.isAnnualConference === 1) { attendToGlobalConference(); }
    } else {
      type = "events"

      setUpdatedEvent({
        ...updatedEvent,
        status:{[userProfile.id]:'attend'}
      })
      removeFromMyEventList({payload: {event, type, callback:callbackD}});
      if (event?.isAnnualConference === 1) {
        attendToGlobalConference();
      }
    }
  };

  const onAttend = async (bul) => {
    addMyEvents({...updatedEvent, going: bul})
  };

  const functionOrderPanels = (panels) => {
    if (panels !== undefined) {
      let arrayFixed = [];
      let num = -1;
      let titlesDateReady;

      const arrayOrderTime = panels?.sort((a, b) => {
        let aTime = convertToLocalTime(a?.startDate, eventCouncil?.timezone)?.format("YYYY");
        let bTime = convertToLocalTime(b?.startDate, undefined)?.format("YYYY");

        let aTimeRest = convertToLocalTime(a?.startDate, eventCouncil?.timezone)?.format("MMDDHHmm") as any;
        let bTimeRest = convertToLocalTime(b?.startDate, eventCouncil?.timezone)?.format("MMDDHHmm") as any;

        return Number((bTime as any) - bTimeRest) - Number((aTime as any) - aTimeRest);
      });

      for (let i = 0; i < arrayOrderTime?.length; i++) {
        let dateNow = arrayOrderTime[i].startDate;
        let timezone = eventCouncil?.timezone;
        if (titlesDateReady !== convertToLocalTime(dateNow, timezone)?.format()?.substring(0, 10)) {
          titlesDateReady = convertToLocalTime(dateNow, timezone)?.format()?.substring(0, 10);
          num++;
          if (!arrayFixed[num]) {
            arrayFixed.push([]);
          }
          arrayFixed[num].push(arrayOrderTime[i]);
        } else {
          arrayFixed[num].push(arrayOrderTime[i]);
        }
      }

      return arrayFixed;
    } else {
      return panels;
    }
  };

  const containerActions = (panel: any) => {
    const libraySelected = updatedEvent?.Libraries?.filter((data) => data?.idPanelCouncilRelation === panel?.id);
    if (libraySelected?.length > 0 && updatedEvent?.showPopupMyLearning && libraySelected?.length !== undefined) {
      return (
        <div
          style={{
            width: "100%",
            height: "auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          {/* <EventVideo library={libraySelected[0]} key={libraySelected[0]?.id} isPublicEvent={true} /> */}
          {/* <MicroConferenceVideoWrapper
              url={libraySelected[0]?.videoUrl ? libraySelected[0]?.videoUrl : null}
              id={libraySelected[0]?.id}
            /> */}
        </div>
      );
    } else {
      return <div></div>;
    }
  };

  const content = (panels: any) => {
    let startTime = convertToLocalTime(panels?.startDate, eventCouncil?.timezone);
    let endTime = convertToLocalTime(panels?.endDate, eventCouncil?.timezone);

    let linkToConnect = "";

    if (updatedEvent?.bulLinkForEachDay === "true") {
      let day = moment(panels?.startDate).utc().format("DD");
      let daySelectec = updatedEvent?.startAndEndTimes?.filter(
        (item) =>
          (item?.startTime === null || item?.startTime === undefined
            ? 0
            : Number(moment(item?.startTime).utc().format("DD"))) === Number(day)
      );

      linkToConnect = daySelectec[0]?.link;
    } else {
      linkToConnect = updatedEvent?.link;
    }

    return (
      <div className={Style["content-collapse"]} key={panels?.id}>
        <p style={{ margin: "0px", marginTop: "3px" }}>
          <b>Session</b>: {panels?.panelName}
        </p>
        <p style={{ margin: "0px", marginTop: "3px" }}>
          <b>Session Date</b>:{` ${startTime?.format("LL")}`}
        </p>
        <p className={Style["title-collapse"]} style={{ margin: "0px", marginTop: "3px" }}>
          <b>Session Start Time:</b> {startTime?.format("HH:mm a")} {moment.tz.guess()}
        </p>
        <p className={Style["title-collapse"]} style={{ margin: "0px", marginTop: "3px" }}>
          <b>Session End Time:</b> {endTime?.format("HH:mm a")} {moment.tz.guess()}
        </p>
        {/* {panels?.typePanel?.length !== 0 && (
          <p className={Style["title-collapse"]} style={{ margin: "0px", marginTop: "3px" }}>
            <b>Session Type:</b>{" "}
            {EventTypesData !== undefined &&
              panels?.typePanel?.map((category, index) => (
                <span key={index}>
                  {capitalizeWord(EventTypesData[category])} {panels?.typePanel[index + 1] && `| `}
                </span>
              ))}
          </p>
        )} */}
        {panels?.hrCreditsBoolean !== undefined && panels?.hrCreditsBoolean !== "" && (
          <p className={Style["title-collapse"]} style={{ margin: "0px", marginTop: "3px" }}>
            <b>Does this session offer HR credits?: </b>{" "}
            {panels?.hrCreditsBoolean === "No"
              ? "NO"
              : `YES (${panels?.numberOfHRCredits} SHRM + ${panels?.numberOfHRCredits} HRCI | Credit Type: ${panels?.typeHrCredits})`}
          </p>
        )}
        {panels?.descriptionPanel !== undefined && panels?.descriptionPanel !== "" && (
          <p className={Style["title-collapse"]} style={{ margin: "0px", marginTop: "20px", marginBottom: "30px" }}>
            <b>Session Description: </b> {panels?.descriptionPanel}
          </p>
        )}
        <Space direction="vertical">
          <div className={`${Style["d-flex"]} ${Style["calendar"]}`}>
            <Space
              size="middle"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              {`${startTime?.format("MMMM DD")} From ${startTime?.format("HH:mm a")} to ${endTime?.format(
                "HH:mm a"
              )} (${userTimezone})`}
              <Dropdown
                overlay={
                  downloadDropdownOptions(
                    startTime,
                    endTime,
                    1,
                    linkToConnect,
                    updatedEvent,
                    eventCouncil,
                    panels?.panelName
                  ) as any
                }
              >
                <div
                  // href="/#"
                  className={Style["ant-dropdown-link"]}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                >
                  <Space>
                    {"Download Calendar"}
                    <DownOutlined />
                  </Space>
                </div>
              </Dropdown>
            </Space>
          </div>
        </Space>
        <div className={Style["ajust-contain"]} style={{ paddingTop: "20px" }}>
          {panels?.CouncilEventPanelists?.filter((user) => user?.isModerator === false)?.map((user) => {
            return <MemberSpeakers key={user?.id} usersPanel={user} isAdmin={false} remove={() => {}} />;
          })}
        </div>
        <div className={Style["ajust-contain-22"]}>
          {panels?.CouncilEventPanelists?.filter((user) => user?.isModerator === true)?.map((user) => {
            return <MemberSpeakers key={user?.id} usersPanel={user} isAdmin={false} remove={() => {}} />;
          })}
        </div>
        {containerActions(panels)}
      </div>
    );
  };
  
  useEffect(() => {
    if(userProfile.id !== -1 && eventLoginBul !== undefined){
      inspectBul(eventLoginBul)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[userProfile])

  const activeCollapse = (e) => {
    let targetContainer = e?.target?.parentElement?.parentElement?.parentElement?.children[1]?.children[0];
    let targetHeight = e?.target?.parentElement?.parentElement?.parentElement?.children[1];
    let targetContainerHeight = targetContainer?.clientHeight;

    targetHeight.style.cssText = `height: ${targetContainerHeight}px;`;

    if (e.target.className?.includes("arrow-title") && !e.target.className?.includes("arrow-title-change")) {
      clearTimeout(clockAnimation);
      clockAnimation2 = setTimeout(() => {
        targetHeight.style.cssText = `height: auto;`;
      }, 500);
      targetContainer.style.cssText = "position:relative;";
      e.target.className = Style["arrow-title-change"];
      targetContainer.className = Style["container-collapse-title"];
    } else {
      clockAnimation = setTimeout(() => {
        targetContainer.style.cssText = "position:absolute;";
      }, 490);
      clearTimeout(clockAnimation2);
      setTimeout(() => {
        targetHeight.style.cssText = "height: 0px;";
      }, 10);
      e.target.className = Style["arrow-title"];
      targetContainer.className = Style["container-collapse-title-change"];
    }
  };

  const allPanelsConcil = functionOrderPanels(eventCouncil?.CouncilEventPanels)?.map((panels, index) => {
    let startTime = convertToLocalTime(panels[0]?.startDate, eventCouncil?.timezone);

    return (
      <div key={index} id={index}>
        <p className={Style["title-date"]}>
          <div className={Style["container-arrow-title"]}>
            <img
              src={Arrow.src}
              className={Style["arrow-title"]}
              alt="arrow-title"
              onClick={(e) => activeCollapse(e)}
            />
          </div>
          {startTime?.format("dddd, MMMM DD")}
          <sup>{startTime?.format("Do")?.slice(-2)}</sup>
        </p>
        <div className={Style["data-height"]} style={{ height: "0px" }}>
          <div className={Style["container-collapse-title-change"]} style={{ position: "absolute" }}>
            {panels?.map((panel,index) => {
              return (
                <CollapseComponent
                  index={panel?.id}
                  key={index}
                  informationCollapse={content(panel)}
                  buttons={<div></div>}
                  className={"container-panel"}
                  bulShowMore={true}
                  bulMessage={panel?.type === "Simulations" ? false : true}
                />
              );
            })}
          </div>
        </div>
      </div>
    );
  });

  const onAttendInter = async () => {

    if (userProfile.percentOfCompletion !== 100) {
      setBulPopup("You must complete your profile before registering for this event.")
      return 
    }

    if (updatedEvent?.ticket === "premium") {
      if (userProfile && userProfile?.memberShip === "premium") {
        onAttend(true);
      } else {
        setBulPopup("Upgrade to a PREMIUM Membership and get unlimited access to the LAB features")
        return 
      }
    } else if (updatedEvent?.ticket === "fee") {
      const userTimezone = moment.tz.guess();

      try {
        const sessionData = await getCheckoutSession({
          prices: [{
              price_data: {
                currency: "usd",
                product_data: {
                  name: updatedEvent?.title,
                },
                unit_amount: `${updatedEvent?.ticketFee}00`,
              },
          },],
          isPaidEvent: true,
          event: { ...updatedEvent, userTimezone },
          callback_url: window.location.href,
        });

        stripe.redirectToCheckout({sessionId: sessionData.data.id,})
      } catch (error) {
        console.log(error);
      }
    } else {
      onAttend(true);
    }
  };

  const inspectBul = (bul:boolean) => {
    if (!bul) {
      onAttendInter();
    } else {
      setBulPopup('This event is sold out.')
    }
  };

  // const onCancelAttend = (e:any) => {
  //   e.preventDefault();
  //   e.stopPropagation();
  //   onAttend(false);
  // };

  const onDownloadCertificateEvent = async () => {
    if (userProfile?.memberShip === "premium") {
      setLoading2(true);
      const domElement = certificateRef?.current;
      const canvas = await html2canvas(domElement, {
        scale: 4,
      });

      let a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = `${dataEvent?.title} - ${userProfile?.firstName} ${userProfile?.lastName} Certificate.png`;
      a.click();
      createControlCertificate(
        {
          type: "learning",
          idTypeCertificate: dataEvent?.id,
          label: dataEvent?.title,
        },
        () => {
          setChecked(false);
          checkedObject = {};
          getAllCertificateType("learning");
        }
      );
      setLoading2(false);
      setBulPopUpDownloadEventCertificate(false);
      setBulReset(true);
    } else {
      // Emitter.emit(EVENT_TYPES.SHOW_FIREWALL, "learningCertificate");
    }
  };

  const groupCheckbox = (data: any) => {
    if (data?.Libraries !== undefined) {
      if (data?.Libraries !== undefined) {
        data.Libraries.forEach((data: any) => {
          checkedObject[data?.id] = true;
        });
      }

      return data?.Libraries?.map((library: any, index: number) => (
        <ObjectCheckbox
          functionState={(data, bul) => {
            checkedObject[data] = bul;

            isPosibleConfirm();
          }}
          message={library?.title}
          id={library?.id}
          key={index}
          bulReset={bulReset}
          functionReset={() => {
            setBulReset(false);
          }}
        />
      ));
    } else {
      return <div></div>;
    }
  };

  const displayVenueLocation = !isEmpty(updatedEvent?.venueAddress) && (
    <div>
      <h5>
        Venue Address:{" "}
        <a
          href={`http://maps.google.com/maps?q=${encodeURI(updatedEvent?.venueAddress?.formatted_address)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {updatedEvent?.venueAddress?.formatted_address}
        </a>
      </h5>
      {/* <GoogleMap lat={updatedEvent?.venueAddress.lat} lng={updatedEvent?.venueAddress.lng} /> */}
    </div>
  );

  const filterOnlySpeakersPanels = (data) => {
    let newArray = [];

    data.forEach((e) => {
      newArray = [...newArray, ...e?.CouncilEventPanelists];
    });

    newArray = newArray?.filter((item, index) => {
      return newArray?.map((a) => a?.UserId).indexOf(item?.UserId) === index;
    });

    return newArray;
  };

  const fixUser = (data) => {
    return data?.filter((item, index) => {
      return data.indexOf(item) === index;
    });
  };

  const allHrCredits = () => {
    let numberOfHRCredits = 0;

    for (let i = 0; i < eventCouncil?.CouncilEventPanels?.length; i++) {
      if (eventCouncil?.CouncilEventPanels[i]?.hrCreditsBoolean !== "No") {
        numberOfHRCredits = numberOfHRCredits + eventCouncil?.CouncilEventPanels[i]?.numberOfHRCredits;
      }
    }

    return `${numberOfHRCredits} SHRM + ${numberOfHRCredits} HRCI`;
  };

  const TabData: TabsProps['items'] = [
    {
      label: "Description",
      key: '1',
      children: (
        <>
          <div className={Style["public-event-page-content"]} style={{ borderTopLeftRadius: "8px", borderTopRightRadius: "8px" }}>
            <h1 className={`${Style["event-title"]} ${!updatedEvent?.image2 && !updatedEvent?.image ? Style["no-image"] : ""} `}>
              {updatedEvent?.title}
            </h1>

            <h5 className={Style["event-card-topic-title"]}>
              {`Event date${updatedEvent?.startDate !== updatedEvent?.endDate ? "s" : ""}:`}
              <span> {getEventPeriod(updatedEvent?.startDate, updatedEvent?.endDate, updatedEvent?.timezone)}</span>
            </h5>
            {updatedEvent?.location && (
              <>
                <h5 className={Style["event-card-topic-title"]}>
                  Event Type:{" "}
                  <span>
                    {updatedEvent?.location.map((loc, index: number) => {
                      if (loc === "online") {
                        return <>Online {updatedEvent?.location[index + 1] ? "and " : ""}</>;
                      }

                      return <>In Person {updatedEvent?.location[index + 1] ? "and " : ""}</>;
                    })}
                  </span>
                </h5>
              </>
            )}
            {updatedEvent?.ticket && (
              <h5 className={Style["event-card-topic-title"]}>
                Event tickets:
                <span>
                  {updatedEvent?.ticket === "fee"
                    ? `$${updatedEvent?.ticketFee} Registration fee`
                    : updatedEvent?.ticket === "premium"
                    ? "Only PREMIUM members"
                    : capitalizeWord(updatedEvent?.ticket)}
                </span>
              </h5>
            )}

            {updatedEvent?.type && (
              <>
                <h5 className={Style["event-card-topic-title"]}>
                  Content delivery format:
                  {updatedEvent?.type.map((tp, index: number) => (
                    <span key={index}>
                      {capitalizeWord(tp)} {updatedEvent?.type[index + 1] && `|`}
                    </span>
                  ))}
                </h5>
              </>
            )}

            {updatedEvent?.categories && updatedEvent?.categories?.length > 0 && (
              <h5 className={Style["event-card-topic-title"]}>
                Event topics:
                {updatedEvent?.categories.map((tp, index: number) => (
                  <span key={index}>
                    {capitalizeWord(tp)} {updatedEvent?.categories[index + 1] && `|`}
                  </span>
                ))}
              </h5>
            )}
            {displayVenueLocation}
          </div>

          {updatedEvent?.description && (
            <div className={Style["public-event-page-content"]} style={{ marginTop: "15px", borderTopLeftRadius: "8px", borderTopRightRadius: "8px"}}>
              <h1 className={Style["event-title"]}>Description</h1>
              {editor === "froala" ? (
                <div
                  className={Style["event-description"]}
                  dangerouslySetInnerHTML={{
                    __html: (updatedEvent?.description || {})?.html || "",
                  }}
                />
              ) : (
                <div></div>
                // <RichEdit data={updatedEvent?.description} />
              )}
            </div>
          )}
        </>
      ),
    },
    {
      label: "Agenda",
      key: '2',
      children: (
        <>
          {updatedEvent?.relationEventCouncil !== -1 && bulStatus && (
            <>
              <div
                className={Style["public-event-page-content"]}
                style={{
                  // marginTop: "15px",
                  marginTop: 0,
                  borderTopLeftRadius: "8px",
                  borderTopRightRadius: "8px",
                  // paddingBottom: "100px"
                }}
              >
                {/* {HandleBulPastEvent() && (
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <CustomButton
                      text="Download Event Certificate"
                      size={isMobile ? "md" : "lg"}
                      type="primary"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (localStorage.getItem("community") === null) {
                          if (!updatedEvent?.bulCloseEvent) {
                            onAttend(e);
                          } else {
                            setPopUp(true);
                          }
                        } else {
                          if (userProfile?.memberShip === "premium") {
                            if (!updatedEvent?.showPopupMyLearning) {
                              setBulOpenFirePopUp(true);
                              setDataEventFire(updatedEvent);
                            } else {
                              setBulPopUpDownloadEventCertificate(true);
                              setDataEvent(updatedEvent);
                            }
                          } else {
                            // Emitter.emit(EVENT_TYPES.SHOW_FIREWALL, "learningCertificate");
                          }
                        }
                      }}
                    />
                  </div>
                )} */}
                <h1
                  className={Style["event-title"]}
                  // style={{ paddingTop: "30px" }}
                >
                  Agenda
                </h1>
                <div style={{ marginBottom: "50px" }}>{allPanelsConcil}</div>
              </div>
            </>
          )}
        </>
      ),
    },
    {
      label: "Speakers",
      key: '3',
      children: (
        <>
          {updatedEvent?.relationEventCouncil !== -1 && bulStatus && (
            <div
              className={Style["public-event-page-instructors"]}
              style={{
                padding: "60px 2rem 40px",
                marginTop: 0,
              }}
            >
              {/* {HandleBulPastEvent() && (
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <CustomButton
                    text="Download Event Certificate"
                    size={isMobile ? "md" : "lg"}
                    type="primary"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (localStorage.getItem("community") === null) {
                        if (!updatedEvent?.bulCloseEvent) {
                          onAttend(e);
                        } else {
                          setPopUp(true);
                        }
                      } else {
                        if (userProfile?.memberShip === "premium") {
                          if (!updatedEvent?.showPopupMyLearning) {
                            setBulOpenFirePopUp(true);
                            setDataEventFire(updatedEvent);
                          } else {
                            setBulPopUpDownloadEventCertificate(true);
                            setDataEvent(updatedEvent);
                          }
                        } else {
                          // Emitter.emit(EVENT_TYPES.SHOW_FIREWALL, "learningCertificate");
                        }
                      }
                    }}
                  />
                </div>
              )} */}
              <h1
                className={Style["event-title"]}
                // style={{ paddingTop: "20px" }}
              >
                Speakers
              </h1>
              <div className={Style["event-peoples"]}>
                {filterOnlySpeakersPanels(eventCouncil?.CouncilEventPanels)?.map((data, index) => {
                  return (
                    <div style={{ width: "250px", float: "left" }} key={index}>
                      <MemberSpeakers key={data?.id} usersPanel={data} isAdmin={false} remove={() => {}} />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      ),
    },
    // {
    //   label: "Attendees",
    //   key: '4',
    //   children: (
    //     <>
    //       {updatedEvent?.relationEventCouncil !== -1 && bulStatus && (
    //         <div
    //           className={Style["public-event-page-instructors"]}
    //           style={{
    //             paddingBottom: "40px",
    //             marginTop: 0,
    //           }}
    //         >
    //           <h1
    //             className={Style["event-title"]}
    //             // style={{ paddingTop: "20px" }}
    //           >
    //             Attendees
    //           </h1>
    //           <div
    //             style={{
    //               width: "100%",
    //               height: "auto",
    //               overflow: "hidden",
    //               display: "flex",
    //               justifyContent: "center",
    //             }}
    //           >
    //             {updatedEvent?.usersData &&
    //               [...updatedEvent?.usersData, { type: "finish" }].map((u, index) => {
    //                 if (
    //                   u?.type === "finish" &&
    //                   fixUser(updatedEvent?.users)?.length > 16 &&
    //                   updatedEvent?.usersData?.length === 16
    //                 ) {
    //                   return (
    //                     <Avatar
    //                       key={index}
    //                       shape="square"
    //                       size={45}
    //                       style={{
    //                         fontSize: "1rem",
    //                         borderRadius: "15px",
    //                         position: "relative",
    //                         border: "4px solid white",
    //                         boxSizing: "content-box",
    //                         fontWeight: "bold",
    //                         left: `${-15 * index}px`,
    //                         color: "black",
    //                         zIndex: `${1 * index}`,
    //                       }}
    //                     >
    //                       +{fixUser(updatedEvent?.users)?.length - 16}
    //                     </Avatar>
    //                   );
    //                 } else {
    //                   if (u?.type === "finish") {
    //                     return <div key={index} style={{ display: "none" }}></div>;
    //                   } else {
    //                     return u?.img ? (
    //                       <Avatar
    //                         key={index}
    //                         shape="square"
    //                         style={{
    //                           borderRadius: "15px",
    //                           position: "relative",
    //                           left: `${-15 * index}px`,
    //                           boxSizing: "content-box",
    //                           border: "4px solid white",
    //                           zIndex: `${1 * index}`,
    //                         }}
    //                         size={45}
    //                         src={u?.img}
    //                       />
    //                     ) : (
    //                       <Avatar
    //                         key={index}
    //                         shape="square"
    //                         size={45}
    //                         style={{
    //                           fontSize: "1rem",
    //                           borderRadius: "15px",
    //                           position: "relative",
    //                           boxSizing: "content-box",
    //                           fontWeight: "bold",
    //                           border: "4px solid white",
    //                           left: `${-15 * index}px`,
    //                           zIndex: `${1 * index}`,
    //                         }}
    //                       >
    //                         {u?.abbrName}
    //                       </Avatar>
    //                     );
    //                   }
    //                 }
    //               })}
    //           </div>
    //         </div>
    //       )}
    //     </>
    //   ),
    // },
    {
      label: "HR Credits",
      key: '4',
      children: (
        <>
          {updatedEvent?.relationEventCouncil !== -1 && updatedEvent !== undefined && bulStatus && (
            <div
              className={Style["public-event-page-instructors"]}
              style={{
                borderTopRightRadius: "8px",
                borderTopLeftRadius: "8px",
                // marginTop: "15px",
                // marginBottom: "40px",
                paddingBottom: "50px",
                marginTop: 0,
              }}
            >
              <h1 className={Style["event-title"]}>HR Credits</h1>
              <p style={{ marginTop: "20px", marginBottom: "20px" }}>
                Hacking HR is recognized as an approved training provider with the{" "}
                <b>Society for Human Resource Management</b> (SHRM) and the <b>HR Certification Institute</b> (HRCI).
                Members of these organizations are eligible to receive <b>personal development credits</b> (PDCs) upon
                completion of the learning sessions in this event.
              </p>
              <h5 className={Style["event-card-topic-title"]} style={{ marginTop: "20px" }}>
                This event offers:
                <span>{allHrCredits()}</span>
              </h5>
            </div>
          )}
        </>
      ),
    },
  ];

  return (
    <>
     <div className={Style["public-event-page"]}>
        {showFirewall && (
          <div className={Style["event-card-firewall"]} onClick={() => setShowFirewall(false)}>
            <div
              className={Style["upgrade-notification-panel"]}
              // onClick={planUpgrade}
            >
              <h3>
                This event requires a PREMIUM Membership to join. Click here to upgrate to a Premium Membership and get
                unlimited access to the LAB features.
              </h3>
            </div>
          </div>
        )}

        <div className={Style["public-event-page-header"]}>
          {!isEmpty(updatedEvent?.images) && (
            <Carousel autoplay dots>
              {updatedEvent?.images.map((image: string) => {
                return (<Image fill={true} src={image} alt="updatedEvent-img" key={image} />)
              })}
            </Carousel>
          )}
          {isEmpty(updatedEvent?.images) && !updatedEvent?.image2 && updatedEvent?.image && (
            // <img src={updatedEvent?.image} alt="updatedEvent-img" />
            <div
              style={{
                position: "relative",
              }}
            >
              <Image fill={true} src={updatedEvent?.image} alt="updatedEvent-img" />

              {(attendedBul) ? (
                <div style={{position: "absolute",bottom: "10px",width: "100%",display: "flex",justifyContent: "center",}}>
                  <div style={{ padding: "10px", borderRadius: "8px", backdropFilter: "blur(5px)"}}>
                    <div style={{ background: "#00b574", color: "white", height: "40px", padding: "10px", fontWeight: "700", fontSize: "20px", borderRadius: "5px", display: "flex", justifyContent: "center", alignItems: "center", marginRight: "10px",}}>
                      You Are Now Registered!
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    position: "absolute",
                    bottom: "10px",
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      padding: "10px",
                      borderRadius: "8px",
                      backdropFilter: "blur(5px)",
                    }}
                  >
                    <CustomButton
                      text="REGISTER HERE"
                      size={isMobile ? "md" : "lg"}
                      type="primary"
                      onClick={(e:any) => {
                        e.preventDefault()
                        e.stopPropagation()

                        if(userProfile?.id !== -1){
                          inspectBul(updatedEvent?.bulCloseEvent)
                        }else{
                          setEventLoginBul(updatedEvent?.bulCloseEvent)
                          setModal(true)
                        }
                      }}
                      loading={loading}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
          {isEmpty(updatedEvent?.images) && !updatedEvent?.image && updatedEvent?.image2 && (
            // <img src={updatedEvent?.image2} alt="updatedEvent-img" />
            <div style={{ position: "relative", }} >
              <img src={updatedEvent?.image2} alt="updatedEvent-img" />
                {(attendedBul) ? (
                  <div style={{position: "absolute",bottom: "10px",width: "100%",display: "flex",justifyContent: "center",}}>
                    <div style={{ padding: "10px", borderRadius: "8px", backdropFilter: "blur(5px)",}}>
                      <div style={{ background: "#00b574", color: "white", height: "40px", padding: "10px", fontWeight: "700", fontSize: "20px", borderRadius: "5px", display: "flex", justifyContent: "center", alignItems: "center", marginRight: "10px",}}>
                        You Are Now Registered!
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ position: "absolute", bottom: "10px", width: "100%", display: "flex", justifyContent: "center",}}>
                    <div style={{ padding: "10px", borderRadius: "8px", backdropFilter: "blur(5px)",}}>
                      <CustomButton
                        text="REGISTER HERE"
                        size={isMobile ? "md" : "lg"}
                        type="primary"
                        onClick={(e:any) => {
                          e.preventDefault()
                          e.stopPropagation()

                          if(userProfile?.id !== -1){

                            inspectBul(updatedEvent?.bulCloseEvent)
                          }else{
                            setEventLoginBul(updatedEvent?.bulCloseEvent)
                            setModal(true)
                          }
                        }}
                        loading={loading}
                      />
                    </div>
                  </div>
                )}
            </div>
          )}
          {isEmpty(updatedEvent?.images) && !updatedEvent?.image && !updatedEvent?.image2 && (
            <div className={Style["public-event-page-header-defaultimg"]} />
          )}

          {updatedEvent?.image === undefined && <div className={Style["public-event-page-header-defaultimg"]} />}

          <div className={Style["public-event-page-header-title"]}>
          </div>
        </div>

        <div className={Style["public-event-page-description-tabs"]}>
          <Tabs
            defaultActiveKey="1"
            tabBarExtraContent={undefined}
            items={TabData}
            // current={currentTab}
            onChange={setCurrentTab}
            // tabPosition={"bottom"}
          />
        </div>

        <>
          <div className={Style["public-event-page-content"]} style={{ marginTop: "15px", paddingBottom: "100px" }}>
            {/* {HandleBulPastEvent() && (
              <div style={{ display: "flex", justifyContent: "center" }}>
                <CustomButton
                  text="Download Event Certificate"
                  size={isMobile ? "md" : "lg"}
                  type="primary"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (localStorage.getItem("community") === null) {
                      if (!updatedEvent?.bulCloseEvent) {
                        onAttend(e);
                      } else {
                        setPopUp(true);
                      }
                    } else {
                      if (userProfile?.memberShip === "premium") {
                        if (!updatedEvent?.showPopupMyLearning) {
                          setBulOpenFirePopUp(true);
                          setDataEventFire(updatedEvent);
                        } else {
                          setBulPopUpDownloadEventCertificate(true);
                          setDataEvent(updatedEvent);
                        }
                      } else {
                        // Emitter.emit(EVENT_TYPES.SHOW_FIREWALL, "learningCertificate");
                      }
                    }
                  }}
                />
              </div>
            )} */}
            <div className={Style["container-father"]}>
              <p className={Style["second-title-community"]}>Other Events</p>
              <div style={{ position: "relative" }}>
                {filterUpcoming(filterAllEvents(allEvents))?.map((data, index: number) => {
                  const { image2, images } = data;
                  const isWindowGreaterThan600 = isBrowser && window.innerWidth > 600;
                  return (
                    <div key={index} style={{ marginBottom: "20px" }}>
                      <div className={Style["event-card-img"]} style={{ position: "relative", height:'441px' }}>
                        {!isEmpty(images) && <Image src={images[0]} alt="card-img" fill={true} objectFit="contain" />}
                        {isEmpty(images) && image2 && <Image src={image2} alt="card-img" fill={true} objectFit="contain" />}
                        <div
                          style={{display: "flex",justifyContent: "center",position: "absolute",bottom: "10%" , width: "100%", }}
                        >
                          <CustomButton
                            className={`${Style["button-speaker"]} ${Style["font-size-more"]}`}
                            text="Event Information"
                            size="md"
                            style={{padding: "10px",height: "40px",width: "320px",}}
                            type={"primary"}
                            onClick={() => {
                              if (data.id !== eventId) {
                                if(data.slug){
                                  history.push(`${INTERNAL_LINKS.EVENTS}/${data.slug}`);
                                  setEventId(data.id);  
                                }else{
                                  history.push(`/${data.id}`);
                                  setEventId(data.id);
                                }
                                setDataEvent(data)
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "20px",
                  marginBottom: "40px",
                }}
              >
                <CustomButton
                  className={`${Style["button-speaker"]} ${Style["font-size-more"]}`}
                  text="SHOW ALL EVENTS"
                  size="md"
                  style={{ padding: "10px", height: "40px", width: "320px" }}
                  type={"primary"}
                  onClick={() => {
                    history.push(INTERNAL_LINKS.EVENTS);
                  }}
                />
              </div>
            </div>
          </div>
        </>
        <Modal
          className={clsx("custom-modal")}
          wrapClassName={clsx("custom-modal-wrap")}
          centered
          onCancel={() => {
            setChecked(false);
            checkedObject = {};
            setBulPopUpDownloadEventCertificate(false);
            setBulReset(true);
          }}
          open={bulPopUpDownloadEventCertificate}
          closable={true}
          footer={[]}
          width="500px"
          style={{ top: "100px" }}
          title={
            <div
              className={Style["custom-modal-title"]}
              style={{
                paddingLeft: "20px",
                paddingRight: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "start",
              }}
            >
              <p
                style={{
                  margin: "0px",
                  marginTop: "5px",
                  fontWeight: "bold",
                  fontSize: "22px",
                  width: "100%",
                  textAlign: "center",
                  color: "#3c4752",
                }}
              >
                Download Event Certificate
              </p>
              <div className={Style["custom-modal-logo"]}>
                <img src={IconLogo} alt="custom-logo" />
              </div>
            </div>
          }
          closeIcon={<CloseCircleFilled className={Style["custom-modal-close"]} />}
        >
          <div className={Style["library-claim-modal"]}>
            <p>
              Thank you for attending Hacking HR’s event <strong>{dataEvent?.title}</strong>
            </p>
            <p>
              To download your Digital Certificate of Attendance, please verify that you attended LIVE or watched all
              the sessions below and then click on CONFIRM.
            </p>
            <p>
              When you click CONFIRM an image PNG will download. In addition, we will send you the certificate
              automatically via email and also the certificate ID and unique URL so that you can share your badge on
              LinkedIn or any other platform.
            </p>
            {groupCheckbox(dataEvent)}
            <p>Thank you!</p>
            <div className={Style["podcast-claim-modal-footer"]}>
              <CustomButton
                disabled={!checked}
                text="Confirm/Download"
                size="md"
                onClick={() => onDownloadCertificateEvent()}
                loading={loading2}
              />
            </div>
          </div>
        </Modal>
        <Modal
          className={clsx("custom-modal")}
          wrapClassName={clsx("custom-modal-wrap")}
          centered
          onCancel={() => {
            setBulOpenFirePopUp(false);
            setDataEventFire({});
          }}
          open={bulOpenFirePopUp}
          closable={true}
          footer={[]}
          width="500px"
          style={{ top: "100px" }}
          title={
            <div
              className={Style["custom-modal-title"]}
              style={{
                paddingLeft: "20px",
                paddingRight: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "start",
              }}
            >
              <div className={Style["custom-modal-logo"]}>
                <img src={IconLogo} alt="custom-logo" />
              </div>
            </div>
          }
          closeIcon={<CloseCircleFilled className={Style["custom-modal-close"]} />}
        >
          <div className={Style["library-claim-modal"]}>
            <p style={{ textAlign: "center", fontSize: "18px" }}>
              The Digital Certificate of Participation is not ready yet for this event. It will be available on{" "}
              {convertToLocalTime(dataEventFire?.endDate, dataEventFire.timezone).add(24, "hours").format("MM/DD/YYYY")}
            </p>
            <p style={{ textAlign: "center", fontSize: "18px" }}>Thank you!</p>
          </div>
        </Modal>
        <Modal
          className={clsx("custom-modal")}
          wrapClassName={clsx("custom-modal-wrap")}
          centered
          onCancel={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setPopUp(false);
          }}
          open={popUp}
          closable={true}
          footer={[]}
          width="500px"
          style={{ top: "100px" }}
          title={
            <div
              className={Style["custom-modal-title"]}
              style={{
                paddingLeft: "20px",
                paddingRight: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "start",
              }}
            >
              <div className={Style["custom-modal-logo"]}>
                <img src={IconLogo.src} alt="custom-logo" />
              </div>
            </div>
          }
          closeIcon={<CloseCircleFilled className={Style["custom-modal-close"]} />}
        >
          <div className={Style["library-claim-modal"]}>
            <p style={{ textAlign: "center", fontSize: "18px" }}>This event is sold out.</p>
          </div>
        </Modal>
        <LoginModal openModal={modal} closeModal={setModal} isLoginBul={true} />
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
              loading={loading3}
              className="button-modal"
              style={{ padding: "0px 10px", marginLeft: "10px" }}
              onClick={() => {
                setLoading3(true)
                suscriptionSendingBlue({email:userProfile?.email,callback:() => {
                  setLoading3(false)
                  setBulModal(false);
                  setOpenModal(true)
                }});
              }}
            />
          </div>
        </Modal>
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
        <div style={{ position: "absolute", left: "-100%" }}>
          <div className={Style["skill-cohort-certificate-page-wrapperr"]} id="certificate-panel" ref={certificateRef}>
            <div className={Style["certificate"]}>
              <div className={Style["certificate-top"]}>
                <div className={Style["certificate-logo"]}>
                  <img src={ImgHHRLogo.src} alt="sidebar-logo" />
                </div>
                <h3 className={Style["certificate-title"]}>Hacking HR&apos;s Certificate of Participation To</h3>
                <h1
                  className={Style["certificate-username"]}
                >{`${userProfile?.firstName} ${userProfile?.lastName}`}</h1>
              </div>
              <div className={Style["certificate-center"]}>
                <h5 className={`${Style["certificate-text1"]} ${Style["organizer"]}`}>
                  For Successfully Participating in the Hacking HR Event:
                </h5>
                <h3 className={Style["certificate-text2"]} style={{ textAlign: "center" }}>
                  {dataEvent?.title}
                </h3>
                <h5 className={`${Style["certificate-text1"]} ${Style["organizer"]}`}>
                  Duration: {durationEvent} hours
                </h5>
              </div>
              <div className={Style["certificate-bottom"]}>
                <div className={Style["certificate-bottom-sign"]}>
                  <h5 className={`${Style["certificate-text1"]} ${Style["date"]}`}>{`${moment(
                    dataEvent?.startDate,
                    "YYYY-MM-DDTHH:mm:ss"
                  ).format("ll")} - ${moment(dataEvent?.endDate, "YYYY-MM-DDTHH:mm:ss").format("ll")}`}</h5>
                  <div className={Style["certificate-divider"]} />
                  <h5 className={Style["certificate-text1"]}>Date</h5>
                </div>
                <div className={Style["certificate-bottom-image"]}>
                  {/* <img src={ImgCertificateStamp.src} sizes="100" alt="certificate-img" /> */}
                </div>
                <div className={Style["certificate-bottom-sign"]}>
                  <div className={Style["certificate-signature"]}>
                    <img src={ImgSignature.src} alt="certificate-signature" />
                  </div>
                  <div className={Style["certificate-divider"]} />
                  <h5 className={`${Style["certificate-text1"]} ${Style["signature"]}`}>Founder at Hacking HR</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TemplateEvent;