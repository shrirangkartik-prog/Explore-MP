import "./Destinations.css";
import DestinationCard from "./DestinationCard";
import khajuraho from "../assets/khajuraho.png";
import orchha from "../assets/orchha.jpg";
import bhedaghat from "../assets/bhedaghat.jpg";
import pachmarhi from "../assets/pachmarhi.jpg";

function Destinations() {
    const places = [
        {
            name: "Khajuraho",
            description: "Explore magnificent temples and ancient architecture.",
            location: "Chhatarpur, MP",
            image: khajuraho,
        },
        {
            name: "Orchha",
            description: "Discover royal palaces, forts and beautiful history.",
            location: "Niwari, MP",           
            image: orchha,
        },
        {
            name: "Bhedaghat",
            description: "Experience stunning marble rocks and waterfalls.",
            location: "Jabalpur, MP",
            image: bhedaghat,
        },
        {
            name: "Pachmarhi",
            description: "Enjoy green hills, waterfalls and natural beauty.",
            location: "Narmadapuram, MP",
            image: pachmarhi,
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
                {places.map((place) => (
                    <DestinationCard
                        key={place.name}
                        name={place.name}
                        description={place.description}
                        location={place.location}
                        icon={place.icon}
                        image={place.image}
                    />
                ))}
            </div>
        </section>
    );
}

export default Destinations;