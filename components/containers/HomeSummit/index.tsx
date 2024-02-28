import React, { useState, useContext, useEffect, useCallback, useRef } from "react";
import Style from "./index.module.css";

// import { Context } from "../../context";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import Router from "next/router";
import { Context } from '../../../context';
import { Carousel, Divider, Modal, Steps, Tabs, Timeline } from "antd";
import type { TabsProps } from "antd";
import { CustomButton, CustomButtonSummit, LayoutSummit } from "../..";
import Arrow from "../../../public/img/arrow-conference.svg";
// images
import IconLogoHacking from "../../../public/img/Logo-header.svg";
import IconLogo from "../../../public/img/logo-sidebar.svg";
import { CloseCircleFilled } from "@ant-design/icons";
import IconLogoChangingWork from "../../../public/img/Changing Work light.png";
import ImgCard1 from "../../../public/img/Global-conference-summit-1.svg";
import ImgCard2 from "../../../public/img/Global-conference-summit-2.svg";
import ImgCard3 from "../../../public/img/Global-conference-summit-3.svg";
import IconArrowLeft from "../../../public/img/fluent_arrow-up-16-filled-left-summit.svg";
import IconArrowRight from "../../../public/img/fluent_arrow-up-16-filled-rigth-summit.svg";
import CustomSpeakerSummit from "../../antdComponents/CustomSpeakerSummit";
import PopupSpeakerSummit from "../../antdComponents/PopupSpeakerSummit";
import { INTERNAL_LINKS, INTERNAL_LINKS_SUMMIT } from "../../../enum";
import { SpeakerProps } from "../../../interfaces/speakers";
import { getAllPanelSpeakersAdminEndPonit, getAllSpeakersFromAPI } from "../../../api";
import ButtonsAgenda from "../buttonsAgenda";
import CollapseComponent from "../../antdComponents/CollapseComponent";
import { convertToLocalTime } from "../../../utils/format";
import MemberSpeakers from "../templateEvent/MembersSpeakers";
import moment from "moment";
import TimezoneList from "../../../enum/TimezoneList";
import Login from "../Login";
import LogoSidebar from "../../../public/img/logo-headerSUMMIT.svg";

interface Props {
  speakersProps: {
    speakers: any;
    keynote: [SpeakerProps];
  };
  agendaProps: any;
  idConferenceRelation: string | null;
  event?: any
}

const HomeSummit = ({ speakersProps, idConferenceRelation, agendaProps, event }: Props) => {
  const { category:allCategories, getAllPanelsOfOneUser, getAllPanelSpeakers, userProfile, speakers, logOut, getAllSpeakers, isAuthenticated, registerConference2024 } = useContext( Context );
  const [openModal, setOpenModal] = useState(false);
  const [userSelected, setUserSelected] = useState<any>({});
  const [allSpeakers, setAllSpeakers] = useState<any>();
  const router = useRouter();
  const [agenda, setAgenda] = useState();
  const [dataCategoriesState, setDataCategoriesState] = useState<any>({});
  const [bulModalConfirmDetail, setBulModalConfirmDetail] = useState(false)
  const [bulModal, setBulModal] = useState(false)
  const [startDate, setStartDate] = useState('')
  const [changeSituation, setChangeSituation] = useState(false)
  const [timeZone, setTmeZone] = useState('');
  const [statePanel, setStatePanel] = useState({
      id: '',
      link: '',
      type: ''
  })

  const [bulRegisterMessage, setBulRegisterMessage] = useState(false) 
  let bulContactHub = false
  const loginForm = useRef(null)
  const [bulModalCase,setBulModalCase] = useState(false)

  const register = router.query.register;

  const { allPanelsOfOneUser: mySessions, allPanels } = speakers
    
  let clockAnimation;
  let clockAnimation2;

  const handleModalShowUser = (visible = false, speaker = {}) => {
    setOpenModal(visible);
    setUserSelected(speaker);
  };

  useEffect(() => {
    if(register === 'true'){
      localStorage.setItem("register", 'true')
      registerConference2024()
      setBulRegisterMessage(true)
      Router.push({ pathname: '/' });
    }
    if(localStorage.getItem("register") === 'true'){
      registerConference2024()
    }
  },[register])

  useEffect(() => {
    if (router?.query?.out === 'true') {
      logOut();
      Router.push({ pathname: '/' });
    }
  }, [router.query]);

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
      let currentTimezone:any = TimezoneList.find((item) => item.value === timezone);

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

    const dateNow = moment(moment.utc(), 'YYYY-MM-DD hh:mm a').tz(searchTimeZone(panels?.timeZone))?.format('YYYYMMDDHHmm')

    if (panels?.type === "Panels") {
        bulTime = ((Number(dateNow) >= Number(moment(panels?.startDate, "YYYY-MM-DD hh:mm a")?.subtract(5, 'minute')?.format('YYYYMMDDHHmm'))) === true)
    } else {
        bulTime = ((Number(dateNow) >= Number(moment(panels?.startDate, "YYYY-MM-DD hh:mm a")?.subtract(5, 'minute')?.format('YYYYMMDDHHmm'))) === true
            && (Number(dateNow) < Number(moment(panels?.endDate, "YYYY-MM-DD hh:mm a")?.add(1, 'minute')?.format('YYYYMMDDHHmm'))) === true)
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
                                if (!isAuthenticated) {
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
                    {/* <p className={Style["p-content"]}>Session type:{' '}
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

const orderAlpha = (data) => {
  return data.sort(function (a, b) {
    let namea = a.User ? a.User.firstName : a.firstName
    let nameb = b.User ? b.User.firstName : b.firstName
    if (namea.toLowerCase() > nameb.toLowerCase()) {return 1;}
    if (namea.toLowerCase() < nameb.toLowerCase()) {return -1;}
    return 0;
  });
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
  )
}

const dataStatic = (panels) => (
    <p className={Style["container-panel-speaker-parraf"]} style={{ marginBottom: "40px", fontSize: "18px" }}>
        Description: <span className={Style["not-bold"]}>{panels?.description}</span>
    </p>
)

const activeCollapse = (e) => {
    let targetContainer = e?.target?.parentElement?.parentElement?.parentElement?.children[1]?.children[0]
    let targetHeight = e?.target?.parentElement?.parentElement?.parentElement?.children[1]
    let targetContainerHeight = targetContainer?.clientHeight

    targetHeight.style.cssText = `height: ${targetContainerHeight}px;`

    if (e.target.id === "arrow-title") {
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

  const arrayOrderTime = data?.sort((a, b) => {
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

  for (let i = 0; i < arrayOrderTime?.length; i++) {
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

  const items: TabsProps["items"] = filterPanels(fixDistribution(allPanels.length > 0 ? allPanels : (agenda ? agenda : agendaProps?.agenda)))?.map((panels, index) => {

    let startTime = convertToLocalTime(panels[0]?.startDate, panels[0]?.timeZone)

    return {
      key: index?.toString(),
      label: (
        <div className={Style["tab-container"]}>
          <h4 className={Style["day"]}>{startTime.format("dddd")}</h4>
          <div className={Style["container-date"]}>
            <p className={Style["p-date"]}>
              {startTime.format("DD")} <span>{startTime.format("MMMM")}</span>
            </p>
          </div>
        </div>
      ),
      children: (
        <div className={Style["container-agenda-data"]}>
          {(panels || [])?.map((panel: any, index: number) => {

            return <div
            className={Style['container-panel']}
            key={index}
            // style={bulArrow ? {background: 'rgb(91 38 225 / 48%)', color: 'white'} : { marginLeft: "0px", boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px" }}
          >
            {true && <img className={Style["arrow"]} src={Arrow.src} alt="arrow" />}
            {true && <div className={Style["detail-border"]}></div>}
            {content(panel)}
              <div className={Style["container-button"]}>
                <ButtonsAgenda
                  setActiveMessages={() => {}}
                  panels={panel}
                  allMySessions={mySessions}
                  updateData={updateData}
                />
              </div>
            {/* {bulShowMore && (
              <p
                className={Style["button-more-information"]}
                onClick={() => {
                  collapseFunction();
                }}
              >
                {`${visibleConfirmApply ? "Less" : "More"} information`}
              </p>
            )} */}
              <div
                className={Style["collapseContaintTrue"]}
                style={{ opacity: "1" }}
              >
                {dataIterated(panel)}
              </div>
          </div>
          })}
        </div>)
    }
  })

  // const [openModal, setOpenModal] = useState(false);
  // const [text, setText] = useState([]);
  // const [emailSuscription, setEmailSuscription] = useState("");

  // const { suscriptionSendingBlue, parraf } = useContext(Context);
  // const { parrafPricing } = parraf;

  // useEffect(() => {
  //   if (parrafPricing.id) {
  //     setText(JSON.parse(parrafPricing.text));
  //   }
  // }, [parrafPricing]);

  const onChange = (key: string) => {
    console.log(key);
  };

  useEffect(() => {
    const getAgenda = async () => {
      const response:any = await getAllPanelSpeakersAdminEndPonit(true,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a')
      setAgenda(response?.data?.panelsSpeakers ? response?.data?.panelsSpeakers : [])
    };
    
    getAgenda();
  }, []);

  useEffect(() => {
    const getSpeakers = async () => {
      await getAllSpeakers();
    }
    
    getSpeakers();
  }, []);
  
  useEffect(() => {    
    setAllSpeakers({
      speakers: speakers?.speakers ? speakers?.speakers : speakersProps?.speakers || [],
      keynote: speakers?.keynoteSpeakers ? speakers?.keynoteSpeakers : speakersProps?.keynote || [],
    })
  }, [speakers]);

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('The People Summit')}&imageUrl=${event?.imageLinkPreviuw}&width=${encodeURIComponent(1200)}`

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
    <LayoutSummit canonical="https://www.thepeoplesummit.io/" image={imageUrl} imageFor={event?.imageLinkPreviuw}>
      <div className={Style["container-home-page"]}>
        <div className={Style["content"]}>
          <p className={Style["date"]}>25 - 28 MARCH, 2024</p>
          <div className={Style["container-title-year"]}>
            <h1 className={Style["title"]}>
              <span>THE</span>PEOPLE SUMMIT
            </h1>
            <div className={Style["year"]}>
              20
              <br />
              24
            </div>
          </div>
          <p className={Style["text-p"]}>
            <span>At the intersection</span> of culture, business, and technology
          </p>

          <div className={Style["section-btn-logo"]}>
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
              // className={Style["button-speaker"]}
              text={"REGISTER NOW"}
              size="lg"
              type="primary"
              style={{
                background: "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
              }}
              onClick={() => {
                setBulModalCase(true);
                cargSnippets()
              }}
            />}
            {/* <div className={Style["container-logo"]}>
              <Image
                src={IconLogoHacking}
                alt="icon-logo"
                className={Style["icon-logo"]}
              />
              <p>HACKING HR&#39;S 2024 GLOBAL VIRTUAL CONFERENCE</p>
            </div> */}
          </div>
        </div>
      </div>

      <div className={Style["container-two-home-page"]}>
        <div className={Style["container-content-cards"]}>
          <div className={Style["content-cards"]}>
            <div className={Style["card"]}>
              <div className={Style["content-icon"]} />
              <div className={Style["content-texts"]}>
                <h5>30+</h5>
                <p>Sessions</p>
              </div>
            </div>

            <div className={Style["card"]}>
              <div className={Style["content-icon"]} />
              <div className={Style["content-texts"]}>
                <h5>30+</h5>
                <p>Speakers</p>
              </div>
            </div>

            <div className={Style["card"]}>
              <div className={Style["content-icon"]} />
              <div className={Style["content-texts"]}>
                <h5>30k+</h5>
                <p>Participants</p>
              </div>
            </div>

            {/* <div className={Style["card"]}>
              <div className={Style["content-icon"]} />
              <div className={Style["content-texts"]}>
                <h5>100+</h5>
                <p>
                  Sponsor of big <br /> company
                </p>
              </div>
            </div> */}

            <div className={Style["meliuk-color"]} />
          </div>
        </div>

        <div className={Style["content-section-one"]} style={{width:'100%'}}>
          <div className={Style["container-summit"]}>
            <p className={Style["text-summit"]}>SUMMIT</p>
            <h4 className={Style["subtitle"]}>THE PEOPLE SUMMIT</h4>
          </div>
          <div style={{width:'100%',display:'flex',flexDirection:'column', padding:'30px', gap:'30px'}}>
            <p className={Style["paraf"]}>
            Formerly known as Hacking HR{'’'}s {'“'}HR Innovation and Future of Work Global Conference{'”'}, The People Summit This is the largest online HR conference in the world. 
            </p>
            <p className={Style["paraf"]}>
              We bring together an amazing lineup of speakers to discuss powerful and actionable ideas with the thousands of participants who join us from all over the world. 
            </p>
          </div>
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
              background: "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
            }}
            onClick={() => {
              setBulModalCase(true);
              cargSnippets()
            }}
          />}
        </div>

        <div className={Style["content-section-speakers"]} style={{width:'100%'}}>
          {/* <p className={Style["firt-text"]}>EVENT CONFERENCE SPEAKERS</p> */}
          <h3 className={Style["subtitle"]}>The Speakers</h3>
          <div className={Style["container-speakers-cards"]}>
            {event?.imageLinkPreviuw && (
              <div style={{position:'absolute',opacity:0, zIndex: -100}}>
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
            {orderAlpha(allSpeakers?.keynote ? (allSpeakers?.keynote || []) : (speakersProps?.keynote || []))?.map((speaker: SpeakerProps, index: number) => {
              return <CustomSpeakerSummit speaker={speaker} funModal={handleModalShowUser} key={index} />;
            })}
            <Divider className={Style["divider"]} />
            {orderAlpha(allSpeakers?.speakers ? (allSpeakers?.speakers || []) : (speakersProps?.speakers || []))?.map((speaker: SpeakerProps, index: number) => {
              return <CustomSpeakerSummit speaker={speaker} funModal={handleModalShowUser} key={index} />;
            })}

            <div className={Style["container-button-participate"]}>
              <CustomButtonSummit
                // className={Style["button-speaker"]}
                text={"VIEW ALL SPEAKERS"}
                size="lg"
                type="primary"
                style={{
                  background: "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
                }}
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  router.push(INTERNAL_LINKS_SUMMIT.SPEAKERS_SUMMIT);
                }}
              />
            </div>
          </div>

          <div className={Style["meliuk-1"]} />
          <div className={Style["meliuk-2"]} />
        </div>

        <div className={Style["content-section-attend"]} style={{width:'100%'}}>
          {/* <p className={Style["firt-text"]}>TO ATTEND</p> */}
          <h3 className={Style["subtitle"]}>WHY TO ATTEND</h3>
          {/* <p className={Style["second-text"]}>
            8+ inspiring talks, meet the best product people around the world, and party together after the event!
          </p> */}
          {/* <Carousel /> */}
          <div className={Style["custom-carousel-desktop"]}>
            <div className={Style["container-card"]}>
              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard1} alt="test" />
                  <div className={Style["label"]}>
                    <p>NETWORKING</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We built in the agenda of the conference numerous opportunities for you to connect with HR leaders
                    and professionals from all over the world and expand your network!
                  </p>
                </div>
                {/* <div className={Style["btn-back"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
              </div>

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard2} alt="test" style={{ borderRadius: "20px" }} />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global leaders to share their ideas, insights, stories, data, experiences with you. 
                  </p>
                </div>
              </div>

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas that will be critical for your work in HR and as a business leader. This conference is, after all, a remarkable learning experience.
                  </p>
                </div>
                {/* <div className={Style["btn-next"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
                <div className={Style["Ellipse"]}></div>
              </div>
            </div>
          </div>

          <div className={Style["btn-participate"]}>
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
                background: "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
              }}
              onClick={() => {
                setBulModalCase(true);
                cargSnippets()
              }}
            />}
          </div>
          <div className={Style["meliuk-1"]} />
        </div>

        <div className={Style["content-section-schedule"]} style={{width:'100%'}}>
          <div className={Style["container-schedule"]}>
            <div className={Style["content-left"]}>
              {/* <p className={Style["firt-text"]}>SCHEDULE</p> */}
              <h3 className={Style["subtitle"]}>AGENDA</h3>
              {/* <p className={Style["second-text"]}>A representation of the event planning of Design Conference</p> */}
              <Link
                href={`${INTERNAL_LINKS_SUMMIT.AGENDA_SUMMIT}`} passHref
              >
                <CustomButtonSummit
                  text={"VIEW FULL AGENDA"}
                  size="lg"
                  type="primary"
                  style={{
                    background: "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
                  }}
                />
              </Link>
            </div>
            <div className={Style["content-right"]}>
              <Tabs defaultActiveKey="0" items={items} onChange={onChange} />
            </div>
          </div>
        </div>

        <div className={Style["content-section-conferences"]} style={{width:'100%'}}>
          {/* <p className={Style["firt-text"]}>Conferences</p> */}
          <h3 className={Style["subtitle"]}>CONFERENCE ORGANIZERS</h3>
          {/* <p className={Style["second-text"]}>
            8+ inspiring talks, meet the best product people around the world, and party together after the event!
          </p> */}

          <div className={Style["container-card"]}>
            <a href="https://www.hackinghrlab.io" target="_blank" rel="noreferrer">
              <Image
                src={IconLogoHacking}
                // width={170}
                // height={170}
                alt="img-hacking-hr"
                className={Style["img-hacking-hr"]}
              />
            </a>
            <a href="https://www.changingwork.org/" target="_blank" rel="noreferrer">
              <Image
                src={IconLogoChangingWork}
                // width={410}
                // height={200}
                alt="img-changing-work"
                className={Style["img-changing-work"]}
              />
            </a>
            {/* <div className={Style["card"]}>
              <div className={Style["footer-card"]}>
                <p>2021</p>
                <p>HR Innovation and Future of Work</p>
              </div>
            </div>

            <div className={Style["card"]}>
              <div className={Style["footer-card"]}>
                <p>2022</p>
                <p>HR Innovation and Future of Work</p>
              </div>
            </div>

            <div className={Style["card"]}>
              <div className={Style["footer-card"]}>
                <p>2023</p>
                <p>Forward</p>
              </div>
            </div> */}
          </div>

          <div className={Style["meliuk-1"]} />
          <div className={Style["meliuk-2"]} />
        </div>
      </div>
      <Modal
                className={Style["custom-modal"]}
                wrapClassName={Style["custom-modal-wrap"]}
                title={
                    <div className={Style["custom-modal-title"]}>
                        <h3>This session has not started yet.</h3>
                        <div className={Style["custom-modal-logo"]}>
                            <Image src={IconLogo} alt="custom-logo" />
                        </div>
                        <p style={{ margin: '0px', padding: '40px' }}>It will start on {convertToLocalTime(startDate, timeZone).format("MM-DD-YYYY hh:mm a")}. The session will be open five minutes before the start time mentioned. Thank you!</p>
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
        funModal={setOpenModal}
        speaker={userSelected}
        speakerId={userSelected?.id}
        idConferenceRelation={idConferenceRelation}
      />
      <Modal
        width={"1000px"}
        footer={null}
        open={bulModalCase}
        onCancel={() => setBulModalCase(false)}
      >
        <div id="login-container-2" className={Style["login-container"]} ref={loginForm}>
        </div>
      </Modal>  
      <Modal
        width={"600px"}
        footer={null}
        open={bulRegisterMessage}
        closeIcon={<CloseCircleFilled style={{color:'white'}} className={Style["custom-modal-close"]} />}
        onCancel={() => setBulRegisterMessage(false)}
      >
        <div style={{width:'100%',height:'auto',display:'flex',flexDirection:'column',padding:'60px',gap:'30px',justifyContent:'center',alignItems:'center', background: 'linear-gradient(180deg, #1a082b 0%, #1c003a 0.01%, #2d1672 100%)', borderRadius:'20px'}}>
          <Image
            src={LogoSidebar}
            alt="icon-logo"
            className={Style["icon-logo"]}
          />
          <p style={{color:'white'}}>✨Thank you for registering for The People Summit!✨</p>
          <p style={{color:'white'}}>You will receive a confirmation email shortly.</p>
          <p style={{color:'white'}}>Have a lovely day!</p>
        </div>
      </Modal>  
    </LayoutSummit>
  );
};

export default HomeSummit;
