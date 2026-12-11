import { Link } from 'react-router'
import posts from '../data/posts.js'

export default function Blogs() {
  return (
    <>
      <h1>Blog articles</h1>
      <p className="lead">Pick an article. Each one has its own URL.</p>

      {posts.map((post) => (
        <div className="card" key={post.id}>
          <h2>
            <Link to={`/blogs/${post.id}`}>{post.title}</Link>
          </h2>
          <p>{post.summary}</p>
        </div>
      ))}
    </>
  )
}
