import React, {useContext, useState, useEffect, useRef} from "react";
import Style from "./index.module.css";

import { CustomButton, CustomButtonSummit, LayoutSummit } from "../../../components";
import { GetStaticProps, NextPage } from "next";
import { getEvent } from "../../../api";
import Link from "next/link";
// import { Context } from "../../context";

// import { Layout } from "../../components";
// import { Form, FormItemProps, Input, Modal } from "antd";
// const { TextArea } = Input;
import {Links2024, Links2025 } from "../../../enum"
// import { getOneParrafEndPoint } from "../../api";
import Image from "next/image";
import iconEmail from '../../../public/img/icon-email-us.svg';
import { usePathname } from "next/navigation";

const Community: NextPage<any> = ({event}) => {
  // const [loading, setLoading] = useState(false)
  // const [text,setText] = useState('')
  // const [openModal, setOpenModal] = useState(false)
  // const [form] = Form.useForm();
  const contactForm = useRef(null)
  const pathname = usePathname();
 
  // const MyFormItemContext = React.createContext<(string | number)[]>([]);

  // const { contact, parraf } = useContext(Context)
  // const { parrafContact } = parraf

  // const textFixedSituation = parrafContactP ? JSON.parse(parrafContactP.text) : {}

  // useEffect(() => {
  //   if(parrafContact.id){
  //     setText(JSON.parse(parrafContact.text))
  //   }
  // },[parrafContact]) 
  // interface MyFormItemGroupProps {
  //   prefix: string | number | (string | number)[];
  //   children: React.ReactNode;
  // }

  // function toArr(str: string | number | (string | number)[]): (string | number)[] {
  //   return Array.isArray(str) ? str : [str];
  // }

  // const MyFormItemGroup = ({ prefix, children }: MyFormItemGroupProps) => {
  //   const prefixPath = React.useContext(MyFormItemContext);
  //   const concatPath = React.useMemo(() => [...prefixPath, ...toArr(prefix)], [prefixPath, prefix]);

  //   return <MyFormItemContext.Provider value={concatPath}>{children}</MyFormItemContext.Provider>;
  // };

  // const MyFormItem = ({ name, ...props }: FormItemProps) => {
  //   const prefixPath = React.useContext(MyFormItemContext);
  //   const concatName = name !== undefined ? [...prefixPath, ...toArr(name)] : undefined;

  //   return <Form.Item name={concatName} {...props} />;
  // };

  // const onFinish = (value: any) => {
  //   setLoading(true)
  //   // contact({data:value.user,callback:() => {
  //   //   setLoading(false)
  //   //   setOpenModal(true)
  //   // }});
  // };


  // const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('Send Your inquiry | Partnership And Sponsorships')}&imageUrl=${encodeURIComponent(textFixedSituation['imagepreviuw'])}&width=${encodeURIComponent(1200)}`

  // const filterOption = (input: string, option?: { label: string; value: string }) =>
  // (option?.label ?? '').toLowerCase().includes(input.toLowerCase());

  useEffect(() => {
    let bulContactHub = false
    const searchsituation = () => {
      let data:any = window
      if(data.hbspt && !bulContactHub && contactForm.current.children.length <= 1){
        bulContactHub = true
        data.hbspt.forms.create({
          region: "na1",
          portalId: "44528938",
          formId: "a16fd506-be23-4ea1-babc-b20ff9c25630",
          target: `#${contactForm.current.id}`
        })
      }else{
        setTimeout(() => {
          searchsituation()
        }, 500);
      }
      
    }
    searchsituation()
  },[])

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('The People Summit')}&imageUrl=${event?.imageLinkPreviuw}&width=${encodeURIComponent(1200)}`

  const INTERNAL_LINKS_SUMMIT = () => {
    if(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact"){
      return Links2025
    }else if(pathname === "/2024" || pathname === "/2024/SpeakersSummit" || pathname === "/2024/AgendaSummit" || pathname === "/2024/SponsorsSummit" || pathname === "/2024/contact"){
      return Links2024
    }
  }

  return (
    // <Layout parrafHeader={parrafHeaderP} parrafFooter={parrafFooterP} title="Send Your Inquiry | Hacking HR Lab" image={imageUrl} description={`${textFixedSituation['metaheader']}`} imageFor={textFixedSituation['imagepreviuw']} canonical={'https://hackinghrlab.io/contact/'}>
    <LayoutSummit canonical="https://thepeoplesummit.io/contact" image={imageUrl} imageFor={event?.imageLinkPreviuw} >
      {event?.imageLinkPreviuw && (
        <div style={{position:'absolute',opacity:0}}>
          <Image
            layout="responsive"
            width={1400}
            height={300}
            src={event?.imageLinkPreviuw}
            alt={'previuw-the-peoplesummit'}
            loading="lazy"
          />
        </div>
      )}
      <div className={Style["container-speakers-page"]}>
        <div className={Style["content"]}>
          <div className={Style["container-title-year"]}>
            <h1 className={Style["title"]}>CONTACT</h1>
          </div>
          <p className={Style["text-p"]}>
            <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT().HOME_SUMMIT} passHref>
              <span>Home </span>
            </Link>{" "}
            / Contact
          </p>
        </div>
        <div className={Style["round-tube-1"]} />
        <div className={Style["round-tube-2"]} />
      </div>
      <div className={Style["container-second-contact"]}>
        <div className={Style["container-form-contact"]} id="embed-contact" ref={contactForm}>
        </div>
        <div className={Style["container-message-contact"]}>
          <div className={Style["container-1-message-contact"]}>
            <Image src={iconEmail} alt="icon email" className={Style["container-message-contact-img-email"] } />
            <h3 className={Style["container-message-contact-h3"]} ></h3>
            <p className={Style["container-message-contact-p"]} ></p>
            <strong className={Style["container-message-contact-strong"]} ></strong>
          </div>
        </div>
        <div className={Style["container-end-background"]}></div>
      </div>
    </LayoutSummit>
    // </Layout>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  // const response:any = await getOneParrafEndPoint( CASE_PARRAF["/community"], true);
  const response4:any = await getEvent({id:184,bul:true})

  return {
    props: {
      event: response4.data.event || {}
    },
  };
};

export default Community;
