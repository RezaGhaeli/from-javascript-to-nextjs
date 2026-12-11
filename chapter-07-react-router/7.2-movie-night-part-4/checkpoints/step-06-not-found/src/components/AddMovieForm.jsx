import { useState, useEffect, useRef } from 'react';

const AddMovieForm = (props) => {
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [genre, setGenre] = useState('Drama');
  const titleInput = useRef(null);

  // Put the cursor in the title box when the form first appears
  useEffect(() => {
    titleInput.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '') {
      titleInput.current.focus();
      return;
    }
    props.onAdd({
      title: title.trim(),
      year: Number(year) || new Date().getFullYear(),
      genre: genre
    });
    setTitle('');
    setYear('');
    titleInput.current.focus();
  };

  return (
    <form className="add-movie" onSubmit={handleSubmit}>
      <input
        ref={titleInput}
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option>Drama</option>
        <option>Comedy</option>
        <option>Animation</option>
        <option>Sci-Fi</option>
        <option>Horror</option>
      </select>
      <button type="submit">Add movie</button>
    </form>
  );
};

export default AddMovieForm;
