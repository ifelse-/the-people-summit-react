import React from "react";
import Link from "next/link";
import Image from "next/image";
// import { useRouter } from "next/router";

import { INTERNAL_LINKS } from "../../../enum";

// import IconPlus from "../../../public/img/icon-plus.svg";

import Style from "./index.module.css";
// import moment from "moment";
// import { Avatar } from "antd";

interface IProps {
    data:any
}

const ResourceCard = ({data}: IProps) => {
    return (
        <Link href={`${INTERNAL_LINKS.RESOURCES}/${data?.slug}`} className={Style["container-card-resources"]} passHref>
            <div className={Style["container-image"]}>
                {/* <div className={Style["container-date-series"]}>{moment(data?.startDate,"YYYY-MM-DD hh:mm a").format("MMMM")} Series</div> */}
                <Image fill={true} objectFit="cover" src={data?.documentFileImageUrl} alt={data?.altText} />
            </div>
            <div className={Style["container-content-card"]}>
                <p className={Style["container-p-img"]}> <b>{data?.name}</b></p >
                {/* <p>{data?.description}</p> */}
                <div className={Style["container-button"]} style={{width:'150px'}} >Explore  More</div>
            </div>
        </Link>
    );
};

export default ResourceCard;
