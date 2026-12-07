
import { useState } from "react";
import "./DestinationCard.css";

function DestinationCard({
    name,
    description,
    location,
    icon,
    image,
    wikiDescription,
}) {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <>
            <div
                className="destination-card"
                style={{ backgroundImage: `url(${image})` }}
            >
                <div className="destination-info">
                    <span>{icon}</span>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <p>📍{location}</p>

                    <button onClick={() => setShowDetails(true)}>
                        Explore More
                    </button>
                </div>
            </div>

            {showDetails && (
                <div className="destination-modal">
                    <div className="modal-content">
                        <button
                            className="modal-close"
                            onClick={() => setShowDetails(false)}
                        >
                            ✕
                        </button>

                        <img src={image} alt={name} />

                        <h2>{name}</h2>
                        <p className="modal-location">
                            📍 {location}
                        </p>

                        <p>
                            {wikiDescription || description}
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}

export default DestinationCard;
