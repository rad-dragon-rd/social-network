import tony from "../../../img/tony.jpg"
import React from "react";
import Post from "./post/post";


let postText = React.createRef()
console.log(postText)


function Posts(props) {
    function addPost(){
        props.dispatch({type: "ADD-POST", text: postText.current.value})
        // console.log(postText.current.value)
    }
    function onPostChange(){
        props.dispatch({type: "ON-POST-CHANGE", text: postText.current.value})
    }
    return (
        <div className='posts'>
            <div className="enter-post">
                <img src={tony} alt="" className="enter-post-img" />
                <div className="enter-post-content">
                    <input onChange={onPostChange} ref={postText} type="text" placeholder='Добавить коменнтарий' className="enter-post-input" />
                    <button onClick={addPost} className="enter-post-button">Отправить</button>
                </div>
            </div>
            {props.postsItems.map((e) =>
            <Post name={e.name} photo={e.photo} text={e.text} id={e.id} likes={e.likes}/>
            )}
        </div>
    );
}

export default Posts;