// Exercise: Post of the day
// Name: ______________________
const { useState, useEffect } = React;

function App() {
  const [postId, setPostId] = useState(1);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // TODO 1: fetch https://jsonplaceholder.typicode.com/posts/{postId}
  //         every time postId changes. Set loading and error as in Example 3.

  // TODO 2: set document.title to the post's title (or 'Loading…' while there is no post).

  // TODO 3: when the user presses the n key, go to the next post.
  //         Add a keydown listener on window, and remove it in the cleanup.

  const nextPost = () => {
    setPostId((id) => (id >= 100 ? 1 : id + 1));
  };

  return (
    <>
      <div className="row">
        <button onClick={nextPost}>Next post</button>
        <span className="muted">or press n</span>
      </div>

      {/* TODO 4: show a loading message, an error message, or the post */}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
