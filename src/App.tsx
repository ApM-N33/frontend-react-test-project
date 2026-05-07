import Header from "./components/header/Header"
import Main from "./components/main/Main"
import PostDetailsModal from "./components/main/posts/PostDetailsModal"
import PostsSection from "./components/main/posts/PostsSection"
import usePosts from "./components/main/posts/usePosts"
import MobileMenu from "./components/header/MobileMenu"
import { ENDPOINTS } from "./shared/configs/endpoints"
import useMobileMenu from "./components/header/useMobileMenu"

function App() {
  const {
    posts,
    status,
    selectedPost,
    handleDebouncedSearch,
    handleShowSelectedPost,
    handleHideSelectedPost,
  } = usePosts(ENDPOINTS.posts)
  const { isActiveMobileMenu, handleToggleMobileMenu } = useMobileMenu()

  return (
    <>
      <Header
        handleDebouncedSearch={handleDebouncedSearch}
        handleToggleMobileMenu={handleToggleMobileMenu}
      />
      <MobileMenu
        handleToggleMobileMenu={handleToggleMobileMenu}
        isActiveMobileMenu={isActiveMobileMenu}
      />
      <Main>
        <PostsSection
          handleShowSelectedPost={handleShowSelectedPost}
          posts={posts}
          status={status}
        />
      </Main>
      <PostDetailsModal
        handleHideSelectedPost={handleHideSelectedPost}
        selectedPost={selectedPost}
      />
    </>
  )
}

export default App


