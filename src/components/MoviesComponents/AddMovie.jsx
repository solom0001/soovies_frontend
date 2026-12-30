import { useEffect, useState } from "react";
import Button from "../UtilityComponents/Button/Button";
import Modal from "../UtilityComponents/Modal/Modal";

const AddMovie = ({ onClose, onSuccess }) => {
  const [movieName, setMovieName] = useState("");
  const [publisherId, setPublisherId] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [duration, setDuration] = useState("");
  const [genreIds, setGenreIds] = useState([]);

  const [publishers, setPublishers] = useState([]);
  const [genres, setGenres] = useState([]);

  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadingOptions, setLoadingOptions] = useState(true);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [publisherResponse, genreResponse] = await Promise.all([
          fetch("http://localhost:3000/publishers?amount=100&page=1"),
          fetch("http://localhost:3000/genres?amount=100&page=1"),
        ]);

        if (!publisherResponse.ok || !genreResponse.ok) {
          throw new Error("Failed to load publishers or genres");
        }

        const publisherData = await publisherResponse.json();
        const genreData = await genreResponse.json();

        setPublishers(publisherData);
        setGenres(genreData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoadingOptions(false);
      }
    };

    fetchOptions();
  }, []);

  const handleGenreChange = (id) => {
    setGenreIds((prev) =>
      prev.includes(id)
        ? prev.filter((genreId) => genreId !== id)
        : [...prev, id],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setErrors({});
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3000/movies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          movie_name: movieName.trim(),
          publisher_id: publisherId ? Number(publisherId) : undefined,
          release_year: releaseYear ? Number(releaseYear) : undefined,
          duration: duration ? Number(duration) : undefined,
          genre_ids: genreIds,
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

        throw new Error(data.message || data.error || "Failed to create movie");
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
    <Modal title="Add movie">
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="movieName">Movie title</label>

        <input
          id="movieName"
          type="text"
          placeholder="Enter movie title"
          value={movieName}
          onChange={(e) => {
            setMovieName(e.target.value);
            clearFieldError("movie_name");
          }}
          className={errorClass("movie_name")}
        />

        {fieldError("movie_name")}

        <label htmlFor="publisher">Publisher</label>

        <select
          id="publisher"
          value={publisherId}
          onChange={(e) => {
            setPublisherId(e.target.value);
            clearFieldError("publisher_id");
          }}
          disabled={loadingOptions}
          className={errorClass("publisher_id")}
        >
          <option value="">Select publisher</option>

          {publishers.map((publisher) => (
            <option key={publisher.id} value={publisher.id}>
              {publisher.Publisher}
            </option>
          ))}
        </select>

        {fieldError("publisher_id")}

        <label htmlFor="releaseYear">Release year</label>

        <input
          id="releaseYear"
          type="number"
          placeholder="Release year"
          value={releaseYear}
          onChange={(e) => {
            setReleaseYear(e.target.value);
            clearFieldError("release_year");
          }}
          className={errorClass("release_year")}
        />

        {fieldError("release_year")}

        <label htmlFor="duration">Duration (min)</label>

        <input
          id="duration"
          type="number"
          placeholder="Duration"
          value={duration}
          onChange={(e) => {
            setDuration(e.target.value);
            clearFieldError("duration");
          }}
          className={errorClass("duration")}
        />

        {fieldError("duration")}

        <label>Genres</label>

        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <button
              key={genre.id}
              type="button"
              aria-pressed={genreIds.includes(Number(genre.id))}
              onClick={() => {
                handleGenreChange(Number(genre.id));
                clearFieldError("genre_ids");
              }}
              className={`px-3 py-1 rounded-full border text-sm cursor-pointer ${genreIds.includes(Number(genre.id)) ? "bg-(--accent) text-white border-(--accent)" : "border-(--border)"} ${errorClass("genre_ids")}`}
            >
              {genre.genre}
            </button>
          ))}
        </div>

        {fieldError("genre_ids")}

        {loadingOptions && <p>Loading options...</p>}

        {error && <p className="text-red-500">{error}</p>}

        <div className="modal-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" disabled={loading || loadingOptions}>
            {loading ? "Adding..." : "Add movie"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddMovie;
