
import { useEffect, useState } from "react";
import "./Wildlife.css";
import WildlifeCard from "./WildlifeCard";

import kanha from "../assets/kanha.jpg";
import bandhavgarh from "../assets/bandhavgarh.jpg";

function Wildlife() {
    const [descriptions, setDescriptions] = useState({});

    useEffect(() => {
        const fetchDescriptions = async () => {
            const parkNames = [
                "Kanha National Park",
                "Bandhavgarh National Park",
            ];

            try {
                const results = await Promise.all(
                    parkNames.map(async (park) => {
                        const response = await fetch(
                            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(park)}`
                        );

                        if (!response.ok) {
                            throw new Error(`Failed to fetch ${park}`);
                        }

                        const data = await response.json();

                        return {
                            name: park,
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

    const parks = [
        {
            name: "Kanha National Park",
            location: "Mandla and Balaghat, MP",
            description:
                "Explore beautiful forests, Bengal tigers and diverse wildlife.",
            icon: "",
            image: kanha,
        },
        {
            name: "Bandhavgarh National Park",
            location: "Umaria, MP",
            description:
                "Experience thrilling tiger safaris and rich natural beauty.",
            icon: "",
            image: bandhavgarh,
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
                {parks.map((park) => (
                    <WildlifeCard
                        key={park.name}
                        name={park.name}
                        description={park.description}
                        location={park.location}
                        icon={park.icon}
                        image={park.image}
                        wikiDescription={descriptions[park.name]}
                    />
                ))}
            </div>
        </section>
    );
}

export default Wildlife;
