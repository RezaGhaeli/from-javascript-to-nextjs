import { Link, useNavigate, useParams } from 'react-router'
import posts from '../data/posts.js'

export default function Post() {
  // For the URL /blogs/3, useParams() returns { postId: '3' }
  const { postId } = useParams()
  const post = posts.find((p) => p.id === Number(postId))
  const navigate = useNavigate()

  if (!post) {
    return (
      <>
        <h1>Article not found</h1>
        <p className="lead">There is no article with id {postId}.</p>
        <Link to="/blogs">← All articles</Link>
      </>
    )
  }

  return (
    <>
      <p className="muted">Article {post.id}</p>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <button className="secondary" onClick={() => navigate(-1)}>← Back</button>
    </>
  )
}
