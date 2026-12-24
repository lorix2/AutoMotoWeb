import "./styles/BikeCards.css"


export default function BikeCards({ bike }) {
    return (
        <>

        <div className="card-bike">
            <img src={bike.image_url} alt="" />
            <h1>{bike.brand} {bike.models} {bike.year}</h1>
            <h2>Cylindrée : {bike.cylindree}</h2>
            <p>{bike.description}</p>
        </div>
        
        </>
    );
}