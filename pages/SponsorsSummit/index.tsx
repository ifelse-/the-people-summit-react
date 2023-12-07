import React, { useState } from "react";
import Style from "./index.module.css";

import Sponsor1 from "../../public/img/img-sponsor-1-summit.svg";
import Sponsor2 from "../../public/img/img-sponsor-2-summit.svg";
import Sponsor3 from "../../public/img/img-sponsor-3-summit.svg";

import { CustomButtonSummit, LayoutSummit } from "../../components";
import Image from "next/image";
import Link from "next/link";
import { INTERNAL_LINKS_SUMMIT } from "../../enum";

const Sponsors = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <LayoutSummit title="Speakers | The People Summit">
      <div className={Style["container-sponsors-page"]}>
        <div className={Style["content"]}>
          <div className={Style["container-title-year"]}>
            <h1 className={Style["title"]}>SPONSORS</h1>
            <p className={Style["text"]}>
              Become a sponsor and gain visibility
            </p>
          </div>
          <p className={Style["text-p"]}>
            <Link
              legacyBehavior
              href={INTERNAL_LINKS_SUMMIT.HOME_SUMMIT}
              passHref
            >
              <span>Home </span>
            </Link>
            / Sponsors
          </p>
        </div>
        <div className={Style["round-tube-1"]} />
        <div className={Style["round-tube-2"]} />
      </div>

      <div className={Style["container-two-sponsors-page"]}>
        <div className={Style["content-section-sponsors"]}>
          <p className={Style["title"]}>
            Become a <span>sponsor</span> and <span>gain visibility</span>
          </p>
          <div className={Style["container-sponsors-imgs"]}>
            <Image
              src={Sponsor1}
              alt="test-img"
              className={Style["sponsor-1-img"]}
            />
            <Image
              src={Sponsor2}
              // width={115}
              alt="test-img"
              className={Style["sponsor-2-img"]}
            />
            <Image
              src={Sponsor3}
              // width={347}
              alt="test-img"
              className={Style["sponsor-3-img"]}
            />
          </div>

          <div className={Style["container-btn"]}>
            <CustomButtonSummit
              text={"BECOME A SPONSOR"}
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
          {/* <div>
            <p className={Style["text-summit"]}>Speakers</p>
            <h4 className={Style["subtitle"]}>THE PEOPLE SUMMIT</h4>
            </div>
            <p className={Style["paraf"]}>
            This is the largest online HR conference in the world with hundreds
            of speakers, dozens of sessions and thousands of participants.
            </p>
            <CustomButtonSummit
            text={"PARTICIPATE"}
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
          <div className={Style["meliuk-color-2"]} /> */}
        </div>
      </div>

      {/* <div className={Style["container-two-sponsors-page"]}>
        <div className={Style["content-section-speakers"]}>
          <p className={Style["firt-text"]}>EVENT CONFERENCE SPEAKERS</p>
          <h3 className={Style["subtitle"]}>The Speakers</h3>
          <p className={Style["second-text"]}>
            8+ inspiring talks, meet the best product people around the world,
            and party together after the event!
          </p>
          <div className={Style["container-speakers-cards"]}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((speaker) => {
              return (
                <CustomSpeakerSummit speaker={{}} funModal={setOpenModal} />
              );
            })}
            <div className={Style["meliuk-1"]} />
          </div>
        </div>
      </div>
      <PopupSpeakerSummit
        open={openModal}
        funModal={setOpenModal}
        speaker={{}}
      /> */}
    </LayoutSummit>
  );
};

export default Sponsors;
