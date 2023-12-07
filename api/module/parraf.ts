import { fetchClient, httpClient } from "../apis";

export const addParrafEndPoint = (parraf) => {
    return httpClient.post(`public/speakers/add-parraf`, {
        parraf
    })
}

export const getAllParrafEndPoint = (payload) => {
    return httpClient.get(`private/speakers/get-all-parraf`)
}

export const getOneParrafEndPoint = (type: string, bul = false) => {
    if (bul) {
        return fetchClient("GET", `public/speakers/get-one-parraf-type/${type}`)
    } else {
        return httpClient.get(`public/speakers/get-one-parraf-type/${type}`)
    }
}

export const deleteParrafEndPoint = (ParrafId) => {
    return httpClient.delete(`private/speakers/delete-parraf/${ParrafId}`)
}

export const editParrafEndPoint = (parraf) => {
    return httpClient.post(`private/speakers/edit-parraf`, {
        parraf
    })
}