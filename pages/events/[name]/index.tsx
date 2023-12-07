import React from "react";
import { GetStaticProps, NextPage, GetStaticPaths } from "next";
import moment from "moment";

import { Layout, TemplateEvent } from "../../../components";
import {
  getEventPeriod,
  getEventDescription,
  convertToLocalTime,
} from "../../../utils/format";

import { getAllEvents, getEventForSlug } from "../../../api";

interface Props {
  event: any;
  councilEvents: any;
  users: any;
  allEvents: any;
}

const Blog: NextPage<Props> = ({ event, councilEvents, users, allEvents }) => {
  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent(
    event?.title
  )}&imageUrl=${encodeURIComponent(event?.imageUrl)}&width=${encodeURIComponent(1600)}`;

  return (
    <Layout title={event?.title} image={imageUrl} description={event[3]?.metaDescriptions} canonical={event?.slug ? `https://hackinghrlab.io/events/${event.slug}` : `https://hackinghrlab.io/${event.id}`}>
      <TemplateEvent eventData={event} users={users} allEvents={allEvents} councilEvents={councilEvents} />
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async (ctx) => {
  const response = await getAllEvents(true);

  return {
    paths: (response?.data?.events || []).filter((e:any) => {
      return e.slug !== ''
    })?.map((e:any) => {
      return {params: {name: e.slug}}
    }),
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {

  const { name } = params as { name: any };

  const response:any = await getEventForSlug(name, true);

  if(response.status !== 200){
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    }
  }

  const {event, users, councilEvents, allEvents } = response.data

  let eventData = [event].map((item) => {
    return {
      ...item,
      key: item?.id,
      date: moment(item?.startDate).utc().format("YYYY.MM.DD h:mm a"),
      date2: moment(item?.endDate).utc().format("YYYY.MM.DD h:mm a"),
      period: getEventPeriod(
        item?.startDate,
        item?.endDate,
        item?.timezone
      ),
      period2: `${convertToLocalTime(item?.startDate, item?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(item?.endDate, item?.timezone).format("MMMM DD, YYYY")}`,
      about: getEventDescription(item?.description),
      status:item?.status
    }
  })

  return {
    props: {
      event: eventData[0] ? eventData[0] : {},
      councilEvents: councilEvents ? councilEvents : {},
      allEventsUsersSketch: users ? users : {},
      allEvents: allEvents ? allEvents.map((item) => {
        return {
        ...item,
        key: item?.id,
        date: moment(item?.startDate).utc().format("YYYY.MM.DD h:mm a"),
        date2: moment(item?.endDate).utc().format("YYYY.MM.DD h:mm a"),
        period: getEventPeriod(
          item?.startDate,
          item?.endDate,
          item?.timezone
        ),
        period2: `${convertToLocalTime(item?.startDate, item?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(item?.endDate, item?.timezone).format("MMMM DD, YYYY")}`,
        about: getEventDescription(item?.description),
      }})
      .sort((a, b) => {
        return moment(a?.startDate).isAfter(moment(b?.startDate)) ? 1 : -1;
      }) : []
    },
  };
};

export default Blog;
