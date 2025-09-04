import React, { useState, useEffect } from "react";

const NoteForm = ({ onAdd, editingNote }) => {
  const [note, setNote] = useState({ title: "", content: "" });

  useEffect(() => {
    if (editingNote) {
      setNote({ title: editingNote.title, content: editingNote.content });
    } else {
      setNote({ title: "", content: "" });
    }
  }, [editingNote]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNote({ ...note, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.title || !note.content) return;
    onAdd(note);
    setNote({ title: "", content: "" });
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      style={{
        display: "flex", 
        flexDirection: "column", 
        marginBottom: "30px",
        maxWidth: "400px",
        marginLeft: "auto",
        marginRight: "auto"
      }}>
      <input 
        type="text" 
        name="title" 
        placeholder="Title" 
        value={note.title} 
        onChange={handleChange} 
        style={{ padding: "10px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <textarea 
        name="content" 
        placeholder="Content" 
        value={note.content} 
        onChange={handleChange} 
        rows={5} 
        style={{ padding: "10px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button 
        type="submit" 
        style={{ 
          background: "#1890ff", 
          color: "#fff", 
          padding: "10px", 
          border: "none", 
          borderRadius: "5px", 
          cursor: "pointer" 
        }}>
        {editingNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
};

export default NoteForm;
