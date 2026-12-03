
import "./Wildlife.css";

function Wildlife() {
    const parks = [
        {
            name: "Kanha National Park",
            location: "Mandla and Balaghat, MP",
            description:
                "Explore beautiful forests, Bengal tigers and diverse wildlife.",
            icon: "🐅",
        },
        {
            name: "Bandhavgarh National Park",
            location: "Umaria, MP",
            description:
                "Experience thrilling tiger safaris and rich natural beauty.",
            icon: "🌳",
        },
    ];

    return (
        <section className="wildlife" id="wildlife">
            <div className="wildlife-heading">
                <h2>Wildlife of Madhya Pradesh</h2>
                <p>
                    Discover the wild beauty of India's Tiger State.
                </p>
            </div>

            <div className="wildlife-container">
                {parks.map((park, index) => (
                    <div className="wildlife-card" key={index}>
                        <div className="wildlife-icon">
                            {park.icon}
                        </div>

                        <h3>{park.name}</h3>

                        <span>📍 {park.location}</span>

                        <p>{park.description}</p>

                        <button>Explore More</button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Wildlife;