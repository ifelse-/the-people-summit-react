import { Divider } from "antd";

import Style from "./index.module.css";
import Image from "next/image";
import IconLogo from "../../../public/img/profile-test-summit.svg";

interface IProps {
  text?: string;
  type?: string;
  size?: string;
  className?: string;
  [propName: string]: any;
}

interface SProps {
  text: "";
  type: "primary";
  size: "lg";
}

const CustomSpeakerSummit = ({ speaker, funModal }) => {
  const {
    name = "Jajang Miharja",
    profession = "Software Engineer",
    id = 1,
    img,
  } = speaker;

  return (
    <div className={Style["speakers-card"]}>
      <Image
        src={IconLogo}
        alt="picture-profile"
        className={Style["picture-profile"]}
        style={{ borderRadius: "50%" }}
      />
      <div className={Style["content-container"]}>
        <div className={Style["linkedin-icon"]} />
        <div className={Style["content"]}>
          <p className={Style["name"]}>{name}</p>
          <p className={Style["profession"]}>{profession}</p>
          <Divider className={Style["divider"]} />
          <p
            className={Style["text-click-here"]}
            onClick={() => {
              funModal(true);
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
