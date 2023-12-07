import Style from "./index.module.css";
import React, { useEffect, useState, useContext } from "react";
import { Pagination } from "antd";

import moment from "moment";
import { Context } from "../../context";
import { GetStaticProps, NextPage } from "next";

import { Layout, ResourceCard } from "../../components";
import { getOneParrafEndPoint, searchFilesEndPoint } from "../../api";
import { CASE_PARRAF } from "../../enum";

const Resources: NextPage<any> = ({parrafResources,filesProps}) => {
  const [text, setText] = useState("");
  const [text2, setText2] = useState("");
  const [currentPage, setCurrentPage] = useState(1)
  const [bulChange, setBulChange] = useState(false)
  const [allFilePosts, setAllFilePosts] = useState<any>([])
  const [countFilePosts, setCountFilePosts] = useState<any>([])
  const [currentPageMemory,setCurrentPageMemory] = useState(1)

  const { searchFilesPost, files, parraf } = useContext(Context);
  const { allFilePosts: fil, countFilePosts: coun } = files;
  const { allFilePostsP, countFilePostsP} = filesProps
  // const { parrafResources } = parraf

  useEffect(() => {
    setAllFilePosts(allFilePostsP)
  },[allFilePostsP])

  useEffect(() => {
    setCountFilePosts(countFilePostsP)
  },[countFilePostsP])

  useEffect(() => {
    if(bulChange){
      setAllFilePosts(fil)
    }
  },[fil])

  useEffect(() => {
    if(bulChange){
      setCountFilePosts(coun)
    }
  },[coun])

  useEffect(() => {
    if(parrafResources.id){
      setText2(JSON.parse(parrafResources.text))
    }
  },[parrafResources]) 

  // useEffect(() => {
  //   searchFilesPost({ payload: { filters: {}, page: 1 } });
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  const searchForText = () => {
    setBulChange(true)
    searchFilesPost({payload:{filters: {
      text
    }, page: currentPage}});  
  }

  useEffect(() => {
    if(currentPage !== currentPageMemory){
      setBulChange(true)
      setCurrentPageMemory(currentPage)
      searchFilesPost({payload:{filters: {
        text
      }, page: currentPage}});  
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchFilesPost, currentPage, currentPageMemory]);

  const filterResources = (data) => {
    let arrayOrderTime = data.sort((a, b) => {
      let aTime = moment(a.startDate, "YYYYMMDDHHmm").format("YYYYMMDDHHmm");
      let bTime = moment(b.startDate, "YYYYMMDDHHmm").format("YYYYMMDDHHmm");

      return Number(bTime) - Number(aTime);
    });

    return arrayOrderTime?.filter((resource) => {
      return resource?.status === "published" && resource.statusRequest === "accepted";
    });
  };

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('Downloadable Resources And Templates For HR Teams')}&imageUrl=${encodeURIComponent(JSON.parse(parrafResources.text)['imagepreviuw'])}&width=${encodeURIComponent(1600)}`

  return (
    <Layout title="Downloadable Resources And Templates For HR Teams" image={imageUrl} description={`${JSON.parse(parrafResources.text)['metaheader']}`} canonical="https://hackinghrlab.io/resources">
      <h1 className="h1-hidden" style={{opacity: '0', position: 'absolute' }} >The Best Downloadable Resources for HR</h1>
      <div className={Style["container-first-learningPrograms"]} id="learning-programs">
        <div className={Style["container-title-learningPrograms"]}>
          <div className={Style["container-title-learningPrograms-div"]}>
            <h2 id={`${text2[1]?.slice(0,20)}1`}>{text2[1]}<span id={`${text2[2]?.slice(0,20)}2`}>{text2[2]}</span></h2>
            <div className={Style["icon-arrow-down"]}></div>
          </div>
          <div className={Style["img-line"]}></div>
          <div className={Style["parraf-learningPrograms"]}>
            <p id={`${text2[3]?.slice(0,20)}3`}>{text2[3]}</p>
            <div className={Style["container-texts"]}>
              <div className={Style["element-contaniner-texts"]}>
                <div></div>
                <p>Guides</p>
              </div>
              <div className={Style["element-contaniner-texts"]}>
                <div></div>
                <p>Ebooks</p>
              </div>
              <div className={Style["element-contaniner-texts"]}>
                <div></div>
                <p>Cheatsheets</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={Style["body-resources"]}>
        <div className={Style["container-block"]}>
          <div className={Style["container-p"]}>
            <p className={Style["search-by-keyword"]}>
              <b id={`${text2[4]?.slice(0,20)}4`}>{text2[4]}</b>
            </p>
            <p id={`${text2[5]?.slice(0,20)}5`}>{text2[5]}</p>
          </div>
          <div className={Style["container-search"]}>
            <div className={Style["container-input-block"]}>
              <div className={Style["container-input-search"]}>
                <div></div>
                <input
                  id={`${text2[6]?.slice(0,20)}6`}
                  placeholder={text2[6]}
                  onChange={(e) => {
                    setText(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className={Style["container-button-block"]}>
              <div className={Style["button-search-key"]} onClick={() => searchForText()} id={`${text2[7]?.slice(0,20)}7`}>{text2[7]}</div>
            </div>
          </div>
        </div>
        <div className={Style["container-resources"]}>
          {filterResources(allFilePosts).map((file: any, index) => {
            return (<ResourceCard key={index} data={file} />)
          })}
        </div>
        <div className={Style["resource-pagination"]}>
          <Pagination
            defaultCurrent={1}
            showSizeChanger={false}
            total={(Number(countFilePosts) / 20 ) * 10}
            onChange={(value) => setCurrentPage(value)}
          />
        </div>
      </div>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps = async () => {

  const response:any = await getOneParrafEndPoint( CASE_PARRAF["/resources"], true);
  const response2:any = await searchFilesEndPoint({ filters: {}, page: 1 }, true);

  return {
    props: {
      parrafResources: response.data.parraf,
      filesProps: {
        allFilePostsP: response2.data.filesPost,
        countFilePostsP: response2.data.count
      }
    }
  };
};

export default Resources;
