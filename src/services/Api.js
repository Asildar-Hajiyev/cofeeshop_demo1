import siteData from "../generated/siteData.json";

// All data comes from the database, but it is pulled at build time into
// src/generated/siteData.json (see npm run data:pull). The site makes no
// API calls, so no endpoint exposes the data at a public URL.

export const getMenuData = async () => siteData.menu;

export const getNewsData = async () => siteData.news;

export default {
  getMenuData,
  getNewsData,
};
