import { useState } from 'react';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);

  const API_KEY = 'YOUR_OMDB_API_KEY'; // Get free key at http://www.omdbapi.com/apikey.aspx

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query) return;

    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
      const data = await res.json();
      if (data.Search) setMovies(data.Search);
      else setMovies([]);
    } catch (err) {
      console.error(err);
      setMovies([]);
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '2rem' }}>
      <h1>🎬 Movie Search App</h1>
      <form onSubmit={searchMovies} style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          style={{ padding: '0.5rem', width: '250px', marginRight: '1rem' }}
        />
        <button type="submit" style={{ padding: '0.5rem 1rem' }}>Search</button>
      </form>

      <div>
        {movies.length > 0 && movies.map((movie) => (
          <div key={movie.imdbID} style={{ marginBottom: '1rem' }}>
            <h3>{movie.Title} ({movie.Year})</h3>
            {movie.Poster !== 'N/A' && <img src={movie.Poster} alt={movie.Title} width="100" />}
          </div>
        ))}
      </div>

      <hr style={{ margin: '2rem 0' }} />

      <h2>About Me</h2>
      <p><strong>Name:</strong> Sandeep Kumar Badugu</p>
      <p><strong>Position:</strong> Junior Full-Stack / MERN Stack Developer</p>
      <p><strong>Location:</strong> Poznań, Poland</p>
      <p><strong>Email:</strong> sandeepkumarbm1986@gmail.com</p>
      <p><strong>GitHub:</strong> <a href="https://github.com/sandeepkumarbm1986" target="_blank" rel="noreferrer">github.com/sandeepkumarbm1986</a></p>
      <p><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/sandeepkumarbm1986" target="_blank" rel="noreferrer">linkedin.com/in/sandeepkumarbm1986</a></p>

      <h3>Technical Skills</h3>
      <ul>
        <li>Frontend: HTML5, CSS3, JS (ES6+), React, Bootstrap</li>
        <li>Backend: Node.js, Express.js, REST APIs</li>
        <li>Database: MongoDB, Mongoose</li>
        <li>Full-Stack: MERN, CRUD Apps</li>
        <li>Tools: Git, GitHub, VS Code, Postman, npm, Netlify, Vercel</li>
      </ul>
    </div>
  );
}

export default App;

