import { httpClient,fetchClient } from "../apis";

export const getAllFilePostEndPoint = (bul=false) => {
    if(bul){
        return fetchClient("GET",`public/files/get/`);
    }else{
        return httpClient.get("public/files/get/")
    }
}

export const downloadFilePostEmailEndPoint = (data) => {
    return httpClient.post(`public/files/downloadd/`,{...data})
}

export const searchFilesEndPoint = ({ filters = {}, page }, bul:any=false) => {
    let params:any = {
        ...filters,
        page: page || 1,
    };

    const parsedFilter = Object.keys(params)
        .map((item) => `${item}=${params[item]}`)
        .join("&");

    if(bul){
        return fetchClient("GET",`public/searchfiless?${parsedFilter}`);
    }else{
        return httpClient.get(`public/searchfiless?${parsedFilter}`);
    }
    
}

export const getFilePostBySlugEndPoint = ({slug,bul=false}) => {
    if(bul){
        return fetchClient("GET",`public/filepostbyslug?slug=${slug}`);
    }else{
        return httpClient.get(`public/filepostbyslug?slug=${slug}`);
    }
}

export const getFilePostByIdEndPoint = (id) => {
    return httpClient({
        method: 'GET',
        url: `public/filesdata/byid?id=${id}`,
        responseType: 'blob',
        headers: { 'Content-Type': 'application/json' },
    });
}