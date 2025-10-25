import React, { createContext, useState, useEffect } from "react";

export const BlogContext = createContext();

const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const apiUrl = "https://crudcrud.com/api/2cd1623a59ba4813a324a78f468ec49a/blogs";

  // READ
  const fetchBlogs = async () => {
    try {
      const res = await fetch(apiUrl);
      const data = await res.json();
      setBlogs(data);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // CREATE
  const addBlog = async (newBlog) => {
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBlog),
      });
      const data = await res.json();
      setBlogs([...blogs, data]);
    } catch (error) {
      console.error("Error adding blog:", error);
    }
  };

  // UPDATE
  const editBlog = async (id, updatedBlog) => {
    try {
      await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedBlog),
      });
      fetchBlogs();
    } catch (error) {
      console.error("Error updating blog:", error);
    }
  };

  // DELETE
  const deleteBlog = async (id) => {
    try {
      await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
      setBlogs(blogs.filter((b) => b._id !== id));
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };

  return (
    <BlogContext.Provider
      value={{ blogs, addBlog, editBlog, deleteBlog, showModal, setShowModal }}
    >
      {children}
    </BlogContext.Provider>
  );
};

export default BlogProvider;
