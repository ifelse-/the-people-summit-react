import { GetStaticProps, NextPage } from "next";
import { getAllPanelSpeakersAdminEndPonit, getAllSpeakersFromAPI, 
  getEvent } from "../api";
import HomeSummit from "../components/containers/HomeSummit2025";
import Link from "next/link";

const HomePage: NextPage<any> = ({ speakersProps, idConferenceRelation, agendaProps, event }) => {
  return <HomeSummit speakersProps={speakersProps} idConferenceRelation={idConferenceRelation} agendaProps={agendaProps} event={event} />;
};

export const getStaticProps: GetStaticProps = async () => {
  const response2: any = await getAllSpeakersFromAPI(true,'fcb13de1-1cc9-44e7-a517-9163f7899402');
  const responses3:any = await getAllPanelSpeakersAdminEndPonit(true,'fcb13de1-1cc9-44e7-a517-9163f7899402')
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
