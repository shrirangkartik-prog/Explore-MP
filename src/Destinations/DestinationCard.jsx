import "./DestinationCard.css";

function DestinationCard({ name, description, location, icon, image }) {
    return (
        <div
            className="destination-card"
            style={{ backgroundImage: `url(${image})` }}
        >
            <div className="destination-info">
                <span>{icon}</span>
                <h3>{name}</h3>
                <p>{description}</p>
                <p>📍{location}</p>
                <button>Explore Now</button>
            </div>
        </div>
    );
}

export default DestinationCard;