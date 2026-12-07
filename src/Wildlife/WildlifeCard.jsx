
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

    const parkDetails = {
        "Kanha National Park": {
            highlights: [
                "Famous for Bengal tigers and barasingha.",
                "Beautiful sal forests and green grasslands.",
                "Rich biodiversity and scenic landscapes.",
                "One of India's well-known tiger reserves."
            ],
            animals: [
                "Bengal Tiger",
                "Indian Leopard",
                "Barasingha (Swamp Deer)",
                "Sloth Bear",
                "Indian Wild Dog (Dhole)",
                "Gaur (Indian Bison)"
            ],
            activities: [
                "Jeep Safari",
                "Wildlife Photography",
                "Bird Watching",
                "Nature Exploration"
            ],
            reach: [
                "By Air: Jabalpur Airport, approximately 177 km away.",
                "By Train: Balaghat, Gondia and Jabalpur railway stations.",
                "By Road: Connected from Jabalpur, Nagpur and Raipur."
            ]
        },

        "Bandhavgarh National Park": {
            highlights: [
                "Known for its Bengal tiger population.",
                "Famous for Bandhavgarh Fort and ancient remains.",
                "Beautiful forests, hills and grasslands.",
                "Rich biodiversity and natural beauty."
            ],
            animals: [
                "Bengal Tiger",
                "Indian Leopard",
                "Sloth Bear",
                "Gaur (Indian Bison)",
                "Spotted Deer",
                "Sambar Deer"
            ],
            activities: [
                "Jeep Safari",
                "Wildlife Photography",
                "Bird Watching",
                "Nature Exploration"
            ],
            reach: [
                "By Air: Jabalpur Airport, approximately 170 km away.",
                "By Train: Umaria Railway Station, approximately 32 km away.",
                "By Road: Connected from Umaria, Katni and Jabalpur."
            ]
        }
    };

    const details = parkDetails[name];

    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        name + ", Madhya Pradesh, India"
    )}`;

    return (
        <>
            <div className="wildlife-card">

                <div className="wildlife-image">
                    <img src={image} alt={name} />
                </div>

                <div className="wildlife-content">

                    <div className="wildlife-icon">{icon}</div>

                    <h3>{name}</h3>

                    <span>📍 {location}</span>

                    <p>{description}</p>

                    <button onClick={() => setShowDetails(true)}>
                        Explore More
                    </button>

                </div>
            </div>

            {showDetails && (
                <div
                    className="destination-modal"
                    onClick={() => setShowDetails(false)}
                >
                    <div
                        className="modal-content"
                        onClick={(e) => e.stopPropagation()}
                    >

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

                        <p className="modal-description">
                            {wikiDescription || description}
                        </p>

                        {details && (
                            <>
                                <h3>Wildlife Highlights</h3>
                                <ul>
                                    {details.highlights.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>

                                <h3>Top Animals to See</h3>
                                <ul>
                                    {details.animals.map((animal, index) => (
                                        <li key={index}>{animal}</li>
                                    ))}
                                </ul>

                                <h3>Things to Experience</h3>
                                <ul>
                                    {details.activities.map((activity, index) => (
                                        <li key={index}>{activity}</li>
                                    ))}
                                </ul>

                                <h3>How to Reach</h3>
                                <ul>
                                    {details.reach.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>

                                <a
                                    href={mapUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="wildlife-map-link"
                                >
                                    📍 View on Google Maps
                                </a>
                            </>
                        )}

                    </div>
                </div>
            )}
        </>
    );
}

export default WildlifeCard;
