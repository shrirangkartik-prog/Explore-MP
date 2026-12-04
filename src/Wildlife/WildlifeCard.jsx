function WildlifeCard({ name, location, description, icon }) {
    return (
        <div className="wildlife-card">

            <div className="wildlife-icon">
                {icon}
            </div>

            <h3>{name}</h3>

            <span>📍 {location}</span>

            <p>{description}</p>

            <button>Explore More</button>

        </div>
    );
}

export default WildlifeCard;
