import axios from "axios";
import { appConfig } from "../../config/appConfig.js";
import * as constants from '../../constants/index.js';

const axiosClient = axios.create({
  baseURL: appConfig.api.baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: appConfig.api.timeout
});

axiosClient.interceptors.response.use(
  (response) => {
    if (response !== undefined && response.data !== undefined) {
      // get all response
      return response;
    }
    return response;
  },
  (error) => {
    // Internal Server Error
    if (error.response && error.response.status === constants.httpStatusCodes.HTTP_INTERNAL_SERVER_ERROR) {
      console.error("Internal Server Error:", error);
      // window.location.href = "/error/500";
    }

    // Not Found
    if (error.response && error.response.status === constants.httpStatusCodes.HTTP_NOT_FOUND) {
      console.error("Not Found Error:", error);
    }

    // Unauthorized
    if (error.response && error.response.status === constants.httpStatusCodes.HTTP_UNAUTHORIZED) {
      console.error("Unauthorized error:", error);
      throw new Error(error?.response?.data?.message || "Unauthorized");
    }

    // Bad request
    if (error.response && error.response.status === constants.httpStatusCodes.HTTP_BAD_REQUEST) {
      const errorMessage = error?.response?.data?.error?.message || "Bad Request";
      throw new Error(errorMessage);
    }

    // handle error
    throw error;
  }
);

export default axiosClient;