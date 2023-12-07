import React, {useContext, useState, useEffect} from 'react';
import Link from 'next/link';

import { Context } from '../../../context';

import { INTERNAL_LINKS } from "../../../enum";

import Style from "./index.module.css"

const LandingFooter = () => {
    const [text, setText] = useState([])

    const { parraf } = useContext(Context)
    const { parrafFooter } = parraf

    useEffect(() => {
        if(parrafFooter.id){
          setText(JSON.parse(parrafFooter.text))
        }
      },[parrafFooter])

  return (
    <>
        <footer className={Style["footer-container"]}>
            <div className={Style["footer-container1"]}>
                <div className={Style['container-logo-footer']}>
                    <div className={Style['logo-footer']}></div>
                </div>
                <p id={`${text[1]?.slice(0,20)}1`}>{text[1]}</p>
                <h4 id={`${text[2]?.slice(0,20)}2`}>{text[2]}</h4>
                <div className={Style["container-icons-footer"]}>
                    <a href='https://www.facebook.com/HackingHR' target='_blank' rel="noreferrer" ><div className={Style["facebook-footer"]}></div></a>
                    <a href='https://www.linkedin.com/company/hacking-hr/' target='_blank' rel="noreferrer" ><div className={Style["linkedln-footer"]}></div></a>
                    <a href='https://www.instagram.com/hackinghr/' target='_blank' rel="noreferrer" ><div className={Style["instagram-footer"]}></div></a>
                    <a href='https://twitter.com/hacking_hr' target='_blank' rel="noreferrer" ><div className={Style["twitter-footer"]}></div></a>
                    <a href='https://www.tiktok.com/@hacking.hr' target='_blank' rel="noreferrer" ><div className={Style["tiktok-footer"]}></div></a>
                    <a href='https://www.youtube.com/HackingHR' target='_blank' rel="noreferrer" ><div className={Style["youtube-footer"]}></div></a>
                </div>
            </div>
            <div className={Style["footer-container2"]}>
                <h4 id={`${text[3]?.slice(0,20)}3`}>{text[3]}</h4>
                <ul>
                    <Link legacyBehavior href={`${INTERNAL_LINKS.LANDING_PAGUE}`} passHref>
                        <li id={`${text[4]?.slice(0,20)}4`}>{text[4]}</li>
                    </Link>
                    <Link legacyBehavior href={`${INTERNAL_LINKS.COMMUNITY}`} passHref>
                        <li id={`${text[5]?.slice(0,20)}5`}>{text[5]}</li>
                    </Link>
                    {/* <Link legacyBehavior href={`${INTERNAL_LINKS.LEARNING_PROGRAMS}`} passHref>
                        <li id={`${text[6]?.slice(0,20)}6`}>{text[6]}</li>
                    </Link> */}
                    <Link legacyBehavior href={`${INTERNAL_LINKS.EVENTS}`} passHref>
                        <li id={`${text[7]?.slice(0,20)}7`}>{text[7]}</li>
                    </Link>
                    <Link legacyBehavior href={`${INTERNAL_LINKS.RESOURCES}`} passHref>
                        <li id={`${text[8]?.slice(0,20)}8`}>{text[8]}</li>
                    </Link>
                    <Link legacyBehavior href={`${INTERNAL_LINKS.PRICING}`} passHref>
                        <li id={`${text[9]?.slice(0,20)}9`}>{text[9]}</li>
                    </Link>
                    <Link legacyBehavior href={`${INTERNAL_LINKS.BLOGS_PAGUE}`} passHref>
                        <li id={`${text[10]?.slice(0,20)}10`}>{text[10]}</li>
                    </Link>
                </ul>
            </div>
            <div className={Style["footer-container3"]}>
                <Link legacyBehavior href={`${INTERNAL_LINKS.COMMUNITY}`} passHref>
                    <h4 style={{cursor:'pointer'}} id={`${text[11]?.slice(0,20)}11`}>{text[11]}</h4>
                </Link>
                <ul>
                    <Link legacyBehavior href={`${INTERNAL_LINKS.CONTACT}`} passHref>
                        <li id={`${text[12]?.slice(0,20)}12`}>{text[12]}</li>
                    </Link>
                    <li id={`${text[13]?.slice(0,20)}13`}>{text[13]}</li>
                </ul>
            </div>
            <div className={Style["footer-container4"]}>
                <h4 id={`${text[14]?.slice(0,20)}14`}>{text[14]}</h4>
                <ul>
                    <Link legacyBehavior href={`${INTERNAL_LINKS.TERMS_OF_USE}`} passHref>
                        <li id={`${text[15]?.slice(0,20)}15`}>{text[15]}</li>
                    </Link>
                    {/* <li id={`${text[16]?.slice(0,20)}16`}>{text[16]}</li>
                    <li id={`${text[17]?.slice(0,20)}17`}>{text[17]}</li> */}
                </ul>
            </div>
        </footer>
        <div className={Style['footer-end']} id={`${text[18]?.slice(0,20)}18`}>{text[18]}</div>
    </>
  )
}

export default LandingFooter;