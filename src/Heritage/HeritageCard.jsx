function HeritageCard({ name, description, icon }) {
    return (
        <div className="heritage-card">

            <div className="heritage-icon">
                {icon}
            </div>

            <h3>{name}</h3>

            <p>{description}</p>

        </div>
    );
}

export default HeritageCard;