const Footer = (props) => {
  return (
    <footer>
      Watched { props.watchedCount } of { props.totalMovies } · Made with React
      <button onClick={props.toggleCountdown}>
        { props.showCountdown ? 'Hide countdown' : 'Show countdown' }
      </button>
    </footer>
  );
};

export default Footer;
