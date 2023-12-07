import {httpClient,fetchClient} from "../apis";

export const searchBlogPostEndPoint = ({ filters = {}, page },bul:any=false) => {
    let params:any = {
      ...filters,
      page: page || 1,
    };

    let data:any = {...filters}

    delete params.taxonomys
  
    const parsedFilter = Object.keys(params)
      .map((item) => `${item}=${params[item]}`)
      .join("&");
  
    if(bul){
      return fetchClient("GET",`public/blogpost?${parsedFilter}&taxonomys=null`);
    }else{
      return httpClient.get(`public/blogpost?${parsedFilter}`,{
        params:{
          taxonomys: data?.taxonomys ? ((Object.keys(data?.taxonomys).length > 0) ? data?.taxonomys : null ) : null
        }
      });
    }
    
};

export const getAllBlogPostEndPoint = (bul=false) => {
  if(bul){
    return fetchClient("GET",`public/blogpostAll`);
  }else{
    return httpClient.get(`public/blogpostAll`);
  }
};

export const getBlogPostEndPoint = ({id,bul=false}) => {
  if(bul){
    return fetchClient("GET",`public/blogpostId?id=${id}`);
  }else{
    return httpClient.get(`public/blogpostId?id=${id}`);
  }
}

export const getBlogPostBySlugEndPoint = ({slug,bul=false}) => {
  if(bul){
    return fetchClient("GET",`public/blogpostbyslug?slug=${slug}`);
  }else{
    return httpClient.get(`public/blogpostbyslug?slug=${slug}`);
  }
}

export const updateBlogPostEndPoint = ({ blogPostId, data }) => {
  return httpClient.put(`private/blogpost/${blogPostId}`, {
    ...data,
  });
};

export const getImagesCargEndPoint = (data) => {
  return httpClient.post(`private/blogpostCargImages`, data);
}