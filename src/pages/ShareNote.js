import React, { useEffect, useState } from "react";
import { getNoteById } from "../services/noteService";
import { useParams } from "react-router-dom";

const ShareNote = () => {
  const { id } = useParams();
  const [note, setNote] = useState(null);

  useEffect(() => {
    getNoteById(id).then(res => setNote(res.data));
  }, [id]);

  if (!note) return <p>Loading...</p>;

  return (
    <div>
      <h1>{note.title}</h1>
      <p>{note.content}</p>
    </div>
  );
};

export default ShareNote;
