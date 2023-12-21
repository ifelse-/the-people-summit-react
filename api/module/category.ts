import {httpClient} from "../apis";

export const getCategoriesEndPoint = () => {
    return httpClient.get(`public/category`);
};