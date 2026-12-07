import { useState } from "react";
import "./DestinationCard.css";

function DestinationCard({
    name,
    description,
    location,
    icon,
    image,
    wikiDescription,
    attractions,
    bestTime,
    howToReach,
    mapsUrl,
}) {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <>
            {/* Existing Destination Card - Unchanged */}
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

            {/* Destination Details Popup */}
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

                        {/* Existing Description */}
                        <h3>About {name}</h3>
                        <p>
                            {wikiDescription || description}
                        </p>

                        {/* Top Attractions */}
                        <h3>Top Attractions</h3>
                        <ul>
                            {attractions?.map((place, index) => (
                                <li key={index}>{place}</li>
                            ))}
                        </ul>

                        {/* Best Time */}
                        <h3>Best Time to Visit</h3>
                        <p>{bestTime}</p>

                        {/* How to Reach */}
                        <h3>How to Reach</h3>
                        <p>{howToReach}</p>

                        {/* Google Maps */}
                        <h3>Explore Location</h3>
                        <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            View on Google Maps ↗
                        </a>

                    </div>
                </div>
            )}
        </>
    );
}

export default DestinationCard;
