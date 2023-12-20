import React, { Dispatch, SetStateAction, useState } from "react";
import { Avatar, Dropdown, Modal, Space, Tabs } from "antd";

import Style from "./index.module.css";
import IconClose from "../../../public/img/icon-close-modal-summit.svg";
import Arrow from "../../../public/img/arrow-conference-Summit.svg";

import Profile from "../../../public/img/cheerful-indian-businessman-smiling-closeup-portrait-jobs-career-campaign 1.png";
import Image from "next/image";
import CollapseComponent from "../CollapseComponent";
import { capitalizeWord, convertToLocalTime } from "../../../utils/format";
import moment from "moment";
import { DownOutlined } from "@ant-design/icons";
import MemberSpeakers from "../../containers/templateEvent/MembersSpeakers";
import downloadDropdownOptions from "../../containers/downloadDropdownOptions";
import { SpeakerProps } from "../../../interfaces/speakers";

const EventTypesData = {
  presentation: "Presentation",
  workshop: "Workshop",
  panel: "Panel",
  "peer-to-peer": "Peer-to-Peer Conversation",
  conference: "Conference",
};

const PopupSpeakerSummit = ({
  speaker,
  updatedEvent,
  open = false,
  funModal,
}: {
  speaker: SpeakerProps | any;
  updatedEvent: any;
  open: boolean;
  funModal: (visible?: boolean, speaker?: {}) => void;
}) => {
  const [eventCouncil, setEvent] = useState({
    CouncilEventPanels: [
      {
        id: 1,
        startDate: "2022-05-17 14:55:00.000 +00:00",
        endDate: "2022-05-17 19:00:00.000 +00:00",
        panelName: "panel name",
        hrCreditsBoolean: "No",
        descriptionPanel:
          "This session focuses on enhancing HR effectiveness through the integration of mindfulness and continuous learning strategies. Participants will explore the impact of mindfulness in fostering a more focused, empathetic, and adaptable HR environment. The learning objectives include understanding mindfulness techniques, examining the benefits of lifelong learning in HR, and implementing these practices to improve personal and organizational outcomes. Attendees will leave with actionable insights on incorporating mindfulness and learning into their HR toolkit for better results.",
      },
      {
        id: 2,
        startDate: "2022-06-17 14:55:00.000 +00:00",
        endDate: "2022-06-17 19:00:00.000 +00:00",
        panelName: "panel name 2 ",
      },
    ],
    timezone: "America/Los_Angeles",
  });

  const [dataCategoriesState, setDataCategoriesState] = useState()
  const [bulModalConfirmDetail, setBulModalConfirmDetail] = useState(false)
  const [bulModal, setBulModal] = useState(false)
  const [startDate, setStartDate] = useState('')
  const [changeSituation, setChangeSituation] = useState(false)
  const [timeZone, setTmeZone] = useState('')
  const [statePanel, setStatePanel] = useState({
      id: '',
      link: '',
      type: ''
  })

  useEffect(() => {
    let objectAllCategories = {}

    allCategories.forEach((category) => {
        objectAllCategories[`${category.value}`] = category.title
    })

    setDataCategoriesState(objectAllCategories)
}, [allCategories, setDataCategoriesState])

  let userTimezone = moment.tz.guess();
  let clockAnimation;
  let clockAnimation2;

  if (userTimezone.includes("_")) {
    userTimezone = userTimezone?.split("_")?.join(" ");
  }

  const functionOrderPanels = (panels) => {
    if (panels !== undefined) {
      let arrayFixed = [];
      let num = -1;
      let titlesDateReady;

      const arrayOrderTime = panels?.sort((a, b) => {
        let aTime = convertToLocalTime(a?.startDate, eventCouncil?.timezone)?.format("YYYY");
        let bTime = convertToLocalTime(b?.startDate, undefined)?.format("YYYY");

        let aTimeRest = convertToLocalTime(a?.startDate, eventCouncil?.timezone)?.format("MMDDHHmm");
        let bTimeRest = convertToLocalTime(b?.startDate, eventCouncil?.timezone)?.format("MMDDHHmm");

        return Number(Number(bTime) - Number(bTimeRest)) - Number(Number(aTime) - Number(aTimeRest));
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

  const containerActions = (panel) => {
    <div></div>
  };

  const content = (panels: any) => {
    let categories
        let bulTime

        if (dataCategoriesState !== undefined) {
            categories = panels?.category?.map((data, index) => {
                if (panels?.category?.length !== index + 1) {
                    return (<span className="date-panels" key={index}> {dataCategoriesState[data]} |</span>)
                } else {
                    return (<span className="date-panels" key={index}> {dataCategoriesState[data]}</span>)
                }
            })
        }

        const dateNow = moment(moment.utc(), 'YYYY-MM-DD hh:mm a').tz(searchTimeZone(panels?.timeZone))?.format('YYYYMMDDHHmm')

        if (panels?.type === "Panels") {
            bulTime = ((Number(dateNow) >= Number(moment(panels?.startDate, "YYYY-MM-DD hh:mm a")?.subtract(5, 'minute')?.format('YYYYMMDDHHmm'))) === true)
        } else {
            bulTime = ((Number(dateNow) >= Number(moment(panels?.startDate, "YYYY-MM-DD hh:mm a")?.subtract(5, 'minute')?.format('YYYYMMDDHHmm'))) === true
                && (Number(dateNow) < Number(moment(panels?.endDate, "YYYY-MM-DD hh:mm a")?.add(1, 'minute')?.format('YYYYMMDDHHmm'))) === true)
        }

        return (
            <div className="content-collapse" key={panels?.id}>
                <p className="title-collapse">{panels?.panelName}</p>
                <div className="content-information">
                    <div className="content-first-information">
                        <button
                            className={"button-add-2"}
                            style={{ marginTop: '-5px', marginBottom: '15px' }}
                            onClick={(e) => {
                                e.preventDefault()
                                if (bulTime) {
                                    if (localStorage.getItem("community") === null) {
                                        setStatePanel({
                                            id: panels?.id,
                                            link: panels?.link,
                                            type: panels?.type
                                        })
                                        setChangeSituation(true)
                                        setBulModal(true)
                                    } else {
                                        if (panels?.type === 'Panels') {
                                            window.open(`${INTERNAL_LINKS.MICRO_CONFERENCE}/${panels?.id}?type=2023`, "_blank");
                                        } else {
                                            window.open(`${panels?.link}`, "_blank");
                                        }
                                    }
                                } else {
                                    setTmeZone(panels?.timeZone)
                                    setStartDate(panels?.startDate)
                                    setBulModalConfirmDetail(true)
                                }
                            }}
                        >JOIN SESSION</button>
                        <p className="p-content">Start Time:
                            <span className="date"> {convertToLocalTime(panels?.startDate, panels?.timeZone).format("MM-DD-YYYY hh:mm a")}</span>
                        </p>
                        <p className="p-content">End Time:
                            <span className="date"> {convertToLocalTime(panels?.endDate, panels?.timeZone).format("MM-DD-YYYY hh:mm a")}</span>
                        </p>
                        <p className="p-content">Timezone:
                            <span className="date2">{moment.tz.guess()}</span>
                        </p>
                        <p className="p-content">Session type:
                            <span className="date">{panels?.type}</span>
                        </p>
                        {(panels.type === "Panels") &&
                            <p className="p-content">Panel Topics: {categories}</p>
                        }
                        {(panels.type === "Simulations") &&
                            <p className="p-content">Simulation Topics: {categories}</p>
                        }
                        {(panels?.hrCreditsBoolean !== undefined && panels?.hrCreditsBoolean !== '')
                            &&
                            <p className="p-content">Does this session offer HR credits?:  <span className="date-panels">{(panels?.hrCreditsBoolean === 'No')
                                ? 'NO'
                                : `YES (${panels?.numberOfHRCredits} SHRM + ${panels?.numberOfHRCredits} HRCI | Credit Type: ${panels?.typeHrCredits})`
                            }</span></p>}
                    </div>

                </div>
            </div>
        )
    );
  };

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
            {panels?.map((panel, index) => {
              return (
                <CollapseComponent
                  index={panel?.id}
                  key={index}
                  informationCollapse={content(panel)}
                  buttons={<div></div>}
                  className={"container-panel"}
                  style={{ background: "red" }}
                  bulShowMore={false}
                  bulMessage={panel?.type === "Simulations" ? false : true}
                />
              );
            })}
          </div>
        </div>
      </div>
    );
  });

  return (
    <Modal
      open={open}
      footer={<></>}
      onCancel={() => funModal()}
      className={Style["modal-speaker"]}
      // bodyStyle={{ background: "red" }}
      // style={{ background: "red" }
      // bodyStyle={{ padding: 0, background: "red" }}
      closeIcon={
        <Image
          src={IconClose}
          // height={35}
          alt="icon-close"
          className={Style["icon-close"]}
        />
      }
    >
      <div className={Style["container"]}>
        <div className={Style["part-top"]}>
          <div className={Style["img"]}>
            {speaker?.img ? (
              <Avatar src={speaker?.img} alt="image-profile" className={Style["image-profile"]} />
            ) : (
              <Avatar
                alt="picture-profile"
                className={Style["image-profile"]}
                style={{
                  borderRadius: "50%",
                  fontSize: "30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textTransform: "uppercase",
                }}
              >{`${speaker?.abbrName}`}</Avatar>
            )}
          </div>
          <div className={Style["text-right"]}>
            <p className={Style["name"]}>{`${speaker?.firstName} ${speaker?.lastName}`}</p>
            <p className={Style["profession"]}>{speaker?.titleProfessions}</p>
          </div>
        </div>
        <div className={Style["part-bottom"]}>
          <div className={Style["link"]}>
            {speaker?.personalLinks?.linkedin ? (
              <>
                <p style={{ userSelect: "none" }}>Link:</p> <p>{speaker?.personalLinks?.linkedin}</p>
              </>
            ) : (
              <div style={{ height: "25px" }} />
            )}
          </div>
          <div className={Style["biography"]}>
            <p>Biography:</p>
            <p>
              Lorem Ipsum has been the industry&#39;s standard dummy text ever since the 1500s, when an unknown printer
              took a galley of type and scrambled it to make a type specimen book. It has survived not only five
              centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more
              recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
            </p>
          </div>
        </div>
      </div>
      <div className={Style["title-agenda"]}>
        <p className={Style["title"]}>{`${speaker?.firstName} ${speaker?.lastName}'s Agenda`}</p>
      </div>
      <div>{allPanelsConcil}</div>
      <div className={Style["background"]}></div>
    </Modal>
  );
};

export default PopupSpeakerSummit;
