import { useState } from "react";
import axios from "axios";

export default function ReviewForm({ movieId, onReviewSuccess }) {
  // Stato iniziale del form
  const initialForm = { name: "", vote: 5, text: "" };
  const [formData, setFormData] = useState(initialForm);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Chiamata POST al backend
    axios
      .post(`http://localhost:3000/api/movies/${movieId}/reviews`, formData)
      .then(() => {
        onReviewSuccess(); // Funzione per ricaricare i dati nella pagina padre
        setFormData(initialForm); // Reset del form
      })
      .catch((err) => alert("Errore nell'invio"));
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-light rounded shadow-sm">
      <h4>Lascia una recensione</h4>
      <div className="mb-3">
        <label>Nome</label>
        <input
          type="text"
          className="form-control"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label>Voto (1-5)</label>
        <input
          type="number"
          min="1"
          max="5"
          className="form-control"
          value={formData.vote}
          onChange={(e) => setFormData({ ...formData, vote: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label>Testo</label>
        <textarea
          className="form-control"
          value={formData.text}
          onChange={(e) => setFormData({ ...formData, text: e.target.value })}
          required
        ></textarea>
      </div>
      <button className="btn btn-warning">Invia</button>
    </form>
  );
}
