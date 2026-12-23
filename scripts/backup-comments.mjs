// Alexipedia: saves every comment (GitHub Discussions in the comments
// category) to comments-backup/comments.json, so the comments also live in
// the repository's files and in every copy of it, including yours.
// Run weekly by .github/workflows/backup-comments.yml.
import { mkdir, writeFile } from "node:fs/promises";

const token = process.env.GITHUB_TOKEN;
const [owner, name] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
const categoryName = process.env.COMMENTS_CATEGORY ?? "Comments";
if (!token || !owner || !name) throw new Error("GITHUB_TOKEN and GITHUB_REPOSITORY are needed");

async function query(q, variables) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: q, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors ?? json));
  return json.data;
}

const author = "author { login } createdAt lastEditedAt body url";

// Find the comments category.
const cats = await query(
  `query($owner:String!,$name:String!){repository(owner:$owner,name:$name){
     discussionCategories(first:100){nodes{id name}}}}`,
  { owner, name }
);
const category = cats.repository.discussionCategories.nodes.find(c => c.name === categoryName);
if (!category) throw new Error(`No Discussions category called "${categoryName}"`);

async function replies(commentId, first) {
  const all = [...first.nodes];
  let { hasNextPage, endCursor } = first.pageInfo;
  while (hasNextPage) {
    const d = await query(
      `query($id:ID!,$after:String){node(id:$id){... on DiscussionComment{
         replies(first:100,after:$after){pageInfo{hasNextPage endCursor} nodes{${author}}}}}}`,
      { id: commentId, after: endCursor }
    );
    all.push(...d.node.replies.nodes);
    ({ hasNextPage, endCursor } = d.node.replies.pageInfo);
  }
  return all;
}

async function commentsOf(discussionId) {
  const all = [];
  let after = null;
  for (;;) {
    const d = await query(
      `query($id:ID!,$after:String){node(id:$id){... on Discussion{
         comments(first:50,after:$after){pageInfo{hasNextPage endCursor} nodes{
           id ${author}
           replies(first:100){pageInfo{hasNextPage endCursor} nodes{${author}}}}}}}}`,
      { id: discussionId, after }
    );
    const page = d.node.comments;
    for (const c of page.nodes) {
      const { id, replies: first, ...rest } = c;
      all.push({ ...rest, replies: await replies(id, first) });
    }
    if (!page.pageInfo.hasNextPage) return all;
    after = page.pageInfo.endCursor;
  }
}

const discussions = [];
let after = null;
for (;;) {
  const d = await query(
    `query($owner:String!,$name:String!,$cat:ID!,$after:String){repository(owner:$owner,name:$name){
       discussions(first:50,after:$after,categoryId:$cat){pageInfo{hasNextPage endCursor}
         nodes{id number title url createdAt}}}}`,
    { owner, name, cat: category.id, after }
  );
  const page = d.repository.discussions;
  for (const disc of page.nodes) {
    const { id, ...rest } = disc;
    discussions.push({ ...rest, comments: await commentsOf(id) });
  }
  if (!page.pageInfo.hasNextPage) break;
  after = page.pageInfo.endCursor;
}

discussions.sort((a, b) => a.number - b.number);
await mkdir("comments-backup", { recursive: true });
await writeFile("comments-backup/comments.json", JSON.stringify(discussions, null, 2) + "\n");
console.log(`Saved ${discussions.length} discussions.`);
