
import "./Destinations.css";

function Destinations() {
    const places = [
        {
            name: "Khajuraho",
            description: "Explore magnificent temples and ancient architecture.",
            location: "Chhatarpur, MP",
            icon: "🏛️",
        },
        {
            name: "Orchha",
            description: "Discover royal palaces, forts and beautiful history.",
            location: "Niwari, MP",
            icon: "🏰",
        },
        {
            name: "Bhedaghat",
            description: "Experience stunning marble rocks and waterfalls.",
            location: "Jabalpur, MP",
            icon: "🏞️",
        },
        {
            name: "Pachmarhi",
            description: "Enjoy green hills, waterfalls and natural beauty.",
            location: "Narmadapuram, MP",
            icon: "🌿",
        },
    ];

    return (
        <section className="destinations" id="destinations">
            <div className="destination-heading">
                <h2>Explore Our Destinations</h2>
                <p>
                    Discover the beautiful places of Madhya Pradesh.
                </p>
            </div>

            <div className="destination-container">
                {places.map((place, index) => (
                    <div className="destination-card" key={index}>
                        <div className="destination-icon">
                            {place.icon}
                        </div>

                        <h3>{place.name}</h3>

                        <p>{place.description}</p>

                        <span>📍 {place.location}</span>

                        <button>Explore More</button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Destinations;