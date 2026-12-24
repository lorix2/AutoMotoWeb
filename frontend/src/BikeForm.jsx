import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBike } from "./api/bikes";
import "./styles/Auth.css"; // Tu peux réutiliser ton style de formulaire existant

export default function BikeForm() {
  const navigate = useNavigate();
  const [brand, setBrand] = useState("");
  const [models, setModels] = useState("");
  const [year, setYear] = useState("");
  const [cylindree, setCylindree] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createBike({
        brand,
        models,
        year: Number(year),
        cylindree: Number(cylindree),
        image_url: imageUrl,
        description,
      });
      navigate("/motos"); // Retour à la liste après l'ajout
    } catch (err) {
      console.error(err);
      const detail = err.response?.data?.detail;

  if (Array.isArray(detail)) {
    // Erreur de validation FastAPI (422) : on extrait le message de chaque champ invalide
    setError(detail.map((d) => `${d.loc.join(".")} : ${d.msg}`).join(" | "));
  } else {
    setError(detail || "Erreur lors de l'ajout de la moto.");
  }
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-container">
        <h1>Ajouter une moto</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-field">
            Marque
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              required
            />
          </label>

          <label className="auth-field">
            Modèle
            <input
              type="text"
              value={models}
              onChange={(e) => setModels(e.target.value)}
              required
            />
          </label>

          <label className="auth-field">
            Année
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              required
            />
          </label>

          <label className="auth-field">
            Cylindrée (cc)
            <input
              type="number"
              value={cylindree}
              onChange={(e) => setCylindree(e.target.value)}
              required
            />
          </label>

          <label className="auth-field">
            URL de l'image
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </label>

          <label className="auth-field">
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>

          <button className="auth-submit" type="submit">
            Ajouter
          </button>
        </form>
        
        {error && <p className="auth-error">{error}</p>}
      </section>
    </div>
  );
}
