import { useEffect, useState } from "react";
import "./Destinations.css";
import DestinationCard from "./DestinationCard";

import khajuraho from "../assets/khajuraho.png";
import orchha from "../assets/orchha.jpg";
import bhedaghat from "../assets/Bhedaghat.jpg";
import pachmarhi from "../assets/Pachmarhi.jpg";

function Destinations() {
    const [descriptions, setDescriptions] = useState({});
    useEffect(() => {
    const fetchDescriptions = async () => {
        const destinationNames = [
            "Khajuraho",
            "Orchha",
            "Bhedaghat",
            "Pachmarhi",
        ];

        try {
            const results = await Promise.all(
                destinationNames.map(async (place) => {
                    const response = await fetch(
                        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(place)}`
                    );

                    if (!response.ok) {
                        throw new Error(`Failed to fetch ${place}`);
                    }

                    const data = await response.json();

                    return {
                        name: place,
                        description: data.extract,
                    };
                })
            );

            const updatedDescriptions = {};

            results.forEach((item) => {
                updatedDescriptions[item.name] = item.description;
            });

            setDescriptions(updatedDescriptions);
        } catch (error) {
            console.error("Wikipedia API Error:", error);
        }
    };

    fetchDescriptions();
}, []);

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
            location: "Pachmarhi, MP",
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
                        wikiDescription={descriptions[place.name]}
                    />
                ))}
            </div>
        </section>
    );
}

export default Destinations;
