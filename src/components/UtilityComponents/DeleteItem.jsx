import { useState } from "react";
import Button from "../Button/Button.jsx";

const DeleteItem = ({ id, onDelete, table, useButton = false }) => {
  const [showModal, setShowModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const deleteItem = async () => {
    try {
      setDeleting(true);

      const response = await fetch(`http://localhost:3000/${table}/${id}`, {
        method: "DELETE",
      });

      console.log("DELETE status:", response.status);

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Backend error: ${errorData}`);
      }

      console.log(`${table.slice(0, -1)} successfully deleted from backend.`);
      console.log("Backend deletion successful. Calling onDelete:", id);

      if (typeof onDelete === "function") {
        onDelete(id);
        console.log("Frontend deletion callback completed.");
      } else {
        console.warn("onDelete is not a function");
      }

      setShowModal(false);
    } catch (error) {
      console.error("Delete error:", error);
      console.error("Error message:", error.message);

      alert(`Something went wrong while deleting the ${table.slice(0, -1)}.`);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      {useButton ? (
        <Button onClick={() => setShowModal(true)}>Delete</Button>
      ) : (
        <button
          onClick={() => setShowModal(true)}
          className="text-red-500 hover:text-amber-50 text-left pl-4"
        >
          Delete
        </button>
      )}

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-(--card-bg) border border-(--border) w-[400px] grid grid-cols-1 gap-4 p-6 rounded-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
          >
            <h2 id="delete-title" className="text-xl font-bold text-white mb-3">
              Delete {table.slice(0, -1)}?
            </h2>

            <p className="text-gray-400 mb-6">
              Are you sure you want to delete this {table.slice(0, -1)}? This
              action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-500 text-white"
              >
                Cancel
              </button>

              <button
                onClick={deleteItem}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DeleteItem;
