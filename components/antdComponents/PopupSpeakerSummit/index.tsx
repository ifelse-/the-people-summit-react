import React, { useContext, useEffect, useState } from "react";
import { Avatar, Dropdown, Modal, Space, Tabs } from "antd";

import IconClose from "../../../public/img/icon-close-modal-summit.svg";
import Arrow from "../../../public/img/arrow-conference-Summit.svg";
import { DownOutlined } from "@ant-design/icons";

import Image from "next/image";
import CollapseComponent from "../CollapseComponent";
import { capitalizeWord, convertToLocalTime } from "../../../utils/format";
import moment from "moment";
import MemberSpeakers from "../../containers/templateEvent/MembersSpeakers";
import downloadDropdownOptions from "../../containers/downloadDropdownOptions";
import { SpeakerProps } from "../../../interfaces/speakers";
import { Context } from "../../../context";
import Style from "./index.module.css";
import ButtonsAgenda from "../../containers/buttonsAgenda";
import LoginModal from "../../antdComponents/LoginModal";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
  speakerId,
  idConferenceRelation,
}: {
  speaker: SpeakerProps | any;
  updatedEvent: any;
  open: boolean;
  funModal: (visible?: boolean, speaker?: {}) => void;
  speakerId: number | string;
  idConferenceRelation?: string | undefined;
}) => {
  const { speakers, getAllPanelsOfOneUser, userProfile } = useContext(Context);
  const [modal, setModal] = useState(false)
  const pathname = usePathname();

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

  const updateData = () => {
    if (userProfile.id !== -1) {
        if(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact"){
          getAllPanelsOfOneUser(userProfile.id, "mySessionss", 'fcb13de1-1cc9-44e7-a517-9163f7899402' )

        }else if(pathname === "/2024" || pathname === "/2024/SpeakersSummit" || pathname === "/2024/AgendaSummit" || pathname === "/2024/SponsorsSummit" || pathname === "/2024/contact"){
          getAllPanelsOfOneUser(userProfile.id, "mySessionss", '7e6588d3-5a1c-481e-b8c7-62db5c73bb2a' )
        }
    }
}

  const hadleFilterStatus = (data) => {
    return data?.allPanelsOfOneUser?.filter((object) => object?.SpeakerPanel?.status === "active");
  };

  useEffect(() => {
    if (speakerId !== undefined && speakerId !== "-1") {
      getAllPanelsOfOneUser(speakerId, "speakers", idConferenceRelation);
    } else if (speakerId === "-1") {
      //this is for external speakers
      getAllPanelsOfOneUser(speakerId, "speakers", idConferenceRelation, speaker);
    }
  }, [speakerId, idConferenceRelation, speaker]);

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
          {/* <EventVideo
            library={libraySelected[0]}
            key={libraySelected[0]?.id}
            isPublicEvent={true}
          /> */}
          {/* <MicroConferenceVideoWrapper
            url={
              libraySelected[0]?.videoUrl ? libraySelected[0]?.videoUrl : null
            }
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
          <b>Description</b>: {panels?.description}
        </p>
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
            <ButtonsAgenda
              setActiveMessages={() => {}}
              panels={panels}
              allMySessions={[]}
              updateData={updateData}
            />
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

  const orderPanelForDay = (data) => {

    let arrayFixed = [];
    let num = -1;
    let titlesDateReady;

    if (data !== undefined) {
      let newArray = data.map(e => e.SpeakerPanel)
      const arrayOrderTime = newArray.sort((a, b) => {
        let aTime:any = convertToLocalTime(a?.startDate, a?.timeZone).format("YYYY");
        let bTime:any = convertToLocalTime(b?.startDate, b?.timeZone).format("YYYY");

        let aTimeRest:any = convertToLocalTime(a?.startDate, a?.timeZone).format(
          "MMDDHHmm"
        );
        let bTimeRest:any = convertToLocalTime(b?.startDate, b?.timeZone).format(
          "MMDDHHmm"
        );

        return Number(bTime - bTimeRest) - Number(aTime - aTimeRest);
      });

      for (let i = 0; i < arrayOrderTime.length; i++) {
        let dateNow:any = arrayOrderTime[i].startDate;
        let timezone:any = arrayOrderTime[i].timeZone;
        if (titlesDateReady !== convertToLocalTime(dateNow, timezone).format('YYYY-MM-DD')) {
          titlesDateReady = convertToLocalTime(dateNow, timezone).format('YYYY-MM-DD');
          num++;
          if (!arrayFixed[num]) {
            arrayFixed.push([]);
          }
          arrayFixed[num].push(arrayOrderTime[i]);
        } else {
          arrayFixed[num].push(arrayOrderTime[i]);
        }
        
        
      }
      return arrayFixed
    }

    return arrayFixed
  }

  const allPanelsConcil = orderPanelForDay(hadleFilterStatus(speakers))?.map((panels, index) => {
    let startTime = convertToLocalTime(panels[0]?.startDate, panels[0]?.timeZone);

    return (
      <div key={index}>
        <p className={Style["title-date"]}>
          <span className={Style["container-arrow-title"]}>
            <img
              src={Arrow.src}
              className={Style["arrow-title"]}
              alt="arrow-title"
              onClick={(e) => activeCollapse(e)}
            />
          </span>
          {startTime?.format("dddd, MMMM DD")}
          <sup>{startTime?.format("Do")?.slice(-2)}</sup>
        </p>
        <div className={Style["data-height"]} style={{ height: "0px" }}>
          <div className={Style["container-collapse-title-change"]} style={{ position: "absolute" }}>
            {/* aqui borre */}
            {panels?.map((panel, index) => {
              return (
                <div key={index} className={Style["container-panel"]}>{content(panel)}</div>
              );
            })}
          </div>
        </div>
      </div>
    );
  });

  // const allPanelsConcil = functionOrderPanels(eventCouncil?.CouncilEventPanels)?.map((panels, index) => {
  //   let startTime = convertToLocalTime(panels[0]?.startDate, eventCouncil?.timezone);

  //   return (
  //     <div key={index} id={index}>
  //       <p className={Style["title-date"]}>
  //         <div className={Style["container-arrow-title"]}>
  //           <img
  //             src={Arrow.src}
  //             className={Style["arrow-title"]}
  //             alt="arrow-title"
  //             onClick={(e) => activeCollapse(e)}
  //           />
  //         </div>
  //         {startTime?.format("dddd, MMMM DD")}
  //         <sup>{startTime?.format("Do")?.slice(-2)}</sup>
  //       </p>
  //       <div className={Style["data-height"]} style={{ height: "0px" }}>
  //         <div className={Style["container-collapse-title-change"]} style={{ position: "absolute" }}>
  //           {panels?.map((panel, index) => {
  //             return (
  //               <CollapseComponent
  //                 index={panel?.id}
  //                 key={index}
  //                 informationCollapse={content(panel)}
  //                 buttons={<div></div>}
  //                 className={"container-panel"}
  //                 style={{ background: "red" }}
  //                 bulShowMore={false}
  //                 bulMessage={panel?.type === "Simulations" ? false : true}
  //               />
  //             );
  //           })}
  //         </div>
  //       </div>
  //     </div>
  //   );
  // });

  return (
    <>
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
              {(speaker?.personalLinks?.linkedin || speaker?.linkedin) && <Link href={speaker?.personalLinks?.linkedin ? speaker?.personalLinks?.linkedin : speaker?.linkedin}><div className={Style["linkedin-icon"]} /></Link>}
            </div>
          </div>
          <div className={Style["part-bottom"]}>
            {/* <div className={Style["link"]}>
              {speaker?.personalLinks?.linkedin ? (
                <>
                  <p style={{ userSelect: "none" }}>Link:</p> <p>{speaker?.personalLinks?.linkedin}</p>
                </>
              ) : (
                <>
                  <p style={{ userSelect: "none" }}>Link:</p> <p>{speaker?.linkedin}</p>
                </>
              )}
            </div> */}
            <div className={Style["biography"]}>
              <p>Biography:</p>
              {speaker?.about && <p>{speaker?.about}</p>}
              {speaker?.description && <p>{speaker?.description}</p>}
            </div>
          </div>
        </div>
        <div className={Style["title-agenda"]}>
          <p className={Style["title"]}>{`${speaker?.firstName} ${speaker?.lastName}'s Session`}</p>
        </div>
        <div>{allPanelsConcil}</div>
        <div className={Style["background"]}></div>
      </Modal>
      <LoginModal
        openModal={modal}
        closeModal={setModal}
        isLoginBul={true}
      />
    </>
  );
};

export default PopupSpeakerSummit;