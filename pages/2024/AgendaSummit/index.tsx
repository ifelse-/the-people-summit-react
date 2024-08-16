import React, { useEffect, useState, useContext, useCallback, useRef } from "react";
import Style from "./index.module.css";

import { Modal, Tabs } from "antd";
import type { TabsProps } from "antd";
import CustomSpeakerSummit from "../../../components/antdComponents/CustomSpeakerSummit";
import { CustomButton, CustomButtonSummit, LayoutSummit } from "../../../components";
import Link from "next/link";
import { Links2024, Links2025, INTERNAL_LINKS } from "../../../enum";
import { convertToLocalTime } from "../../../utils/format";
import { CloseCircleFilled } from "@ant-design/icons";
import Arrow from "../../../public/img/arrow-conference.svg";
import PopupSpeakerSummit from "../../../components/antdComponents/PopupSpeakerSummit";
import IconLogo from "../../../public/img/logo-sidebar.svg";
import MemberSpeakers from "../../../components/containers/templateEvent/MembersSpeakers";
import ButtonsAgenda from "../../../components/containers/buttonsAgenda";
// import downloadDropdownOptions from "../../components/containers/downloadDropdownOptions";
import CollapseComponent from "../../../components/antdComponents/CollapseComponent";
import moment from "moment";
import TimeZoneList from "../../../enum/TimezoneList";
import { Context } from '../../../context';
import Image from "next/image";

const EventTypesData = {
  presentation: "Presentation",
  workshop: "Workshop",
  panel: "Panel",
  "peer-to-peer": "Peer-to-Peer Conversation",
  conference: "Conference",
};

import { GetStaticProps, NextPage } from "next";
import { getAllPanelSpeakersAdminEndPonit, getEvent } from "../../../api";
import Login from "../../../components/containers/Login";
import { usePathname } from "next/navigation";

const Agenda: NextPage<any> = ({ agendaProps, event }) => {
  const [agenda, setAgenda] = useState();
  const { category:allCategories, getAllPanelsOfOneUser, getAllPanelSpeakers, userProfile, speakers, isAuthenticated } = useContext( Context );
  let arrayOfEvents = [];
  let uniqueClasses = [];
  const { allPanelsOfOneUser:mySessions, allPanels } = speakers
  const pathname = usePathname();

  const onChange = (key: string) => {
    console.log(key);
  };

  const ShowAllAgenda = () => {
    arrayOfEvents?.map((e) => {
      activeCollapse({ target: e }, true);
    })
  };

  useEffect(() => {
    arrayOfEvents = uniqueClasses.map((item) => {
      return document.querySelector(`.${item}`)
    });
  }, [uniqueClasses]);

  const [dataCategoriesState, setDataCategoriesState] = useState<any>({})
  const [bulModalConfirmDetail, setBulModalConfirmDetail] = useState(false)
  const [bulModal, setBulModal] = useState(false)
  const [startDate, setStartDate] = useState('')
  const [changeSituation, setChangeSituation] = useState(false)
  const [timeZone, setTmeZone] = useState('')
  const [openModal, setOpenModal] = useState(false);
  const [userSelected, setUserSelected] = useState<any>({});
  const [statePanel, setStatePanel] = useState({
    id: '',
    link: '',
    type: ''
  });

  let bulContactHub = false
  const loginForm = useRef(null)
  const [bulModalCase,setBulModalCase] = useState(false)

  useEffect(() => {
    const getAgenda = async () => {
      const response:any = await getAllPanelSpeakersAdminEndPonit(true,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a')
      setAgenda(response?.data?.panelsSpeakers ? response?.data?.panelsSpeakers : [])
    };
    getAgenda();
  }, []);

  let userTimezone = moment.tz.guess();

  let clockAnimation
  let clockAnimation2

  useEffect(() => {
      let objectAllCategories = {}

      allCategories.forEach((category) => {
          objectAllCategories[`${category.value}`] = category.title
      })

      setDataCategoriesState(objectAllCategories)
  }, [allCategories])

  useEffect(() => {
      if (userProfile.id !== -1) {
        getAllPanelsOfOneUser(userProfile.id, "mySessionss", '7e6588d3-5a1c-481e-b8c7-62db5c73bb2a' )
      }
      getAllPanelSpeakers("All")
  }, [userProfile])

  const updateData = () => {
      if (userProfile.id !== -1) {
        getAllPanelsOfOneUser(userProfile.id, "mySessionss", '7e6588d3-5a1c-481e-b8c7-62db5c73bb2a' )
      }
  }

  const searchTimeZone = (timezone) => {
      let currentTimezone:any = TimeZoneList.find((item) => item.value === timezone);

      if (currentTimezone) {
          currentTimezone = currentTimezone.utc[0];
      } else {
          currentTimezone = timezone;
      }

      return currentTimezone
  }
  
  const functionRedirect = useCallback(() => {
    if (statePanel?.type === 'Panels') {
      window.open(`${INTERNAL_LINKS.MICRO_CONFERENCE}/${statePanel?.id}?type=2023`, "_blank");
    } else {
      window.open(`${statePanel?.link}`, "_blank");
    }
  }, [statePanel]);

  useEffect(() => {
    if (isAuthenticated && changeSituation) {
      functionRedirect();
    }
  }, [changeSituation, functionRedirect, isAuthenticated]);

  const content = (panels) => {

    let daysSelected = {
      '20240325':'https://www.linkedin.com/feed/update/urn:li:activity:7178047748984774656',
      '20240326':'https://www.linkedin.com/video/live/urn:li:ugcPost:7178428185120763904/?actorCompanyId=11298508',
      '20240327':'https://www.linkedin.com/video/live/urn:li:ugcPost:7178790880131129345/',
      '20240328':'https://www.linkedin.com/events/thepeoplesummit-day47174429082535825408/theater/',
      '20240329':'https://www.linkedin.com/events/thepeoplesummit-day57174429876257501184/theater/',
    }

      let categories
      let bulTime

      if (dataCategoriesState !== undefined) {
          categories = panels?.category?.map((data, index) => {
              if (panels?.category?.length !== index + 1) {
                  return (<span className={Style["date-panels"]} key={index}> {dataCategoriesState[data]} |</span>)
              } else {
                  return (<span className={Style["date-panels"]} key={index}> {dataCategoriesState[data]}</span>)
              }
          })
      }

      let dateNow2 = moment(moment.utc(), "YYYY-MM-DD hh:mm a")
        .tz(searchTimeZone(panels?.timeZone))
        ?.format("YYYYMMDD");

      const dateNow = moment(moment.utc(), 'YYYY-MM-DD hh:mm a').tz(searchTimeZone(panels?.timeZone))?.format('YYYYMMDDHHmm')

      if (panels?.type === "Panels") {
        bulTime = ((Number(dateNow) >= Number(moment(panels?.startDate, "YYYY-MM-DD hh:mm a")?.subtract(5, 'minute')?.format('YYYYMMDDHHmm'))) === true)
      } else {
        bulTime = (Number(dateNow) >= Number(moment(panels?.startDate, "YYYY-MM-DD hh:mm a")?.subtract(5, 'minute')?.format('YYYYMMDDHHmm'))) === true
      }

      return (
          <div className={Style["content-collapse"]} key={panels?.id}>
              <p className={Style["title-collapse"]}>{panels?.panelName}</p>
              <div className={Style["content-information"]}>
                  <div className={Style["content-first-information"]}>
                      <button
                        className={Style["button-add-2"]}
                        style={{ marginTop: '-5px', marginBottom: '15px' }}
                        onClick={(e) => {
                          e.preventDefault()
                          if (bulTime) {
                            window.open(daysSelected[dateNow2], "_blank");
                          } else {
                            setTmeZone(panels?.timeZone)
                            setStartDate(panels?.startDate)
                            setBulModalConfirmDetail(true)
                          }
                        }}
                        >JOIN SESSION</button>
                      <p className={Style["p-content"]}>Description:
                          <span className={Style["date"]}> {panels?.description}</span>
                      </p>
                      <p className={Style["p-content"]}>Start Time:
                          <span className={Style["date"]}> {convertToLocalTime(panels?.startDate, panels?.timeZone).format("MM-DD-YYYY hh:mm a")}</span>
                      </p>
                      <p className={Style["p-content"]}>End Time:
                          <span className={Style["date"]}> {convertToLocalTime(panels?.endDate, panels?.timeZone).format("MM-DD-YYYY hh:mm a")}</span>
                      </p>
                      <p className={Style["p-content"]}>Timezone:{' '}
                          <span className={Style["date2"]}>{moment.tz.guess()}</span>
                      </p>
                      {/* <p className={Style["p-content"]}>Session type: {' '}
                        <span className={Style["date"]}>{panels?.type}</span>
                      </p> */}
                      {(panels.type === "Panels") &&
                          <p className={Style["p-content"]}>Panel Topics: {categories}</p>
                      }
                      {(panels.type === "Simulations") &&
                          <p className={Style["p-content"]}>Simulation Topics: {categories}</p>
                      }
                      {(panels?.hrCreditsBoolean !== undefined && panels?.hrCreditsBoolean !== '')
                          &&
                          <p className={Style["p-content"]}>Does this session offer HR credits?:  <span className={Style["date-panels"]}>{(panels?.hrCreditsBoolean === 'No')
                              ? 'NO'
                              : `YES (${panels?.numberOfHRCredits} SHRM + ${panels?.numberOfHRCredits} HRCI | Credit Type: ${panels?.typeHrCredits})`
                          }</span></p>}
                  </div>

              </div>
          </div>
      )
  }

  const handleModalShowUser = async (visible = false, speaker = {}) => {
    setOpenModal(visible);
    setUserSelected(speaker);
  };

  const orderAlpha = (data) => {
    return data.sort(function (a, b) {
      let namea = a.User ? a.User.firstName : a.firstName
      let nameb = b.User ? b.User.firstName : b.firstName
      if (namea.toLowerCase() > nameb.toLowerCase()) {return 1;}
      if (namea.toLowerCase() < nameb.toLowerCase()) {return -1;}
      return 0;
    });
  }

  const INTERNAL_LINKS_SUMMIT = () => {
    if(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact"){
      return Links2025
    }else if(pathname === "/2024" || pathname === "/2024/SpeakersSummit" || pathname === "/2024/AgendaSummit" || pathname === "/2024/SponsorsSummit" || pathname === "/2024/contact"){
      return Links2024
    }
  }

  const escapeDoubleQuotesWithinString = (cadena, startString, endString) => {
    let dentroDelRango = false;
    let cadenaEscapada = '';

    for (let i = 0; i < cadena.length; i++) {
      // Comprobamos si estamos dentro del rango startString y endString
      if (cadena.substring(i, i + startString.length) === startString) {
        dentroDelRango = true;
        cadenaEscapada += startString;
        i += startString.length - 1; // Saltamos al final del startString
        continue;
      } else if (cadena.substring(i, i + endString.length) === endString) {
        dentroDelRango = false;
        cadenaEscapada += endString;
        i += endString.length - 1; // Saltamos al final del endString
        continue;
      }

      // Escapamos las comillas si estamos dentro del rango y no son parte de `{"` o `"}` 
      if (dentroDelRango && cadena[i] === '"' && !(cadena[i - 1] === "{" && cadena[i] === '"') && !(cadena[i] === '"' && cadena[i + 1] === "}")) {
        cadenaEscapada += '\\"';
      } else {
        cadenaEscapada += cadena[i];
      }
    }

    return cadenaEscapada;
  }

  const dataIterated = (panels) => {
    let externalFixed = panels?.arrayControlIdsExternal?.map(e => {
      const startString = '":"';
      const endString = '","';
      return JSON.parse(escapeDoubleQuotesWithinString(e,startString,endString))
    })
    return (
      <div className={Style["ajust-contain-conference"]}>
          {orderAlpha(panels?.SpeakerMemberPanels)?.map((user) => {
              return (
                <CustomSpeakerSummit casePanels={true} speaker={user.User || {}} funModal={handleModalShowUser} key={user?.id} />
              )
          })}
          {orderAlpha(externalFixed)?.map((user,index) => {
              return (
                <CustomSpeakerSummit casePanels={true} speaker={user} funModal={handleModalShowUser} key={index} />
              )
          })}
      </div>
  )}

  const dataStatic = (panels) => (
      <p className={Style["container-panel-speaker-parraf"]} style={{ marginBottom: "40px", fontSize: "18px" }}>
          Description: <span className={Style["not-bold"]}>{panels?.description}</span>
      </p>
  )

  const activeCollapse = (e, viewAllDays = false) => {
      let targetContainer = e?.target?.parentElement?.parentElement?.parentElement?.children[1]?.children[0]
      let targetHeight = e?.target?.parentElement?.parentElement?.parentElement?.children[1]
      let targetContainerHeight = targetContainer?.clientHeight

      targetHeight.style.cssText = `height: ${targetContainerHeight}px;`

      if ( viewAllDays || e.target.id === "arrow-title" ) {
          clearTimeout(clockAnimation)
          clockAnimation2 = setTimeout(() => {
              targetHeight.style.cssText = `height: auto;`
          }, 500);
          targetContainer.style.cssText = 'position:relative;'
          e.target.id = "arrow-title-change"
          e.target.style = "position:absolute; width: 22px; height: 34px; top: 10px; left: -18px; transform: rotateZ(-90deg) rotateY(180deg); transition: all 0.5s ease-in-out;"
          targetContainer.className = "container-collapse-title"
          targetContainer.style = "height: auto; clip-path: polygon(-15% 0%, 115% 0%, 115% 100%, -15% 100%); width: 100%; transition: all 0.5s ease-in-out;"
      } else {
          clockAnimation = setTimeout(() => {
              targetContainer.style.cssText = 'position:absolute;'
          }, 490);
          clearTimeout(clockAnimation2)
          setTimeout(() => {
              targetHeight.style.cssText = `height: 0px;`
          }, 10);
          e.target.id = "arrow-title"
          e.target.style="position:absolute; width: 22px; height: 34px; top: 10px; left: -18px; transform: rotateZ(0deg) rotateY(0deg); transition: all 0.5s ease-in-out;"
          targetContainer.className = "container-collapse-title-change"
          targetContainer.style = "height: auto; clip-path: polygon(-15% 0%, 115% 0%, 115% 0%, -15% 0%); width: 100%; transition: all 0.5s ease-in-out; position: absolute;"
      }
  }

  const filterPanels = (data) => {
    let newData = []

    data.forEach((info) => {

      let infoFilter = info?.filter((dataInfo) => dataInfo.status === 'active')

      if (infoFilter[0] !== undefined) {
          newData = [...newData, [...infoFilter]]
      }
    })

    return newData
  }

  const fixDistribution = (data) => {
    let arrayFixed = [];
    let num = -1;
    let titlesDateReady;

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

    for (let i = 0; i < arrayOrderTime.length; i++) {
      let dateNow = arrayOrderTime[i].startDate;
      let timezone = arrayOrderTime[i].timeZone;
      if (
        titlesDateReady !== convertToLocalTime(dateNow, timezone).format().substring(0, 10)
      ) {
        titlesDateReady = convertToLocalTime(dateNow, timezone)
          .format()
          .substring(0, 10);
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

  let myPanelsAgenda = filterPanels(fixDistribution(mySessions))?.map((panels, index) => {

    // if (maxLength !== undefined) {
    //     if (maxLength < index + 1) {
    //         return (<div key={index}></div>)
    //     }
    // }

    let startTime = convertToLocalTime(panels[0]?.startDate, panels[0]?.timeZone)

    return (
      <div key={index} id={`${index}`}>
        <div className={Style["title-date"]}>
            <div className={Style["container-arrow-title"]}>
                <Image src={Arrow} className={Style["arrow-title"]} style={{position:'absolute',width: "22px", height: "34px", top: "10px", left: "-18px", transform: "rotateZ(0deg) rotateY(0deg)", transition: "all 0.5s ease-in-out",}} id='arrow-title' alt="arrow-title" onClick={(e) => activeCollapse(e)} />
            </div>
            {startTime.format("dddd, MMMM DD")}<sup>{startTime.format("Do").slice(-2)}</sup>
        </div>
        <div className={Style["data-height"]} style={{ height: "0px" }}>
            <div className={Style["container-collapse-title-change"]} style={{ height: "auto", clipPath: "polygon(-15% 0%, 115% 0%, 115% 0%, -15% 0%)", width: "100%", transition: "all 0.5s ease-in-out", position: "absolute", }}>
                {panels?.map((panel:any, index:any) => {
                    return (
                      <CollapseComponent
                        key={index}
                        index={panel?.id}
                        informationCollapse={content(panel)}
                        buttons={
                            <ButtonsAgenda
                              setActiveMessages={() => {}}
                              panels={panel}
                              allMySessions={mySessions}
                              updateData={updateData}
                            />
                        }
                        bulShowMore={true}
                        className={"container-panel"}
                        dataIterated={dataIterated(panel)}
                        dataStatic={dataStatic(panel)}
                        bulMessage={(panel?.type === "Simulations") ? false : true}
                      />
                    )
                })}
            </div>
        </div>
    </div>
    )
  })

  const panelsAgenda = filterPanels(fixDistribution(allPanels.length > 0 ? allPanels : (agenda ? agenda : agendaProps?.agenda)))?.map((panels, index) => {

    // if (maxLength !== undefined) {
    //     if (maxLength < index + 1) {
    //         return (<div key={index}></div>)
    //     }
    // }
    const uniqueClass = `arrow-title-unique-class-${index}`;
    uniqueClasses.push(uniqueClass)

    let startTime = convertToLocalTime(panels[0]?.startDate, panels[0]?.timeZone)

    return (
        <div key={index} id={`${index}`}>
            <div className={Style["title-date"]}>
                <div className={Style["container-arrow-title"]} >
                  <Image src={Arrow} className={`${Style["arrow-title"]} ${uniqueClass}`} style={{ position: 'absolute', width: "22px", height: "34px", top: "10px", left: "-18px", transform: "rotateZ(0deg) rotateY(0deg)", transition: "all 0.5s ease-in-out", }} id='arrow-title' alt="arrow-title" onClick={(e) => activeCollapse(e) } />
                </div>
                {startTime.format("dddd, MMMM DD")}<sup>{startTime.format("Do").slice(-2)}</sup>
            </div>
            <div className={Style["data-height"]} style={{ height: "0px" }}>
                <div className={Style["container-collapse-title-change"]} style={{ height: "auto", clipPath: "polygon(-15% 0%, 115% 0%, 115% 0%, -15% 0%)", width: "100%", transition: "all 0.5s ease-in-out", position: "absolute", }}>
                    {panels?.map((panel:any, index:any) => {
                        return (
                          <CollapseComponent
                            key={index}
                            index={panel?.id}
                            informationCollapse={content(panel)}
                            buttons={
                                <ButtonsAgenda
                                  setActiveMessages={() => {}}
                                  panels={panel}
                                  allMySessions={mySessions}
                                  updateData={updateData}
                                />
                            }
                            bulShowMore={true}
                            className={"container-panel"}
                            dataIterated={dataIterated(panel)}
                            dataStatic={dataStatic(panel)}
                            bulMessage={(panel?.type === "Simulations") ? false : true}
                          />
                        )
                    })}
                </div>
            </div>
        </div>
    )
  })

  // if (userProfile.id === undefined) {
  //   (myPanelsAgenda as any) = (
  //       <NoItemsMessageCard
  //           message={`You need to sing up.`}
  //       />
  //   )
  // }


  // const items: TabsProps["items"] = [
  //   {
  //     key: "1",
  //     label: (
  //       <div className={Style["tab-container"]}>
  //         <h4 className={Style["day"]} style={{textAlign:'center'}}>Agenda</h4>
  //       </div>
  //     ),
  //     children: (
  //       <div className={Style["container-agenda-data"]}>
  //         {panelsAgenda}
  //         <Modal
  //               className={Style["custom-modal"]}
  //               wrapClassName={Style["custom-modal-wrap"]}
  //               title={
  //                   <div className={Style["custom-modal-title"]}>
  //                       <h3>This session has not started yet.</h3>
  //                       <div className={Style["custom-modal-logo"]}>
  //                           <Image src={IconLogo} alt="custom-logo" />
  //                       </div>
  //                       <p style={{ margin: '0px', padding: '40px' }}>It will start on {convertToLocalTime(startDate, timeZone).format("MM-DD-YYYY")} at {convertToLocalTime(startDate, timeZone).format("hh:mm a")} {"("}{userTimezone}{")"} . The session will open five minutes before the start time indicated. Thank you!</p>
  //                   </div>
  //               }
  //               centered
  //               onCancel={() => setBulModalConfirmDetail(false)}
  //               open={bulModalConfirmDetail}
  //               closable={true}
  //               footer={[]}
  //               width={"400px"}
  //               style={{ padding: '0px 20px' }}
  //               closeIcon={<CloseCircleFilled className={Style["custom-modal-close"]} />}
  //           >
  //               <div className={Style["container-buttons"]}>
  //                 <CustomButton
  //                   key="Ok"
  //                   text="Ok"
  //                   type="primary"
  //                   size="xs"
  //                   className={Style["button-modal"]}
  //                   style={{ padding: "0px 10px", marginLeft: "0px" }}
  //                   onClick={() => { setBulModalConfirmDetail(false) }}
  //                 />
  //               </div>
  //           </Modal>
  //           <Modal
  //               open={bulModal}
  //               footer={null}
  //               // width={400}
  //               // bodyStyle={{ overflow: "auto", padding: "20px" }}
  //               // className={Style["modal-container-login"]}
  //               onCancel={() => {
  //                 setBulModal(false);
  //                 if (localStorage.getItem("community") !== null) {
  //                   setChangeSituation(false);
  //                 }
  //               }}
  //           >
  //               <Login
  //                   // login={true}
  //                   // signup={false}
  //                   // type={'ladingPague'}
  //                   // history={null}
  //                   confirm={() => { }}
  //                   // match={{ params: {} }}
  //                   modal={() => {
  //                       setBulModal(false);
  //                       if (!isAuthenticated) {
  //                           setChangeSituation(false);
  //                       }
  //                   }}
  //                   onClose={() => {
  //                       setBulModal(false);
  //                       if (!isAuthenticated) {
  //                           setChangeSituation(false);
  //                       }
  //                   }}
  //               />
  //           </Modal>
  //       </div>
  //     ),
  //   },
  //   // {
  //   //   key: "2",
  //   //   label: (
  //   //     <div className={Style["tab-container"]}>
  //   //       <h4 className={Style["day"]}>Create Your Own Agenda</h4>
  //   //     </div>
  //   //   ),

  //   //   children: (
  //   //     <div style={{ width: "700px", padding: "20px", color: "#fffc" }}>
  //   //      {(mySessions.length === 0) ? (<p style={{ lineHeight: 1.7, letterSpacing: 0.1 }}>
  //   //         Please go to the conference link (click here) and start creating
  //   //         your personalized agenda. This is how: Go to the link above and
  //   //         click on Agenda Check the sessions you are most interested in and
  //   //         click on ADD TO MY PERSONALIZED AGENDA In “Agenda” you will be able
  //   //         to see both the Full Conference Schedule and your specific agenda
  //   //         (in “My Sessions”). Make sure to download the calendar invite and
  //   //         save it in your calendar During the week of the conference you will
  //   //         get access to the links for each session in “My Sessions” in the
  //   //         Agenda Note: you can’t add more than one session on the same date at
  //   //         the same time (because, well, you can’t be in two places at once).
  //   //       </p>) : (<div className={Style["container-agenda-data"]}>
  //   //         {myPanelsAgenda}
  //   //       </div>)}
  //   //     </div>
  //   //   ),
  //   // },
  //   // {
  //   //   key: "3",
  //   //   label: (
  //   //     <div className={Style["tab-container"]}>
  //   //       <h4 className={Style["day"]}>HR Credits</h4>
  //   //     </div>
  //   //   ),
  //   //   children: (
  //   //     <div style={{ width: "700px", padding: "20px", color: "#fffc" }}>
  //   //       <p style={{ lineHeight: 1.7 }}>
  //   //         Hacking HR is recognized as an approved training provider with the
  //   //         <strong>Society for Human Resource Management</strong> (SHRM) and
  //   //         the <strong>HR Certification Institute</strong> (HRCI). Members of
  //   //         these organizations are eligible to receive{" "}
  //   //         <strong>personal development credits</strong> (PDCs) upon completion
  //   //         of the learning sessions in this event.
  //   //       </p>
  //   //       <p style={{ marginTop: "15px" }}>
  //   //         <strong>This event offers:</strong> 20 SHRM + 20 HRCI
  //   //       </p>
  //   //     </div>
  //   //   ),
  //   // },
  // ];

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

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('The People Summit')}&imageUrl=${event?.imageLinkPreviuw}&width=${encodeURIComponent(1200)}`

  return (
    <LayoutSummit canonical="https://thepeoplesummit.io/AgendaSummit" image={imageUrl} imageFor={event?.imageLinkPreviuw}>
      {event?.imageLinkPreviuw && (
        <div style={{position:'absolute',opacity:0}}>
          <Image
            layout="responsive"
            width={1400}
            height={300}
            src={event?.imageLinkPreviuw}
            alt={'previuw-the-peoplesummit'}
            loading="lazy"
          />
        </div>
      )}
      <div className={Style["container-agenda-page"]}>
        <div className={Style["content"]}>
          <div className={Style["container-title-year"]}>
            <h1 className={Style["title"]}>AGENDA</h1>
            <p className={Style["text"]}>Conference Highlights</p>
          </div>
          <p className={Style["text-p"]}>
            <Link
              legacyBehavior
              href={INTERNAL_LINKS_SUMMIT().HOME_SUMMIT}
              passHref
            >
              <span>Home </span>
            </Link>{" "}
            / Agenda
          </p>
        </div>
        <div className={Style["content-section-one"]}>
          <div>
            <p className={Style["text-summit"]}>Agenda</p>
            <h4 className={Style["subtitle"]}>THE PEOPLE SUMMIT</h4>
          </div>
          <p className={Style["paraf"]}>
            This is the largest online HR conference in the world! Check out the amazing agenda we put together for you.
          </p>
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
              ) :<CustomButtonSummit
                text={"REGISTER NOW"}
                size="lg"
                type="primary"
                style={{
                  padding: "20px 40px",
                  height: "auto",
                  background:
                    "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
                  borderRadius: 0,
                  border: 0,
                }}
                onClick={() => {
                  setBulModalCase(true);
                  cargSnippets()
                }}
            />}
          <div className={Style["meliuk-color-1"]} />
          <div className={Style["meliuk-color-2"]} />
        </div>
        <div className={Style["round-tube-1"]} />
        <div className={Style["round-tube-2"]} />
      </div>

      <div className={Style["container-two-agenda-page"]}>
        <div className={Style["content-section-schedule"]}>
          <div className={Style["container-schedule"]}>
            <div className={Style["content-left"]}>
              {/* <p className={Style["firt-text"]}>HR CREDITS | AGENDA | CREATE</p> */}
              <h3 className={Style["subtitle"]}>AGENDA</h3>
              {/* <p className={Style["second-text"]}>
                A representation of the event planning of Design Conference
              </p> */}
              <CustomButtonSummit
                text={"VIEW ALL DAYS"}
                size="lg"
                type="primary"
                style={{
                  padding: "20px 40px",
                  height: "auto",
                  background:
                    "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
                  borderRadius: 0,
                  border: 0,
                }}
                onClick={() => ShowAllAgenda()}
              />
            </div>
            <div className={Style["content-right"]} style={{maxWidth:'750px', width:'100%', marginBottom:'40px', zIndex: 10}}>
              {/* <Tabs
                defaultActiveKey="1"
                items={items}
                onChange={onChange}
                className={`tabs-agenda ${Style["customtab"]}`}
                tabBarGutter={0}
              /> */}
              <div className={Style["container-agenda-data"]}>
                {panelsAgenda}
                <Modal
                      className={Style["custom-modal"]}
                      wrapClassName={Style["custom-modal-wrap"]}
                      title={
                          <div className={Style["custom-modal-title"]}>
                              <h3>This session has not started yet.</h3>
                              <div className={Style["custom-modal-logo"]}>
                                  <Image src={IconLogo} alt="custom-logo" />
                              </div>
                              <p style={{ margin: '0px', padding: '40px' }}>It will start on {convertToLocalTime(startDate, timeZone).format("MM-DD-YYYY")} at {convertToLocalTime(startDate, timeZone).format("hh:mm a")} {"("}{userTimezone}{")"} . The session will open five minutes before the start time indicated. Thank you!</p>
                          </div>
                      }
                      centered
                      onCancel={() => setBulModalConfirmDetail(false)}
                      open={bulModalConfirmDetail}
                      closable={true}
                      footer={[]}
                      width={"400px"}
                      style={{ padding: '0px 20px' }}
                      closeIcon={<CloseCircleFilled className={Style["custom-modal-close"]} />}
                  >
                      <div className={Style["container-buttons"]}>
                        <CustomButton
                          key="Ok"
                          text="Ok"
                          type="primary"
                          size="xs"
                          className={Style["button-modal"]}
                          style={{ padding: "0px 10px", marginLeft: "0px" }}
                          onClick={() => { setBulModalConfirmDetail(false) }}
                        />
                      </div>
                  </Modal>
                  <Modal
                      open={bulModal}
                      footer={null}
                      // width={400}
                      // bodyStyle={{ overflow: "auto", padding: "20px" }}
                      // className={Style["modal-container-login"]}
                      onCancel={() => {
                        setBulModal(false);
                        if (localStorage.getItem("community") !== null) {
                          setChangeSituation(false);
                        }
                      }}
                  >
                      <Login
                          // login={true}
                          // signup={false}
                          // type={'ladingPague'}
                          // history={null}
                          confirm={() => { }}
                          // match={{ params: {} }}
                          modal={() => {
                              setBulModal(false);
                              if (!isAuthenticated) {
                                  setChangeSituation(false);
                              }
                          }}
                          onClose={() => {
                              setBulModal(false);
                              if (!isAuthenticated) {
                                  setChangeSituation(false);
                              }
                          }}
                      />
                  </Modal>
                  <PopupSpeakerSummit
                    updatedEvent={{}}
                    open={openModal}
                    funModal={handleModalShowUser}
                    speaker={userSelected}
                    speakerId={userSelected?.id}
                    idConferenceRelation={'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a'}
                  />
              </div>
            </div>
          </div>
          <div className={Style["meliuk-color-1"]} />
        </div>
      </div>
      <Modal
        width={"1000px"}
        footer={null}
        open={bulModalCase}
        onCancel={() => setBulModalCase(false)}
      >
        <div id="login-container-4" className={Style["login-container"]} ref={loginForm}>
        </div>
      </Modal>  
    </LayoutSummit>
  );
};


export const getStaticProps: GetStaticProps = async () => {
  const responses3:any = await getAllPanelSpeakersAdminEndPonit(true,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a')
  const response4:any = await getEvent({id:184,bul:true})

  return {
    props: {
      // parrafCommunityP: response.data.parraf,
      agendaProps: {
        agenda: responses3?.data?.panelsSpeakers ? responses3?.data?.panelsSpeakers : [],
        event: response4.data.event || {}
      },
    },
  };
};


export default Agenda;
