
import "./Experiences.css";

function Experiences() {
    const experiences = [
        {
            title: "Nature",
            icon: "🌿",
            description:
                "Explore beautiful landscapes, green forests, waterfalls and peaceful hill stations.",
            activities: "Nature Walks • Waterfalls • Hill Stations",
        },
        {
            title: "Adventure",
            icon: "🏕️",
            description:
                "Enjoy exciting outdoor activities and discover the adventurous side of Madhya Pradesh.",
            activities: "Trekking • Camping • Jungle Safari",
        },
        {
            title: "Culture",
            icon: "🎭",
            description:
                "Experience traditional festivals, local art, music, dance and rich heritage.",
            activities: "Folk Dance • Festivals • Local Art",
        },
    ];

    return (
        <section className="experiences" id="experiences">
            <div className="experiences-heading">
                <h2>Unforgettable Experiences</h2>
                <p>
                    Experience the beauty, adventure and culture of Madhya Pradesh.
                </p>
            </div>

            <div className="experiences-container">
                {experiences.map((experience, index) => (
                    <div className="experience-card" key={index}>
                        <div className="experience-icon">
                            {experience.icon}
                        </div>

                        <h3>{experience.title}</h3>

                        <p>{experience.description}</p>

                        <span>{experience.activities}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Experiences;
