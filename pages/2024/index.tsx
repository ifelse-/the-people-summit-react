import { GetStaticProps, NextPage } from "next";
// import { CASE_PARRAF } from "../enum";
import { getAllPanelSpeakersAdminEndPonit, getAllSpeakersFromAPI, 
  // getOneParrafEndPoint, 
  getEvent } from "../../api";
import HomeSummit from "../../components/containers/HomeSummit2024";

const HomePage: NextPage<any> = ({ speakersProps, idConferenceRelation, agendaProps, event }) => {
  return <HomeSummit speakersProps={speakersProps} idConferenceRelation={idConferenceRelation} agendaProps={agendaProps} event={event} />;
};

export const getStaticProps: GetStaticProps = async () => {
  const response2: any = await getAllSpeakersFromAPI(true,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a');
  const responses3:any = await getAllPanelSpeakersAdminEndPonit(true,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a')
  const response4:any = await getEvent({id:184,bul:true})

  return {
    props: {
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
