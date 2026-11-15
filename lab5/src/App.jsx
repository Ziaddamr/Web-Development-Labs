import { useState } from "react";
import Comment from "./components/Comment";
import CommentForm from "./components/CommentForm";
import "./App.css";

function App() {
  const [comments, setComments] = useState([
    { id: 1, author: "Sara", text: "My name is Sara", likes: 5 },
    { id: 2, author: "Omar", text: "My name is Omar", likes: 2 },
    { id: 3, author: "Ali", text: "My name is Ali", likes: 7 },
    { id: 4, author: "You", text: "My name is Ziad", likes: 0 },
  ]);

  function addComment(text) {
    const newComment = {
      id: Date.now(),
      author: "You",
      text: text,
      likes: 0,
    };
    setComments([...comments, newComment]);
  }

  function likeComment(id) {
    setComments(
      comments.map((comment) =>
        comment.id === id ? { ...comment, likes: comment.likes + 1 } : comment
      )
    );
  }

  return (
    <div className="comments-section">
      <h2>Comments ({comments.length})</h2>
      <CommentForm onAdd={addComment} />
      {comments.map((comment) => (
        <Comment
          key={comment.id}
          id={comment.id}
          author={comment.author}
          text={comment.text}
          likes={comment.likes}
          onLike={likeComment}
        />
      ))}
    </div>
  );
}

export default App;