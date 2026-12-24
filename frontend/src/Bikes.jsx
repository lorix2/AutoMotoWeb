import { useEffect, useState } from "react";
import './styles/Home.css';
import BikeCards  from "./BikeCards";
import BikeForm from './BikeForm';
import { getBikes } from "./api/bikes";
import './styles/BikesPage.css'
import { Link } from "react-router-dom";




export default function Bikes({ user }) {

      
    const [bikes, setBikes] = useState([]);
    const [error, setError] = useState("");

    const isAdmin = user?.role === "admin" || user?.is_admin === true;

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

        
        {isAdmin && (
            <Link to="/motos/ajouter">
            <button className="add-bike">Ajouter une moto</button>
            </Link>
        )}
        

        <div className="grid-bike">
  
            {bikes.map((bike) => (
                <div  key={bike.id}>
                    <BikeCards bike={bike} />
                </div>
            ))}
  
        </div>
        </section>
    );
}
