import { useEffect, useState } from "react";
import Button from "../Button/Button";
import Modal from "../Modal/Modal";

const MovieUpdate = ({ movie, onSuccess }) => {
  const [showModal, setShowModal] = useState(false);
  const [movieName, setMovieName] = useState(movie.Movie ?? movie.movie_name ?? "");
  const [publisherId, setPublisherId] = useState(String(movie.publisher_id ?? ""));
  const [releaseYear, setReleaseYear] = useState(String(movie.Release ?? movie.release_year ?? ""));
  const [duration, setDuration] = useState(String(movie.Duration ?? movie.duration ?? ""));
  const [genreIds, setGenreIds] = useState(movie.genre_ids ?? []);

  const [publishers, setPublishers] = useState([]);
  const [genres, setGenres] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingOptions, setLoadingOptions] = useState(true);

  useEffect(() => {
    setMovieName(movie.Movie ?? movie.movie_name ?? "");
    setReleaseYear(String(movie.Release ?? movie.release_year ?? ""));
    setDuration(String(movie.Duration ?? movie.duration ?? ""));
    if (movie.publisher_id != null) setPublisherId(String(movie.publisher_id));
    if (movie.genre_ids) setGenreIds(movie.genre_ids.map(Number));
  }, [movie]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchOptions = async () => {
      try {
        const [publisherResponse, genreResponse] = await Promise.all([
          fetch("http://localhost:3000/publishers?amount=100&page=1", { signal: controller.signal }),
          fetch("http://localhost:3000/genres?amount=100&page=1", { signal: controller.signal }),
        ]);

        if (!publisherResponse.ok || !genreResponse.ok) {
          throw new Error("Failed to load publishers or genres");
        }

        const [publisherData, genreData] = await Promise.all([publisherResponse.json(), genreResponse.json()]);
        setPublishers(publisherData);
        setGenres(genreData);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingOptions(false);
        }
      }
    };

    fetchOptions();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const currentPublisher = movie.Publisher ?? movie.publisher;
    if (publishers.length > 0 && movie.publisher_id == null && currentPublisher) {
      const match = publishers.find((publisher) => publisher.Publisher === currentPublisher || publisher.publisher === currentPublisher);
      if (match) setPublisherId(String(match.id));
    }

    if (genres.length > 0 && !movie.genre_ids && Array.isArray(movie.Genres)) {
      setGenreIds(
        genres
          .filter((genre) => movie.Genres.includes(genre.genre))
          .map((genre) => Number(genre.id)),
      );
    }
  }, [movie, publishers, genres]);

  const handleGenreChange = (id) => {
    setGenreIds((current) => (current.includes(id) ? current.filter((genreId) => genreId !== id) : [...current, id]));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`http://localhost:3000/movies/${movie.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          movie_name: movieName.trim(),
          publisher_id: Number(publisherId),
          release_year: Number(releaseYear),
          duration: Number(duration),
          genre_ids: genreIds,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to update movie");
      }

      onSuccess();
      setShowModal(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setShowModal(true)} className="hover:text-amber-50 text-left pl-4">
        Edit
      </button>
      {showModal && (
        <Modal title="Edit movie">
          <form onSubmit={handleSubmit}>
            <label htmlFor="movieName">Movie title</label>
            <input id="movieName" type="text" placeholder="Enter movie title" value={movieName} onChange={(e) => setMovieName(e.target.value)} required />

            <label htmlFor="publisher">Publisher</label>
            <select id="publisher" value={publisherId} onChange={(e) => setPublisherId(e.target.value)} disabled={loadingOptions} required>
              <option value="">Select publisher</option>
              {publishers.map((publisher) => (
                <option key={publisher.id} value={publisher.id}>
                  {publisher.Publisher ?? publisher.publisher}
                </option>
              ))}
            </select>

            <label htmlFor="releaseYear">Release year</label>
            <input id="releaseYear" type="number" placeholder="Release year" value={releaseYear} onChange={(e) => setReleaseYear(e.target.value)} min="1000" max="9999" required />

            <label htmlFor="duration">Duration (min)</label>
            <input id="duration" type="number" placeholder="Duration" value={duration} onChange={(e) => setDuration(e.target.value)} min="1" required />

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
              <Button type="button" variant="secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading || loadingOptions || !movieName.trim() || !publisherId || !releaseYear || !duration}>
                {loading ? "Updating..." : "Update movie"}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
    };

export default MovieUpdate;
