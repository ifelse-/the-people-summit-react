import { httpClient } from "../apis";

export const getUserFromId = () => {
    return httpClient.get(`private/user`);
};

export const registerConference = (id) => {
    return httpClient.post('/public/registerConference',{
        id
    })
}

export const attendToGlobalConferenceEndPoint = () => {
    return httpClient.put(`private/user/attend-conference`);
};