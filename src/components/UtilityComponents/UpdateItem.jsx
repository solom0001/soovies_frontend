import { useState } from "react";
import { useOutletContext } from "react-router";
import updateItem from "../../updateItem";
import Modal from "./Modal/Modal";
import Button from "./Button/Button";

const ItemUpdate = ({ id, table }) => {
  const outletContext = useOutletContext();

  const publishers = outletContext.publishers;
  const genres = outletContext.genres;

  const [showModal, setShowModal] = useState(false);
  const [updating, setUpdating] = useState(false);

  const [movieName, setMovieName] = useState("");
  const [publisherId, setPublisherId] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [duration, setDuration] = useState("");
  //   const [genreIds, setGenreIds] = useState([]);

  //   const [publishers, setPublishers] = useState([]);
  //   const [genres, setGenres] = useState([]);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingOptions, setLoadingOptions] = useState(false);
  const onClose = () => setShowModal(false);

  const handleGenreChange = (genreId) => {
    // 6
    setGenreIds(
      (current) =>
        current.includes(genreId)
          ? current.filter((g) => g !== genreId) // already picked: remove
          : [...current, genreId], // not picked: add
    );
  };

  const update = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      setUpdating(true);

      const movieBodyObj = new updateItem().createNewMovie(
        movieName,
        Number(publisherId),
        Number(duration),
        Number(releaseYear),
        genreIds,
      );

      const response = await fetch(`http://localhost:3000/${table}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(movieBodyObj),
      });
      onClose();
      const data = await response.json();
    } catch (error) {
      console.error("Update error:", error);
      alert(`Something went wrong while updating the ${table.slice(0, -1)}.`);
    } finally {
      setUpdating(false);
    }
  };
  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="hover:text-amber-50 text-left pl-4"
      >
        Edit
      </button>
      {showModal && (
        <Modal>
          <form onSubmit={update}>
            <label htmlFor="movieName">Movie title</label>
            <input
              id="movieName"
              type="text"
              placeholder="Enter movie title"
              value={movieName}
              onChange={(e) => setMovieName(e.target.value)}
              required
            />

            <label htmlFor="publisher">Publisher</label>
            <select
              id="publisher"
              value={publisherId}
              onChange={(e) => setPublisherId(e.target.value)}
              disabled={loadingOptions}
              required
            >
              <option value="">Select publisher</option>

              {publishers.map((publisher) => (
                <option key={publisher.id} value={publisher.id}>
                  {publisher.Publisher}
                </option>
              ))}
            </select>

            <label htmlFor="releaseYear">Release year</label>
            <input
              id="releaseYear"
              type="number"
              placeholder="Release year"
              value={releaseYear}
              onChange={(e) => setReleaseYear(e.target.value)}
              min="1000"
              max="9999"
              required
            />

            <label htmlFor="duration">Duration (min)</label>
            <input
              id="duration"
              type="number"
              placeholder="Duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="1"
              required
            />

            <label>Genres</label>

            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <button
                  key={genre.id}
                  type="button"
                  aria-pressed={genreIds.includes(Number(genre.id))}
                  onClick={() => handleGenreChange(Number(genre.id))}
                  className={`px-3 py-1 rounded-full border text-sm cursor-pointer ${genreIds.includes(Number(genre.id)) ? "bg-(--accent) text-white border-(--accent)" : "border-(--border)"}`}
                >
                  {genre.genre}
                </button>
              ))}
            </div>

            {loadingOptions && <p>Loading options...</p>}

            {error && <p className="text-red-500">{error}</p>}

            <div className="modal-actions">
              <Button type="button" variant="secondary" onClick={onClose}>
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={
                  loading ||
                  loadingOptions ||
                  !movieName.trim() ||
                  !publisherId ||
                  !releaseYear ||
                  !duration
                }
              >
                {loading ? "Adding..." : "Add movie"}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
};

export default ItemUpdate;
