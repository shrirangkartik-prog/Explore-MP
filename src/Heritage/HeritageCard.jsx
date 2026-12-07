
function HeritageCard({ name, description, icon, image }) {
    return (
        <div className="heritage-card">

            <div className="heritage-image">
                <img src={image} alt={name} />
            </div>

            <div className="heritage-content">

                <div className="heritage-icon">
                    {icon}
                </div>

                <h3>{name}</h3>

                <p>{description}</p>

            </div>

        </div>
    );
}

export default HeritageCard;
