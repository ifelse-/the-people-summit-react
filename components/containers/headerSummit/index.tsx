import React, { useState, useContext, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import axios from "axios";
import { useRouter } from "next/router";
import { Dropdown, MenuProps, Avatar } from "antd";

import { Context } from "../../../context";

import { INTERNAL_LINKS_SUMMIT, CASE_PARRAF } from "../../../enum";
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
  const [drawer, setDrawer] = useState(false);
  const [maxWidth440, setMaxWidth440] = useState(false);
  let router = useRouter();
  const pathname = usePathname();

  const { userProfile, getUser, setBulSideBar, parraf, next } =
    useContext(Context);

  const { parrafHeader } = parraf;
  const { bulSideBar } = next;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setModal(true);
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

  return (
    <>
      <div
        className={Style["lading-header-conference"]}
        style={
          bulSideBar
            ? { width: "calc(100% - 400px)", transition: "all ease-in-out 1s" }
            : { width: "100%", transition: "all ease-in-out 1s" }
        }
      >
        <div className={Style["container"]}>
          <div className={Style["public-header-left-conference"]}>
            <div className={Style["hr-logo"]}>
              <Link href={`${INTERNAL_LINKS_SUMMIT.HOME_SUMMIT}`} passHref>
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
              <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT.HOME_SUMMIT}>
                <a
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT.HOME_SUMMIT // cambiar por el path correcto  ej: INTERNAL_LINKS_SUMMIT.LANDING_PAGUE
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  HOME
                </a>
              </Link>
            </div>
            {/* <div className={Style["public-conference-links"]}>
              <Link
                legacyBehavior
                href={`${INTERNAL_LINKS_SUMMIT.HIGHLIGHTS_SUMMIT}`}
              >
                <a
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT.HIGHLIGHTS_SUMMIT
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  HIGHLIGHTS
                </a>
              </Link>
            </div> */}
            <div className={Style["public-conference-links"]}>
              <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT.SPEAKERS_SUMMIT}>
                <a
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT.SPEAKERS_SUMMIT
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  SPEAKERS
                </a>
              </Link>
            </div>
            <div className={Style["public-conference-links"]}>
              <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT.AGENDA_SUMMIT}>
                <a
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT.AGENDA_SUMMIT
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  AGENDA
                </a>
              </Link>
            </div>
            <div className={Style["public-conference-links"]}>
              <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT.CONTACT}>
                <a
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT.CONTACT
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  CONTACT
                </a>
              </Link>
            </div>

            <div className={Style["public-header-right-channel2"]}>
              {/* <CustomButtonSummit
                className={Style["button-speaker-1"]}
                text={"PARTNERS"}
                size="lg"
                type="primary"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  setIsLoginBul(true);
                  handleClick(e);
                }}
              /> */}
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
            {/* <div
              className={
                userProfile?.role === "admin" &&
                CASE_PARRAF[router.pathname] !== undefined
                  ? Style["container-admin"]
                  : Style["container-admin-h"]
              }
              onClick={() => setBulSideBar(!bulSideBar)}
            >
              {bulSideBar ? (
                <CloseCircleFilled
                  style={{
                    width: "100%",
                    height: "100%",
                    fontSize: "50px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "white",
                  }}
                />
              ) : (
                <Avatar
                  src={userProfile?.img}
                  style={{ width: "100%", height: "100%" }}
                />
              )}
            </div> */}
          </div>
        </div>
      </div>
      <div className={Style["space-channel"]}></div>
      {/* {(userProfile?.role === 'admin') && <div className={(userProfile?.role === 'admin') ? Style["container-admin"]: Style["container-admin-h"]} onClick={() => {}}>
            {bulSideBar ? (
              <CloseCircleFilled style={{ width:'100%',height:'100%', fontSize: '50px', display:'flex', justifyContent:'center',alignItems:'center', color:'white' }} />
            ) : (
              <Avatar src={userProfile?.img} style={{ width:'100%',height:'100%' }} />
            )}
          </div>} 
          {(userProfile.id !== -1) && <a href='https://app.hackinghrlab.io/' target='_blank' rel="noreferrer"><div className={Style["container-admin"]}>
            {userProfile?.img ? (
              <Avatar src={userProfile?.img} style={{ width:'100%',height:'100%' }} />
            ) : (
              <Avatar size={65} style={{ width:'100%',height:'100%', fontSize: "20px", display:'flex', justifyContent:'center',alignItems:'center', color:'white' }}>
                {userProfile?.abbrName}
              </Avatar>
            )}
          </div></a>} */}
      <LoginModal
        openModal={modal}
        closeModal={setModal}
        isLoginBul={isLoginBul}
      />
    </>
  );
};

export default LandingHeader;
