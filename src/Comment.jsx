export default function Comment({comment}){
    console.log(comment)
    const {email, body} = comment
    return ( 
        <div className="card">
            <h2>{email}</h2>
            <p>{body}</p>
        </div>
    )
}