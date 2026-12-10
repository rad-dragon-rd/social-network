import "./populars.css"
import PopularsCard from "./popularsCards/popularsCards";

function Populars(props) {
    return (
        <div className='populars'>
            {props.popularsData.map((e) =>
                <PopularsCard title={e.title} photo={e.photo} text={e.text}
                 auther={e.auther} date={e.date} likes={e.likes}/>
            )}
        </div>
    );
}

export default Populars;