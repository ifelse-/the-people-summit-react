import {httpClient,fetchClient} from "../apis";

export const getCouncilMembersFromAPI = (bul:any=false) => {
    if(bul){
        return fetchClient("GET",`public/council/members`);
    }else{
        return httpClient.get(`public/council/members`);
    }
};

export const getCouncilEvents = () => {
    return httpClient.get(`public/council/events`);
}
  