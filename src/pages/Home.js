import React, { useEffect, useState } from "react";
import { getNotes, createNote, updateNote, deleteNote } from "../services/noteService";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  const fetchNotes = () => {
    getNotes()
      .then((res) => setNotes(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAdd = (note) => {
    if (editingNote) {
      // Update note
      updateNote(editingNote.id, note)
        .then(() => {
          fetchNotes();
          setEditingNote(null);
        })
        .catch((err) => console.error(err));
    } else {
      // Create new note
      createNote(note)
        .then(() => fetchNotes())
        .catch((err) => console.error(err));
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
  };

  const handleDelete = (id) => {
    deleteNote(id)
      .then(() => fetchNotes())
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ background: "#f0f2f5", minHeight: "100vh", padding: "50px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>My Notes</h1>
      <NoteForm onAdd={handleAdd} editingNote={editingNote} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} onDelete={handleDelete} onEdit={handleEdit} />
        ))}
      </div>
    </div>
  );
};

export default Home;
