function ExperienceCard({ title, icon, description, activities }) {
    return (
        <div className="experience-card">
            <div className="experience-icon">{icon}</div>

            <h3>{title}</h3>

            <p>{description}</p>

            <span>{activities}</span>
        </div>
    );
}

export default ExperienceCard;