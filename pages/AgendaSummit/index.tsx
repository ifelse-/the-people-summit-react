import React, { useEffect, useState } from "react";
import Style from "./index.module.css";

import { Tabs, Timeline } from "antd";
import type { TabsProps } from "antd";
import { CustomButtonSummit, LayoutSummit } from "../../components";
import Link from "next/link";
import { INTERNAL_LINKS_SUMMIT } from "../../enum";
import { capitalizeWord, convertToLocalTime } from "../../utils/format";
import { DownOutlined } from "@ant-design/icons";
import MemberSpeakers from "../../components/containers/templateEvent/MembersSpeakers";
import downloadDropdownOptions from "../../components/containers/downloadDropdownOptions";
import moment from "moment";

const EventTypesData = {
  presentation: "Presentation",
  workshop: "Workshop",
  panel: "Panel",
  "peer-to-peer": "Peer-to-Peer Conversation",
  conference: "Conference",
};

import { GetStaticProps, NextPage } from "next";
import { getAllPanelSpeakersAdminEndPonit, getAllPanelsOfOneUserEndPoint } from "../../api";
const Agenda: NextPage<any> = ({agendaProps}) => {
  const {agenda} = agendaProps

  const onChange = (key: string) => {
    console.log(key);
  };

  useEffect(() => {
    console.log(agenda)
  },[agenda])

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
        let aTime = convertToLocalTime(a?.startDate, panels?.timeZone)?.format("YYYY");
        let bTime = convertToLocalTime(b?.startDate, undefined)?.format("YYYY");

        let aTimeRest = convertToLocalTime(a?.startDate, panels?.timeZone)?.format("MMDDHHmm");
        let bTimeRest = convertToLocalTime(b?.startDate, panels?.timeZone)?.format("MMDDHHmm");

        return Number(Number(bTime) - Number(bTimeRest)) - Number(Number(aTime) - Number(aTimeRest));
      });

      for (let i = 0; i < arrayOrderTime?.length; i++) {
        let dateNow = arrayOrderTime[i].startDate;
        let timezone = panels?.timeZone;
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
    let startTime = convertToLocalTime(panels?.startDate, panels?.timeZone);
    let endTime = convertToLocalTime(panels?.endDate, panels?.timeZone);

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
          <b>Session Start Time:</b> {startTime?.format("HH:mm")} {moment.tz.guess()}
        </p>
        <p className={Style["title-collapse"]} style={{ margin: "0px", marginTop: "3px" }}>
          <b>Session End Time:</b> {endTime?.format("HH:mm")} {moment.tz.guess()}
        </p>
        {panels?.typePanel?.length !== 0 && (
          <p className={Style["title-collapse"]} style={{ margin: "0px", marginTop: "3px" }}>
            <b>Session Type:</b>{" "}
            {EventTypesData !== undefined &&
              panels?.typePanel?.map((category, index) => (
                <span key={index}>
                  {capitalizeWord(EventTypesData[category])} {panels?.typePanel[index + 1] && `| `}
                </span>
              ))}
          </p>
        )}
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
                menu={{
                  items: downloadDropdownOptions(
                    startTime,
                    endTime,
                    1,
                    linkToConnect,
                    updatedEvent,
                    eventCouncil,
                    panels?.panelName
                  ) as any,
                }}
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

  const allPanelsConcil = functionOrderPanels(agenda)?.map((panels, index) => {
    let startTime = convertToLocalTime(panels[0]?.startDate, panels?.timeZone);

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

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: (
        <div className={Style["tab-container"]}>
          <h4 className={Style["day"]}>Agenda</h4>
        </div>
      ),
      children: (
        <Timeline
          mode="left"
          style={{ marginTop: "48px", maxWidth: "max-content", paddingLeft: 0 }}
          items={[
            {
              dot: <div className={Style["dot-custom"]}>1</div>,
              label: (
                <p className={Style["date-custom"]}>09:00 AM - 10:00 AM</p>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>Registration & Coffee</p>
                  <p className={Style["text-custom"]}>
                    Register your personal data in customer service and take
                    coffee before entering the room
                  </p>
                </div>
              ),
            },
            {
              dot: <div className={Style["dot-custom"]}>2</div>,
              label: (
                <p className={Style["date-custom"]}>10:00 AM - 11:30 AM</p>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>
                    Plan & Conduct User Research
                  </p>
                  <p className={Style["text-custom"]}>
                    Many early researchers are challanged by aspect of the
                    design and implementation of research studies as well the
                    efective dissemination ...
                  </p>
                </div>
              ),
            },
            {
              dot: <div className={Style["dot-custom"]}>3</div>,
              label: (
                <p className={Style["date-custom"]}>11:30 AM - 12:00 PM</p>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>Q&A For Speaker</p>
                  <p className={Style["text-custom"]}>
                    Register your personal data in customer service and take
                    food before entering the room
                  </p>
                </div>
              ),
            },
            {
              dot: <div className={Style["dot-custom"]}>4</div>,
              label: (
                <p className={Style["date-custom"]}>12:00 PM - 13:00 PM</p>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>Launch Break</p>
                </div>
              ),
            },
            {
              dot: <div className={Style["dot-custom"]}>5</div>,
              label: (
                <>
                  <p className={Style["date-custom"]}>11:30 AM - 12:00 PM</p>
                </>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>
                    Research For The Right Thing
                  </p>
                  <p className={Style["text-custom"]}>
                    Research encompasses a cariety of investigative methods used
                    to add context and insight to the design process
                  </p>
                </div>
              ),
            },
          ]}
        />
      ),
    },
    {
      key: "2",
      label: (
        <div className={Style["tab-container"]}>
          <h4 className={Style["day"]}>Create Your Own Agenda</h4>
        </div>
      ),

      children: (
        <div style={{ width: "700px", padding: "20px", color: "#fffc" }}>
          <p style={{ lineHeight: 1.7, letterSpacing: 0.1 }}>
            Please go to the conference link (click here) and start creating
            your personalized agenda. This is how: Go to the link above and
            click on Agenda Check the sessions you are most interested in and
            click on ADD TO MY PERSONALIZED AGENDA In “Agenda” you will be able
            to see both the Full Conference Schedule and your specific agenda
            (in “My Sessions”). Make sure to download the calendar invite and
            save it in your calendar During the week of the conference you will
            get access to the links for each session in “My Sessions” in the
            Agenda Note: you can’t add more than one session on the same date at
            the same time (because, well, you can’t be in two places at once).
          </p>
        </div>
      ),
    },
    {
      key: "3",
      label: (
        <div className={Style["tab-container"]}>
          <h4 className={Style["day"]}>HR Credits</h4>
        </div>
      ),
      children: (
        <div style={{ width: "700px", padding: "20px", color: "#fffc" }}>
          <p style={{ lineHeight: 1.7 }}>
            Hacking HR is recognized as an approved training provider with the
            <strong>Society for Human Resource Management</strong> (SHRM) and
            the <strong>HR Certification Institute</strong> (HRCI). Members of
            these organizations are eligible to receive{" "}
            <strong>personal development credits</strong> (PDCs) upon completion
            of the learning sessions in this event.
          </p>
          <p style={{ marginTop: "15px" }}>
            <strong>This event offers:</strong> 20 SHRM + 20 HRCI
          </p>
        </div>
      ),
    },
  ];

  return (
    <LayoutSummit title="Agenda">
      <div className={Style["container-agenda-page"]}>
        <div className={Style["content"]}>
          <div className={Style["container-title-year"]}>
            <h1 className={Style["title"]}>AGENDA</h1>
            <p className={Style["text"]}>Conference Highlights</p>
          </div>
          <p className={Style["text-p"]}>
            <Link
              legacyBehavior
              href={INTERNAL_LINKS_SUMMIT.HOME_SUMMIT}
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
            This is the largest online HR conference in the world with hundreds
            of speakers, dozens of sessions and thousands of participants.
          </p>
          <CustomButtonSummit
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
          />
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
              <p className={Style["firt-text"]}>HR CREDITS | AGENDA | CREATE</p>
              <h3 className={Style["subtitle"]}>SCHEDULE AND AGENDA</h3>
              <p className={Style["second-text"]}>
                A representation of the event planning of Design Conference
              </p>
              <CustomButtonSummit
                text={"VIEW ALL SCHEDULED"}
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
              />
            </div>
            <div className={Style["content-right"]}>
              <Tabs
                defaultActiveKey="1"
                items={items}
                onChange={onChange}
                className={`tabs-agenda ${Style["customtab"]}`}
                tabBarGutter={0}
              />
            </div>
          </div>
          <div className={Style["meliuk-color-1"]} />
        </div>
      </div>
    </LayoutSummit>
  );
};


export const getStaticProps: GetStaticProps = async () => {

  const responses3:any = await getAllPanelSpeakersAdminEndPonit(true,'e2fc36b9-bc40-441b-80c0-f0fc5f754cd3')

  return {
    props: {
      // parrafCommunityP: response.data.parraf,
      agendaProps: {
        agenda: responses3?.data?.panelsSpeakers ? responses3?.data?.panelsSpeakers : []
      },
    },
  };
};


export default Agenda;
