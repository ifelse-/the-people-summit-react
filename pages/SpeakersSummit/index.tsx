import React, { useContext, useEffect, useState } from "react";
import Style from "./index.module.css";

import { GetStaticProps, NextPage } from "next";
import { CustomButtonSummit, LayoutSummit } from "../../components";
import Image from "next/image";
import CustomSpeakerSummit from "../../components/antdComponents/CustomSpeakerSummit";
import PopupSpeakerSummit from "../../components/antdComponents/PopupSpeakerSummit";
import Link from "next/link";
import { INTERNAL_LINKS_SUMMIT } from "../../enum";
import { getAllSpeakersFromAPI, getEvent } from "../../api";
import { Divider, Pagination } from "antd";
import { SpeakerProps } from "../../interfaces/speakers";
import { Context } from "../../context";

const Speakers: NextPage<any> = ({ parrafCommunityP, speakersProps, idConferenceRelation, event }) => {
  const { speakers, getAllSpeakers, userProfile } = useContext(Context);
  const [openModal, setOpenModal] = useState(false);
  const [userSelected, setUserSelected] = useState<any>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [allSpeakers, setAllSpeakers] = useState<any>();
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const [currentSpeakers, setCurrentSpeakers] = useState()

  const handleChangePage = (page: number, pageSize: number) => {
    setItemsPerPage(pageSize);
    if (itemsPerPage !== pageSize) {
      setCurrentPage(1);
    } else {
      setCurrentPage(page);
    }
  };

  const handleModalShowUser = async (visible = false, speaker = {}) => {
    setOpenModal(visible);
    setUserSelected(speaker);
  };

  useEffect(() => {
    const getSpeakers = async () => {
      await getAllSpeakers();
    }
    
    getSpeakers();
  }, []);
  
  useEffect(() => {    
    setAllSpeakers({
      speakers: speakers?.speakers ? speakers?.speakers : speakersProps?.speakers || [],
      keynote: speakers?.keynoteSpeakers ? speakers?.keynoteSpeakers : speakersProps?.keynote || [],
    })
  }, [speakers]);

  const orderAlpha = (data) => {
    return data.sort(function (a, b) {
      let namea = a.User ? a.User.firstName : a.firstName
      let nameb = b.User ? b.User.firstName : b.firstName
      if (namea.toLowerCase() > nameb.toLowerCase()) {return 1;}
      if (namea.toLowerCase() < nameb.toLowerCase()) {return -1;}
      return 0;
    });
  }

  useEffect(() => {
    setCurrentSpeakers((allSpeakers?.speakers ? (allSpeakers?.speakers || []) : (speakersProps?.speakers || []))?.slice(indexOfFirstItem, indexOfLastItem));
  }, [allSpeakers, indexOfFirstItem, indexOfLastItem]);

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('The People Summit')}&imageUrl=${event?.imageLinkPreviuw}&width=${encodeURIComponent(1600)}`

  return (
    <LayoutSummit canonical="https://www.thepeoplesummit.io/SpeakersSummit" image={imageUrl} imageFor={event?.imageLinkPreviuw}>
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
            <h1 className={Style["title"]}>SPEAKERS</h1>
            {/* <p className={Style["text"]}>
              This is the largest online HR conference in the world withhundreds of speakers, dozens of sessions and
              thousands of participants.
            </p> */}
          </div>
          <p className={Style["text-p"]}>
            <Link legacyBehavior href={INTERNAL_LINKS_SUMMIT.HOME_SUMMIT} passHref>
              <span>Home </span>
            </Link>{" "}
            / Speakers
          </p>
        </div>
        <div className={Style["content-section-one"]}>
          <div className={Style["content"]}>
            <p className={Style["text-summit"]}>Speakers</p>
            <h4 className={Style["subtitle"]}>THE PEOPLE SUMMIT</h4>
          </div>
          <p className={Style["paraf"]}>
            This is the largest online HR conference in the world with hundreds of speakers, dozens of sessions and
            thousands of participants.
          </p>
          {userProfile?.registerConference2024 ? (
                <div
                  style={{
                    background: "#00b574",
                    color: "white",
                    height: "40px",
                    padding: "10px",
                    fontWeight: "700",
                    fontSize: "20px",
                    borderRadius: "5px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: "10px",
                  }}
                >
                  You Are Now Registered!
                </div>
              ) :<CustomButtonSummit
            text={"REGISTER NOW"}
            size="lg"
            type="primary"
            style={{
              padding: "20px 40px",
              height: "auto",
              background: "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
              borderRadius: 0,
              border: 0,
            }}
          />}
          <div className={Style["meliuk-color-1"]} />
          <div className={Style["meliuk-color-2"]} />
        </div>
        <div className={Style["round-tube-1"]} />
        <div className={Style["round-tube-2"]} />
      </div>

      <div className={Style["container-two-speakers-page"]}>
        <div className={Style["content-section-speakers"]}>
          {/* <p className={Style["firt-text"]}>EVENT CONFERENCE SPEAKERS</p> */}
          <h3 className={Style["subtitle"]}>The Speakers</h3>
          {/* <p className={Style["second-text"]}>Keynote Speakers</p> */}
          <div className={Style["container-speakers-cards"]}>
            {orderAlpha(allSpeakers?.keynote ? (allSpeakers?.keynote || []) : (speakersProps?.keynote || [])).map((speaker: SpeakerProps, index: number) => {
              return <CustomSpeakerSummit speaker={speaker} funModal={handleModalShowUser} key={index} />;
            })}
            <Divider className={Style["divider"]} />
            {orderAlpha(currentSpeakers || []).map((speaker: SpeakerProps, index: number) => {
              return <CustomSpeakerSummit speaker={speaker} funModal={handleModalShowUser} key={index} />;
            })}
            {(allSpeakers?.speakers ? (allSpeakers?.speakers || []) : (speakersProps?.speakers || [])).length > 0 &&
              <div style={{ width: '100%' }}>
                <Pagination
                  current={currentPage}
                  total={(allSpeakers?.speakers ? (allSpeakers?.speakers || []) : (speakersProps?.speakers || [])).length}
                  defaultPageSize={15}
                  onChange={handleChangePage}
                  pageSizeOptions={['10', '15', '20', '30']}
                  style={{ marginTop: '20px', textAlign: 'center' }}
                  selectPrefixCls="my-custom-select"
                />
              </div>
            }
            <div className={Style["meliuk-1"]} />
          </div>
        </div>
      </div>
      <PopupSpeakerSummit
        updatedEvent={{}}
        open={openModal}
        funModal={handleModalShowUser}
        speaker={userSelected}
        speakerId={userSelected?.id}
        idConferenceRelation={idConferenceRelation}
      />
    </LayoutSummit>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  // const response:any = await getOneParrafEndPoint( CASE_PARRAF["/community"], true);
  const response2: any = await getAllSpeakersFromAPI(true, 'e2fc36b9-bc40-441b-80c0-f0fc5f754cd3');
  const response4:any = await getEvent({id:184,bul:true})

  return {
    props: {
      // parrafCommunityP: response.data.parraf,
      speakersProps: {
        speakers: response2?.data?.speakers ? response2?.data?.speakers : [],
        keynote: response2?.data?.keynoteSpeakers ? response2?.data?.keynoteSpeakers : [],
      },
      idConferenceRelation: response2.data.idConferenceRelation || null,
      event: response4.data.event || {}
    },
  };
};

export default Speakers;
