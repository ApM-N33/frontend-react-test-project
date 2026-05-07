import type { Post } from "./post.types"
import PostCard from "./PostCard"
import { cn } from "../../../shared/libs/cn"
import X from "../../../assets/icons/Close.svg?react"

type Props = {
  selectedPost: Post | null
  handleHideSelectedPost(): void
}

export default function PostDetailsModal({
  selectedPost,
  handleHideSelectedPost,
}: Props) {
  return (
    <div
      className={cn(
        "modal modal--post-details fixed inset-0 w-full flex justify-center items-center p-5 z-50",
        selectedPost ? "is-opened" : "is-closed",
      )}
    >
      <div
        className="absolute inset-0 w-full h-full bg-gray-second/70"
        onClick={(e) => {
          e.stopPropagation()
          handleHideSelectedPost()
        }}
      ></div>
      <div className="w-full h-full max-md:h-[80dvh] overflow-auto max-w-[900px] z-50 rounded-lg bg-white-second p-4 flex flex-col gap-3">
        <button
          className="self-end"
          onClick={handleHideSelectedPost}
        >
          <X className="size-[15px]" />
        </button>
        {selectedPost && (
          <PostCard
            post={selectedPost}
            variant="details"
          />
        )}
      </div>
    </div>
  )
}
