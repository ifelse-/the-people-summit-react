import React from "react";
import { GetStaticProps, NextPage, GetStaticPaths } from "next";
import moment from "moment";

import { Layout, TemplateEvent } from "../../components";
import {
  getEventPeriod,
  getEventDescription,
  convertToLocalTime,
} from "../../utils/format";

import { getAllEvents, getEventForId } from "../../api";

interface Props {
  event: any;
  councilEvents: any;
  users: any;
  allEvents: any;
}

const Blog: NextPage<Props> = ({ event, councilEvents, users, allEvents }) => {
  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/og?title=${encodeURIComponent(
    event?.title
  )}&imageUrl=${encodeURIComponent(event?.image)}&width=${encodeURIComponent(1600)}`;

  return (
    <Layout title="Events | Hacking HR LAB" image={imageUrl} description={event[3]?.metaDescriptions}>
      <TemplateEvent eventData={event} users={users} allEvents={allEvents} councilEvents={councilEvents} />
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async (ctx) => {
  const response = await getAllEvents(true);

  return {
    paths: (response?.data?.events || []).filter((e:any) => {
      return e.id !== ''
    })?.map((e:any) => {
      let data = String(e.id)
      return {params: {id: data}}
    }),
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {

  const { id } = params as { id: any };

  const response:any = await getEventForId(id, true);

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
