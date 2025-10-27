import axios from "axios";
import { handleLoading } from "../redux/Slices/userSlice";
import { store } from "../redux/store";
import { localStorageService } from "./localStorageService";

const BASE_URL = "https://elearningnew.cybersoft.edu.vn";

export const httpService = axios.create({
  baseURL: BASE_URL,
  headers: {
    TokenCybersoft:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCAzNSIsIkhldEhhblN0cmluZyI6IjAzLzA2LzIwMjMiLCJIZXRIYW5UaW1lIjoiMTY4NTc1MDQwMDAwMCIsIm5iZiI6MTY1NzczMTYwMCwiZXhwIjoxNjg1ODk4MDAwfQ.KXn1XtehbphvfW3OSUFlLIzSrEtSLDtDQG4BgF38Cus",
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
    return Promise.reject(err);
  }
);
