import { useRef, useContext } from "react";
import Image from "next/image"

import { Carousel } from 'antd';
import { CustomButton } from '../../../../components';
import { Context } from '../../../../context';

import TimeZoneList from "../../../../enum/TimezoneList";

import { isEmpty } from "lodash";
import moment from "moment";

import Style from "../index.module.css"

const EventLanding = () => {

  const container2 = useRef(null)

  const { event } = useContext( Context );

  const { allEvents } = event

  const searchTimeZone = (timezone) => {
    let currentTimezone:any = TimeZoneList.find((item) => item.value === timezone);

    if (currentTimezone) {
      currentTimezone = currentTimezone.utc[0];
    } else {
      currentTimezone = timezone;
    }

    return currentTimezone
  }

  const filterAllEvents = (data) => {
    let newDataS = data.filter((d) => (d.image2 !== null || d.images[0] !== undefined))

    return newDataS
  }

  const filterUpcoming = (data) => {

    let dataFilter = data.filter((event) => {
      let dateFilter = (event.channel !== null)
        ? moment(event?.endDate, "YYYY-MM-DD hh:mm a")?.format('YYYYMMDDHHmm')
        : moment(event?.startAndEndTimes[event.startAndEndTimes.length - 1]?.endTime, "YYYY-MM-DD hh:mm a")?.format('YYYYMMDDHHmm')

      let dateNow = moment(moment.utc().add(1, 'minute'), 'YYYY-MM-DD hh:mm a').tz(searchTimeZone(event?.timezone))?.format('YYYYMMDDHHmm')

      return ((Number(dateNow) < Number(dateFilter)) === true)
    })

    return dataFilter

  }

  return  (
    <>
      <div className={Style["segment8-events"]} id="events-home-segment" ref={container2}>
        <div className={Style["container-father"]}>
          <p className={Style["second-title-community"]}>Events</p>
          <div style={{ position: 'relative' }}>
            <Carousel autoplay style={{ paddingBottom: '220px' }}>
              {filterUpcoming(filterAllEvents(event?.allEvents))?.map((data, index) => {

                const { image2, images } = data

                return (
                  <div key={index}>
                    <div className={Style["event-card-img"]} style={{ position: 'relative' }}>
                      {!isEmpty(images) && (
                        <Image src={images[0]} alt="card-img" layout="responsive" width={1600} height={600} />
                      )}
                      {isEmpty(images) && image2 && <Image src={image2} alt="card-img" layout="responsive" width={1600} height={600} />}
                      <div style={(window.innerWidth > 600)
                        ? { display: 'flex', justifyContent: 'center', position: 'absolute', bottom: '10%', width: '100%' }
                        : { width: '100%', display: 'flex', justifyContent: 'center' }
                      }>
                        <CustomButton
                          className={Style["button-speaker font-size-more"]}
                          text="Event Information"
                          size="md"
                          style={{ padding: '10px', height: '40px', width: '320px' }}
                          type={"primary"}
                          onClick={() => {
                            
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </Carousel>
            <div className={Style["new-detail-events"]} style={{ display: 'flex', height: '200px', justifyContent: 'center', marginBottom: '40px', width: '105.26%', marginLeft: '-2.263158%' }}>
              <Carousel autoplay style={{ paddingBottom: '220px', width: '400px', overflow: 'hidden' }}>
                {filterUpcoming(filterAllEvents(event?.allEvents))?.map((data, index) => {

                  const { image2, images } = data

                  return (
                    <div key={index}>
                      <div className={Style["event-card-img"]} style={{ position: 'relative' }}>
                        {!isEmpty(images) && (
                          <Image src={images[0]} alt="card-img" layout="responsive" width={500} height={300} />
                        )}
                        {isEmpty(images) && image2 && <Image src={image2} alt="card-img" layout="responsive" width={500} height={300} />}
                        <div style={{ display: 'flex', justifyContent: 'center', position: 'absolute', bottom: '0px', width: '100%' }}>
                          <CustomButton
                            className={Style["button-speaker font-size-more"]}
                            text="Event Information"
                            size="md"
                            style={{ padding: '10px', height: '40px', width: '320px', transform: 'scale(0.6)' }}
                            type={"primary"}
                            onClick={() => {

                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </Carousel>
              <Carousel autoplay style={{ paddingBottom: '220px', width: '400px', overflow: 'hidden' }}>
                {filterUpcoming(filterAllEvents(event?.allEvents))?.map((data, index) => {

                  const { image2, images } = data

                  return (
                    <div key={index}>
                      <div className={Style["event-card-img"]} style={{ position: 'relative' }}>
                        {!isEmpty(images) && (
                          <Image src={images[0]} alt="card-img" layout="responsive" width={500} height={300} />
                        )}
                        {isEmpty(images) && image2 && <Image src={image2} alt="card-img" layout="responsive" width={500} height={300} />}
                        <div style={{ display: 'flex', justifyContent: 'center', position: 'absolute', bottom: '0px', width: '100%' }}>
                          <CustomButton
                            className={Style["button-speaker font-size-more"]}
                            text="Event Information"
                            size="md"
                            style={{ padding: '10px', height: '40px', width: '320px', transform: 'scale(0.6)' }}
                            type={"primary"}
                            onClick={() => {

                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </Carousel>
              <Carousel autoplay style={{ paddingBottom: '220px', width: '400px', overflow: 'hidden' }}>
                {filterUpcoming(filterAllEvents(event?.allEvents))?.map((data, index) => {

                  const { image2, images } = data

                  return (
                    <div key={index}>
                      <div className={Style["event-card-img"]} style={{ position: 'relative' }}>
                        {!isEmpty(images) && (
                          <Image src={images[0]} alt="card-img" layout="responsive" width={500} height={300} />
                        )}
                        {isEmpty(images) && image2 && <Image src={image2} alt="card-img" layout="responsive" width={500} height={300} />}
                        <div style={{ display: 'flex', justifyContent: 'center', position: 'absolute', bottom: '0px', width: '100%' }}>
                          <CustomButton
                            className={Style["button-speaker font-size-more"]}
                            text="Event Information"
                            size="md"
                            style={{ padding: '10px', height: '40px', width: '320px', transform: 'scale(0.6)' }}
                            type={"primary"}
                            onClick={() => {

                            
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </Carousel>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px', marginBottom: '40px' }}>
            <CustomButton
              className={Style["button-speaker font-size-more"]}
              text="SHOW ALL EVENTS"
              size="md"
              style={{ padding: '10px', height: '40px', width: '320px' }}
              type={"primary"}
              onClick={() => {
              
              }}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default EventLanding;
