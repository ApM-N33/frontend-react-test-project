import Skeleton from "../../../shared/ui/Skeleton"
import type { Post } from "./post.types"
import PostCard from "./PostCard"

type Props = {
  posts: Post[]
  status: "idle" | "loading"
  handleShowSelectedPost: (post: Post) => void
}

export default function PostsSection({
  posts,
  status,
  handleShowSelectedPost,
}: Props) {
  return (
    <section className="py-[3rem]">
      <div className="container">
        {status === "loading" ? (
          <Skeleton length={9} />
        ) : (
          <div className="flex flex-wrap gap-[3rem]">
            {posts.length ? (
              posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  handleShowSelectedPost={handleShowSelectedPost}
                />
              ))
            ) : (
              <span className="font-medium">Not found results.</span>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
