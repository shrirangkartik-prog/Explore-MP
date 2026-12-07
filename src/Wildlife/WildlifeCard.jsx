
import { useState } from "react";

function WildlifeCard({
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
            <div className="wildlife-card">

                <div className="wildlife-image">
                    <img src={image} alt={name} />
                </div>

                <div className="wildlife-content">

                    <div className="wildlife-icon">
                        {icon}
                    </div>

                    <h3>{name}</h3>

                    <span>📍{location}</span>

                    <p>{description}</p>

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

export default WildlifeCard;