import React, { useState, useContext, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from 'next/navigation'
import axios from "axios";
import { useRouter } from "next/router";
import { Dropdown, MenuProps, Avatar, Modal } from "antd";

import { Context } from '../../../context';

import { INTERNAL_LINKS, CASE_PARRAF } from "../../../enum";
import { CustomButton } from "../../index";
import IconMenu from "../../../public/img/icon-menu-outline.svg";
import { CloseCircleFilled } from "@ant-design/icons";
import Style from "./index.module.css";

import LogoSidebar from "../../../public/img/Logo-header.svg";
import LoginModal from "../../antdComponents/LoginModal";

const LandingHeader = () => {
  const [modal, setModal] = useState(false);
  const [isLoginBul, setIsLoginBul] = useState(true)
  const [text, setText] = useState([])
  const [drawer, setDrawer] = useState(false);
  const [maxWidth440, setMaxWidth440] = useState(false);
  const [bulModalCase, setBulModalCase] = useState(false)
  let router = useRouter()
  const pathname = usePathname();

  const { userProfile, getUser, setBulSideBar, parraf, next } = useContext(Context)

  const { parrafHeader } = parraf
  const { bulSideBar } = next

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setBulModalCase(true);
  };

  useEffect(() => {
    if(parrafHeader.id){
      setText(JSON.parse(parrafHeader.text))
    }
  },[parrafHeader])

  useEffect(() => {
    // logic to manage the size of registration and login buttons
    const updateWindowWidth = () => {
      setMaxWidth440(window.innerWidth <= 1440);
    };

    window.addEventListener('resize', updateWindowWidth);

    updateWindowWidth();

    return () => {
      window.removeEventListener('resize', updateWindowWidth);
    };
  }, []);
  
  useEffect(() => {
    if(localStorage.getItem("session") && !axios.defaults.headers.common.Authorization){
      getUser()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])

  const items: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <Link legacyBehavior href={`${INTERNAL_LINKS.COMMUNITY}#about`}>
          {text[3]}
        </Link>
      ),
    },
    {
      key: "2",
      label: (
        <Link legacyBehavior href={`${INTERNAL_LINKS.COMMUNITY}#howitworks`}>
          {text[4]}
        </Link>
      ),
    },
    {
      key: "3",
      label: (
        <Link legacyBehavior href={`${INTERNAL_LINKS.COMMUNITY}#community`}>
          {text[5]}
        </Link>
      ),
    },
    {
      key: "4",
      label: (
        <Link legacyBehavior href={`${INTERNAL_LINKS.COMMUNITY}/contact`}>
          contact
        </Link>
      ),
    },
  ];

  return (
    <>
      <div className={Style["lading-header-conference"]} style={bulSideBar ? {width: 'calc(100% - 400px)', transition:'all ease-in-out 1s'} : {width: '100%', transition:'all ease-in-out 1s'}}>
        <div className={Style["container"]}>
          <div className={Style["public-header-left-conference"]}>
            <div className={Style["hr-logo"]}>
              <Link href={`${INTERNAL_LINKS.LANDING_PAGUE}`} passHref>
                <Image src={LogoSidebar} width={65} height={65} alt="sidebar-logo" />
              </Link>
            </div>
          </div>
          <input id="checkbox" className={Style["checkboxHiden"]} type="checkbox" style={{ zIndex: "100" }} />
          <label htmlFor="checkbox" className={Style["conteiner-icon-menu"]}>
            <Image src={IconMenu} width={65} height={65} alt="icon-menu" />
          </label>
          <div className={Style["public-header-right"]}>
            <div className={Style["public-conference-links"]}>
              <Link legacyBehavior href={INTERNAL_LINKS.LANDING_PAGUE}>
                <a className={`${Style["description-header"]} ${pathname === INTERNAL_LINKS.LANDING_PAGUE ? Style['nav-link-active'] : ''}`}>{text[1]}</a>
              </Link>
          </div>
          <div className={Style["public-conference-links"]}>
            <Dropdown menu={{ items }} 
              overlayStyle={{ 
                // top: "100px", 
                position: "fixed", zIndex: 10000 }}
              >
              <Link
                href={`${INTERNAL_LINKS.COMMUNITY}`}
                className={`${Style["description-header"]} ${pathname === INTERNAL_LINKS.COMMUNITY ? Style['nav-link-active'] : ''}`}>{text[2]}</Link>
              {/* <a className={`${Style["description-header"]} ${pathname === INTERNAL_LINKS.COMMUNITY ? Style['nav-link-active'] : ''}`}>{text[2]}</a> */}
            </Dropdown>
          </div>
          {/* <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={INTERNAL_LINKS.LEARNING_PROGRAMS}>
              <a className={`${Style["description-header"]} ${pathname === INTERNAL_LINKS.LEARNING_PROGRAMS ? Style['nav-link-active'] : ''}`}>{text[7]}</a>
            </Link>
          </div> */}
          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={`${INTERNAL_LINKS.EVENTS}`}>
              <a className={`${Style["description-header"]} ${pathname === INTERNAL_LINKS.EVENTS ? Style['nav-link-active'] : ''}`}>{text[8]}</a>
            </Link>
          </div>
          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={INTERNAL_LINKS.RESOURCES}>
              <a className={`${Style["description-header"]} ${pathname === INTERNAL_LINKS.RESOURCES ? Style['nav-link-active'] : ''}`}>{text[9]}</a>
            </Link>
          </div>
          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={INTERNAL_LINKS.PRICING}>
              <a className={`${Style["description-header"]} ${pathname === INTERNAL_LINKS.PRICING ? Style['nav-link-active'] : ''}`}>{text[10]}</a>
            </Link>
          </div>
          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={INTERNAL_LINKS.BLOGS_PAGUE}>
              <a className={`${Style["description-header"]} ${pathname === INTERNAL_LINKS.BLOGS_PAGUE ? Style['nav-link-active'] : ''}`}>{text[11]}</a>
            </Link>
          </div>
          <div className={Style["public-conference-links"]}>
            <Link legacyBehavior href={INTERNAL_LINKS.CONTACT}>
              <a className={`${Style["description-header"]} ${pathname === INTERNAL_LINKS.CONTACT ? Style['nav-link-active'] : ''}`}>{text[12]}</a>
            </Link>
          </div>
          <div className={Style["hidden-button-situation"]}>
            <CustomButton
              className={Style["button-speaker"]}
              text={text[13]}
              size="sm2"
              type="primary"
              style={{ padding: "5px", width: "122px", height: "40px", marginTop: "10px", borderRadius: "25px" }}
              onClick={(e:React.MouseEvent<HTMLButtonElement>) => {
                setIsLoginBul(false)
                handleClick(e)
              }}
            />
          </div>
          <div className={Style["hidden-button-situation"]}>
            <CustomButton
              className={Style["button-speaker"]}
              text={text[14]}
              size="sm2"
              type="primary"
              style={{
                padding: "5px",
                width: "122px",
                height: "40px",
                marginTop: "10px",
                marginBottom: "10px",
                borderRadius: "25px",
              }}
              onClick={(e:React.MouseEvent<HTMLButtonElement>) => {
                setIsLoginBul(true)
                handleClick(e)
              }}
            />
          </div>
          <div className={Style["public-header-right-channel2"]}>
            <CustomButton
              className={Style["button-speaker"]}
              text={text[13]}
              size="sm2"
              type="primary"
              style={{ 
                padding: "5px",
                width: maxWidth440 ? "130px" : "150px",
                height: maxWidth440 ? "40px" : "45px",
                borderRadius: "25px" 
              }}
              onClick={(e:React.MouseEvent<HTMLButtonElement>) => {
                setIsLoginBul(false) 
                handleClick(e)
              }}
            />
            <CustomButton
              className={Style["button-speaker"]}
              text={text[14]}
              size="sm2"
              type="primary"
              style={{ 
                padding: "5px",
                width: maxWidth440 ? "130px" : "150px",
                height: maxWidth440 ? "40px" : "45px",
                marginLeft: "15px", borderRadius: "25px" 
              }}
              onClick={(e:React.MouseEvent<HTMLButtonElement>) => {
                setIsLoginBul(true)
                handleClick(e)
              }}
            />
          </div>

          {(userProfile?.role === 'admin') && <div className={(userProfile?.role === 'admin') ? Style["container-admin"]: Style["container-admin-h"]} onClick={() => {}}>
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
          </div></a>}
        </div>
      </div>
      </div>
      <div className={Style["space-channel"]}></div>
      <LoginModal openModal={modal} closeModal={setModal} isLoginBul={isLoginBul} />
    </>
  );
};

export default LandingHeader;
