import { useState } from "react";

function CommentForm(props) {
    const [text, setText] = useState("");

    function handleChange(event) {
        setText(event.target.value);
    }

    function handleSubmit() {
        if (text.trim() === "") return;
        props.onAdd(text);
        setText("");
    }

    return (
        <div className="comment-form">
            <input
                className="comment-input"
                type="text"
                placeholder="Write a comment..."
                value={text}
                onChange={handleChange}
            />
            <button className="post-button" onClick={handleSubmit}>
                Post
            </button>
        </div>
    );
}

export default CommentForm;