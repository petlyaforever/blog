import { createClient } from "contentful";

const client = createClient({
  //space: process.env.CONTENTFUL_SPACE_ID!,
  //accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
  space: "abpvvy1sglk3",
  accessToken: "9XWQCwojg9fWA68Ob-LeOpF2dn0WbbjtefZ6BUU6JmI",
});

export default client;