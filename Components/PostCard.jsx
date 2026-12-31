function PostCard({ title, author, date, excerpt, image }) {
    return (
        <div className="post-card">

            <img src={image} alt={title} />

            <div className="post-content">
                <h2>{title}</h2>
                <p>By {author}</p>
                <p>{date}</p>
                <p>{excerpt}</p>
                <button>Read More</button>
            </div>

        </div>
    )
}

export default PostCard