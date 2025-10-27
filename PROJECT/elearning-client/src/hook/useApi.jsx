import axios from "axios";
import { useEffect } from "react";

export const useApi = (func, setState) => {
  useEffect(async () => {
    let result = await func();
    setState(result);
  }, []);
};
