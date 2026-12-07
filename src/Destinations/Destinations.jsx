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
            attractions: [
                "Kandariya Mahadeva Temple",
                "Lakshmana Temple",
                "Parsvanath Temple",
                "Western Group of Temples"
            ],
            bestTime: "November to March",
            howToReach: "Khajuraho has its own airport and railway station. Road connections are also available from nearby cities.",
            mapsUrl: "https://www.google.com/maps/search/?api=1&query=Khajuraho+Temples"
        },
        {
            name: "Orchha",
            description: "Discover royal palaces, forts and beautiful history.",
            location: "Niwari, MP",
            image: orchha,
            attractions: [
                "Orchha Fort Complex",
                "Jahangir Mahal",
                "Ram Raja Temple",
                "Chaturbhuj Temple"
            ],
            bestTime: "Monsoon and winter",
            howToReach: "Orchha has a railway station. Jhansi Junction is another major nearby railway connection. Taxis and buses are available.",
            mapsUrl: "https://www.google.com/maps/search/?api=1&query=Orchha+Madhya+Pradesh"
        },
        {
            name: "Bhedaghat",
            description: "Experience stunning marble rocks and waterfalls.",
            location: "Jabalpur, MP",
            image: bhedaghat,
            attractions: [
                "Dhuandhar Falls",
                "Marble Rocks",
                "Narmada River",
                "Chaunsath Yogini Temple"
            ],
            bestTime: "October to May for general sightseeing; monsoon for dramatic waterfalls",
            howToReach: "Jabalpur is the nearest major railway and airport connection. Buses, taxis and other road transport are available.",
            mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bhedaghat+Jabalpur"
        },
        {
            name: "Pachmarhi",
            description: "Enjoy green hills, waterfalls and natural beauty.",
            location: "Pachmarhi, MP",
            image: pachmarhi,
            attractions: [
                "Dhoopgarh",
                "Bee Falls",
                "Apsara Vihar",
                "Rajat Prapat"
            ],
            bestTime: "October to April",
            howToReach: "Pipariya is the nearest railway station, around 50 km away. Taxis and buses connect Pipariya to Pachmarhi.",
            mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pachmarhi+Madhya+Pradesh"
        }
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
                        attractions={place.attractions}
                        bestTime={place.bestTime}
                        howToReach={place.howToReach}
                        mapsUrl={place.mapsUrl}
                    />
                     ))}
            </div>
        </section>
    );
}

export default Destinations;
