import React from "react";
import Image from "next/image"

import Style from "./index.module.css";

const ChannelCard = ({
  title,
  description,
  image,
}) => {

  return (
    <div style={{position: "relative"}}>
      <div className={Style["channel-card"]}>
        <div className={Style["channel-card-header"]}>
            {image ? (
                <Image 
                    layout="responsive" 
                    width={500} 
                    height={200} 
                    src={image} 
                    alt={title || "cover image"} 
                />
            ) : (
                <div className={Style["channel-card-header-default"]} />
            )}
        </div>
        <div className={Style["channel-card-content"]}>
            <h3 className={Style["channel-card-title"]}>{title}</h3>
            <div className={Style["d-flex items-center"]}>
            <p className={Style["channel-card-desc"]}>{description || ""}</p>
            </div>
            {/* <div className={Style["channel-card-content-categories"]}>
            {(categories || []).map((item, index) => {
                const category = allCategories.find(
                (cat) => cat.value === item
                );
                return (
                <SpecialtyItem
                    key={index}
                    title={category ? category.title : item}
                    active={false}
                />
                );
            })}
            </div> */}
            {/* <div className={Style["channel-card-content-footer"]}>
            <div className={Style["d-flex items-center"]}></div>
            <div className={Style["d-flex items-center"]}>
                <SvgIcon name="star" className={Style["channel-card-icon"]}/>
                <SvgIcon name="bookmark" className={Style["channel-card-icon"]}/>
            </div>
            </div> */}
        </div>
      </div>
    </div>
  );
};

export default ChannelCard;
