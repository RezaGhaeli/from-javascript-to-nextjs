import { useNavigate } from 'react-router';
import AddMovieForm from '../components/AddMovieForm.jsx';

const AddMoviePage = (props) => {
  const navigate = useNavigate();

  // Add the movie, then go to its page, for example /movies/1761234567890
  const handleAdd = (newMovie) => {
    const id = props.onAdd(newMovie);
    navigate(`/movies/${id}`);
  };

  return (
    <section className="page">
      <h2>Add a movie</h2>
      <AddMovieForm onAdd={handleAdd} />
      <p className="hint">New movies start with a rating of 3 and are not watched yet.</p>
    </section>
  );
};

export default AddMoviePage;
