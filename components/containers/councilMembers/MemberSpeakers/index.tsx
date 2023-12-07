import React from "react";
import { Avatar } from "antd";

import Style from "./index.module.css"

const MemberSpeakers = ({usersPanel}) => {
    return (
      <>
        <div className={Style["container-users-2-2"]} key={usersPanel?.id}>
          {/* <div className={Style["container-comillas"]}></div> */}
          <div className={Style["container-data-member-2"]}>
            {usersPanel?.img ? (
              <div className={Style["container-picture-member"]}>
                <div className={Style["picture-member"]} style={{backgroundImage:`url(${usersPanel?.img})`}}></div>
              </div>
            ) : (
              <div className={Style["container-picture-member"]}>
                <div className={Style["picture-member2"]}>
                  {usersPanel?.abbrName}
                </div>
              </div>
            )}
            <div className={Style["container-p-2"]}>
              <p className={Style["p-title-conference-2"]}>{usersPanel?.firstName} {usersPanel?.lastName}</p>
              <div></div>
              <p className={Style["p-profession-conference-2-2"]}>{usersPanel?.titleProfessions}</p>
            </div>
          </div>
        </div>
      </>
    );
};

export default MemberSpeakers;
  