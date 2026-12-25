import { useEffect, useState } from "react";
import './styles/Home.css';
import BikeCards  from "./BikeCards";
import BikeForm from './BikeForm';
import { getBikes } from "./api/bikes";
import './styles/BikesPage.css'
import { Link } from "react-router-dom";




export default function Bikes({ user }) {

    const [selectedBrand, setSelectedBrand] = useState('');
    const [bikes, setBikes] = useState([]);
    const [error, setError] = useState("");
    const brands = []
    const isAdmin = user?.role === "admin" || user?.is_admin === true;

    bikes.forEach((b) => {
        if (!brands.includes(b.brand)){
            brands.push(b.brand);
        }
    });

    const filteredBikes = selectedBrand ? bikes.filter((b) => b.brand === selectedBrand) : bikes;


    useEffect(() => {
        const fetchBikes = async () => {
        try {
            const data = await getBikes();
            setBikes(data);
        } catch (err) {
            console.error(err);
            setError("Impossible de charger la liste des motos.");
        }
        };

        fetchBikes();
    }, []);



    return (
        <section>
        <h1>Bienvenue dans la collection moto</h1>
        {error && <p>{error}</p>}

        <div className="top-bar">
            {isAdmin && (
                <Link to="/motos/ajouter">
                <button className="add-bike">Ajouter une moto</button>
                </Link>
            )}
        

            <div className="bike-filters">
                <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                <option value="">Toutes les marques</option>
                {brands.map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                ))}
                </select>
            </div>
        </div>
        <div className="grid-bike">
  
            {filteredBikes.map((bike) => (
                <div  key={bike.id}>
                    <BikeCards bike={bike} />
                </div>
            ))}
  
        </div>
        </section>
    );
}
