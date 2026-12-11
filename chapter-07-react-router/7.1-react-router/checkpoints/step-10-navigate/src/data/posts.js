// The articles. In a real app these would come from a server.
const posts = [
  {
    id: 1,
    title: 'What is client-side routing?',
    summary: 'One HTML page, many URLs: how a single-page app changes pages without reloading.',
    body: 'In a traditional site every link asks the server for a new HTML page. In a single-page app the browser loads one page, and React Router swaps the components on screen whenever the URL changes. The server is only asked for data.',
  },
  {
    id: 2,
    title: 'Link versus <a>',
    summary: 'Why a plain anchor tag throws your whole app away.',
    body: 'An <a href> makes the browser request a brand-new document, so React starts again from nothing and every piece of state is lost. <Link> changes the URL with the History API and lets React Router render the new page in place.',
  },
  {
    id: 3,
    title: 'Reading values from the URL',
    summary: 'Dynamic segments and useParams turn one route into a page per article.',
    body: 'A route path such as blogs/:postId matches /blogs/1, /blogs/2 and every other id. This page is /blogs/3, so useParams() returns { postId: "3" }. Remember that it is a string.',
  },
  {
    id: 4,
    title: 'Pages inside pages',
    summary: 'Nested routes and <Outlet> build layouts that share a header or a menu.',
    body: 'A route can contain other routes. The parent renders the shared parts and an <Outlet />, and the matching child appears where the outlet is.',
  },
]

export default posts
