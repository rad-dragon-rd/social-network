import "./friends.css"
import FriendsCard from "./friendsCards/friendsCards";

function Friends(props) {
    return (
        <div className='friends'>
            {props.friendsData.map((e) =>
                <FriendsCard name={e.name} photo={e.photo} id={e.id} online={e.online} />
            )}
        </div>
    );
}

export default Friends;