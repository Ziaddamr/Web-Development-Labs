function Comment(props) {
    return (
        <div className="comment">
            <div className="avatar">{props.author[0]}</div>
            <div className="comment-body">
                <div className="author">{props.author}</div>
                <div className="text">{props.text}</div>
                <button className="like-button" onClick={() => props.onLike(props.id)}>
                    {props.likes}
                </button>
            </div>
        </div>
    );
}

export default Comment;