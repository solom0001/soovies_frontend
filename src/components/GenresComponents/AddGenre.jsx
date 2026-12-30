import { useState } from "react";
import Button from "../UtilityComponents/Button/Button";
import Modal from "../UtilityComponents/Modal/Modal";

const AddGenre = ({ onClose, onSuccess }) => {
  const [genre, setGenre] = useState("");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setErrors({});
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

      const contentType = response.headers.get("content-type");

      if (!contentType?.includes("application/json")) {
        throw new Error("Unexpected response from the server");
      }

      const data = await response.json();

      if (!response.ok) {
        if (Array.isArray(data.details) && data.details.length > 0) {
          const fieldErrors = {};

          data.details.forEach((issue) => {
            const field = issue.field.split(".")[0];

            fieldErrors[field] = fieldErrors[field]
              ? `${fieldErrors[field]} ${issue.message}`
              : issue.message;
          });

          setErrors(fieldErrors);
          return;
        }

        throw new Error(data.message || data.error || "Failed to create genre");
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const errorClass = (field) => (errors[field] ? "border-red-500!" : "");

  const fieldError = (field) =>
    errors[field] && <p className="text-red-500 text-sm">{errors[field]}</p>;

  const clearFieldError = (field) => {
    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  return (
    <Modal title="Add genre">
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="genre">Genre name</label>

        <input
          id="genre"
          type="text"
          placeholder="Enter genre name"
          value={genre}
          onChange={(e) => {
            setGenre(e.target.value);
            clearFieldError("genre");
          }}
          className={errorClass("genre")}
        />

        {fieldError("genre")}

        {error && <p className="text-red-500">{error}</p>}

        <div className="modal-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add genre"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddGenre;
