import { useContext } from "react";
import { BlogContext } from "../context/BlogContext";
import BlogCard from "./BlogCard";
import AddBlogModal from "./AddBlogModal";
import "./BlogList.css";

const BlogList = () => {
  const { blogs, showModal, setShowModal } = useContext(BlogContext);

  return (
    <div className="blog-container">
      <h1>My Blog Website</h1>
      <button className="add-btn" onClick={() => setShowModal(true)}>
        Add New Blog
      </button>

      {showModal && <AddBlogModal />}

      <div className="blog-grid">
        {blogs.length === 0 ? (
          <p>No blogs yet. Add one!</p>
        ) : (
          blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)
        )}
      </div>
    </div>
  );
};

export default BlogList;
