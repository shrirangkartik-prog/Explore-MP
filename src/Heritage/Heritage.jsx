
import "./Heritage.css";
import HeritageCard from "./HeritageCard";

// Import heritage images
import gwalior from "../assets/gwalior-fort.jpg";
import khajuraho from "../assets/khajuraho-heritage.jpg";
import orchha from "../assets/orchha-fort.jpg";
import sanchi from "../assets/Sanchi Stupa.jpg";

function Heritage() {
    const heritagePlaces = [
        {
            name: "Gwalior Fort",
            description: "Explore the magnificent hilltop fort known for its rich history.",
            icon: "",
            image: gwalior,
        },
        {
            name: "Khajuraho Temples",
            description: "Discover beautiful temples famous for their architecture.",
            icon: "",
            image: khajuraho,
        },
        {
            name: "Orchha Monuments",
            description: "Experience royal palaces and historical monuments.",
            icon: "",
            image: orchha,
        },
        {
            name: "Sanchi Stupa",
            description: "Explore an ancient Buddhist monument and its heritage.",
            icon: "",
            image: sanchi,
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
                {heritagePlaces.map((place) => (
                    <HeritageCard
                        key={place.name}
                        name={place.name}
                        description={place.description}
                        icon={place.icon}
                        image={place.image}
                    />
                ))}
            </div>
        </section>
    );
}

export default Heritage;