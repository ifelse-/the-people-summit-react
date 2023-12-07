import React, { useState } from "react";
import Style from "./index.module.css";

import { Tabs, Timeline } from "antd";
import type { TabsProps } from "antd";
import { CustomButtonSummit, LayoutSummit } from "../../components";
import Link from "next/link";
import { INTERNAL_LINKS_SUMMIT } from "../../enum";

const Agenda = () => {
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
    <LayoutSummit title="Agenda | The People Summit">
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

export default Agenda;
