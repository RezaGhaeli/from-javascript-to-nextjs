// /about: a static page
const AboutPage = () => {
  return (
    <section className="page">
      <h2>About Alex's Café</h2>
      <p>A small neighbourhood café with good coffee, fresh baking and a short lunch menu.</p>
      <dl className="facts">
        <dt>Hours</dt>
        <dd>Mon–Fri 7:00–18:00 · Sat–Sun 8:00–16:00</dd>
        <dt>Address</dt>
        <dd>12 Example Street, New Westminster</dd>
      </dl>
    </section>
  );
};

export default AboutPage;
