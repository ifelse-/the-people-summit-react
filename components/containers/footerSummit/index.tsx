import React, { useContext, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Context } from "../../../context";

import { Links2024, Links2025 } from "../../../enum";

import Style from "./index.module.css";
import { Divider, Input } from "antd";
import Image from "next/image";
import LogoSidebar from "../../../public/img/logo-headerSUMMIT.svg";
import IconArrow from "../../../public/img/Arrow-rigth-Summit.svg";
import IconFacebook from "../../../public/img/Icon-fabebook-summit.svg";
import IconInstagram from "../../../public/img/Icon-instagram-summit.svg";
import IconTwitter from "../../../public/img/x-twi-on.svg";
import IconLinkedin from "../../../public/img/Icon-linkedin-summit.svg";
import IconYoutube from "../../../public/img/Icon-youtube-summit.svg";
import { CustomButtonSummit } from "../..";

const LandingFooter = () => {
  const pathname = usePathname();
  const [text, setText] = useState([]);

  const { parraf } = useContext(Context);
  const { parrafFooter } = parraf;

  useEffect(() => {
    if (parrafFooter.id) {
      setText(JSON.parse(parrafFooter.text));
    }
  }, [parrafFooter]);

  const INTERNAL_LINKS_SUMMIT = () => {
    if(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact"){
      return Links2025
    }else if(pathname === "/2024" || pathname === "/2024/SpeakersSummit" || pathname === "/2024/AgendaSummit" || pathname === "/2024/SponsorsSummit" || pathname === "/2024/contact"){
      return Links2024
    }
  }

  return (
    <footer className={Style["footer-container"]}>
      <div className={Style["first-container-flex"]} style={{maxWidth:'1230px'}}>
        <div className={Style["left-content"]}>
          <h4>Follow Us</h4>
          {/* <p>
            If there are questions you want to ask, we will answer all your
            question.
          </p> */}
          {/* <div className={Style["container-input"]}>
            <Input
              size="large"
              placeholder="Enter Your Email"
              className={Style["input"]}
              onPressEnter={(e: React.KeyboardEvent<HTMLInputElement>) => {
                console.log("sending...", (e.target as HTMLInputElement).value);
              }}
            />
            <div className={Style["button-input"]}>
              <CustomButtonSummit
                className={Style["button-send"]}
                size="sm"
                type="primary"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  console.log("sending...");
                }}
              />
            </div>
          </div> */}
          <div className={Style["container-social-media"]}>
            <a
              href="https://www.facebook.com/HackingHR"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src={IconFacebook}
                width={30}
                height={30}
                alt="Icon-facebook"
              />
            </a>
            <a
              href="https://www.instagram.com/hackinghr/"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src={IconInstagram}
                width={30}
                height={30}
                alt="Icon-instagram"
              />
            </a>
            <a
              href="https://twitter.com/hacking_hr"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src={IconTwitter}
                width={30}
                height={30}
                alt="Icon-twitter"
              />
            </a>
            <a
              href="https://www.linkedin.com/company/hacking-hr/"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src={IconLinkedin}
                width={30}
                height={30}
                alt="Icon-linkedin"
              />
            </a>
            <a
              href="https://www.youtube.com/HackingHR"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src={IconYoutube}
                width={34}
                height={34}
                alt="Icon-youtube"
              />
            </a>
          </div>
        </div>
        <div className={Style["rigth-content"]}>
          <div className={Style["container"]}>
            <h4 className={Style["sub-title"]}>Quick Links</h4>
            <div className={Style["link-footer"]}>
              <Link
                legacyBehavior
                href={INTERNAL_LINKS_SUMMIT().HOME_SUMMIT}
                passHref
              >
                <p
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT().HOME_SUMMIT
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  HOME
                  <span className={Style["icon-arrow"]} />
                </p>
              </Link>
            </div>
            {/* <Divider className={Style["divider-links"]} />
            <div className={Style["link-footer"]}>
              <Link
                legacyBehavior
                href={INTERNAL_LINKS_SUMMIT().HIGHLIGHTS_SUMMIT}
                passHref
              >
                <p
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT().HIGHLIGHTS_SUMMIT
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  HIGHLIGHTS
                  <span className={Style["icon-arrow"]} />
                </p>
              </Link>
            </div> */}
            <Divider className={Style["divider-links"]} />
            <div className={Style["link-footer"]}>
              <Link
                legacyBehavior
                href={INTERNAL_LINKS_SUMMIT().SPEAKERS_SUMMIT}
                passHref
              >
                <p
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT().SPEAKERS_SUMMIT
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  SPEAKERS
                  <span className={Style["icon-arrow"]} />
                </p>
              </Link>
            </div>
            <Divider className={Style["divider-links"]} />
            <div className={Style["link-footer"]}>
              <Link
                legacyBehavior
                href={INTERNAL_LINKS_SUMMIT().AGENDA_SUMMIT}
                passHref
              >
                <p
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT().AGENDA_SUMMIT
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  AGENDA
                  <span className={Style["icon-arrow"]} />
                </p>
              </Link>
            </div>
            <Divider className={Style["divider-links"]} />
            <div className={Style["link-footer"]}>
              <Link
                legacyBehavior
                href={INTERNAL_LINKS_SUMMIT().CONTACT}
                passHref
              >
                <p
                  className={`${Style["description-header"]} ${
                    pathname === INTERNAL_LINKS_SUMMIT().CONTACT
                      ? Style["nav-link-active"]
                      : ""
                  }`}
                >
                  CONTACT
                  <span className={Style["icon-arrow"]} />
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Divider className={Style["divider"]} />
      <div className={Style["second-container-flex"]} style={{maxWidth:'1230px'}}>
        <p className={Style["text-right-reserved"]}>
          © 2024. ThePeopleSummit. All right reserved
        </p>
        <Image
          src={LogoSidebar}
          alt="icon-logo"
          className={Style["icon-logo"]}
        />
        <div className={Style["container-term-conditions"]}>
          <p>Privacy Policy</p>
          <p>Term & Condition</p>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
