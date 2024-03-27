import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";

import clsx from "clsx";

import { INTERNAL_LINKS, CARD_TYPE } from "../../../enum";
// import { transformNames } from "../../../utils/format";

import IconPlus from "../../../public/img/icon-plus.svg";
import IconLogo from "../../../public/img/logo-sidebar.svg";

import Style from "./index.module.css";
import moment from "moment";
import { Avatar } from "antd";

interface IProps {
  id?: any;
  title?: any;
  type?: any;
  onAdd?: any;
  summary?: any;
  image?: any;
  data?: any;
  date?: any;
  statusRequest?: any;
  isDraft?: any;
  onMenuClick?: any;
  isBlogging?: any;
}

const origin = typeof window === "undefined" ? "" : window.location.origin;

const BlogCard = ({
  id,
  title,
  type,
  summary,
  image,
  data,
  date,
  statusRequest,
  isDraft,
  onMenuClick,
  isBlogging,
}: IProps) => {
  let idProd = [205, 30974, 209, 40826, 41804];

  const functionCaseTeam = () => {
    if (!idProd.includes(data?.user?.id)) {
      return `${data?.user?.firstName} ${data?.user?.lastName}`;
    } else {
      return "Hacking HR Team";
    }
  };

  return (
    <div className={clsx(Style["blog-card"], { add: type === CARD_TYPE.ADD })}>
      <Link
        href={`${INTERNAL_LINKS.BLOGS_PAGUE}/${data.slug}`}
        className={Style["blog-card-link-container"]}
      >
        {type === CARD_TYPE.ADD ? (
          <div className={Style["blog-card-container"]}>
            <IconPlus />
          </div>
        ) : (
          <>
            <div className={Style["blog-card-header"]}>
              {data.image2 ? (
                <Image
                  fill={true}
                  objectFit="cover"
                  src={data.image2}
                  alt={data?.altText}
                />
              ) : (
                <div className={Style["blog-card-header-default"]} />
              )}
            </div>
            <div className={Style["blog-card-content"]}>
              <div className={Style["blog-card-content-date"]}>
                <span>
                  {!data?.datePublic ? moment(date).format("ll") : ``}
                </span>
              </div>
              <h3 className={Style["blog-card-title"]}>{title}</h3>
              {isDraft &&
                (!data?.datePublic ? (
                  <span>Saved as a draft</span>
                ) : (
                  <span>
                    Scheduled for{" "}
                    {moment(data?.datePublic, "YYYY-MM-DD HH:mm")
                      .startOf("hour")
                      .format("MM/DD/YYYY")}{" "}
                    at{" "}
                    {moment(data?.datePublic, "YYYY-MM-DD HH:mm")
                      .startOf("hour")
                      .format("HH:mm a")}{" "}
                    (Pacific Time)
                  </span>
                ))}
              {statusRequest && <span>{statusRequest}</span>}
              <div className={Style["d-flex items-center"]}>
                <p style={{ color: "#0009" }}>{summary}</p>
              </div>
            </div>
            <div className={Style["blog-card-footer"]}>
              {!idProd.includes(data?.user?.id) ? (
                <Avatar
                  src={image}
                  size="large"
                  alt={"user-avatar"}
                  className={Style["blog-card-footer-user-img"]}
                />
              ) : (
                <Image
                  width={40}
                  height={40}
                  src={IconLogo}
                  alt="user-avatar"
                  className={Style["blog-card-footer-user-img"]}
                />
              )}
              <div>
                <h5>{functionCaseTeam()}</h5>
                <h6 style={{ color: "#0009" }}>
                  {!idProd.includes(data?.user?.id)
                    ? data?.user?.titleProfessions
                    : ""}
                </h6>
              </div>
            </div>
          </>
        )}
      </Link>
    </div>
  );
};

export default BlogCard;
