import Button from "../Button/Button";
import "./AddMovie.css";

const AddMovie = ({ onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="movie-modal">
        <h2>Add movie</h2>

        <form>
          <label>Movie title</label>
          <input type="text" placeholder="Enter movie title" required />

          <label>Publisher</label>
          <select required>
            <option value="">Select publisher</option>
          </select>

          <label>Release year</label>
          <input type="number" placeholder="Release year" required />

          <label>Duration (min)</label>
          <input type="number" placeholder="Duration" required />

          <label>Genre</label>
          <select required>
            <option value="">Select genre</option>
          </select>

          <div className="modal-actions">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit" disabled>
              Add movie
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;
