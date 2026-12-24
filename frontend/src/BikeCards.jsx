import { Link } from "react-router-dom";
import "./styles/BikeCards.css";

export default function BikeCards({ bike }) {
    return (
        <Link to={`/motos/${bike.id}`} className="card-bike-link">
            <div className="card-bike">
                <img src={bike.image_url} alt={`${bike.brand} ${bike.models}`} />
                <h2>{bike.brand} {bike.models} {bike.year}</h2>
                <h3>Cylindrée : {bike.cylindree} cc</h3>
                <p>{bike.description}</p>
            </div>
        </Link>
    );
}
