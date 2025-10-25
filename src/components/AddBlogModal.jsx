import React, { useState, useContext } from "react";
import { BlogContext } from "../context/BlogContext";
import "./AddBlogModal.css";

const AddBlogModal = () => {
  const { addBlog, setShowModal } = useContext(BlogContext);
  const [form, setForm] = useState({ title: "", description: "", image: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.image || !form.description) return;
    addBlog(form);
    setForm({ title: "", description: "", image: "" });
    setShowModal(false);
  };

  return (
    <div className="overlay">
      <div className="modal">
        <h2>Add New Blog</h2>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="modal-buttons">
          <button onClick={handleSubmit}>Post Blog</button>
          <button onClick={() => setShowModal(false)}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default AddBlogModal;
