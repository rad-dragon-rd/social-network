import { NavLink } from "react-router-dom";


function FriendsCard(props) {
    return (
        <NavLink className="friends-card" to={`/friends/${props.id}`}>
            <img src={props.photo} alt="" className="friends-img" />
            <h3 className="friends-name">{props.name}</h3>
            <p className="friends-online">{props.online}</p>
        </NavLink>

    );
}

export default FriendsCard;