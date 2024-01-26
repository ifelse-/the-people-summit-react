import React, { useState, useContext, useEffect, useCallback } from "react";
import Style from "./index.module.css";

// import { Context } from "../../context";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import Router from "next/router";
import { Context } from '../../context';
import { Carousel, Divider, Modal, Steps, Tabs, Timeline } from "antd";
import type { TabsProps } from "antd";
import { CustomButton, CustomButtonSummit, LayoutSummit } from "../../components";
import Arrow from "../../public/img/arrow-conference.svg";
// images
import IconLogoHacking from "../../public/img/Logo-header.svg";
import IconLogo from "../../public/img/logo-sidebar.svg";
import { CloseCircleFilled } from "@ant-design/icons";
import IconLogoChangingWork from "../../public/img/Changing Work light.png";
import ImgCard1 from "../../public/img/Global-conference-summit-1.svg";
import ImgCard2 from "../../public/img/Global-conference-summit-2.svg";
import ImgCard3 from "../../public/img/Global-conference-summit-3.svg";
import IconArrowLeft from "../../public/img/fluent_arrow-up-16-filled-left-summit.svg";
import IconArrowRight from "../../public/img/fluent_arrow-up-16-filled-rigth-summit.svg";
import CustomSpeakerSummit from "../../components/antdComponents/CustomSpeakerSummit";
import PopupSpeakerSummit from "../../components/antdComponents/PopupSpeakerSummit";
import { INTERNAL_LINKS, INTERNAL_LINKS_SUMMIT } from "../../enum";
import { SpeakerProps } from "../../interfaces/speakers";
import { getAllPanelSpeakersAdminEndPonit, getAllSpeakersFromAPI } from "../../api";
import ButtonsAgenda from "../../components/containers/buttonsAgenda";
import CollapseComponent from "../../components/antdComponents/CollapseComponent";
import { convertToLocalTime } from "../../utils/format";
import MemberSpeakers from "../../components/containers/templateEvent/MembersSpeakers";
import moment from "moment";
import TimezoneList from "../../enum/TimezoneList";
import Login from "../../components/containers/Login";

interface Props {
  speakersProps: {
    speakers: any;
    keynote: [SpeakerProps];
  };
  agendaProps: any;
  idConferenceRelation: string | null;
}

const HomeSummit = ({ speakersProps, idConferenceRelation, agendaProps }: Props) => {
  const { category:allCategories, getAllPanelsOfOneUser, getAllPanelSpeakers, userProfile, speakers, logOut, getAllSpeakers, isAuthenticated } = useContext( Context );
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

  const { allPanelsOfOneUser: mySessions, allPanels } = speakers
    
  let clockAnimation;
  let clockAnimation2;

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

const dataIterated = (panels) => (
    <div className={Style["ajust-contain-conference"]}>
        {panels?.SpeakerMemberPanels?.map((user) => {
            return (
              
                <MemberSpeakers
                  isAdmin={false} 
                  remove={() => {}}
                  key={user?.id}
                  usersPanel={user}
                />
            )
        })}
    </div>
)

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
          {/* <div
            className={Style[`${visibleConfirmApply ? "collapseContaintTrue" : "collapseContaintFalse"}`]}
            ref={memberRef}
            style={{ opacity: `${visibleConfirmApply ? "100%" : "0%"}` }}
          >
            {dataIterated?.props?.children?.length > 0 && dataIterated?.props?.children?.length !== undefined ? (
              <>
                {dataStatic}
                {dataIterated}
              </>
            ) : (
              <>
                {dataStatic}
                {bulMessage ? <NoItemsMessageCard message={`There aren't members in this panel.`} /> : <div></div>}
              </>
            )}
          </div> */}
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

  const handleModalShowUser = (visible = false, speaker = {}) => {
    setOpenModal(visible);
    setUserSelected(speaker);
  };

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
    console.log('speakers-: ', speakers)
    setAllSpeakers({
      speakers: speakers?.speakers ? speakers?.speakers : speakersProps?.speakers || [],
      keynote: speakers?.keynoteSpeakers ? speakers?.keynoteSpeakers : speakersProps?.keynote || [],
    })
  }, [speakers]);

  return (
    <LayoutSummit title="Home">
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
              // onClick={(e:React.MouseEvent<HTMLButtonElement>) => {
              //   setIsLoginBul(true)
              //   handleClick(e)
              // }}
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
        <div className={Style["content-cards"]}>
          <div className={Style["card"]}>
            <div className={Style["content-icon"]} />
            <div className={Style["content-texts"]}>
              <h5>999+</h5>
              <p>Sessions</p>
            </div>
          </div>

          <div className={Style["card"]}>
            <div className={Style["content-icon"]} />
            <div className={Style["content-texts"]}>
              <h5>8+</h5>
              <p>
                Powered partners <br /> speakers
              </p>
            </div>
          </div>

          <div className={Style["card"]}>
            <div className={Style["content-icon"]} />
            <div className={Style["content-texts"]}>
              <h5>40+</h5>
              <p>Participants from different countries</p>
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

        <div className={Style["content-section-one"]}>
          <div className={Style["container-summit"]}>
            <p className={Style["text-summit"]}>SUMMIT</p>
            <h4 className={Style["subtitle"]}>THE PEOPLE SUMMIT</h4>
          </div>
          <p className={Style["paraf"]}>
            This is the largest online HR conference in the world with hundreds of speakers, dozens of sessions and
            thousands of participants.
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
              background: "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
            }}
          />}
        </div>

        <div className={Style["content-section-speakers"]}>
          {/* <p className={Style["firt-text"]}>EVENT CONFERENCE SPEAKERS</p> */}
          <h3 className={Style["subtitle"]}>The Speakers</h3>
          <p className={Style["second-text"]}>Keynote Speakers</p>
          <div className={Style["container-speakers-cards"]}>
            {(allSpeakers?.keynote ? (allSpeakers?.keynote || []) : (speakersProps?.keynote || [])).map((speaker: SpeakerProps, index: number) => {
              return <CustomSpeakerSummit speaker={speaker} funModal={handleModalShowUser} key={index} />;
            })}
            <Divider className={Style["divider"]} />
            {(allSpeakers?.speakers ? (allSpeakers?.speakers || []) : (speakersProps?.speakers || [])).map((speaker: SpeakerProps, index: number) => {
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

        <div className={Style["content-section-attend"]}>
          <p className={Style["firt-text"]}>TO ATTEND</p>
          <h3 className={Style["subtitle"]}>WHY TO ATTEND</h3>
          <p className={Style["second-text"]}>
            8+ inspiring talks, meet the best product people around the world, and party together after the event!
          </p>
          {/* <Carousel /> */}
          <Carousel
            className={Style["custom-carousel-desktop"]}
            dots={false}
            nextArrow={<Image src={IconArrowRight} alt="icon-right" className={Style["icon-right"]} />}
            prevArrow={<Image src={IconArrowLeft} alt="icon-left" className={Style["icon-left"]} />}
            arrows={true}
          >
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
                    We are bringing the most talented, world-class global leaders to share their ideas, insights,
                    stories, data, experiences with you. We have more than 500 global influencers coming to speak at the
                    conference!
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
                    You will walk away with information, knowledge and ideas that will be critical for your work in HR.
                    This conference is, after all, a remarkable learning experience with more than 100 sessions!
                  </p>
                </div>
                {/* <div className={Style["btn-next"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
                <div className={Style["Ellipse"]}></div>
              </div>
            </div>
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
                    We are bringing the most talented, world-class global leaders to share their ideas, insights,
                    stories, data, experiences with you. We have more than 500 global influencers coming to speak at the
                    conference!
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
                    You will walk away with information, knowledge and ideas that will be critical for your work in HR.
                    This conference is, after all, a remarkable learning experience with more than 100 sessions!
                  </p>
                </div>
                {/* <div className={Style["btn-next"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
                <div className={Style["Ellipse"]}></div>
              </div>
            </div>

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
                    We are bringing the most talented, world-class global leaders to share their ideas, insights,
                    stories, data, experiences with you. We have more than 500 global influencers coming to speak at the
                    conference!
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
                    You will walk away with information, knowledge and ideas that will be critical for your work in HR.
                    This conference is, after all, a remarkable learning experience with more than 100 sessions!
                  </p>
                </div>
                {/* <div className={Style["btn-next"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
                <div className={Style["Ellipse"]}></div>
              </div>
            </div>
          </Carousel>

          <Carousel
            className={Style["custom-carousel-mobile"]}
            dots={false}
            nextArrow={<Image src={IconArrowRight} alt="icon-right" className={Style["icon-right"]} />}
            prevArrow={<Image src={IconArrowLeft} alt="icon-left" className={Style["icon-left"]} />}
            arrows={true}
          >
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

              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image
                    src={ImgCard2}
                    alt="test"
                    style={{ borderRadius: "20px" }}
                  />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global
                    leaders to share their ideas, insights, stories, data,
                    experiences with you. We have more than 500 global
                    influencers coming to speak at the conference!
                  </p>
                </div>
              </div> */}

              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas
                    that will be critical for your work in HR. This conference
                    is, after all, a remarkable learning experience with more
                    than 100 sessions!
                  </p>
                </div>
 
                <div className={Style["Ellipse"]}></div>
              </div> */}
            </div>
            <div className={Style["container-card"]}>
              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard1} alt="test" />
                  <div className={Style["label"]}>
                    <p>NETWORKING</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We built in the agenda of the conference numerous
                    opportunities for you to connect with HR leaders and
                    professionals from all over the world and expand your
                    network!
                  </p>
                </div>
              </div> */}

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard2} alt="test" style={{ borderRadius: "20px" }} />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global leaders to share their ideas, insights,
                    stories, data, experiences with you. We have more than 500 global influencers coming to speak at the
                    conference!
                  </p>
                </div>
              </div>

              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas
                    that will be critical for your work in HR. This conference
                    is, after all, a remarkable learning experience with more
                    than 100 sessions!
                  </p>
                </div>
                <div className={Style["Ellipse"]}></div>
              </div> */}
            </div>

            <div className={Style["container-card"]}>
              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard1} alt="test" />
                  <div className={Style["label"]}>
                    <p>NETWORKING</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We built in the agenda of the conference numerous
                    opportunities for you to connect with HR leaders and
                    professionals from all over the world and expand your
                    network!
                  </p>
                </div>

              </div> */}

              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image
                    src={ImgCard2}
                    alt="test"
                    style={{ borderRadius: "20px" }}
                  />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global
                    leaders to share their ideas, insights, stories, data,
                    experiences with you. We have more than 500 global
                    influencers coming to speak at the conference!
                  </p>
                </div>
              </div> */}

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas that will be critical for your work in HR.
                    This conference is, after all, a remarkable learning experience with more than 100 sessions!
                  </p>
                </div>

                <div className={Style["Ellipse"]}></div>
              </div>
            </div>
          </Carousel>
          {/* <div className={Style["container-card"]}>
            <div className={Style["card"]}>
              <div className={Style["part-top"]}>
                <Image src={ImgCard1} alt="test" />
                <div className={Style["label"]}>
                  <p>NETWORKING</p>
                </div>
              </div>
              <div className={Style["part-bottom"]}>
                <p>
                  We built in the agenda of the conference numerous
                  opportunities for you to connect with HR leaders and
                  professionals from all over the world and expand your network!
                </p>
              </div>
              <div className={Style["btn-back"]}>
                <div className={Style["icon"]}></div>
              </div>
            </div>

            <div className={Style["card"]}>
              <div className={Style["part-top"]}>
                <Image
                  src={ImgCard2}
                  alt="test"
                  style={{ borderRadius: "20px" }}
                />
                <div className={Style["label"]}>
                  <p>THOUGHT LEADERSHIP</p>
                </div>
              </div>
              <div className={Style["part-bottom"]}>
                <p>
                  We are bringing the most talented, world-class global leaders
                  to share their ideas, insights, stories, data, experiences
                  with you. We have more than 500 global influencers coming to
                  speak at the conference! 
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
                  You will walk away with information, knowledge and ideas that
                  will be critical for your work in HR. This conference is,
                  after all, a remarkable learning experience with more than 100
                  sessions!
                </p>
              </div>
              <div className={Style["btn-next"]}>
                <div className={Style["icon"]}></div>
                
              </div>
              <div className={Style["Ellipse"]}></div>
            </div>
          </div> */}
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
            />}
          </div>
          <div className={Style["meliuk-1"]} />
        </div>

        <div className={Style["content-section-schedule"]}>
          <div className={Style["container-schedule"]}>
            <div className={Style["content-left"]}>
              <p className={Style["firt-text"]}>SCHEDULE</p>
              <h3 className={Style["subtitle"]}>SCHEDULE AND AGENDA</h3>
              <p className={Style["second-text"]}>A representation of the event planning of Design Conference</p>
              <Link
                href={`${INTERNAL_LINKS_SUMMIT.AGENDA_SUMMIT}`}
              >
                <CustomButtonSummit
                  text={"VIEW ALL SCHEDULED"}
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

        <div className={Style["content-section-conferences"]}>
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
    </LayoutSummit>
  );
};

export default HomeSummit;
