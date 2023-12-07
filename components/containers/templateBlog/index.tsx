import React, { useEffect, useState, useContext, useRef } from "react";
import Image from "next/image";

import { Avatar,Collapse,Modal,notification } from "antd";
import { Context } from '../../../context';
import { CaretRightOutlined } from "@ant-design/icons";
import { BlogCard } from '../../../components';
import IconLogo from "../../../public/img/logo-sidebar.svg";
import moment from "moment";

import {FacebookShareButton, TwitterShareButton, WhatsappShareButton, LinkedinShareButton, FacebookMessengerShareButton, EmailShareButton } from 'react-share'

import { transformNames } from "../../../utils/format";

import IconCalendar from "../../../public/img/icon-calendar-1.svg";

import Style from "./index.module.css";
import { INTERNAL_LINKS } from "../../../enum";
import Link from "next/link";

const { Panel } = Collapse;

const TemplateBlog = ({ blog }: any) => {

  const [textMap, setTextMap] = useState("Document Map")
  const [mapSituation, setMapSituation] = useState<any>(<div></div>)
  const [bulViuw, setBulViuw] = useState(false)
  const [scrollPor,setScrollPor] = useState(0)
  const [openModal, setOpenModal] = useState(false)
  const [emailSuscription, setEmailSuscription] = useState('')
  const [openModal2, setOpenModal2] = useState(false)
  const [bulP, setBulP] = useState(false)

  let idProd = [205,30974,209,40826,41804]

  const finishScroll = useRef(null)

  const { updateBlogPost, blog: blogState, searchBlogPost, suscriptionSendingBlue, verifySuscribedUser } = useContext( Context );

  const {popularBlogsMemory,blogsPosts} = blogState

  const scrollCenter = () => {    
    setTimeout(()=>{

      const windowHeight = window.innerHeight;
    
      const currentPosition = window.scrollY;
    
      const newPosition = currentPosition - windowHeight / 9;

      window.scrollTo({
        top: newPosition,
        // behavior: 'smooth',
      });
    },1)
  }


  const setMapAndReturnData = () => {
    let data = blog?.description?.html;
    //update map html
    if (data) {
      const containerMap = document.createElement("div");
      containerMap.innerHTML = data;

      const childrenIterect = containerMap.children[0].children;

      let numIterect = 0;
      let mapSituation = [];
      let H3Object = [];

      for (let i = 0; i < childrenIterect.length; i++) {
        if (childrenIterect[i].tagName === "H2") {
          numIterect++;
          H3Object = [];
          mapSituation[numIterect - 1] = {
            key: numIterect,
            label: (
              <a
                key={`#${childrenIterect[i].id}`}
                style={{ textDecoration: "none", color: "black" }}
                href={`#${childrenIterect[i].id}`}
                onClick={scrollCenter}
              >
                {childrenIterect[i].textContent}
              </a>
            ),
          };
        }
        if (childrenIterect[i].tagName === "H3") {
          H3Object = [
            ...H3Object,
            <a
              key={`#${childrenIterect[i].id}`}
              style={{ textDecoration: "none", color: "black" }}
              href={`#${childrenIterect[i].id}`}
              onClick={scrollCenter}
            >
              {childrenIterect[i].textContent}
            </a>,
          ];
          mapSituation[numIterect - 1] = {
            ...mapSituation[numIterect - 1],
            children: H3Object,
          };
        }
      }

      setMapSituation(
        mapSituation.map((e) => {
          return e.children ? (
            <Panel
              header={e.label}
              key={e.key}
              className={Style["site-collapse-custom-panel"]}
              style={{ background: "white" }}
            >
              {e.children.map((a:any) => a)}
            </Panel>
          ) : (
            <div
              key={e.key}
              style={{
                padding: "15px",
                background: "white",
                borderBottom: "#cdcdcdb3 solid 1px",
              }}
            >
              {e.label}
            </div>
          );
        })
      );
    }
  };

  useEffect(() => {
    if([...blogsPosts,...popularBlogsMemory].length === 0){
      searchBlogPost({ payload: { filters: {}, page: 1 } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])

  useEffect(() => {
    setTextMap(blog?.title);
    setMapAndReturnData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blog]);

  const orderBlogPostConfirm = (blogs) => {

    let arrayOrderTime = blogs.sort((a, b) => {

      let aTime = moment(a.createdAt, "YYYYMMDDHHmm").format("YYYYMMDDHHmm")
      let bTime = moment(b.createdAt, "YYYYMMDDHHmm").format("YYYYMMDDHHmm")

      return Number(bTime) - Number(aTime)

    })

    return arrayOrderTime
  }

  const filterBlogPostTemplate = (blogs) => {
    let newDataBlogs = []

    blogs?.filter((a,index) => a.status === "published" && a.statusRequest === "accepted" && blogs.indexOf(a) === index && a.id !== blog.id).map((y,index)=>{
      if(index < 4){
        newDataBlogs = [...newDataBlogs, y]
      }
    })

    return newDataBlogs
  }

  useEffect(() => {
    //porcentage scroll page

    const searchContainerInputScroll = () => {

      if (window) {
        window.addEventListener("scroll", (e) => {
          
          const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
          const clientHeight = document.documentElement.clientHeight || document.body.clientHeight;

          let elementPosition = 0
          if(finishScroll.current){
            elementPosition = finishScroll.current.getBoundingClientRect().top;
          }
          

          if (scrollTop > 300 && elementPosition > (clientHeight - 800)
            ) {
            setBulViuw(true);
          } else {
            setBulViuw(false);
          }

          const nuevoValor = ((scrollTop - 300) / (((elementPosition + window.pageYOffset) - window.innerHeight) - 300)) * 100;
          setScrollPor(Math.min(Math.max(nuevoValor, 0), 100));

        })

      } else {
        setTimeout(() => {
          searchContainerInputScroll();
        }, 100);
      }
    };

    searchContainerInputScroll();
  },[])

  const { title = "title" } = blog;

  const functionCaseTeam = () => {
    if(!idProd.includes(blog.User.id)){
      return `${transformNames(blog?.User?.firstName)} ${transformNames(blog?.User?.lastName)}`
    }else{
      return "Hacking HR Team"
    }
  }

  return (
    <>
      <div className={Style["first-container-blogs"]}>
        <div className={Style["first-container-blogs-text"]}>
          <div className={Style["first-container-blogs-text-distribution"]}>
            <h1 dangerouslySetInnerHTML={{__html: title.replaceAll(/\n/g, '<br>')}}></h1>
          </div>
          <div className={Style["line-h1-design"]}></div>
          <div className={Style["container-links"]}>
            <Link legacyBehavior href={`${INTERNAL_LINKS.LANDING_PAGUE}`} passHref>
              <p className={Style["link"]}>
                Home
              </p>
            </Link>
            <p className={Style["separator"]}>{'>'}</p>
            <Link legacyBehavior href={`${INTERNAL_LINKS.BLOGS_PAGUE}`} passHref>
              <p className={Style["link"]}>
                Blog
              </p>
            </Link>
            <p className={Style["separator"]}>{'>'}</p>
            {/* <Link legacyBehavior href={`${INTERNAL_LINKS.LANDING_PAGUE}`} passHref> */}
            <p className={Style["separator"]}>
              {title}
            </p>
            {/* </Link> */}
          </div>
        </div>
      </div>
      <div className={Style["blog-page"]}>
        <div className={Style["blog-page-container"]}>
          <div className={Style["blog-page-header"]}>

            {blog?.imageUrl && (
              <div className={Style["blog-page-image"]}>
                <Image
                  layout="responsive"
                  width={1400}
                  height={300}
                  src={blog?.imageUrl}
                  alt={blog?.altText}
                />
              </div>
            )}

            <div className={Style["blog-container-avatar-data"]}>
              <div className={Style["blog-page-avatar"]}>
                {!idProd.includes(blog.User.id) ? (<Avatar style={{ minWidth: "40px" }} src={blog?.User?.img} size="large" alt={"user-avatar"} />) :
                (<Image width={60} height={60} src={IconLogo} alt="user-avatar" className={Style["blog-card-footer-user-img"]}/>)}
                <h5>{functionCaseTeam()}</h5>
              </div>
              <div className={Style["blog-page-date"]}>
                <Image src={IconCalendar} width={35} height={35} alt="icon-calendar" />
                <p>{`Posted on ${moment(!blog?.id ? moment() : blog?.createdAt).format("MMMM DD, YYYY")}`}</p>
              </div>
            </div>

          </div>

          <div className={Style["blog-page-content"]}>
            <div className={Style["content-blogs"]}>
            <div
              className={Style["content-max-width"]}
              dangerouslySetInnerHTML={{ __html: blog?.description?.html }}
            />
            </div>
          </div>

          <div className={Style["likes-container"]}>
            <span>{!blog?.id ? 0 : blog?.BlogPostLikes?.length}</span>
          </div>
        </div>
        <div className={bulViuw ? Style["childSensory"] : Style["childSensoryH"]}>
          <div className={Style["container-header-child"]}>
            <h3>{textMap}</h3>
            <div style={{width:`${scrollPor}%`}}></div>
          </div>
          <div className={Style["container-list-map"]}>
            <Collapse
              bordered={false}
              expandIcon={({ isActive }) => (
                <CaretRightOutlined rotate={isActive ? 90 : 0} />
              )}
              className={Style["site-collapse-custom-collapse"]}
            >
              {mapSituation}
            </Collapse>
            <div className={Style["container-suscription"]}>
              <h1>Get more content like this in your Inbox</h1>
              <div className={Style["container-form-childsensory"]}>
                <div className={Style["inputpersonalicechildsensory"]}>
                  <div></div>
                  <input placeholder="Herexample@zahry.com" onChange={(e) => setEmailSuscription(e.target.value)}></input>
                  <p style={bulP ?
                    {opacity:'1', color:"#e61e47", fontSize:'16px', fontWeight:'400', marginLeft:'20px', transition:'all 0.5s ease-in-out'} :
                    {opacity:'0', color:"#e61e47", fontSize:'16px', fontWeight:'400', marginLeft:'20px', transition:'all 0.5s ease-in-out'}
                  }>Email is required</p>
                </div>
                <div className={Style["button-childsensory"]} onClick={() => {
                  if(emailSuscription !== ''){
                    verifySuscribedUser({email:emailSuscription, callback: (data) => {
                      if(data === 'loss'){
                        notification.error({
                          message: "Something went wrong.",
                        });
                      }else{
                        if(!data){
                          setOpenModal2(true)
                        }else{
                          suscriptionSendingBlue({email:emailSuscription,callback:() => {
                            setOpenModal(true)
                            setEmailSuscription('')
                          }})
                        }
                      }
                    }})
                  }else{
                    setBulP(true)
                    setTimeout(() => {
                      setBulP(false)
                    }, 1500);
                  }
                }} >Subscribe</div>
              </div>
            </div>
          </div>
        </div>
        <div className={Style["container-share-redes-sociales-2"]} ref={finishScroll}>
          <div className={Style["container-red"]}>
            <div className={Style["container-text-red"]}>
              <h3>Share the Article</h3>
              <p>on every platform</p>
              <div className={Style["line-h1-design"]}></div>
            </div>
            <div className={Style["container-sharebuttons"]}>
                <FacebookShareButton className={Style["c-r-b"]} url={`${process.env.NEXT_PUBLIC_APP_APP_DOMAIN}${INTERNAL_LINKS.BLOGS_PAGUE}/${blog.slug}`}>
                  <div/>Facebook
                </FacebookShareButton>
                {/* <a href='https://www.facebook.com/HackingHR' target='_blank' rel="noreferrer" ><div className={Style["c-r-b"]} onClick={() => updateBlogPost(blog.id,{countShare: (Number(blog.countShare) + 1) ? (Number(blog.countShare) + 1) : blog.countShare})}><div></div>Facebook</div></a> */}
                {/* <a href='https://twitter.com/hacking_hr' target='_blank' rel="noreferrer" ><div className={Style["c-r-b"]} onClick={() => updateBlogPost(blog.id,{countShare: (Number(blog.countShare) + 1) ? (Number(blog.countShare) + 1) : blog.countShare})}><div></div>Twitter</div></a> */}
                <TwitterShareButton className={Style["c-r-b"]} url={`${process.env.NEXT_PUBLIC_APP_APP_DOMAIN}${INTERNAL_LINKS.BLOGS_PAGUE}/${blog.slug}`} title={blog.title} >
                  <div/>Twitter
                </TwitterShareButton>
                <WhatsappShareButton className={Style["c-r-b"]} windowWidth={800} windowHeight={700} url={`${process.env.NEXT_PUBLIC_APP_APP_DOMAIN}${INTERNAL_LINKS.BLOGS_PAGUE}/${blog.slug}`} title={blog.title} >
                  <div/>Whats App
                </WhatsappShareButton>
                <LinkedinShareButton className={Style["c-r-b"]} url={`${process.env.NEXT_PUBLIC_APP_APP_DOMAIN}${INTERNAL_LINKS.BLOGS_PAGUE}/${blog.slug}`} title={blog.title} >
                  <div/>Linkedin
                </LinkedinShareButton>
                <FacebookMessengerShareButton className={Style["c-r-b"]} url={`${process.env.NEXT_PUBLIC_APP_APP_DOMAIN}${INTERNAL_LINKS.BLOGS_PAGUE}/${blog.slug}`} title={blog.title} appId="" >
                  <div/>Messenger
                </FacebookMessengerShareButton>
                {/* <div className={Style["c-r-b"]} onClick={() => updateBlogPost(blog.id,{countShare: (Number(blog.countShare) + 1) ? (Number(blog.countShare) + 1) : blog.countShare})}><div></div>Whats App</div> */}
                {/* <div className={Style["c-r-b"]} onClick={() => updateBlogPost(blog.id,{countShare: (Number(blog.countShare) + 1) ? (Number(blog.countShare) + 1) : blog.countShare})}><div></div>Linkedin</div> */}
                {/* <div className={Style["c-r-b"]} onClick={() => updateBlogPost(blog.id,{countShare: (Number(blog.countShare) + 1) ? (Number(blog.countShare) + 1) : blog.countShare})}><div></div>Messenger</div> */}
                <div className={Style["c-r-b"]} onClick={() => updateBlogPost(blog.id,{countShare: (Number(blog.countShare) + 1) ? (Number(blog.countShare) + 1) : blog.countShare})}><div></div>Instagram</div>
                <div className={Style["c-r-b"]} onClick={() => updateBlogPost(blog.id,{countShare: (Number(blog.countShare) + 1) ? (Number(blog.countShare) + 1) : blog.countShare})}><div></div>Tiktok</div>
                <EmailShareButton className={Style["c-r-b"]} url={`${process.env.NEXT_PUBLIC_APP_APP_DOMAIN}${INTERNAL_LINKS.BLOGS_PAGUE}/${blog.slug}`} subject={blog.title}>
                  <div/>Share by email
                </EmailShareButton>
                {/* <div className={Style["c-r-b"]} onClick={() => updateBlogPost(blog.id,{countShare: (Number(blog.countShare) + 1) ? (Number(blog.countShare) + 1) : blog.countShare})}><div></div>Share by email</div> */}
            </div>
          </div>
        </div>
        <div className={bulViuw ? Style["blogs-page-2"] : Style["blogs-page-2-2"]}>
          <div className={Style["blogs-page__container"]}>
            <div className={Style["search-results-container"]}>
              <div className={Style["container-father"]}>
                <div className={Style['container-quit-center']}>
                    <div className={Style['container-text-tranding']}>
                        <h1>Related Posts</h1>
                        <div></div>
                    </div>
                </div>
                <div className={Style["blogs-list"]}>
                  {orderBlogPostConfirm(filterBlogPostTemplate([...blogsPosts,...popularBlogsMemory]))?.map((blogPost) => (
                      <BlogCard
                        data={blogPost}
                        key={blogPost.id}
                        id={blogPost.id}
                        image={blogPost.imageUrl}
                        date={blogPost.createdAt}
                        title={blogPost.title}
                        summary={blogPost.summary}
                      />
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal
        width={"480px"}
        footer={null}
        open={openModal}
        onCancel={() => setOpenModal(false)}
      >
        <div style={{width:'100%',height:'auto',display:'flex',justifyContent:'center',alignItems:'center',padding:'20px',flexDirection:'column'}}>
          <h2 style={{textAlign:'center',marginBottom:'15px'}}>🎉 Thanks for subscribing!</h2>
          <div style={{width:'150px',height:'4px',background:"#F75B27",borderRadius:'2px'}}></div>
          <p style={{marginTop:'15px',fontWeight:'bold',marginBottom:'45px'}}>Expect amazing learning content from Hacking HR!</p>
        </div>
      </Modal>
      <Modal
        width={"480px"}
        footer={null}
        open={openModal2}
        onCancel={() => setOpenModal2(false)}
      >
        <div style={{width:'100%',height:'auto',display:'flex',justifyContent:'center',alignItems:'center',padding:'20px',flexDirection:'column'}}>
          <h2 style={{textAlign:'center',marginBottom:'15px'}}>🎉 You are already subscribed to our newsletter!</h2>
          <div style={{width:'150px',height:'4px',background:"#F75B27",borderRadius:'2px'}}></div>
          <p style={{marginTop:'15px',fontWeight:'bold',marginBottom:'45px'}}>Thanks for being awesome!</p>
        </div>
      </Modal>
    </>
  );
};

export default TemplateBlog;
