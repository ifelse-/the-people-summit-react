import { Landing, Layout } from "../components";

import { GetStaticProps, NextPage } from "next";
import { CASE_PARRAF } from "../enum";
import { getAllSpeakersFromAPI, getOneParrafEndPoint } from "../api";
import HomeSummit from "./HomeSummit";

const HomePage: NextPage<any> = ({ speakersProps, idConferenceRelation }) => {
  // const imageUrl = `${
  //   process.env.NEXT_PUBLIC_BASE_URL
  // }/api/og?title=${encodeURIComponent(
  //   "We Are Powering The Future Of HR | Hacking HR Lab"
  // )}&imageUrl=${encodeURIComponent(
  //   JSON.parse(parrafHome?.text)["imagepreviuw"]
  // )}&width=${encodeURIComponent(1600)}`;
  return <HomeSummit speakersProps={speakersProps} idConferenceRelation={idConferenceRelation} />;
};

export const getStaticProps: GetStaticProps = async () => {
  // const response: any = await getOneParrafEndPoint(CASE_PARRAF["/"], true);
  const response2: any = await getAllSpeakersFromAPI(true,'7e6588d3-5a1c-481e-b8c7-62db5c73bb2a');

  return {
    props: {
      // parrafCommunityP: response.data.parraf,
      speakersProps: {
        speakers: response2?.data?.speakers ? response2?.data?.speakers?.slice(0, 20) : [],
        keynote: response2?.data?.keynoteSpeakers ? response2?.data?.keynoteSpeakers?.slice(0, 20) : [],
      },
      idConferenceRelation: response2.data.idConferenceRelation || null,
    },
  };
};

export default HomePage;
