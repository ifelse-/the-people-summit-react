import React, { useEffect, useState, useContext, useRef } from "react";
import { CustomButtonSummit } from "../../../components";
import { CloseCircleFilled } from "@ant-design/icons";
import { Dropdown, Menu, Space, Modal, notification } from "antd"
import { DownOutlined } from "@ant-design/icons";
import { convertToLocalTime } from "../../../utils/format";
import IconLogo from "../../../public/img/logo-sidebar.svg";
import moment from "moment";
import clsx from "clsx";
import { Context } from "../../../context";
import {LoginModal} from "../../../components";

import Style from "./index.module.css";

// import "./style.scss";

const ButtonsAgenda = ({
    panels,
    setActiveMessages,
    allMySessions,
    updateData,
}) => {
    const { userProfile, addedToPersonalAgenda } = useContext(Context);

    const { usersAddedToThisAgenda, id, panelName, description, startDate, endDate, timeZone, type } = panels

    const [bulAddedToMyAgenda, setBulAddedToMyAgenda] = useState(false)
    const [toMyPersonalAgenda, setToMyPersonalAgenda] = useState(false)
    let bulContactHub = false
    const loginForm = useRef(null)
    const [bulModalCase,setBulModalCase] = useState(false)
    const [modal, setModal] = useState(false)

    const convertedStartTime = convertToLocalTime(
        startDate,
        timeZone
    );

    const convertedEndTime = convertToLocalTime(
        endDate,
        timeZone
    );

    const functionAddedToMyAgenda = () => {

        const data = {
            PanelId: id,
            startTime: startDate,
            endTime: endDate,
            panelType: type,
            type: "Added",
        }

        // if (userProfile?.registerConference2023) {


        if(userProfile?.id){
            if (type === "Panels") {
                addedToPersonalAgenda({data, callback: () => {
                    setBulAddedToMyAgenda(true)
                    updateData()
                }})
            } else {

                let arrayVerificacionSessions = []

                for (let i = 0; i < allMySessions.length; i++) {

                    if (allMySessions[i].type !== "Panels") {

                        const startDateCompare = convertToLocalTime(
                            allMySessions[i].startDate,
                            allMySessions[i].timeZone
                        )

                        const endDateCompare = convertToLocalTime(
                            allMySessions[i].endDate,
                            allMySessions[i].timeZone
                        )

                        if (moment(startDateCompare, 'YYYY-MM-DD hh:mm a').isBefore(moment(convertedStartTime, 'YYYY-MM-DD hh:mm a'), 'minute') === true && moment(endDateCompare, 'YYYY-MM-DD hh:mm a').isAfter(moment(convertedStartTime, 'YYYY-MM-DD hh:mm a'), 'minute') === true) {
                            arrayVerificacionSessions.push(allMySessions[i])
                        }
                        if (moment(startDateCompare, 'YYYY-MM-DD hh:mm a').isBefore(moment(convertedEndTime, 'YYYY-MM-DD hh:mm a'), 'minute') === true && moment(endDateCompare, 'YYYY-MM-DD hh:mm a').isAfter(moment(convertedEndTime, 'YYYY-MM-DD hh:mm a'), 'minute') === true) {
                            arrayVerificacionSessions.push(allMySessions[i])
                        }
                        if (moment(convertedStartTime, 'YYYY-MM-DD hh:mm a').isBefore(moment(startDateCompare, 'YYYY-MM-DD hh:mm a'), 'minute') === true && moment(convertedEndTime, 'YYYY-MM-DD hh:mm a').isAfter(moment(startDateCompare, 'YYYY-MM-DD hh:mm a'), 'minute') === true) {
                            arrayVerificacionSessions.push(allMySessions[i])
                        }
                        if (moment(convertedStartTime, 'YYYY-MM-DD hh:mm a').isBefore(moment(endDateCompare, 'YYYY-MM-DD hh:mm a'), 'minute') === true && moment(convertedEndTime, 'YYYY-MM-DD hh:mm a').isAfter(moment(endDateCompare, 'YYYY-MM-DD hh:mm a'), 'minute') === true) {
                            arrayVerificacionSessions.push(allMySessions[i])
                        }
                        if (moment(startDateCompare, 'YYYY-MM-DD hh:mm a').format('YYYY-MM-DD hh:mm a') === moment(convertedStartTime, 'YYYY-MM-DD hh:mm a').format('YYYY-MM-DD hh:mm a')) {
                            arrayVerificacionSessions.push(allMySessions[i])
                        }
                        if (moment(endDateCompare, 'YYYY-MM-DD hh:mm a').format('YYYY-MM-DD hh:mm a') === moment(convertedEndTime, 'YYYY-MM-DD hh:mm a').format('YYYY-MM-DD hh:mm a')) {
                            arrayVerificacionSessions.push(allMySessions[i])
                        }
                    }
                }

                if (arrayVerificacionSessions.length === 0) {
                    addedToPersonalAgenda({data, callback: () => {
                        updateData()
                        setBulAddedToMyAgenda(true)
                    }})
                } else {
                    notification.error({
                        message: "ERROR:",
                        description: "You already registered for a session on this same date and same time, You can't register for two sessions on the same date and same time.",
                    });
                }

            }
        }else{

        }

        // } else {
        //     setActiveMessages(true)
        //     setTimeout(() => {
        //         setActiveMessages(false)
        //     }, 2000);
        // }
    }

    const functionRemoveToMyAgenda = (data) => {
        addedToPersonalAgenda({data, callback:() => {
            updateData()
        }})
    }

    const downloadDropdownOptions = () => (
        [
            {
                key: '1',
                label: (<p onClick={(e) => {
                    onClickDownloadCalendar(e);
                }}>Download ICS File</p>),
            },
            {
                key: '2',
                label: (<p onClick={(e) => {
                    onClickAddGoogleCalendar(e)
                }}>Add to Google Calendar</p>),
            },
            {
                key: '3',
                label: (<p onClick={(e) => {
                    onClickAddYahooCalendar(e)
                }}>Add to Yahoo Calendar</p>),
            },
        ]
    );
    
    const downloadDropdownOptionss = () => (
            <Menu style={{ position: "relative", bottom: "70px" }}>
            <Menu.Item key="1">
                <span onClick={(e) => onClickDownloadCalendar(e)}>
                    Download ICS File
                </span>
            </Menu.Item>
            <Menu.Item key="2">
                <span onClick={(e) => onClickAddGoogleCalendar(e)}>
                    Add to Google Calendar
                </span>
            </Menu.Item>
            <Menu.Item key="3">
                <span onClick={(e) => onClickAddYahooCalendar(e)}>
                    Add to Yahoo Calendar
                </span>
            </Menu.Item>
        </Menu>
    );

    const userTimezone = moment.tz.guess();

    const onClickDownloadCalendar = (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.open(
            `${process.env.NEXT_PUBLIC_APP_API_ENDPOINT}public/speakers/ics/${id}?userTimezone=${userTimezone}`,
            "_blank"
        );
    };

    const onClickAddGoogleCalendar = (e) => {
        e.preventDefault();
        e.stopPropagation();
        let googleCalendarUrl = `http://www.google.com/calendar/event?action=TEMPLATE&text=${encodeURIComponent(
            panelName
        )}&dates=${convertedStartTime.format("YYYYMMDDTHHmmss")}/${convertedEndTime.format("YYYYMMDDTHHmmss")}&details=${encodeURIComponent(
            description
        )}&location=https://thepeoplesummit.io/&trp=false&sprop=https://www.hackinghrlab.io/&sprop=name:`;
        window.open(googleCalendarUrl, "_blank");
    };

    const onClickAddYahooCalendar = (e) => {
        e.preventDefault();
        e.stopPropagation();
        let yahooCalendarUrl = `https://calendar.yahoo.com/?v=60&st=${convertedStartTime.format("YYYYMMDDTHHmmss")}&et=${convertedEndTime.format("YYYYMMDDTHHmmss")}&title=${encodeURIComponent(
            panelName
        )}&desc=${encodeURIComponent(
            description
        )}&in_loc=https://thepeoplesummit.io/`;
        window.open(yahooCalendarUrl, "_blank");
    };

    useEffect(() => {
        if (userProfile.id !== undefined) {
            setBulAddedToMyAgenda(false)
            for (let i = 0; i < usersAddedToThisAgenda.length; i++) {
                if (Number(usersAddedToThisAgenda[i]) === Number(userProfile.id)) {
                    setBulAddedToMyAgenda(true)
                }
            }
        }
    }, [userProfile, setBulAddedToMyAgenda, usersAddedToThisAgenda])
    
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

    return (
        <>
            {/* <button
                className={bulAddedToMyAgenda ? Style["button-added"] : Style["button-add"]}
                onClick={(e) => {
                    e.preventDefault()
                    if(userProfile?.id !== -1){
                        if (bulAddedToMyAgenda) {
                            functionRemoveToMyAgenda({
                                PanelId: id,
                                type: "Remove"
                            })
                            setBulAddedToMyAgenda(false)
                        } else {
                            setToMyPersonalAgenda(true)
                        }
                    }else{
                        setModal(true)
                    }
                    
                }}
            >
                {bulAddedToMyAgenda ? `ADDED TO MY PERSONAL AGENDA` : `ADD TO MY PERSONAL AGENDA`}
            </button>
            {bulAddedToMyAgenda && */}
            {userProfile.id !== -1 ? <div style={{ position: 'relative' }}>
                <button
                    className={Style["button-download"]}
                    style={{ marginTop: '10px' }}
                    onClick={(e) => { e.preventDefault() }}
                >
                    DOWNLOAD CALENDAR REMINDER
                </button>
                <Dropdown
                    menu={{
                        items: downloadDropdownOptions() as any
                    }}
                >
                    <span
                        style={{ position: "absolute", width: "100%", top: "10px", left: "0px", opacity: "0%", height: "35px", zIndex: "1000" }}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                    >
                        <Space>
                            <DownOutlined />
                        </Space>
                    </span>
                </Dropdown>
            </div> : <button
                className={Style["button-download"]}
                style={{ marginTop: '10px' }}
                onClick={() => {
                    setBulModalCase(true);
                    cargSnippets()
                }}
            >
                DOWNLOAD CALENDAR REMINDER
            </button>}
            <div style={{ height: "10px", width: "200px" }}></div>
            <Modal
                className={clsx("custom-modal")}
                wrapClassName={clsx("custom-modal-wrap")}
                title={
                    <div className={Style["custom-modal-title"]}style={{margin:'0px'}}>
                        <h3>Are you sure?</h3>
                    </div>
                }
                centered
                onCancel={() => setToMyPersonalAgenda(false)}
                open={toMyPersonalAgenda}
                closable={true}
                footer={[]}
                width={"400px"}
                style={{background:'white',borderRadius:'20px'}}
                closeIcon={<CloseCircleFilled className={Style["custom-modal-close"]} />}
            >
                <div className={Style["container-buttons"]} style={{background:'white',margin:'0px', marginTop:'30px', height:'auto'}}>
                    <CustomButtonSummit
                        key="Cancel"
                        text="Cancel"
                        type="primary outlined"
                        style={{
                            padding: "10px 40px",
                            height: "10px",
                            background:
                              "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
                            borderRadius: 0,
                            border: 0,
                            color:'white'
                        }}
                        size="xs"
                        className={Style["button-modal"]}
                        // style={{ padding: "0px 10px" }}
                        onClick={() => setToMyPersonalAgenda(false)}
                    />
                    <CustomButtonSummit
                        key="Confirm"
                        text="Confirm"
                        type="primary"
                        size="xs"
                        className={Style["button-modal"]}
                        style={{
                            padding: "10px 40px",
                            marginLeft:'20px',
                            height: "10px",
                            background:
                              "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
                            borderRadius: 0,
                            border: 0,
                        }}
                        onClick={() => {
                            functionAddedToMyAgenda()
                            setToMyPersonalAgenda(false)
                        }}
                    />
                </div>
            </Modal>
            <LoginModal openModal={modal} closeModal={setModal} isLoginBul={true} />
            <Modal
                width={"1000px"}
                footer={null}
                open={bulModalCase}
                onCancel={() => setBulModalCase(false)}
            >
                <div id="login-container-3" className={Style["login-container"]} ref={loginForm}>
                </div>
            </Modal>  
        </>
    );
};

export default ButtonsAgenda;