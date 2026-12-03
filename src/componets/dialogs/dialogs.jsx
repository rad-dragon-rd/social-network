import DialogMessage from "./dialogmessage/dialogmessage";
import DialogName from "./dialogname/dialogname";
import "./dialogs.css"





function Dialogs(props) {
    return (
        <div className='dialogs'>
            <div className="dialogs-left">
                {props.dialogNames.map((e) =>
                <DialogName name={e.name} id={e.id} photo={e.photo}/>
                )}
            </div>
            <div className="dialogs-right">
                {props.dialogMessages.map((e) =>
                <DialogMessage message={e.message} id={e.id} />
                )}
            </div>
        </div>
    );
}

export default Dialogs;