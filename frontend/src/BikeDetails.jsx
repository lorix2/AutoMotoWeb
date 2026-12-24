import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getBikeById, updateBike, deleteBike, checkBikeOwned, toggleBikeOwned } from "./api/bikes";
import "./styles/BikeDetails.css";

export default function BikeDetail({ user }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [bike, setBike] = useState(null);
    const [error, setError] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    const [owned, setOwned] = useState(false);
    const [brand, setBrand] = useState("");
    const [models, setModels] = useState("");
    const [year, setYear] = useState("");
    const [cylindree, setCylindree] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [description, setDescription] = useState("");

    const isAdmin = user?.role === "admin" || user?.is_admin === true;

    useEffect(() => {
        const fetchBike = async () => {
            try {
                const data = await getBikeById(id);
                setBike(data);
                setBrand(data.brand);
                setModels(data.models);
                setYear(data.year);
                setCylindree(data.cylindree);
                setImageUrl(data.image_url || "");
                setDescription(data.description);
                const isOwned = await checkBikeOwned(id);
                setOwned(isOwned);
            } catch (err) {
                console.error(err);
                setError("Impossible de charger les détails de cette moto.");
            }
        };

        fetchBike();
    }, [id]);

    const handleDelete = async () => {
        
        try {
            await deleteBike(id);
            navigate("/motos");
        } catch (err) {
            console.error(err);
            setError("Erreur lors de la suppression de la moto.");
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const updated = await updateBike(id, {
                brand,
                models,
                year: Number(year),
                cylindree: Number(cylindree),
                image_url: imageUrl,
                description,
            });
            setBike(updated);
            setIsEditing(false);
        } catch (err) {
            console.error(err);
            setError("Erreur lors de la modification de la moto.");
        }
    };

    const handleToggleOwned = async () => {
        try {
            const newStatus = await toggleBikeOwned(id);
            setOwned(newStatus);
        } catch (err) {
            console.error(err);
            setError("Erreur lors de la mise à jour de ta collection.");
        }
    };

    if (error && !bike) return <p>{error}</p>;
    if (!bike) return <p>Chargement...</p>;

    return (
        <section className="bike-detail">
            <Link to="/motos" className="back-link">Retour à la collection</Link>
            {error && <p className="bike-error">{error}</p>}

            <div className="bike-detail-card">
                <img src={bike.image_url} alt={`${bike.brand} ${bike.models}`} />

                {isEditing ? (
                    <form className="bike-edit-form" onSubmit={handleUpdate}>
                        <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Marque" required />
                        <input type="text" value={models} onChange={(e) => setModels(e.target.value)} placeholder="Modèle" required />
                        <input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Année" required />
                        <input type="number" value={cylindree} onChange={(e) => setCylindree(e.target.value)} placeholder="Cylindrée" required />
                        <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="URL de l'image" />
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
                        <div className="bike-detail-actions">
                            <button type="submit" className="btn-save">Enregistrer</button>
                            <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)}>Annuler</button>
                        </div>
                    </form>
                ) : (
                    <div className="bike-detail-info">
                        <h1>{bike.brand} {bike.models}</h1>
                        <p><strong>Année :</strong> {bike.year}</p>
                        <p><strong>Cylindrée :</strong> {bike.cylindree} cc</p>
                        <p><strong>Description :</strong> {bike.description}</p>
                        <button type="button" onClick={handleToggleOwned} className={owned ? 'btn-owned-active' : 'btn-owned'}>
                            {owned ? "Possedé" : "Ajouter à ma collection"}
                        </button>

                        {isAdmin && (
                            <div className="bike-detail-actions">
                                <button className="btn-edit" onClick={() => setIsEditing(true)}>Modifier</button>
                                <button className="btn-delete" onClick={handleDelete}>Supprimer</button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
