
import "./Heritage.css";

function Heritage() {
    const heritagePlaces = [
        {
            name: "Gwalior Fort",
            description: "Explore the magnificent hilltop fort known for its rich history.",
            icon: "🏰",
        },
        {
            name: "Khajuraho Temples",
            description: "Discover beautiful temples famous for their architecture.",
            icon: "🛕",
        },
        {
            name: "Orchha Monuments",
            description: "Experience royal palaces and historical monuments.",
            icon: "🏛️",
        },
        {
            name: "Sanchi Stupa",
            description: "Explore an ancient Buddhist monument and its heritage.",
            icon: "☸️",
        },
    ];

    return (
        <section className="heritage" id="heritage">
            <div className="heritage-heading">
                <h2>Rich Heritage of Madhya Pradesh</h2>
                <p>
                    Discover the history, culture and architectural beauty
                    of Incredible Madhya Pradesh.
                </p>
            </div>

            <div className="heritage-container">
                {heritagePlaces.map((place, index) => (
                    <div className="heritage-card" key={index}>
                        <div className="heritage-icon">
                            {place.icon}
                        </div>

                        <h3>{place.name}</h3>
                        <p>{place.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Heritage;
