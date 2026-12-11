export const metadata = {
  title: 'About | Todo List Maker',
};

export default function AboutPage() {
  console.log('AboutPage was rendered on the server');

  return (
    <>
      <h1>About</h1>
      <p>Todo List Maker is one Next.js project: the pages and the API live together.</p>
      <p className="text-muted">
        This page was rendered on the server at {new Date().toLocaleTimeString()}.
      </p>
    </>
  );
}
