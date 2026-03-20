import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [movies, setMovies] = useState([]); // Stato per salvare i film dal DB

  useEffect(() => {
    // Facciamo la chiamata AJAX appena la pagina
    axios
      .get("http://localhost:3000/api/movies")
      .then((res) => setMovies(res.data)) // Salviamo i dati ricevuti
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="row g-4">
      {movies.map((movie) => (
        <div key={movie.id} className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <img
              src={`http://localhost:3000/img/${movie.image}`}
              className="card-img-top"
              alt={movie.title}
              to={`/movies/${movie.id}`}
            />
            <div className="card-body">
              <h5>{movie.title}</h5>
              <Link
                to={`/movies/${movie.id}`}
                className="btn btn-primary btn-sm"
              >
                Dettagli
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
