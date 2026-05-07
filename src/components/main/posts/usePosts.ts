import { useState, useEffect, useRef } from "react"
import { getRandomId } from "../../../shared/utils/helpers/getRandomId"
import type { Post } from "./post.types"
import { normalizeString } from "../../../shared/utils/helpers/normalizeString"
import { useDebounce } from "../../../shared/hooks/useDebounce"
import { useDocumentOverflow } from "../../../shared/hooks/useDocumentOverflow"

export default function usePosts(endpoint: string) {
  const filteredPosts = useRef<Post[]>([])
  const [posts, setPosts] = useState<Post[]>([])
  const [status, setStatus] = useState<"idle" | "loading">("idle")
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    const getPosts = async () => {
      setStatus("loading")
      try {
        const res = await fetch(endpoint, {
          signal: controller.signal,
        })
        await new Promise((res) => setTimeout(res, 300))
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`)
        const postsData = ((await res.json()) as Post[]).map((post) => ({
          ...post,
          id: getRandomId(),
          viewsLabel: "Views",
        }))
        setPosts(postsData)
        filteredPosts.current = postsData
        setStatus("idle")
      } catch (e) {
        if (e instanceof Error && e.name !== "AbortError") {
          console.log(e.message)
        }
      }
    }
    getPosts()
    return () => controller.abort()
  }, [endpoint])

  const { debounce } = useDebounce((val: string) => {
    setPosts(
      filteredPosts.current.filter(({ title, text }) => {
        return (
          normalizeString(title).includes(normalizeString(val)) ||
          normalizeString(text).includes(normalizeString(val))
        )
      }),
    )
  })

  useDocumentOverflow(Boolean(selectedPost))

  const handleShowSelectedPost = (post: Post) => {
    setSelectedPost(post)
  }

  const handleHideSelectedPost = () => {
    setSelectedPost(null)
  }

  return {
    posts,
    status,
    selectedPost,
    handleDebouncedSearch: debounce,
    handleShowSelectedPost,
    handleHideSelectedPost,
  }
}
