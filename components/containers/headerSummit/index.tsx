import React, { useState, useContext, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import axios from "axios";
import moment from "moment";
import { useRouter } from "next/router";
import { convertToLocalTime } from "../../../utils/format";
import { Dropdown, MenuProps, Avatar, Modal } from "antd";

import { Context } from "../../../context";
import TimeZoneList from "../../../enum/TimezoneList";

import { Links2024, Links2025, CASE_PARRAF } from "../../../enum";
import { CustomButtonSummit } from "../../index";
import IconMenu from "../../../public/img/icon-menu-outline.svg";
import { CloseCircleFilled } from "@ant-design/icons";
import Style from "./index.module.css";

import LogoSidebar from "../../../public/img/logo-headerSUMMIT.svg";
import LoginModal from "../../antdComponents/LoginModal";

const LandingHeader = () => {
  const [modal, setModal] = useState(false);
  
  const [isLoginBul, setIsLoginBul] = useState(true);
  const [text, setText] = useState([]);

  let bulContactHub = false
  const loginForm = useRef(null)
  const [bulModalCase,setBulModalCase] = useState(false)

  const [drawer, setDrawer] = useState(false);
  const [eventLive, setEventLive] = useState<any>(undefined);
  const [maxWidth440, setMaxWidth440] = useState(false);
  let router = useRouter();
  const pathname = usePathname();

  const { userProfile, getUser, setBulSideBar, parraf, next, speakers } = useContext(Context);
  const { allPanelsOfOneUser:mySessions, allPanels } = speakers

  const { parrafHeader } = parraf;
  const { bulSideBar } = next;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setBulModalCase(true);
    cargSnippets()
  };

  useEffect(() => {
    if (parrafHeader.id) {
      setText(JSON.parse(parrafHeader.text));
    }
  }, [parrafHeader]);

  useEffect(() => {
    // logic to manage the size of registration and login buttons
    const updateWindowWidth = () => {
      setMaxWidth440(window.innerWidth <= 1440);
    };

    window.addEventListener("resize", updateWindowWidth);

    updateWindowWidth();

    return () => {
      window.removeEventListener("resize", updateWindowWidth);
    };
  }, []);

  useEffect(() => {
    if (
      localStorage.getItem("session") &&
      !axios.defaults.headers.common.Authorization
    ) {
      getUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cargSnippets = () => {
    let data:any = window
    if(loginForm.current){
        if(data.hbspt && !bulContactHub && loginForm.current.children.length <= 1){
            bulContactHub = true
            data.hbspt.forms.create({
                region: "na1",
                portalId: "44528938",
                formId: "e68235c9-dcf2-473c-b162-ea5f63d7cb2d",
                target: `#${loginForm.current.id}`
            });
        }else{
            setTimeout(() => {
                cargSnippets()
            }, 500);
        } 
    }else{
        setTimeout(() => {
            cargSnippets()
        }, 500);
    } 
  }

  const searchTimeZone = (timezone) => {
    let currentTimezone:any = TimeZoneList.find(
      (item) => item.value === timezone
    );

    if (currentTimezone) {
      currentTimezone = currentTimezone.utc[0];
    } else {
      currentTimezone = timezone;
    }

    return currentTimezone;
  };

  const showLiveSituation = useCallback((events) => {

    const showButtonFunction = (startAndEndTimes, timezone) => {
      let bul = false;

      let dateNow = moment(moment.utc(), "YYYY-MM-DD hh:mm a").tz(searchTimeZone(timezone))?.format("YYYYMMDDHHmm");

      startAndEndTimes.forEach((time) => {
        if (bul === false) {
          if (
            Number(dateNow) >=
            Number(moment(time?.startTime, "YYYY-MM-DD hh:mm a")?.subtract(5, "minute")?.format("YYYYMMDDHHmm")) &&
            Number(dateNow) <
            Number(moment(time?.endTime, "YYYY-MM-DD hh:mm a")?.add(1, "minute")?.format("YYYYMMDDHHmm"))
          ) {
            bul = true;
          }
        }
      });

      return bul;
    };

    const eventSelected = events.filter((data) => showButtonFunction(
      [{startTime: data?.startDate, endTime: data?.endDate}],
      data?.timeZone,
    ) === true );

    return eventSelected[0];
  }, []);

  const filterPanels = (data) => {
    return data?.filter((dataInfo) => dataInfo.status === 'active')
  }

  const fixDistribution = (data) => {

    const arrayOrderTime = data.sort((a, b) => {
      let aTime:any = convertToLocalTime(a.startDate, a.timeZone).format("YYYY");
      let bTime:any = convertToLocalTime(b.startDate, b.timeZone).format("YYYY");

      let aTimeRest:any = convertToLocalTime(a.startDate, a.timeZone).format(
        "MMDDHHmm"
      );
      let bTimeRest:any = convertToLocalTime(b.startDate, b.timeZone).format(
        "MMDDHHmm"
      );

      return Number(bTime - bTimeRest) - Number(aTime - aTimeRest);
    });

    return arrayOrderTime
  }

  useEffect(() => {
    setEventLive(showLiveSituation(filterPanels(fixDistribution(allPanels))));
  }, [allPanels, setEventLive, showLiveSituation]);

  const INTERNAL_LINKS_SUMMIT = () => {
    if(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact"){
      return Links2025
    }else if(pathname === "/2024" || pathname === "/2024/SpeakersSummit" || pathname === "/2024/AgendaSummit" || pathname === "/2024/SponsorsSummit" || pathname === "/2024/contact"){
      return Links2024
    }
  }
  
  return (
  <>
     {eventLive !== undefined && (
      <div className={Style["new-space-live"]} onClick={() => {
        let daysSelected = {
          '20240325':'https://www.linkedin.com/feed/update/urn:li:activity:7178047748984774656',
          '20240326':'https://www.linkedin.com/video/live/urn:li:ugcPost:7178428185120763904/?actorCompanyId=11298508',
          '20240327':'https://www.linkedin.com/video/live/urn:li:ugcPost:7178790880131129345/',
          '20240328':'https://www.linkedin.com/events/thepeoplesummit-day47174429082535825408/theater/',
          '20240329':'https://www.linkedin.com/events/thepeoplesummit-day57174429876257501184/theater/',
        }

        let dateNow = moment(moment.utc(), "YYYY-MM-DD hh:mm a")
          .tz(searchTimeZone(eventLive?.timeZone))
          ?.format("YYYYMMDD");

        window.open(daysSelected[dateNow], "_blank");
      }}>
        <div className={Style["live-circle"]}></div>
        <div>LIVE</div>
        <p>: {eventLive?.panelName}</p>
      </div>
    )}
    <div
      className={eventLive !== undefined ? Style["lading-header-conference-live"] : Style["lading-header-conference"]}
      style={
        bulSideBar
          ? { width: "calc(100% - 400px)", transition: "all ease-in-out 1s" }
          : { width: "100%", transition: "all ease-in-out 1s" }
      }
    >
      <div className={Style["container"]}>
        <div className={Style["public-header-left-conference"]}>
          <div className={Style["hr-logo"]}>
            <Link href={`${INTERNAL_LINKS_SUMMIT().HOME_SUMMIT}`} passHref>
              <Image
                src={LogoSidebar}
                width={227}
                height={66}
                alt="sidebar-logo"
              />
            </Link>
          </div>
        </div>
        <input
          id="checkbox"
          className={Style["checkboxHiden"]}
          type="checkbox"
          style={{ zIndex: "100" }}
        />
        <label htmlFor="checkbox" className={Style["conteiner-icon-menu"]}>
          <Image src={IconMenu} width={65} height={65} alt="icon-logo" />
        </label>
        <div className={Style["public-header-right"]}>
          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT().HOME_SUMMIT}>
              <a
                className={`${Style["description-header"]} ${
                  pathname === INTERNAL_LINKS_SUMMIT().HOME_SUMMIT // cambiar por el path correcto  ej: INTERNAL_LINKS_SUMMIT.LANDING_PAGUE
                    ? Style["nav-link-active"]
                    : ""
                }`}
              >
                HOME
              </a>
            </Link>
          </div>

          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT().SPEAKERS_SUMMIT}>
              <a
                className={`${Style["description-header"]} ${
                  pathname === INTERNAL_LINKS_SUMMIT().SPEAKERS_SUMMIT
                    ? Style["nav-link-active"]
                    : ""
                }`}
              >
                SPEAKERS
              </a>
            </Link>
          </div>

          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT().AGENDA_SUMMIT}>
              <a
                className={`${Style["description-header"]} ${
                  pathname === INTERNAL_LINKS_SUMMIT().AGENDA_SUMMIT
                    ? Style["nav-link-active"]
                    : ""
                }`}
              >
                AGENDA
              </a>
            </Link>
          </div>

          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT().CONTACT}>
              <a
                className={`${Style["description-header"]} ${
                  pathname === INTERNAL_LINKS_SUMMIT().CONTACT
                    ? Style["nav-link-active"]
                    : ""
                }`}
              >
                CONTACT
              </a>
            </Link>
          </div>
          
          {(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact") ?
          <>
          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={Links2024.HOME_SUMMIT}>
              <a
                className={`${Style["description-header"]} ${
                  pathname === Links2024.HOME_SUMMIT
                    ? Style["nav-link-active"]
                    : ""
                }`}
              >
                2024 SUMMIT
              </a>
            </Link>
          </div>
          <div className={Style["public-header-right-channel2"]}>
            {userProfile?.registerConference2024 ? (
              <div
                style={{
                  background: "#00b574",
                  color: "white",
                  height: "40px",
                  padding: "10px",
                  fontWeight: "700",
                  fontSize: "20px",
                  borderRadius: "5px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  marginRight: "10px",
                }}
              >
                You Are Now Registered!
              </div>
            ) : <CustomButtonSummit
              className={Style["button-speaker-2"]}
              text={"REGISTER NOW"}
              size="lg"
              type="primary"
              style={{
                marginLeft: "16px",
                maxWidth: "170px",
                display: "flex",
                justifyContent: "center",
              }}
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                setIsLoginBul(false);
                handleClick(e);
              }}
            />}

          </div>
          </>
          :
          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={Links2025.HOME_SUMMIT}>
              <a
                className={`${Style["description-header"]} ${
                  pathname === Links2025.HOME_SUMMIT
                    ? Style["nav-link-active"]
                    : ""
                }`}
              >
                2025 SUMMIT
              </a>
            </Link>
          </div>
          }


        </div>
      </div>
    </div>
    <div className={eventLive !== undefined ? Style["space-channel-live"] : Style["space-channel"]}></div>
    <LoginModal
      openModal={modal}
      closeModal={setModal}
      isLoginBul={isLoginBul}
    />
    <Modal
      width={"1000px"}
      footer={null}
      open={bulModalCase}
      onCancel={() => setBulModalCase(false)}
    >
      <div id="login-container" className={Style["login-container"]} ref={loginForm}>
      </div>
    </Modal>   
  </>
  );
};

export default LandingHeader;
