import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import ReviewForm from "../components/ReviewForm";

export default function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  const fetchMovie = () => {
    axios
      .get(`http://localhost:3000/api/movies/${id}`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.error("Errore nel recupero del film:", err));
  };

  useEffect(() => {
    fetchMovie();
  }, [id]);

  if (!movie)
    return <div className="container py-5">Caricamento in corso...</div>;

  return (
    <div className="container py-5">
      <div className="row">
        {/* Colonna Immagine */}
        <div className="col-md-4">
          <img
            src={`http://localhost:3000/img/${movie.image}`}
            className="img-fluid rounded shadow-lg"
            alt={movie.title}
          />
        </div>

        {/* Colonna Info Film */}
        <div className="col-md-8">
          <h1 className="display-4 fw-bold">{movie.title}</h1>
          <p className="text-muted fs-5">
            {movie.director} — {movie.release_year}
          </p>
          <p className="lead">{movie.abstract}</p>

          <hr className="my-5" />

          {/* Sezione Recensioni */}
          <h3 className="mb-4">Recensioni degli utenti</h3>
          <div className="mb-5">
            {movie.reviews && movie.reviews.length > 0 ? (
              movie.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="card mb-3 border-0 shadow-sm bg-light"
                >
                  <div className="card-body">
                    <h6 className="fw-bold mb-1">{rev.name}</h6>
                    <div className="text-warning mb-2">
                      {"★".repeat(rev.vote)}
                      {"☆".repeat(5 - rev.vote)}
                    </div>
                    <p className="card-text fst-italic">"{rev.text}"</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted">Nessuna recensione ancora.</p>
            )}
          </div>

          <div className="mt-5">
            <ReviewForm movieId={id} onReviewSuccess={fetchMovie} />
          </div>
        </div>
      </div>
    </div>
  );
}
