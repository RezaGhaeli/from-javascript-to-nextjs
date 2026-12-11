import posts from '../data/posts.js'

export default function Stats() {
  return (
    <div className="stats">
      <div className="card"><strong>{posts.length}</strong>articles</div>
      <div className="card"><strong>3</strong>pages</div>
      <div className="card"><strong>0</strong>reloads</div>
    </div>
  )
}
