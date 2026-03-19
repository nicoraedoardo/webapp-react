import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/movies/${id}`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!movie) return <div>Caricamento...</div>;

  return (
    <div className="card p-4 border-0 shadow">
      <div className="row">
        <div className="col-md-4">
          <img src={movie.image} className="img-fluid rounded" />
        </div>
        <div className="col-md-8">
          <h1>{movie.title}</h1>
          <p className="text-muted">
            {movie.director} | {movie.release_year}
          </p>
          <p>{movie.abstract}</p>

          <h4 className="mt-4">Recensioni</h4>
          {/* Mostriamo le recensioni importate dal database */}
          {movie.reviews.map((rev) => (
            <div key={rev.id} className="border-bottom py-2">
              <strong>
                {rev.name} (Voto: {rev.vote})
              </strong>
              <p className="small mb-0 fst-italic">{rev.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
