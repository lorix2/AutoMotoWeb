import { useEffect, useState } from "react";
import './styles/Home.css';
import API from './api/api';



export default function Bikes() {

      
    const [bikes, setBikes] = useState([]);
    const [error, setError] = useState("");


    useEffect(() => {
        const fetchBikes = async () => {
        try {
            const res = await API.get("/bikes/");
            setBikes(res.data);
        } catch (err) {
            console.error(err);
            setError("Impossible de charger la liste des motos.");
        }
        };

        fetchBikes();
    }, []);

    return (
        <section>
        <h1>Bienvenue dans la connection moto</h1>
        {error && <p>{error}</p>}
        <ul>
            {bikes.map((bike) => (
            <li key={bike.id}>{bike.name}</li>
            ))}
        </ul>
        </section>
    );
}
