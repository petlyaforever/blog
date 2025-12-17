require('dotenv').config();

const contentfulManagement = require("contentful-management");

module.exports = function () {
  const accessToken = process.env.CONTENTFUL_CMA_TOKEN;

  if (!accessToken) {
    throw new Error("Missing CONTENTFUL_CMA_TOKEN in env");
  }

  const client = contentfulManagement.createClient({ accessToken });

  return client
    .getSpace(process.env.CONTENTFUL_SPACE_ID)
    .then((space) => space.getEnvironment(process.env.CONTENTFUL_ENV || "master"));
};
