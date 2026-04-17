import { use } from "react"
import Comment from "./Comment"

export default function Comments({commentsPromise}){
    const comments = use(commentsPromise)
    return (
        <div className="card">
            <h1>All Comments: {comments.length}</h1>
            {
                comments.map(comment => <Comment key={comment.id} comment = {comment}></Comment>)
            }
        </div>
    )
}