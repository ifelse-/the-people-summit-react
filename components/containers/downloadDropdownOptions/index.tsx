import React from "react";
import moment from "moment";
import type { MenuProps } from "antd";

const downloadDropdownOptions = (
  startTime, 
  endTime,
  day,
  link,
  data,
  councilEvent,
  pN
) => {

    const onClickAddGoogleCalendar = (startDate:any, endDate:any, link:any,title:any) => {
        const getEventLink = (event:any, linkD:any) => {
          if (event.bulLinkForEachDay === "true") {
            return linkD;
          } else {
            return event.link;
          }
        };
    
        let googleCalendarUrl = `http://www.google.com/calendar/event?action=TEMPLATE&text=${
          title ? title : data?.title
        }&dates=${startDate}/${endDate}&details=Link to connect: ${getEventLink(
          data,
          link
        )}&location=${
          data?.location
        }&trp=false&sprop=https://www.hackinghrlab.io/&sprop=name:`;
    
        window.open(googleCalendarUrl, "_blank");
      };
    
    const onClickAddYahooCalendar = (startDate, endDate, link, title) => {
        const getEventLink = (event, linkD) => {
          if (event.bulLinkForEachDay === "true") {
            return linkD;
          } else {
            return event.link;
          }
        };
    
        let yahooCalendarUrl = `https://calendar.yahoo.com/?v=60&st=${startDate}&et=${endDate}&DESC=Link to connect: ${getEventLink(
          data,
          link
        )}&title=${title ? title : data?.title}&in_loc=${data?.location}`;
        window.open(yahooCalendarUrl, "_blank");
      };

    const onClickDownloadCalendar = (day,title,startDate,endDate, link) => {
      const getEventLink = (event, linkD) => {
        if (event.bulLinkForEachDay === "true") {
          return linkD;
        } else {
          return event.link;
        }
      };

      if(title){
        window.open(
          `${process.env.NEXT_PUBLIC_APP_API_ENDPOINT}public/event/ics/${data.id}?day=${day}&userTimezone=${data?.timezone}&startTimeD=${startDate}&endTimeD=${endDate}&title=${title}&link=${getEventLink(
            data,
            link
          )}`,
          "_blank"
        );
      }else{
        window.open(
          `${process.env.NEXT_PUBLIC_APP_API_ENDPOINT}public/event/ics/${data.id}?day=${day}&userTimezone=${data?.timezone}&link=${getEventLink(
            data,
            link
          )}`,
          "_blank"
        );
      }
        
    };
    
    const handleOnClick = ({ item, key, domEvent }) => {
        domEvent.stopPropagation();
        domEvent.preventDefault();
    
        const {startTime, endTime, day, link} = item;
    
        const convertedStartTime = startTime.format("YYYYMMDDTHHmmss");
    
        const convertedEndTime = endTime.format("YYYYMMDDTHHmmss");

        const panel = councilEvent?.CouncilEventPanels?.filter(e => {
          return moment(e?.startDate, "YYYY-MM-DDTHH:mm:ssZ").utc().format("YYYYMMDDT") === startTime.format("YYYYMMDDT")
        })
    
        switch (key) {
          case "1":
            onClickDownloadCalendar(
              day,
              pN || (panel || [])[0]?.panelName,
              convertedStartTime,
              convertedEndTime,  
              link
            );
            break;
          case "2":
            onClickAddGoogleCalendar(
              convertedStartTime,
              convertedEndTime,
              link,
              pN || (panel || [])[0]?.panelName
            );
            break;
          case "3":
            onClickAddYahooCalendar(
              convertedStartTime,
              convertedEndTime,
              link,
              pN || (panel || [])[0]?.panelName
            );
            break;
          default:
        }
    };

    const items: MenuProps['items'] = [
        {
            key: '1',
            label: (<p onClick={(e) => {
                let item = {startTime, endTime, day, link}
                let key:any = '1'
                handleOnClick({item,key,domEvent:e})
            }}>Download ICS File</p>),
        },
        {
            key: '2',
            label: (<p onClick={(e) => {
                let item = {startTime, endTime, day, link}
                let key:any = '2'
                handleOnClick({item,key,domEvent:e})
            }}>Add to Google Calendar</p>),
        },
        {
            key: '3',
            label: (<p onClick={(e) => {
                let item = {startTime, endTime, day, link}
                let key:any = '3'
                handleOnClick({item,key,domEvent:e})
            }}>Add to Yahoo Calendar</p>),
        },
    ];

    return items
};

export default downloadDropdownOptions;