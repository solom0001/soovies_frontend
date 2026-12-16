import { useState } from "react";
import Button from "../Button/Button";
import Modal from "../Modal/Modal";

const AddPublisher = ({ onClose, onSuccess }) => {
  const [publisherName, setPublisherName] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/publishers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          publisher_name: publisherName.trim(),
          country: country.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create publisher");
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
    <Modal title="Add publisher">
      <form onSubmit={handleSubmit}>
        <label htmlFor="publisherName">Publisher name</label>
        <input id="publisherName" type="text" placeholder="Enter publisher name" value={publisherName} onChange={(e) => setPublisherName(e.target.value)} required />

        <label htmlFor="country">Country</label>
        <input id="country" type="text" placeholder="Enter country" value={country} onChange={(e) => setCountry(e.target.value)} required />

        {error && <p className="text-red-500">{error}</p>}

        <div className="modal-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" disabled={loading || !publisherName.trim() || !country.trim()}>
            {loading ? "Adding..." : "Add publisher"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddPublisher;
