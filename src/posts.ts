import { getCollection } from "astro:content";
export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export async function published() {
  const posts = await getCollection(
    "posts",
    ({ data }) => !data.draft && data.date.valueOf() <= Date.now()
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
