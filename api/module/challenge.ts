import {httpClient} from "../apis";

export const getChallengeEndPoint = async () => {
    return await httpClient.get(`public/challenge/get`);
};