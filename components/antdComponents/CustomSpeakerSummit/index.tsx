import { Dispatch, SetStateAction } from "react";
import { Avatar, Divider } from "antd";

import Style from "./index.module.css";
import Image from "next/image";
import { SpeakerProps } from "../../../interfaces/speakers";
import IconLogo from "../../../public/img/profile-test-summit.svg";

interface IProps {
  text?: string;
  type?: string;
  size?: string;
  className?: string;
  [propName: string]: any;
}

interface SProps {
  speaker: SpeakerProps;
  funModal: (visible?: boolean, speaker?: {}) => void;
}

const CustomSpeakerSummit = ({ speaker, funModal }: SProps) => {
  const { firstName = "", lastName = "", titleProfessions = "", id = 1, img, abbrName } = speaker;

  return (
    <div className={Style["speakers-card"]}>
      {img?.length > 0 ? (
        <Avatar src={img} alt="picture-profile" className={Style["picture-profile"]} style={{ borderRadius: "50%" }} />
      ) : (
        <Avatar
          alt="picture-profile"
          className={Style["picture-profile"]}
          style={{
            borderRadius: "50%",
            fontSize: "90px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textTransform: "uppercase",
          }}
        >{`${abbrName}`}</Avatar>
      )}
      <div className={Style["content-container"]}>
        <div className={Style["linkedin-icon"]} />
        <div className={Style["content"]}>
          <p className={Style["name"]}>{`${firstName} ${lastName}`}</p>
          <p className={Style["profession"]}>{titleProfessions}</p>
          <Divider className={Style["divider"]} />
          <p
            className={Style["text-click-here"]}
            onClick={() => {
              funModal(true, speaker);
            }}
          >
            Click here to see Bio/Session
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomSpeakerSummit;
