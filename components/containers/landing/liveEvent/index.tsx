import { useEffect, useState, useCallback, useContext } from "react";
import { useRouter } from "next/router";

import { CustomButton } from '../../../../components';

import { Context } from '../../../../context';

import TimeZoneList from "../../../../enum/TimezoneList";

import moment from 'moment';

import Style from "../index.module.css"

export interface ISubmitResult {
  ticket: string,
  bulLinkForEachDay: string,
  startAndEndTimes: any,
  memberShip: string,
  link: string
}

const LiveEvent = () => {

    const router = useRouter()
    const { event } = useContext( Context );

    const [eventLive, setEventLive] = useState<ISubmitResult | any>(false)
    const [activeMessages, setActiveMessages] = useState('')

    const { allEvents } = event

    const showLiveSituation = useCallback((events) => {

        const searchTimeZone = (timezone) => {
        let currentTimezone:any = TimeZoneList.find((item) => item.value === timezone);

        if (currentTimezone) {
            currentTimezone = currentTimezone.utc[0];
        } else {
            currentTimezone = timezone;
        }

        return currentTimezone
        }

        const showButtonFunction = (startAndEndTimes, timezone, organizer, title) => {
        let bul = false

        if (organizer === "Hacking HR") {

            const dateNow = moment(moment.utc(),'YYYY-MM-DD hh:mm a')?.tz(searchTimeZone(timezone))?.format('YYYYMMDDHHmm')

            startAndEndTimes.forEach((time) => {

                const bulCase1 = Number(moment(time?.startTime,"YYYY-MM-DD hh:mm a")?.subtract(5, 'minute')?.format('YYYYMMDDHHmm'))
                const bulCase2 = Number(moment(time?.endTime,"YYYY-MM-DD hh:mm a")?.add(1, 'minute')?.format('YYYYMMDDHHmm'))

                const bulCaseComparate1 = (Number(dateNow) >= bulCase1) === true
                const bulCaseComparate2 = (Number(dateNow) < bulCase2) === true

                if (bul === false) {
                    if (bulCaseComparate1 && bulCaseComparate2) {
                        bul = true
                    }
                }

            })
        }

        return bul

        }

        const eventSelected = events.filter((data) => showButtonFunction(data.startAndEndTimes, data.timezone, data.organizer, data.title) === true)

        return eventSelected[0]
    }, [])

    useEffect(() => {
        setEventLive(showLiveSituation(allEvents))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allEvents])

    return (
        <>
            {(activeMessages !== '') &&
                <div className={Style["container-messages-general2"]} style={{ zIndex: "100000" }} onClick={() => { setActiveMessages('') }} >
                    <div className={Style["messages"]}>
                        {activeMessages}
                        {/* <CloseOutlined 
                            style={{ marginLeft: '20px', cursor: 'pointer' }} 
                            onClick={() => { setActiveMessages('') }} 
                        /> */}
                    </div>
                </div>
            }
            <div className={Style["first-session-home-pague"]} id="home-segment">
                {eventLive !== undefined && (
                    <div className={Style["new-space-live"]}>
                        <div
                            className={Style["live-button-2"]}
                            onClick={() => {
                                if (eventLive?.ticket === 'free') {
                                if (eventLive?.bulLinkForEachDay === 'true') {
                                    let day = moment().format('DD')
                                    let daySelectec = eventLive?.startAndEndTimes?.filter((item) =>
                                    ((item?.startTime === null || item?.startTime === undefined) ? 0 : Number(moment(item?.startTime).utc().format('DD'))) === Number(day)
                                    )

                                    router.push(daySelectec[0]?.link, "_blank");
                                } else {
                                    router.push(eventLive?.link, "_blank");
                                }
                                } else {
                                    // router.push(process.env.NEXT_PUBLIC_APP_APP_DOMAIN, "_blank");
                                }
                            }}
                        >

                            <div className={Style["live-container"]}>
                                <div className={Style["live-circle"]}></div>
                                <div>LIVE</div>
                                <p>: {eventLive?.title}</p>
                            </div>

                        </div>
                    </div>
                )}
                <div className={Style[(eventLive !== undefined) ? "container-father-2" : "container-father"]}>
                <div className={Style["text-session-home-pague"]}>
                    <p className={Style["title-text"]}>We are <span className={Style["color-changue-text"]}>POWERING</span> the future of Human Resources</p>
                    <p className={Style["description-session"]}>With learning, community and collaboration. We are a community of business and HR leaders, HR practitioners, technologists, entrepreneurs, consultants.</p>
                    <div style={{ display: 'flex', width: '100%', justifyContent: 'start' }}>
                        <CustomButton
                            className={Style["button-speaker font-size-more"]}
                            text="Join The Hacking HR Community Now!"
                            size="md"
                            style={{ padding: '20px', width: '360px', height: '60px'}}
                            type={"primary"}
                            onClick={() => {
                                // router.push(`${process.env.NEXT_PUBLIC_APP_APP_DOMAIN}/login`, "_blank");
                            }}
                        />
                        </div>
                    </div>
                    <div className={Style["container-banner-start"]}></div>
                </div>
            </div>
        </>
    )
}

export default LiveEvent;
