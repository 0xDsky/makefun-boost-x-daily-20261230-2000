import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts: string[] };
const posts = data.posts.filter((u) => u.startsWith("https://x.com/"));
console.log(`boost-x daily entry: ${posts.length} quoted posts for @makefunai`);
posts.forEach((u, i) => console.log(`post ${i + 1}: ${u}`));
