import {httpClient} from "../apis";

export const getCategories = () => {
    return httpClient.get(`public/category`);
};