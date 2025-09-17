import { appConfig } from '../config/appConfig.js';

export const httpStatusCodes = {
  HTTP_OK: 200,
  HTTP_CREATED: 201,
  HTTP_BAD_REQUEST: 400,
  HTTP_UNAUTHORIZED: 401,
  HTTP_FORBIDDEN: 403,
  HTTP_NOT_FOUND: 404,
  HTTP_INTERNAL_SERVER_ERROR: 500,
};

// UI Constants from config
export const UI_CONSTANTS = {
  POSTS_PER_PAGE: appConfig.ui.postsPerPage,
  MAX_TITLE_LENGTH: appConfig.ui.maxTitleLength,
  MAX_CONTENT_LENGTH: appConfig.ui.maxContentLength,
};