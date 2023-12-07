import {httpClient} from "../apis";

export const getAllChannelsEndPoint = () => {
    return httpClient.get(`public/channelAll`);
};