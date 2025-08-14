import { useState, useEffect } from "react";
import axios from "axios";

export default function AddNotes({ show, onHide, refreshNotes, existingNote }) {
  const [note, setNote] = useState({
    title: "",
    content: "",
    notesImage: "",
  });

  useEffect(() => {
    if (existingNote) {
      setNote({
        title: existingNote.title,
        content: existingNote.content,
        notesImage: existingNote.notesImage || "",
      });
    } else {
      setNote({ title: "", content: "", notesImage: "" });
    }
  }, [existingNote, show]);

  const handleChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (existingNote) {
        await axios.patch(
          `${import.meta.env.VITE_APP_BASEURL}/api/notes/update/${
            existingNote._id
          }`,
          note,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            withCredentials: true,
          }
        );
      } else {
        await axios.post(
          `${import.meta.env.VITE_APP_BASEURL}/api/notes/createNotes`,
          note,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            withCredentials: true,
          }
        );
      }
      refreshNotes();
      onHide();
    } catch (err) {
      console.error("❌ Error saving note:", err.response?.data || err.message);
      alert(
        `Failed to save note: ${err.response?.data?.message || err.message}`
      );
    }
  };

  if (!show) return null; // Don't render if modal is hidden

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      {/* Modal container */}
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {existingNote ? "Edit Note" : "Add New Note"}
          </h2>
          <button
            onClick={onHide}
            className="text-gray-400 hover:text-gray-600 text-lg font-bold"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={note.title}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Content
            </label>
            <textarea
              rows="4"
              name="content"
              value={note.content}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500"
            ></textarea>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input
              type="text"
              name="notesImage"
              value={note.notesImage}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            {existingNote ? "Update Note" : "Add Note"}
          </button>
        </form>
      </div>
    </div>
  );
}
