import {httpClient,fetchClient} from "../apis";

export const addToMyEventListFromAPI = ({ event, userTimezone }) => {
  return httpClient.put(`private/user/add-event/`, { ...event, userTimezone });
};

export const removeFromMyEventListFromAPI = ({ event }) => {
  return httpClient.put(`private/user/remove-event/`, event);
};

export const getAllEvents = (bul:any=false) => {
  if(bul){
    return fetchClient("GET",`public/events`);
  }else{
    return httpClient.get("public/events");
  }
};

export const getEventForSlug = (slug,bul=false) => {
  if(bul){
    return fetchClient("GET",`public/event-get-one?slug=${slug}`);
  }else{
    return httpClient.get(`public/event-get-one?slug=${slug}`);
  }
}

export const getEventForId = (id,bul=false) => {
  if(bul){
    return fetchClient("GET",`public/event-get-onei?id=${id}`);
  }else{
    return httpClient.get(`public/event-get-onei?id=${id}`);
  }
}

export const getEvent = ({ id, bul }) => {
  if(bul){
    return fetchClient("GET",`public/event/get/${id}`);
  }else{
    return httpClient.get(`public/event/get/${id}`);
  }
};

export const sendInvite = (data) => {
  return httpClient.post(`private/email/attendee/inviteEvent`, data)
}

export const getAllEventsChannelsEndPoint = () => {
  return httpClient.get(`private/events/channels`)
}

export const getLiveEventFromAPI = () => {
  return httpClient.get(`private/events-live/`);
};

export const updateEventUserAssistenceFromAPI = (payload) => {
  return httpClient.put(`private/event/user-assistence/${payload.id}`, payload);
};

export const updateEventFromAPI = ({ id }) => {
  return httpClient.put(`private/event/${id}`);
};

export const updateEventStatusFromAPI = ({ event, status }) => {
  return httpClient.put(`private/event/set-status/${event.id}`, { status });
};

export const createChannelEvent = ({ data }) => {
  return httpClient.post("private/event/channel", { ...data });
};

export const getChannelEvents = ({ filter }) => {

  const parsedFilter = Object.keys(filter)
    .map((item) => `${item}=${filter[item]}`)
    .join("&");

  return httpClient.get(`public/event/channel?${parsedFilter}`);
};

export const deleteEvent = ({ event }) => {
  return httpClient.delete(
    `private/event/channel/${event.id}?channel=${event.channel}`
  );
};

export const updateChannelEvent = ({ event }) => {
  return httpClient.put(`private/event/channel/${event.id}`, event);
};

export const claimEventCredit = ({ id, pdf }) => {
  return httpClient.post(`private/event/claim-credit`, { id, pdf });
};

export const claimEventAttendance = ({ id }) => {
  return httpClient.post(`private/event/claim-attendance`, { id });
};

export const verifySuscribedUserEndPoint = (email) => {
  return httpClient.post(`public/verify/suscribed-user`,{email2:email});
};

export const getIdBoxesGridEndPoint = (data) => {
  return httpClient.get(`private/boxgrid/getId/`, {
    params: { ...data }
  });
};

export const suscriptionSendingBlueEndPoint = (email) => {
  return httpClient.post(`public/suscribed-user`,{email2:email});
};

export const contactNextEndPoint = (data) => {
  return httpClient.post(`public/contact-next`,{data});
};
