import React, { useEffect, useState, useContext } from "react";
import Style from "./index.module.css";
import { GetStaticProps, NextPage } from "next";

import { Tabs, Timeline } from "antd";
import type { TabsProps } from "antd";
import { CustomButtonSummit, LayoutSummit } from "../..";
import Link from "next/link";
import { usePathname, useRouter } from 'next/navigation';
import { Context } from '../../../context';
import { Links2024, Links2025 } from "../../../enum";

const Highlights: NextPage<any> = () => {
  const pathname = usePathname();
  const { userProfile } = useContext( Context );

  const router = useRouter();
  const onChange = (key: string) => {
    console.log(key);
  };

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
                  <p
                    style={{
                      marginTop: "36px",
                      fontSize: "16px",
                      fontWeight: "400",
                      fontFamily: "Plus Jakarta Sans",
                      color: "#fff",
                      marginRight: "34px",
                    }}
                  >
                    See More...
                  </p>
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

      children: "Content of Tab Pane 2",
    },
    {
      key: "3",
      label: (
        <div className={Style["tab-container"]}>
          <h4 className={Style["day"]}>HR Credits</h4>
        </div>
      ),
      children: "Content of Tab Pane 3",
    },
  ];

  useEffect(() => {
    router.replace('/')
  },[])

  const INTERNAL_LINKS_SUMMIT = () => {
    if(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact"){
      return Links2025
    }else if(pathname === "/2024" || pathname === "/2024/SpeakersSummit" || pathname === "/2024/AgendaSummit" || pathname === "/2024/SponsorsSummit" || pathname === "/2024/contact"){
      return Links2024
    }
  }

  return (
    <LayoutSummit title="Highlights">
      <div className={Style["container-highlights-page"]}>
        <div className={Style["content"]}>
          <div className={Style["container-title-year"]}>
            <h1 className={Style["title"]}>HIGHLIGHTS</h1>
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
            / Highlights
          </p>
        </div>
        <div className={Style["content-section-one"]}>
          <div>
            <p className={Style["text-summit"]}>Conference Highlights</p>
            <h4 className={Style["subtitle"]}>THE PEOPLE SUMMIT</h4>
          </div>
          <p className={Style["paraf"]}>
            This is the largest online HR conference in the world with hundreds
            of speakers, dozens of sessions and thousands of participants.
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
              />}
          <div className={Style["meliuk-color-1"]} />
          <div className={Style["meliuk-color-2"]} />
        </div>
        <div className={Style["round-tube-1"]} />
        <div className={Style["round-tube-2"]} />
      </div>

      {/* <div className={Style["container-two-highlights-page"]}>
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
                className={`tabs-highlights ${Style["customtab"]}`}
                tabBarGutter={0}
              />
            </div>
          </div>
          <div className={Style["meliuk-color-1"]} />
        </div>
      </div> */}
    </LayoutSummit>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  // const response:any = await getOneParrafEndPoint( CASE_PARRAF["/community"], true);

  return {
    props: {
      // parrafCommunityP: response.data.parraf,
    },
  };
};

export default Highlights;
