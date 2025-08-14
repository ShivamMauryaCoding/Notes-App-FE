import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function NoteCard({ note, refreshNotes, onEdit }) {
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await axios.delete(
        `${import.meta.env.VITE_APP_BASEURL}/api/notes/delete/${note._id}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          withCredentials: true,
        }
      );
      refreshNotes();
    } catch (err) {
      console.error("Error deleting note:", err.response?.data || err.message);
    }
  };

  const handleCardClick = () => {
    navigate(`/note/${note._id}`);
  };

  return (
    <div
      className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer flex flex-col h-full"
      onClick={handleCardClick}
    >
      {/* Image */}
      {note.notesImage && (
        <img
          src={note.notesImage}
          alt="Note"
          className="w-full h-40 object-cover rounded-t-lg"
        />
      )}

      {/* Content */}
      <div className="p-4 flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {note.title}
        </h3>
        <p className="text-gray-600 mt-1 line-clamp-3">{note.content}</p>
      </div>

      {/* Actions */}
      <div
        className="px-4 pb-4 flex justify-between gap-2"
        onClick={(e) => e.stopPropagation()} // Prevent card click
      >
        <button
          onClick={() => onEdit(note)}
          className="px-3 py-1 text-sm border border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white transition"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1 text-sm border border-red-500 text-red-500 rounded hover:bg-red-500 hover:text-white transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
