import axios from "axios";
import { handleLoading } from "../redux/Slices/userSlice";
import { store } from "../redux/store";
import { localStorageService } from "./localStorageService";

const BASE_URL = "https://elearningnew.cybersoft.edu.vn";

export const httpService = axios.create({
  baseURL: BASE_URL,
  headers: {
    TokenCybersoft:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJOb2RlanMgMjQiLCJIZXRIYW5TdHJpbmciOiIwOC8wNC8yMDIzIiwiSGV0SGFuVGltZSI6IjE2ODA5MTIwMDAwMDAiLCJuYmYiOjE2NjQyMTE2MDAsImV4cCI6MTY4MTA1OTYwMH0.HQfkAVQ_C4qH8T3vLwdtQfqQMRnagp260JXmrMN5lVs",
  },
});
httpService.interceptors.request.use(
  function (config) {
    store.dispatch(handleLoading(true));
    httpService.defaults.headers.common["Authorization"] =
      "Bearer " + localStorageService.getUserInfo()?.accessToken;
    return config;
  },
  function (err) {
    store.dispatch(handleLoading(false));
    return Promise.reject(err);
  }
);
httpService.interceptors.response.use(
  function (config) {
    store.dispatch(handleLoading(false));
    return config;
  },
  function (err) {
    store.dispatch(handleLoading(false));

    // console.log(err);
    // let status = err.response.status;
    // switch (status) {
    //   case 400:
    //   case 401:
    //   case 403:
    //     window.location.href = "/login";
    // }
    return Promise.reject(err);
  }
);
