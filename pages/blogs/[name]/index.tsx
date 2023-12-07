import React from "react";
import { GetStaticProps, NextPage, GetStaticPaths } from "next";

import { Layout, TemplateBlog } from '../../../components';

import {
    getAllBlogPostEndPoint,
    getBlogPostBySlugEndPoint
} from "../../../api";

interface Props {
    blog: any;
}

const Blog:NextPage<Props> = ({blog}) => {

    const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent(blog?.title)}&imageUrl=${encodeURIComponent(blog?.imageUrl)}&width=${encodeURIComponent(1600)}`

    return (
        <Layout title={blog?.title} image={imageUrl} description={blog?.metaDescriptions} canonical={blog.canonicalTags ? blog.canonicalTags : `https://hackinghrlab.io/resources/${blog?.slug}` }>
            <TemplateBlog blog={blog} />
        </Layout>
    );
};

export const getStaticPaths: GetStaticPaths = async (ctx) => {

    const response = await getAllBlogPostEndPoint(true);
    
    return {
        paths: (response?.data?.blogsPosts || []).filter((e:any) => {
            return e.slug !== ''
        })?.map((e:any) => {
            return {params: {name: e.slug}}
        }),
        fallback: 'blocking' 
    }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {

    const { name } = params as { name: string };

    const response:any = await getBlogPostBySlugEndPoint({slug: name,bul: true});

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
            blog: response.data.blogPost
        }
    }
}

export default Blog;
