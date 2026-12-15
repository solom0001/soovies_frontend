import Button from "../Button/Button";
import Modal from "../Modal/Modal";

const AddGenre = ({ onClose }) => {
  return (
    <Modal title="Add genre">
      <form>
        <label>Genre name</label>
        <input type="text" placeholder="Enter genre name" required />

        <div className="modal-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" disabled>
            Add genre
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddGenre;
