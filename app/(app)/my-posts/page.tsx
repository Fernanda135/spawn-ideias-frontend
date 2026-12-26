import type { Metadata } from "next";
import { MyPostsList } from "@/components/post/my-posts-list";
import { MY_POSTS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Minhas publicações | Spawn Ideias",
};

export default function MyPostsPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 lg:p-6">
      <MyPostsList initialPosts={MY_POSTS} />
    </div>
  );
}
