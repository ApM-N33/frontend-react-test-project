import { cn } from "../../../shared/libs/cn"
import type { Post } from "./post.types"

type Props = {
  post: Post
  className?: string
  variant?: "details" | "idle"
  handleShowSelectedPost?: (post: Post) => void
}

export default function PostCard({
  post,
  className,
  variant = "idle",
  handleShowSelectedPost,
}: Props) {
  return (
    <article
      key={post.id}
      className={cn(
        "flex-[1_0_calc((100%/3)-3rem)] min-w-0 max-lg:flex-[1_0_calc((100%/2)-3rem)] max-md:flex-[1_0_calc((100%/1)-3rem)]",
        className,
      )}
    >
      {variant === "idle" ? (
        <div className="mb-4">
          <button
            className="overflow-hidden w-full block"
            onClick={() => handleShowSelectedPost?.(post)}
          >
            <img
              className="hover:scale-[1.1] transition-transform"
              draggable={false}
              src={post.img}
              srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
              alt={post.title}
            />
          </button>
        </div>
      ) : (
        <div className="mb-4 overflow-hidden rounded-tl-lg rounded-tr-lg">
          <img
            className="hover:scale-[1.1] transition-transform"
            draggable={false}
            src={post.img}
            srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
            alt={post.title}
          />
        </div>
      )}
      <div className="flex flex-col gap-4">
        <p className="text-xs13 font-bold text-red-first">{post.tags}</p>
        <h5 className="text-2xl font-bold">{post.title}</h5>
        <p className="flex items-center text-xs gap-[5px]">
          <span className="font-medium">{post.autor}</span>
          <span className="size-[3px] rounded-full bg-gray-fourth"></span>
          <span className="font-normal text-gray-third">{post.date}</span>
          <span className="size-[3px] rounded-full bg-gray-fourth"></span>
          <span className="font-normal text-gray-third">
            {post.views} {post.viewsLabel}
          </span>
        </p>
        <p className="text-sm font-normal text-gray-third">{post.text}</p>
      </div>
    </article>
  )
}
