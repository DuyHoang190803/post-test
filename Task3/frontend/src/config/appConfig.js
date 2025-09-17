// Application configuration using environment variables
export const appConfig = {
  // API Configuration
  api: {
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
    version: import.meta.env.VITE_API_VERSION || "v1",
    timeout: 10000,
  },

  // Application Information
  app: {
    name: "SETA Task 3 Blog",
    version: "1.0.0",
    environment: import.meta.env.MODE || "development",
  },

  // Feature Flags
  features: {
    enableDevTools: import.meta.env.MODE === "development",
    enableLogging: import.meta.env.MODE === "development",
  },

  // UI Configuration
  ui: {
    postsPerPage: 9,
    maxTitleLength: 100,
    maxContentLength: 2000,
  },
};

// Helper function to get full API URL
export const getApiURL = (endpoint) => {
  const baseURL = appConfig.api.baseURL;
  const version = appConfig.api.version;
  return `${baseURL}/api/${version}${endpoint}`;
};

export default appConfig;