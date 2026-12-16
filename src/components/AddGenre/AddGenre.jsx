import { useState } from "react";
import Button from "../Button/Button";
import Modal from "../Modal/Modal";

const AddGenre = ({ onClose, onSuccess }) => {
  const [genre, setGenre] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/genres", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          genre: genre.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create genre");
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Add genre">
      <form onSubmit={handleSubmit}>
        <label htmlFor="genre">Genre name</label>
        <input id="genre" type="text" placeholder="Enter genre name" value={genre} onChange={(e) => setGenre(e.target.value)} required />

        {error && <p className="text-red-500">{error}</p>}

        <div className="modal-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" disabled={loading || !genre.trim()}>
            {loading ? "Adding..." : "Add genre"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddGenre;
