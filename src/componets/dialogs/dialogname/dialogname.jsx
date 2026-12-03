import { NavLink } from "react-router-dom";


function DialogName(props) {
    return (
        <div className='dialogName'>
            <img src={props.photo} alt="" className="dialog-img" />
            <NavLink className="dialog-name" to={`/dialogs/${props.id}`}>{props.name}</NavLink>
        </div>
    );
}

export default DialogName;