import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function NoteDetails() {
  const { noteId } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const BaseUrl = import.meta.env.VITE_APP_BASEURL;
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await axios.get(
          `${BaseUrl}/api/notes/singlenote/${noteId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            withCredentials: true,
          }
        );
        setNote(res.data.note);
      } catch (err) {
        console.error(
          "Error fetching note:",
          err.response?.data || err.message
        );
      }
    };

    fetchNote();
  }, [noteId]);

  if (!note) {
    return <p className="text-center mt-10 text-lg">Loading note...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg flex items-center gap-2"
      >
        ← Back
      </button>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        {note.notesImage && (
          <img
            src={note.notesImage}
            alt="Note"
            className="w-full max-h-[400px] object-cover"
          />
        )}

        <div className="p-6">
          <h2 className="text-2xl font-semibold mb-4">{note.title}</h2>
          <p className="whitespace-pre-line text-gray-700">{note.content}</p>
        </div>
      </div>
    </div>
  );
}
