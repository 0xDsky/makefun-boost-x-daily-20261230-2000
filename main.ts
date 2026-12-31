// Entry for make.fun bounty boost-x-daily-20261230-2000
// Reads POSTS.json (quote/reply URLs) and prints a summary.
import { readFileSync } from "node:fs";

type Post = { url: string; target: string; playCode: string };

const posts: Post[] = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
console.log(`boost-x entry: ${posts.length} post(s)`);
for (const p of posts) console.log(`${p.playCode} -> ${p.url} (target ${p.target})`);
