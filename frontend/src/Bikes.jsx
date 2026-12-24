import { useEffect, useState } from "react";
import './styles/Home.css';
import BikeCards  from "./BikeCards";

import { getBikes } from "./api/bikes";
import './styles/BikesPage.css'



export default function Bikes() {

      
    const [bikes, setBikes] = useState([]);
    const [error, setError] = useState("");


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
