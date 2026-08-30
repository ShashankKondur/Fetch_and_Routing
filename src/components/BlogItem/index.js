import './index.css'
import {Link} from 'react-router-dom'

const BlogItem = props => {
  const {blogItemDetails} = props
  const {id, title, imageUrl, avatarUrl, author, topic} = blogItemDetails

  return (
    <Link to={`/blogs/${id}`} className="link-item">
      <div className="blog-item-container">
        <img src={imageUrl} alt={title} className="imageUrl" />
        <div className="content-info-container">
          <p className="para">{topic}</p>
          <h1 className="heading">{title}</h1>
          <div className="img-container">
            <img src={avatarUrl} alt={title} className="avatarUrl" />
            <p className="author">{author}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default BlogItem
