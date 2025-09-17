import axiosClient from "./baseAPI/baseAPI.js";
import { appConfig } from "../config/appConfig.js";

const baseUrl = `/api/${appConfig.api.version}/posts`;

export const postApi = {
  // Get all posts with pagination and filters
  getPosts: async (params = {}) => {
    const queryParams = new URLSearchParams();
    
    if (params.page) queryParams.append('page', params.page);
    if (params.limit) queryParams.append('limit', params.limit);
    if (params.search) queryParams.append('search', params.search);
    
    const queryString = queryParams.toString();
    const url = queryString ? `${baseUrl}?${queryString}` : baseUrl;
    
    return axiosClient.get(url);
  },

  // Get single post by ID
  getPostById: async (id) => {
    return axiosClient.get(`${baseUrl}/${id}`);
  },

  // Create new post
  createPost: async (postData) => {
    return axiosClient.post(baseUrl, postData);
  },

  // Update existing post
  updatePost: async (id, postData) => {
    return axiosClient.put(`${baseUrl}/${id}`, postData);
  },

  // Delete post
  deletePost: async (id) => {
    return axiosClient.delete(`${baseUrl}/${id}`);
  }
};

export default postApi;