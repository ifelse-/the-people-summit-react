import { Landing, Layout } from '../components';

import { GetStaticProps, NextPage } from "next";
import { CASE_PARRAF } from "../enum";
import { getOneParrafEndPoint } from "../api";

const HomePage: NextPage<any> = ({parrafHome}) => {

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent('We Are Powering The Future Of HR | Hacking HR Lab')}&imageUrl=${encodeURIComponent(JSON.parse(parrafHome.text)['imagepreviuw'])}&width=${encodeURIComponent(1600)}`

  return (
    <Layout title='We Are Powering The Future Of HR | Hacking HR Lab' image={imageUrl} description={`${JSON.parse(parrafHome.text)['metaheader']}`} canonical='https://hackinghrlab.io/'>
      <Landing parrafHome={parrafHome} />
    </Layout>
  )
  
}


export const getStaticProps: GetStaticProps = async () => {

  const response:any = await getOneParrafEndPoint( CASE_PARRAF["/"], true);

  return {
    props: {
      parrafHome: response.data.parraf,
    }
  };
};


export default HomePage;
