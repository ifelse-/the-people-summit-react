import { useRef, useContext } from "react";
import Image from 'next/image'
import { useRouter } from "next/router";

import { Carousel } from 'antd';
import { CustomButton} from '../../../../components';
import moment from 'moment';
import { Context } from '../../../../context';

import TimeZoneList from "../../../../enum/TimezoneList";
import { INTERNAL_LINKS } from "../../../../enum";

import Arrow from "../../../../public/img/arrow-conference.svg"

import Style from "../index.module.css"

const ChallengeContainer = () => {

    const sliderRef = useRef(null)
    const router = useRouter()
  
    const { challenge } = useContext( Context );
  
    const searchTimeZone = (timezone) => {
      let currentTimezone:any = TimeZoneList.find((item) => item.value === timezone);
  
      if (currentTimezone) {
        currentTimezone = currentTimezone.utc[0];
      } else {
        currentTimezone = timezone;
      }
  
      return currentTimezone
    }
  
    const hadleFilterDates = (data) => {
  
      let newData = data?.filter((e) => {
        let dateNow = moment(moment.utc(), 'YYYY-MM-DD hh:mm a').tz(searchTimeZone(e?.timezone))?.format('YYYYMMDDHHmm')
        return (Number(dateNow) < Number(moment(e?.startDate, "YYYY-MM-DD hh:mm a")?.add(24, 'hours')?.format('YYYYMMDDHHmm'))) === true
      })
  
      return newData
    }
  
    return (
      <>
          {(hadleFilterDates(challenge?.challenges)?.length > 0) && (
              <div className={Style["segment-conference2023"]}>
                  {(hadleFilterDates(challenge?.challenges)?.length > 1) && (
                      <div className={Style["container-arrow-left"]}>
                          <Image src={Arrow} width={32} height={44} className={Style["arrow-title"]} alt="arrow-title" onClick={() => sliderRef.current.prev()} />
                      </div>
                  )}
                  {(hadleFilterDates(challenge?.challenges)?.length > 1) && (
                      <Carousel autoplay ref={sliderRef}>
                          {hadleFilterDates(challenge?.challenges)?.map((data,index) => (
                              <div key={index}>
                                  <div className={Style["container-images"]} style={{ display: 'flex', flexDirection: 'column' }}>
                                      <Image src={data?.image2} width={1800} height={350} alt="skndaksjd-challengue" />
                                      <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', bottom: '225px', width: '100%', zIndex: '100px', height: '0px' }}>
                                          <p style={{ height: '20px', color: 'black', fontSize: '60px', fontWeight: 'bold' }}>{data?.title}</p>
                                      </div>
                                      <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', bottom: '40px', width: '100%', zIndex: '100px', height: '0px' }}>
                                          <CustomButton
                                              className={Style["button-speaker font-size-more"]}
                                              text="JOIN CHALLENGE"
                                              size="SM"
                                              style={{ width: '320px' }}
                                              type={"primary"}
                                              onClick={() => {
                                                //   window.location.assign(`${process.env.NEXT_PUBLIC_APP_API_ENDPOINT}/${INTERNAL_LINKS.CHALLENGE}/${data?.id}`);
                                              }}
                                          />
                                      </div>
                                  </div>
                              </div>
                          ))}
                      </Carousel>
                  )}
                  {(hadleFilterDates(challenge?.challenges).length === 1) && (
                      <div>
                          <div className={Style["container-images"]} style={{ display: 'flex', flexDirection: 'column' }}>
                              <Image src={hadleFilterDates(challenge?.challenges)[0]?.image2} width={1800} height={350} alt="skndaksjd-challengue" />
                              <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', bottom: '225px', width: '100%', zIndex: '100px', height: '0px' }}>
                                  <p style={{ height: '20px', color: 'black', fontSize: '60px', fontWeight: 'bold' }}>{hadleFilterDates(challenge?.challenges)[0]?.title}</p>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', bottom: '40px', width: '100%', zIndex: '100px', height: '0px' }}>
                                  <CustomButton
                                      className={Style["button-speaker font-size-more"]}
                                      text="JOIN CHALLENGE"
                                      size="SM"
                                      style={{ width: '320px' }}
                                      type={"primary"}
                                      onClick={() => {
                                        //   window.location.assign(`${process.env.NEXT_PUBLIC_APP_API_ENDPOINT}/${INTERNAL_LINKS.CHALLENGE}/${hadleFilterDates(challenge?.challenges)[0]?.id}`);
                                      }}
                                  />
                              </div>
                          </div>
                      </div>
                  )}
                  {(hadleFilterDates(challenge?.challenges).length > 1) && (
                      <div className={Style["container-arrow-right"]}>
                          <Image src={Arrow} width={32} height={44} className={Style["arrow-title"]} alt="arrow-title" onClick={() => sliderRef.current.next()} />
                      </div>
                  )}
              </div>
          )}
      </>
    )
  }

export default ChallengeContainer;
