import Button from "../Button/Button";
import Modal from "../Modal/Modal";

const AddPublisher = ({ onClose }) => {
  return (
    <Modal title="Add publisher">
      <form>
        <label>Publisher name</label>
        <input type="text" placeholder="Enter publisher name" required />

        <label>Country</label>
        <input type="text" placeholder="Enter country" required />

        <div className="modal-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" disabled>
            Add publisher
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddPublisher;
