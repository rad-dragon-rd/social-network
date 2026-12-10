


function PopularsCard(props) {
    return (
        <div className="populars-card" >
            <h2 className="popular-title">{props.title}</h2>
            <img src={props.photo} alt="" className="populars-img" />
            <p className="populars-text">{props.text}</p>
            <div className="populars-info">
                <p className="populars-auther">{props.auther}</p>
                <p className="populars-date">{props.date}</p>
                <p className="populars-likes"><i class="fa-solid fa-thumbs-up"></i>{props.likes}</p>
            </div>
        </div>

    );
}

export default PopularsCard;