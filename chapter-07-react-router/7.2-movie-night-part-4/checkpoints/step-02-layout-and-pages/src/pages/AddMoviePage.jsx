import AddMovieForm from '../components/AddMovieForm.jsx';

const AddMoviePage = (props) => {
  return (
    <section className="page">
      <h2>Add a movie</h2>
      <AddMovieForm onAdd={props.onAdd} />
      <p className="hint">New movies start with a rating of 3 and are not watched yet.</p>
    </section>
  );
};

export default AddMoviePage;
