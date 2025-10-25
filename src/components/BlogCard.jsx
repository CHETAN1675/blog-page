import { useState, useContext } from "react";
import { BlogContext } from "../context/BlogContext";
import "./BlogCard.css";

const BlogCard = ({ blog }) => {
  const { editBlog, deleteBlog } = useContext(BlogContext);
  const [isEditing, setIsEditing] = useState(false);
  const [edited, setEdited] = useState({
    title: blog.title,
    description: blog.description,
    image: blog.image,
  });

  const handleSave = () => {
    editBlog(blog._id, edited);
    setIsEditing(false);
  };

  return (
    <div className="card">
      {isEditing ? (
        <>
          <input
            type="text"
            value={edited.title}
            onChange={(e) => setEdited({ ...edited, title: e.target.value })}
          />
          <input
            type="text"
            value={edited.image}
            onChange={(e) => setEdited({ ...edited, image: e.target.value })}
          />
          <textarea
            value={edited.description}
            onChange={(e) =>
              setEdited({ ...edited, description: e.target.value })
            }
          />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <h3>{blog.title}</h3>
          <img src={blog.image} alt={blog.title} className="blog-image" />
          <p>{blog.description}</p>
          <div className="button-group">
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="delete-btn" onClick={() => deleteBlog(blog._id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default BlogCard;
