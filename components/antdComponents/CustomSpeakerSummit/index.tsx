import { Dispatch, SetStateAction } from "react";
import { Avatar, Divider } from "antd";

import Image from "next/image";
import Style from "./index.module.css";
import { SpeakerProps } from "../../../interfaces/speakers";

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
  casePanels?: Boolean
}

const CustomSpeakerSummit = ({ speaker, funModal, casePanels = false }: SProps) => {
  const { firstName = "", lastName = "", titleProfessions = "", id = 1, img, abbrName } = speaker;
  
  return (
    <div className={Style["speakers-card"]} onClick={() => {
      funModal(true, speaker);
    }}>
      {img?.length > 0 ? (
        <Image
          src={img}
          loading="lazy"
          width={150}
          height={150}
          alt="picture-profile" 
          className={casePanels ? Style["picture-profile-2"] : Style["picture-profile"]} 
          style={{ borderRadius: "50%" }} 
        />
      ) : (
        <Avatar
          alt="picture-profile"
          className={casePanels ? Style["picture-profile-2"] : Style["picture-profile"]}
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
        {/* <div className={Style["linkedin-icon"]} /> */}
        <div className={Style["content"]}>
          <p className={Style["name"]} style={{fontSize:'30px', marginTop:'15px', marginBottom:'5px', whiteSpace: 'nowrap'}}>{`${firstName}`}</p>
          <p className={Style["name"]} style={{fontSize:'30px', marginTop:'5px', marginBottom:'15px', whiteSpace: 'nowrap'}}>{`${lastName}`}</p>
          <p className={Style["profession"]}>{titleProfessions}</p>
          <div>
            <Divider className={Style["divider"]} />
            <p className={Style["text-click-here"]}>
              Click here to see Bio/Session
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomSpeakerSummit;
