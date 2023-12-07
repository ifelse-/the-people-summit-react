import React from "react";
import { GetStaticProps, NextPage, GetStaticPaths } from "next";

import { Layout, TemplateResource } from '../../../components';

import {
    getAllFilePostEndPoint,
    getFilePostBySlugEndPoint
} from "../../../api";

interface Props {
    file: any;
}

const Resource:NextPage<Props> = ({file}) => {

    const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent(file?.name)}&imageUrl=${encodeURIComponent(file?.image3)}&width=${encodeURIComponent(1600)}`

  return (
    <Layout title={file?.name} image={imageUrl} description={file?.metaDescriptions} canonical={file.canonicalTags ? file.canonicalTags : `https://hackinghrlab.io/resources/${file?.slug}`}>
        <TemplateResource file={file} />
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async (ctx) => {

    const response = await getAllFilePostEndPoint(true);
    
    return {
        paths: (response?.data || []).filter((e:any) => {
            return e.slug !== ''
        })?.map((e:any) => {

            return {
                params: {name: e.slug}
            }

        }),
        fallback: 'blocking' 
    }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {

    const { name } = params as { name: string };

    const response:any = await getFilePostBySlugEndPoint({slug: name,bul: true});

    if(response.status !== 200){
        return {
          redirect: {
            destination: '/',
            permanent: false
          }
        }
    }

    return {
        props: {
            file: response.data.filePost
        }
    }
}

export default Resource;
