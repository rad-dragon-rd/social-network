
function Post(props) {
    return (
        <div className='post'>
            <div className="post-comment">
                <img src={props.photo} alt="" className="post-comment-img" />
                <div className="post-comment-contents">
                    <p className="post-comment-name">{props.name}</p>
                    <p className="post-comment-text">{props.text}</p>
                </div>
                <p className="post-comment-likes"><i class="fa-solid fa-thumbs-up"></i>{props.likes}</p>
            </div>
        </div>
    );
}

export default Post;