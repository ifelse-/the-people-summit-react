import React, { useEffect, useState, useContext } from "react";

import { Pagination, Modal, Collapse, notification, Select} from "antd";
import { Layout, BlogCard } from '../../components';
import moment from "moment-timezone";
import { GetStaticProps, NextPage } from "next";
import { getAllBlogPostEndPoint, getOneParrafEndPoint, searchBlogPostEndPoint } from "../../api";
import { CASE_PARRAF } from "../../enum";

import { TAXONOMYS_SKILLS } from "../../enum";

import { Context } from '../../context';

import Style from "./index.module.css"

const Blogs: NextPage<any> = ({parrafBlog, blogProps}) => {

  const [currentPage, setCurrentPage] = useState(1)
  const [currentPageMemory, setCurrentPageMemory] = useState(0)
  const [checkboxData, setCheckboxData] = useState([])
  const [checkBoxResponse, setCheckBoxResponse] = useState([])
  // const [checkBoxMemory, setCheckboxMemory] = useState({})
  const [text,setText] = useState('')
  const [text2, setText2] = useState([])
  const [bulChange, setBulChange] = useState(false)
  const [blogsPosts, setBlogsPost] =  useState([]) 
  const [totalBlogPosts, setTotalBlogPosts] = useState([])
  const [countTaxonomys, setCountTaxonomys] = useState([])
  const [openModal, setOpenModal] = useState(false)
  const [emailSuscription, setEmailSuscription] = useState('')
  const [openModal2, setOpenModal2] = useState(false)
  const [bulP, setBulP] = useState(false)

  const { blog, searchBlogPost, suscriptionSendingBlue, verifySuscribedUser} = useContext( Context );
  const { blogsPosts:blo, totalBlogPosts:tot, countTaxonomys:coun } = blog
  const { blogsPostsP , totalBlogPostsP , countTaxonomysP } = blogProps

  useEffect(() => {
    setBlogsPost(blogsPostsP)
  },[blogsPostsP])

  useEffect(() => {
    setTotalBlogPosts(totalBlogPostsP)
  },[totalBlogPostsP])

  useEffect(() => {
    setCountTaxonomys(countTaxonomysP)
  },[countTaxonomysP])

  useEffect(() => {
    if(bulChange){
      setBlogsPost(blo)
    }
  },[blo])

  useEffect(() => {
    if(bulChange){
      setTotalBlogPosts(tot)
    }
  },[tot])

  useEffect(() => {
    if(bulChange){
      setCountTaxonomys(coun)
    }
  },[coun])

  useEffect(() => {
    if(parrafBlog.id){
      setText2(JSON.parse(parrafBlog.text))
    }
  },[parrafBlog]) 

  const handlePaginate = (value:any) => {
    setBulChange(true)
    setCurrentPage(value);
  };

  useEffect(() => {
    let taxonomys = Object.keys(TAXONOMYS_SKILLS)
    setCheckboxData(taxonomys)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])

  useEffect(() => {
    setBulChange(true)
    searchBlogPost({payload:{filters: {
      taxonomys: checkBoxResponse,
      text
    }, page: currentPage}}); 
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[checkBoxResponse])

  useEffect(() => {
    setBulChange(true)
    if(currentPage !== currentPageMemory){
      setCurrentPageMemory(currentPage)
      searchBlogPost({payload:{filters: {
        taxonomys: checkBoxResponse,
        text
      }, page: currentPage}});  
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchBlogPost, currentPage, currentPageMemory]);

  const searchForText = () => {
    setBulChange(true)
    searchBlogPost({payload:{filters: {
      taxonomys: checkBoxResponse,
      text
    }, page: currentPage}});  
  }

  const orderBlogPostConfirm = (blogs) => {

    let arrayOrderTime = blogs.sort((a, b) => {

      let aTime = moment(a.createdAt, "YYYYMMDDHHmm").format("YYYYMMDDHHmm")
      let bTime = moment(b.createdAt, "YYYYMMDDHHmm").format("YYYYMMDDHHmm")

      return Number(bTime) - Number(aTime)

    })

    return arrayOrderTime.filter((blogPost) => blogPost.status === "published" && blogPost.statusRequest === "accepted" && (blogPost.ChannelId === 84 || blogPost.ChannelId === '84'))
  }

  const checkboxContainer = checkboxData.map((data:string,index:number) => {
    return {
      label: (<div className={Style["container-select-t"]}><p>{data}</p><div className={Style["container-number"]}>{countTaxonomys[data]}</div></div>),
      value: data,
    }
  })
  
  const filterOption = (input: string, option?: { label: any; value: string }) =>
  (option?.value ?? '').toLowerCase().includes(input.toLowerCase());

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('Explore The Future of HR And The Workplace | Hacking HR Blog')}&imageUrl=${encodeURIComponent(JSON.parse(parrafBlog.text)['imagepreviuw'])}&width=${encodeURIComponent(1600)}`

  return (
    <Layout title='Explore The Future of HR And The Workplace | Hacking HR Blog' image={imageUrl} description={`${JSON.parse(parrafBlog.text)['metaheader']}`} canonical="https://hackinghrlab.io/blogs">
      <h1 className="h1-hidden" style={{opacity: '0', position: 'absolute' }} >The Latest HR Trends And Insights</h1>
      <div className={Style["first-container-blogs"]}>
        <div className={Style["first-container-blogs-text"]}>
          <div className={Style["first-container-blogs-text-distribution"]}>
              <h2 id={`${text2[1]?.slice(0,20)}1`}>{text2[1]}</h2>
          </div>
          <div className={Style["line-h1-design"]}></div>
          <p id={`${text2[2]?.slice(0,20)}2`}>{text2[2]}</p>
        </div>
      </div>
      <div className={Style["blogs-container-content"]}>
        <div className={Style["filters-blogs"]}>
          <div className={Style["container-blogs-searchtext"]}>
            <h2 id={`${text2[4]?.slice(0,20)}4`}>{text2[4]}</h2>
            <p id={`${text2[5]?.slice(0,20)}5`}>{text2[5]}</p>
          </div>
          <div className={Style["container-search-keywords"]}>
            <h2 id={`${text2[6]?.slice(0,20)}6`}>{text2[6]} </h2>
            <p id={`${text2[7]?.slice(0,20)}7`}>{text2[7]}</p>
            <div className={Style["container-input-search"]}>
              <div></div>
              <input  id={`${text2[8]?.slice(0,20)}8`} placeholder={text2[8]} onChange={(e) => {
                setText(e.target.value)
              }} />
            </div>
            <div style={{cursor:'pointer'}} className={Style["button-search-key"]} onClick={() => searchForText()}  id={`${text2[9]?.slice(0,20)}9`}>{text2[9]}</div>
          </div>
          <div className={Style["container-br"]}></div>
          <div className={Style["container-post-categories"]}>
            <Select
              mode="multiple"
              showSearch
              optionFilterProp="children"
              placeholder={'Select category'}
              size="large"
              filterOption={filterOption}
              style={{width:'100%'}}
              options={checkboxContainer}
              onChange={(e) => setCheckBoxResponse(e)}
            />
          </div>
        </div>
        <div className={Style["blogs-page-2"]}>
          <div className={Style["blogs-page__container"]}>
            <div className={Style["search-results-container"]}>
              <div className={Style["container-father"]}>
                <div className={Style['container-quit-center']}>
                    <div className={Style['container-text-tranding']}>
                        <h2 id={`${text2[3]?.slice(0,20)}3`}>{text2[3]}</h2>
                        <div></div>
                    </div>
                </div>
                <div className={Style["blogs-list"]}>
                  {orderBlogPostConfirm(blogsPosts)?.map((blogPost) => (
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
                <div className={Style["blogs-pagination"]}>
                  <Pagination
                    defaultCurrent={1}
                    showSizeChanger={false}
                    total={(Number(totalBlogPosts) / 20 ) * 10}
                    onChange={(value) => handlePaginate(value)}
                  />
                </div>
              </div>
              {/* <div className={Style["container-space"]}></div> */}
            </div>
          </div>
        </div>
      </div>
      <div className={Style["container-six-segment"]}>
        <h2  id={`${text2[12]?.slice(0,20)}12`}>
          <span id={`${text2[11]?.slice(0,20)}11`}>{text2[11]}</span> {text2[12]}
        </h2>
        <h2 id={`${text2[13]?.slice(0,20)}13`}>{text2[13]}</h2>
        <div className={Style["line-six-title"]}></div>
        <p id={`${text2[14]?.slice(0,20)}14`}>{text2[14]}</p>
        <div className={Style["container-form-six"]}>
          <div className={Style["inputpersonalice6"]}>
            <div></div>
            <input  id={`${text2[15]?.slice(0,20)}15`} placeholder={text2[15]} onChange={(e) => setEmailSuscription(e.target.value)} value={emailSuscription}></input>
            <p style={bulP ?
              {opacity:'1', color:"#e61e47", fontSize:'16px', fontWeight:'400', marginLeft:'20px', transition:'all 0.5s ease-in-out'} :
              {opacity:'0', color:"#e61e47", fontSize:'16px', fontWeight:'400', marginLeft:'20px', transition:'all 0.5s ease-in-out'}
            }>Email is required</p>
          </div>
          <div className={Style["button-six-seg"]} onClick={() => {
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
          }} id={`${text2[16]?.slice(0,20)}16`}>{text2[16]}</div>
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
    </Layout>
  );
};

export const getStaticProps: GetStaticProps = async () => {

  const response:any = await getOneParrafEndPoint( CASE_PARRAF["/blogs"], true);
  const blogsResponse:any = await searchBlogPostEndPoint({ filters: {}, page: 1 }, true);

  return {
    props: {
      parrafBlog: response.data.parraf,
      blogProps: { 
        blogsPostsP: blogsResponse.data.blogsPosts,
        totalBlogPostsP: blogsResponse.data.count,
        popularBlogsMemoryP: blogsResponse.data.blogsPosts,
        countTaxonomysP: blogsResponse.data.countTaxonomys
      }
    }
  };
};

export default Blogs;
