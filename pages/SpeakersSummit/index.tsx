import React, { useState } from "react";
import Style from "./index.module.css";

import { CustomButtonSummit, LayoutSummit } from "../../components";
import CustomSpeakerSummit from "../../components/antdComponents/CustomSpeakerSummit";
import PopupSpeakerSummit from "../../components/antdComponents/PopupSpeakerSummit";
import Link from "next/link";
import { INTERNAL_LINKS_SUMMIT } from "../../enum";

const Speakers = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <LayoutSummit title="Speakers | The People Summit">
      <div className={Style["container-speakers-page"]}>
        <div className={Style["content"]}>
          <div className={Style["container-title-year"]}>
            <h1 className={Style["title"]}>SPEAKERS</h1>
            <p className={Style["text"]}>
              This is the largest online HR conference in the world withhundreds
              of speakers, dozens of sessions and thousands of participants.
            </p>
          </div>
          <p className={Style["text-p"]}>
            <Link
              legacyBehavior
              href={INTERNAL_LINKS_SUMMIT.HOME_SUMMIT}
              passHref
            >
              <span>Home </span>
            </Link>{" "}
            / Speakers
          </p>
        </div>
        <div className={Style["content-section-one"]}>
          <div className={Style["content"]}>
            <p className={Style["text-summit"]}>Speakers</p>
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

      <div className={Style["container-two-speakers-page"]}>
        <div className={Style["content-section-speakers"]}>
          <p className={Style["firt-text"]}>EVENT CONFERENCE SPEAKERS</p>
          <h3 className={Style["subtitle"]}>The Speakers</h3>
          <p className={Style["second-text"]}>
            8+ inspiring talks, meet the best product people around the world,
            and party together after the event!
          </p>
          <div className={Style["container-speakers-cards"]}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((speaker, index) => {
              return (
                <CustomSpeakerSummit
                  speaker={{}}
                  funModal={setOpenModal}
                  key={index}
                />
              );
            })}
            <div className={Style["meliuk-1"]} />
          </div>
        </div>
      </div>
      <PopupSpeakerSummit
        updatedEvent={{}}
        open={openModal}
        funModal={setOpenModal}
        speaker={{}}
      />
    </LayoutSummit>
  );
};

export default Speakers;
