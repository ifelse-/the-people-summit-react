import axios from "axios";
import storage from "store";

const community = storage.get("community");

axios.defaults.baseURL = process.env.NEXT_PUBLIC_APP_API_ENDPOINT || 'http://localhost:3002/';
if (community) {
  axios.defaults.headers.common.Authorization = `Bearer ${community.accessToken}`;
}

export default axios;