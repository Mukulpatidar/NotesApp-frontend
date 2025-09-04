import React from "react";

const NoteCard = ({ note, onDelete, onEdit }) => {
  return (
    <div style={{
      background: "#fff", 
      borderRadius: "10px", 
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)", 
      padding: "20px", 
      margin: "10px", 
      width: "250px"
    }}>
      <h3 style={{ color: "#333" }}>{note.title}</h3>
      <p style={{ color: "#666" }}>{note.content}</p>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
        <button 
          onClick={() => onEdit(note)}
          style={{
            background: "#1890ff", 
            color: "#fff", 
            border: "none", 
            padding: "8px 12px", 
            borderRadius: "5px", 
            cursor: "pointer"
          }}>
          Edit
        </button>
        <button 
          onClick={() => onDelete(note.id)}
          style={{
            background: "#ff4d4f", 
            color: "#fff", 
            border: "none", 
            padding: "8px 12px", 
            borderRadius: "5px", 
            cursor: "pointer"
          }}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
