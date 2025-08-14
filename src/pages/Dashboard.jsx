import { useEffect, useState } from "react";
import axios from "axios";
import NoteCard from "../components/NoteCard";
import AddNotes from "../components/AddNotes";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const handleAddClick = () => {
    setEditingNote(null);
    setShowModal(true);
  };

  const handleEditClick = (note) => {
    setEditingNote(note);
    setShowModal(true);
  };

  const fetchNotes = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_APP_BASEURL}/api/notes/getallnotes`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          withCredentials: true,
        }
      );

      setNotes(res.data.notes);
    } catch (err) {
      console.error("Error fetching notes:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="px-4 py-6 mx-auto max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Your Notes</h2>
        <button
          onClick={handleAddClick}
          className="px-4 py-2 text-white transition bg-green-500 rounded-lg hover:bg-green-600"
        >
          + Add Note
        </button>
      </div>

      {/* Notes Grid */}
      {notes.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onEdit={handleEditClick}
              refreshNotes={fetchNotes}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          No notes found. Click{" "}
          <strong className="font-semibold">"Add Note"</strong> to create one.
        </p>
      )}

      {/* Add/Edit Modal */}
      <AddNotes
        show={showModal}
        onHide={() => setShowModal(false)}
        refreshNotes={fetchNotes}
        existingNote={editingNote}
      />
    </div>
  );
}
