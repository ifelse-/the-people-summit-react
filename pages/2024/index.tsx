// import { Layout } from "../components";

import { GetStaticProps, NextPage } from "next";
// import { CASE_PARRAF } from "../enum";
import { getAllPanelSpeakersAdminEndPonit, getAllSpeakersFromAPI, 
  // getOneParrafEndPoint, 
  getEvent } from "../../api";
import HomeSummit from "../../components/containers/HomeSummit2024";

const HomePage: NextPage<any> = ({ speakersProps, idConferenceRelation, agendaProps, event }) => {
  // const imageUrl = `${
  //   process.env.NEXT_PUBLIC_BASE_URL
  // }/api/og?title=${encodeURIComponent(
  //   "We Are Powering The Future Of HR | Hacking HR Lab"
  // )}&imageUrl=${encodeURIComponent(
  //   JSON.parse(parrafHome?.text)["imagepreviuw"]
  // )}&width=${encodeURIComponent(1200)}`;
  return <HomeSummit speakersProps={speakersProps} idConferenceRelation={idConferenceRelation} agendaProps={agendaProps} event={event} />;
};

export const getStaticProps: GetStaticProps = async () => {
  // const response: any = await getOneParrafEndPoint(CASE_PARRAF["/"], true);
  const response2: any = await getAllSpeakersFromAPI(true,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a');
  const responses3:any = await getAllPanelSpeakersAdminEndPonit(true,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a')
  const response4:any = await getEvent({id:184,bul:true})

  return {
    props: {
      // parrafCommunityP: response.data.parraf,
      speakersProps: {
        speakers: response2?.data?.speakers ? response2?.data?.speakers?.slice(0, 20) : [],
        keynote: response2?.data?.keynoteSpeakers ? response2?.data?.keynoteSpeakers?.slice(0, 20) : [],
      },
      agendaProps: {
        agenda: responses3?.data?.panelsSpeakers ? responses3?.data?.panelsSpeakers : []
      },
      idConferenceRelation: response2.data.idConferenceRelation || null,
      event: response4.data.event || {}
    },
  };
};

export default HomePage;
