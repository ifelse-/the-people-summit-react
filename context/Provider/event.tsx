import storage from "store";
import moment from 'moment';
import { notification } from "antd";

import {
  getAllEvents,
  getEvent,
  getLiveEventFromAPI,
  updateEventStatusFromAPI,
  updateEventFromAPI,
  createChannelEvent,
  getChannelEvents,
  deleteEvent,
  updateChannelEvent,
  claimEventCredit,
  claimEventAttendance,
  updateEventUserAssistenceFromAPI,
  getAllEventsChannelsEndPoint,
  verifySuscribedUserEndPoint,
  suscriptionSendingBlueEndPoint,
  getIdBoxesGridEndPoint,
  sendInvite,
  addToMyEventListFromAPI,
  removeFromMyEventListFromAPI,
  contactNextEndPoint,
} from "../../api";

import {
    getEventPeriod,
    getEventDescription,
    convertToLocalTime,
    convertToCertainTime
} from "../../utils/format";

export const event = {
    loading: false,
    error: null,
    allEvents: [],
    liveEvent: [],
    myEvents: [],
    allLiveEvents: [],
    updatedEvent: {},
    channelEvents: [],
    allEventsUsersSketch:[],
    allEventsChannels: [],
    boxesSaves: {}
}

export const eventFunctionsProvider = (state:any ,dispatch:any) => {

  const getEventStatus = (data, userId) => {
    let res = data.status[userId];
  
    const last = data.startAndEndTimes[data.startAndEndTimes?.length - 1];
  
    if (res === "going") {
      res = moment().isBefore((last || {}).endTime) ? res : "past";
    } else if (!res) {
      res = moment().isBefore((last || {}).endTime) ? "attend" : "";
    }
    return res;
  };

  const getAllEvent = async () => {
      // dispatch(homeActions.setLoading(true));
      dispatch({ type: 'SET_ERROR', payload: "" })
    
      try {
        const response = await getAllEvents();
    
        if (response.status === 200) {
          const userId = state.userProfile.id;
          
          const data:any = {
            events: response.data.events
              .map((item) => {
                return {
                ...item,
                key: item.id,
                date: moment(item.startDate).utc().format("YYYY.MM.DD h:mm a"),
                date2: moment(item.endDate).utc().format("YYYY.MM.DD h:mm a"),
                period: getEventPeriod(
                  item.startDate,
                  item.endDate,
                  item.timezone
                ),
                period2: `${convertToLocalTime(item?.startDate, item?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(item?.endDate, item?.timezone).format("MMMM DD, YYYY")}`,
                about: getEventDescription(item.description),
                status: getEventStatus(item, userId),
              }})
              .sort((a, b) => {
                return moment(a.startDate).isAfter(moment(b.startDate)) ? 1 : -1;
              }),
            users: response.data.users
          }
    
          dispatch({ type: 'SET_ALL_EVENT', payload: data });
    
          // if (payload.callback) {
          //   payload.callback()
          // }
        }
      } catch (error) {
        console.log(error);
    
        if (error && error.response && error.response.status === 401) {
          // dispatch(logout();
        } else {
          const { msg } = error?.response?.data || {};
          dispatch({ type: 'SET_ERROR', payload: msg })
          notification.error({
            message: "Cannot read all the events.",
            description: msg,
          });
        }
      } finally {
      //   dispatch(homeActions.setLoading(false));
      }
  }

  const addToMyEventList = async ({ payload }) => {
  
    try {
      if (payload.type === "growgroups") {
        const response = await addToMyEventListFromAPI({ ...payload });
  
        if (response.status === 200) {
          // const { dataValues: data, users } = response.data.affectedRows;
          // const userId = state.userProfile.id;
          // yield put(
          //   eventActions.setGrowGroup(
          //     {
          //       ...data,
          //       date: moment(data.startDate).utc().format("YYYY.MM.DD h:mm a"),
          //       date2: moment(data.endDate).utc().format("YYYY.MM.DD h:mm a"),
          //       period: getEventPeriod(
          //         data.startDate,
          //         data.endDate,
          //         data.timezone
          //       ),
          //       period2: `${convertToLocalTime(
          //         data?.startDate,
          //         data?.timezone
          //       ).format("MMMM DD, YYYY")} - ${convertToLocalTime(
          //         data?.endDate,
          //         data?.timezone
          //       ).format("MMMM DD, YYYY")}`,
          //       about: getEventDescription(data.description),
          //       // status: getEventStatus(data, userId),
          //     },
          //     users
          //   )
          // );
  
          // yield put(homeActions.setLoading(false));
  
          // if (payload.callback) {
          //   if (response.data.numberOfAffectedRows === 0) {
          //     payload.callback(getEventStatus(data, userId), "closeToRegister");
          //   } else {
          //     payload.callback(getEventStatus(data, userId));
          //   }
          // }
        }
      } else if (payload.type === "events") {
        const response = await addToMyEventListFromAPI({ ...payload });
  
        if (response.status === 200) {
          const data = response.data.affectedRows;
          const userId = state.userProfile.id;

          const dataEvent:any = {
            ...data,
            date: moment(data.startDate).utc().format("YYYY.MM.DD h:mm a"),
            date2: moment(data.endDate).utc().format("YYYY.MM.DD h:mm a"),
            period: getEventPeriod(data.startDate, data.endDate, data.timezone),
            period2: `${convertToLocalTime(
              data?.startDate,
              data?.timezone
            ).format("MMMM DD, YYYY")} - ${convertToLocalTime(
              data?.endDate,
              data?.timezone
            ).format("MMMM DD, YYYY")}`,
            about: getEventDescription(data.description),
            status: getEventStatus(data, userId),
          }

          const allEvents = state.event.allEvents;
          let index = allEvents.findIndex((item) => item.id === dataEvent.id);

          if (index >= 0) { allEvents[index] = dataEvent }

          // let myEvents = state.get("myEvents");
          // if (!dataEvent.status || dataEvent.status === "attend") {
          //   myEvents = myEvents.filter((item) => item.id !== dataEvent.id);
          // } else {
          //   index = myEvents.findIndex((item) => item.id === dataEvent.id);
          //   if (index >= 0) {
          //     myEvents[index] = dataEvent;
          //   } else {
          //     myEvents.push(dataEvent);
          //     myEvents.sort((a, b) => {
          //       return moment(a.date, "YYYY.MM.DD h:mm a").isBefore(
          //         moment(b.date, "YYYY.MM.DD h:mm a")
          //       )
          //         ? -1
          //         : 1;
          //     });
          //   }
          // }

          dispatch({ type: 'SET_ALL_EVENT', payload: {
            events: allEvents, users: state.event.allEventsUsersSketch
          } });
  
          if (payload.callback) {
            payload.callback();
          }
        }
      } else if (typeof payload.type === "function") {
        const response = await addToMyEventListFromAPI({ ...payload });
  
        if (response.status === 200) {
          const data = response.data.affectedRows;
          const userId = state.userProfile.id;

          let dataEvent:any = {
            ...data,
            date: moment(data.startDate).utc().format("YYYY.MM.DD h:mm a"),
            date2: moment(data.endDate).utc().format("YYYY.MM.DD h:mm a"),
            period: getEventPeriod(data.startDate, data.endDate, data.timezone),
            period2: `${convertToLocalTime(
              data?.startDate,
              data?.timezone
            ).format("MMMM DD, YYYY")} - ${convertToLocalTime(
              data?.endDate,
              data?.timezone
            ).format("MMMM DD, YYYY")}`,
            about: getEventDescription(data.description),
            status: getEventStatus(data, userId),
          }

          const allEvents = state.event.allEvents;
          let index = allEvents.findIndex((item) => item.id === dataEvent.id);

          if (index >= 0) { allEvents[index] = dataEvent }

          // let myEvents = state.get("myEvents");
          // if (!dataEvent.status || dataEvent.status === "attend") {
          //   myEvents = myEvents.filter((item) => item.id !== dataEvent.id);
          // } else {
          //   index = myEvents.findIndex((item) => item.id === dataEvent.id);
          //   if (index >= 0) {
          //     myEvents[index] = dataEvent;
          //   } else {
          //     myEvents.push(dataEvent);
          //     myEvents.sort((a, b) => {
          //       return moment(a.date, "YYYY.MM.DD h:mm a").isBefore(
          //         moment(b.date, "YYYY.MM.DD h:mm a")
          //       )
          //         ? -1
          //         : 1;
          //     });
          //   }
          // }

          dispatch({ type: 'SET_ALL_EVENT', payload: {
            events: allEvents, users: state.event.allEventsUsersSketch
          } });
  
          if (payload.callback) {
            payload.callback();
          }
          // if (payload.type) {
          //   if (response.data.numberOfAffectedRows === 0) {
          //     payload.type(getEventStatus(data, userId), "closeToRegister");
          //   } else {
          //     payload.type(getEventStatus(data, userId));
          //   }
          // }
        }
      }
    } catch (error) {
      console.log(error);

    }
  }
  
  const removeFromMyEventList = async ({ payload }) => {
    // yield put(homeActions.setLoading(true));
  
    try {
      if (payload.type === "growgroups") {
        const response = await removeFromMyEventListFromAPI({ ...payload });
  
        if (response.status === 200) {
          // const { dataValues: data, users } = response.data.affectedRows;
          // const userId = state.userProfile.id;
  
          // yield put(
          //   eventActions.setGrowGroup(
          //     {
          //       ...data,
          //       date: convertToCertainTime(data.startDate, data.timezone).format(
          //         "YYYY.MM.DD h:mm a"
          //       ),
          //       date2: convertToCertainTime(data.endDate, data.timezone).format(
          //         "YYYY.MM.DD h:mm a"
          //       ),
          //       period: getEventPeriod(
          //         data.startDate,
          //         data.endDate,
          //         data.timezone
          //       ),
          //       period2: `${convertToLocalTime(
          //         data?.startDate,
          //         data?.timezone
          //       ).format("MMMM DD, YYYY")} - ${convertToLocalTime(
          //         data?.endDate,
          //         data?.timezone
          //       ).format("MMMM DD, YYYY")}`,
          //       about: getEventDescription(data.description),
          //       // status: getEventStatus(data, userId),
          //     },
          //     users
          //   )
          // );
  
          // yield put(homeActions.setLoading(false));
        }
      } else if (payload.type === "events" || payload.type === undefined) {
        const response = await removeFromMyEventListFromAPI({ ...payload });
  
        if (response.status === 200) {
          const data = response.data.affectedRows;
          const userId = state.userProfile.id;
        
          const dataEvent = {
            ...data,
            date: convertToCertainTime(data.startDate, data.timezone).format(
              "YYYY.MM.DD h:mm a"
            ),
            date2: convertToCertainTime(data.endDate, data.timezone).format(
              "YYYY.MM.DD h:mm a"
            ),
            period: getEventPeriod(data.startDate, data.endDate, data.timezone),
            period2: `${convertToLocalTime(
              data?.startDate,
              data?.timezone
            ).format("MMMM DD, YYYY")} - ${convertToLocalTime(
              data?.endDate,
              data?.timezone
            ).format("MMMM DD, YYYY")}`,
            about: getEventDescription(data.description),
            status: getEventStatus(data, userId),
          }

          const allEvents = state.event.allEvents;
          let index = allEvents.findIndex((item) => item.id === dataEvent.id);

          if (index >= 0) { allEvents[index] = dataEvent }

          // let myEvents = state.get("myEvents");
          // if (!dataEvent.status || dataEvent.status === "attend") {
          //   myEvents = myEvents.filter((item) => item.id !== dataEvent.id);
          // } else {
          //   index = myEvents.findIndex((item) => item.id === dataEvent.id);
          //   if (index >= 0) {
          //     myEvents[index] = dataEvent;
          //   } else {
          //     myEvents.push(dataEvent);
          //     myEvents.sort((a, b) => {
          //       return moment(a.date, "YYYY.MM.DD h:mm a").isBefore(
          //         moment(b.date, "YYYY.MM.DD h:mm a")
          //       )
          //         ? -1
          //         : 1;
          //     });
          //   }
          // }

          dispatch({ type: 'SET_ALL_EVENT', payload: {
            events: allEvents, users: state.event.allEventsUsersSketch
          } });

          if(payload.callback){
            payload.callback()
          }

        }
      }
    } catch (error) {
      console.log(error);
  
      // if (error && error.response && error.response.status === 401) {
      //   yield put(logout());
      // }
    }
  }

  const getEventSaga = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
    try {
      const response = await getEvent({ ...payload });
  
      if (response.status === 200) {
        const community = storage.get("community");
        const { id: userId } = community || {};
        const { event } = response.data;
        
        const data:any = {
          ...event,
          date: convertToCertainTime(event.startDate, event.timezone).format(
            "YYYY.MM.DD h:mm a"
          ),
          date2: convertToCertainTime(event.endDate, event.timezone).format(
            "YYYY.MM.DD h:mm a"
          ),
          period: getEventPeriod(
            event.startDate,
            event.endDate,
            event.timezone
          ),
          period2: `${convertToLocalTime(event?.startDate, event?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(event?.endDate, event?.timezone).format("MMMM DD, YYYY")}`,
          about: getEventDescription(event.description),
          status: getEventStatus(event, userId),
        }

        dispatch({ type: 'SET_EVENT', payload: data });
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      } else if (payload.callback) {
        payload.callback(true);
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const getAllEventsChannelsSagas = async () =>  {
    // dispatch(homeActions.setLoading(true));
    dispatch({ type: 'SET_ERROR', payload: "" })
  
    try {
      const response = await getAllEventsChannelsEndPoint();
      if (response.status === 200) {
  
        const data:any = response.data.allEventsChannels
          .map((item) => ({
            ...item,
            key: item.id,
            date: moment(item.startDate).utc().format("YYYY.MM.DD h:mm a"),
            date2: moment(item.endDate).utc().format("YYYY.MM.DD h:mm a"),
            period: getEventPeriod(
              item.startDate,
              item.endDate,
              item.timezone
            ),
            period2: `${convertToLocalTime(item?.startDate, item?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(item?.endDate, item?.timezone).format("MMMM DD, YYYY")}`,
            about: getEventDescription(item.description),
          }))
          .sort((a, b) => {
            return moment(a.startDate).isAfter(moment(b.startDate)) ? 1 : -1;
          })

        dispatch({ type: 'SET_ALL_EVENTS_CHANNELS', payload: data })
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      } else {
        const { msg } = error?.response?.data || {};
        dispatch({ type: 'SET_ERROR', payload: msg })
        notification.error({
          message: "Cannot read all the events.",
          description: msg,
        });
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const getLiveEventSaga = async () => {
    // dispatch(homeActions.setLoading(true));
  
    try {
      const response = await getLiveEventFromAPI();
      if (response.status === 200) {
        const community = storage.get("community");
        const { id: userId } = community || {};
        const { events } = response.data;

        const data:any = events
          .map((item) => ({
            ...item,
            key: item.id,
            date: moment(item.startDate).utc().format("YYYY.MM.DD h:mm a"),
            date2: moment(item.endDate).utc().format("YYYY.MM.DD h:mm a"),
            period: getEventPeriod(
              item.startDate,
              item.endDate,
              item.timezone
            ),
            period2: `${convertToLocalTime(item?.startDate, item?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(item?.endDate, item?.timezone).format("MMMM DD, YYYY")}`,
            about: getEventDescription(item.description),
            status: getEventStatus(item, userId),
          }))
          .sort((a, b) => {
            return moment(a.startDate).isAfter(moment(b.startDate)) ? 1 : -1;
          })

        dispatch({ type: 'SET_MY_LIVE_EVENTS', payload: data })

      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const updateEventStatus = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
    try {
      const response = await updateEventStatusFromAPI({ ...payload });
  
      if (response.status === 200) {
        const data = response.data.affectedRows;
        const community = storage.get("community");
        const { id: userId } = community || {};
       
        const data2:any = {
          ...data,
          date: convertToCertainTime(data.startDate, data.timezone).format(
            "YYYY.MM.DD h:mm a"
          ),
          date2: convertToCertainTime(data.endDate, data.timezone).format(
            "YYYY.MM.DD h:mm a"
          ),
          period: getEventPeriod(data.startDate, data.endDate, data.timezone),
          period2: `${convertToLocalTime(data?.startDate, data?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(data?.endDate, data?.timezone).format("MMMM DD, YYYY")}`,
          about: getEventDescription(data.description),
          status: getEventStatus(data, userId),
        }

        dispatch({ type: 'SET_EVENTS', payload: data2 })
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const updateEvent = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
    try {
      const response = await updateEventFromAPI({ ...payload });
  
      if (response.status === 200) {
        const data = response.data.affectedRows;
        
        const data2 = {
          ...data,
          date: convertToCertainTime(data.startDate, data.timezone).format(
            "YYYY.MM.DD h:mm a"
          ),
          date2: convertToCertainTime(data.endDate, data.timezone).format(
            "YYYY.MM.DD h:mm a"
          ),
          period: getEventPeriod(data.startDate, data.endDate, data.timezone),
          period2: `${convertToLocalTime(data?.startDate, data?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(data?.endDate, data?.timezone).format("MMMM DD, YYYY")}`,
          about: getEventDescription(data.description),
          usersAssistence: data.usersAssistence,
        }

        dispatch({ type: 'SET_EVENT', payload: data2 })
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const updateEventUserAssistenceSagas = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
    try {
      const response = await updateEventUserAssistenceFromAPI({...payload.payload});
  
      if (response.status === 200) {
        const event = response.data.affectedRows;
        
        const data2:any = {
          ...event,
          date: convertToCertainTime(event.startDate, event.timezone).format(
            "YYYY.MM.DD h:mm a"
          ),
          date2: convertToCertainTime(event.endDate, event.timezone).format(
            "YYYY.MM.DD h:mm a"
          ),
          period: getEventPeriod(
            event.startDate,
            event.endDate,
            event.timezone
          ),
          period2: `${convertToLocalTime(event?.startDate, event?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(event?.endDate, event?.timezone).format("MMMM DD, YYYY")}`,
          about: getEventDescription(event.description),
        }

        dispatch({ type: 'SET_EVENT', payload: data2 })

        notification.success({
          message: `Thank you for confirming your participation to ${event?.title}`,
        });
      }
    } catch (error) {
      notification.error({
        message: "Error updating user participate.",
      });
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const createChannelEventSaga = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
  
    try {
      const response = await createChannelEvent({ ...payload });
  
      if (response.status === 200) {
        if (payload.callback) {
          payload.callback("");
        }
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      } else if (payload.callback) {
        payload.callback("Something went wrong. Please try again.");
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const getChannelEventsSaga = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
  
    try {
      const response = await getChannelEvents({ ...payload });
  
      if (response.status === 200) {
        const community = storage.get("community");
        const { id: userId } = community || {};
        const { channelEvents } = response.data;
  
        const data2 = channelEvents
          .map((item) => ({
            ...item,
            key: item.id,
            date: convertToCertainTime(item.startDate, item.timezone).format(
              "YYYY.MM.DD h:mm a"
            ),
            date2: convertToCertainTime(item.endDate, item.timezone).format(
              "YYYY.MM.DD h:mm a"
            ),
            period: getEventPeriod(
              item.startDate,
              item.endDate,
              item.timezone
            ),
            period2: `${convertToLocalTime(item?.startDate, item?.timezone).format("MMMM DD, YYYY")} - ${convertToLocalTime(item?.endDate, item?.timezone).format("MMMM DD, YYYY")}`,
            about: getEventDescription(item.description),
            status: getEventStatus(item, userId),
          }))
          .sort((a, b) => {
            return moment(a.startDate).isAfter(moment(b.startDate)) ? 1 : -1;
          })

        dispatch({ type: 'SET_ALL_EVENTS_CHANNELS', payload: data2 })
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const deleteEventSaga = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
  
    try {
      const response = await deleteEvent({ ...payload });
  
      if (response.status === 200 && payload.callback) {
        payload.callback("");
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      } else if (payload.callback) {
        payload.callback("Something went wrong. Please try again.");
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const updateChannelEventSaga = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
  
    try {
      const response = await updateChannelEvent({ ...payload });
  
      if (response.status === 200) {
        if (payload.callback) {
          payload.callback("");
        }
      }
    } catch (error) {
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      } else if (payload.callback) {
        if (error?.response?.data?.msg === undefined) {
          payload.callback(
            error?.response?.data || "Something went wrong, Please try again."
          );
        } else {
          payload.callback(
            error?.response?.data?.msg || "Something went wrong, Please try again."
          );
        }
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const claimEventCreditSaga = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
  
    try {
      const response = await claimEventCredit({ ...payload });
  
      if (response.status === 200) {
        if (payload.callback) {
          payload.callback("");
        }
      }
    } catch (error) {
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      } else if (payload.callback) {
        if (error?.response?.data?.msg === undefined) {
          payload.callback(
            error?.response?.data || "Something went wrong, Please try again."
          );
        } else {
          payload.callback(
            error?.response?.data?.msg || "Something went wrong, Please try again."
          );
        }
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const claimEventAttendanceSaga = async ({ payload }) => {
    try {
      await claimEventAttendance({ ...payload });
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const verifySuscribedUser = async (payload:any ) => {
    try {
      const response = await verifySuscribedUserEndPoint(payload.email);
  
      if (response.status === 200) {
        if (payload.callback) {
          payload.callback(response.data)
        }
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const suscriptionSendingBlue = async ( payload:any ) => {
    try {
      const response = await suscriptionSendingBlueEndPoint(payload.email);
  
      if (response.status === 200) {
        if (payload.callback) {
          payload.callback()
        }
  
        // notification.success({
        //   message: "Thank you for subscribing",
        // });
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }

  const contact = async ( payload:any ) => {
    try {
      const response = await contactNextEndPoint(payload.data);
  
      if (response.status === 200) {
        if (payload.callback) {
          payload.callback()
        }
  
        // notification.success({
        //   message: "Thank you for subscribing",
        // });
      }
    } catch (error) {
      console.log(error);
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      }
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const getIdBoxGridSagas = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
  
    try {
  
      const response = await getIdBoxesGridEndPoint(payload.data);
  
      if (response.status === 200) {
        if (payload.callback) {
          payload.callback()
        }
  
        const data:any = {
          info: response.data.BoxGrid,
          id: payload.data.idReference
        }

        dispatch({ type: 'UPDATE_BOXES', payload: data })
  
      }
    } catch (err) {
      console.log(err);
      notification.error({
        message: "Something went wrong.",
      });
    } finally {
    //   dispatch(homeActions.setLoading(false));
    }
  }
  
  const sendEmailInviteSagas = async ({ payload }) => {
    // dispatch(homeActions.setLoading(true));
  
    try {
      const response = await sendInvite(payload.data);
  
      if (response.status === 200) {
  
        // dispatch(homeActions.setLoading(false));
  
        if (payload.callback) {
          payload.callback();
          notification.info({
            message: 'Your invitations have been sent',
          });
        }
        
      }
    } catch (error) {
      console.log(error);
    //   dispatch(homeActions.setLoading(false));
  
      if (error && error.response && error.response.status === 401) {
        // dispatch(logout());
      } else if (error.response.status === 400) {
        notification.error({
          message: error?.response?.data?.message,
        });
      } else if (payload.callback) {
        payload.callback("Something went wront. Please try again.");
      }
    } 
  }

  return {
    getAllEvent,
    getEventSaga,
    getAllEventsChannelsSagas,
    getLiveEventSaga,
    updateEventStatus,
    updateEvent,
    updateEventUserAssistenceSagas,
    createChannelEventSaga,
    getChannelEventsSaga,
    deleteEventSaga,
    updateChannelEventSaga,
    claimEventCreditSaga,
    claimEventAttendanceSaga,
    verifySuscribedUser,
    suscriptionSendingBlue,
    getIdBoxGridSagas,
    sendEmailInviteSagas,
    contact,
    addToMyEventList,
    removeFromMyEventList,
  }
}
