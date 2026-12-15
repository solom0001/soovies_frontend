import Button from "../Button/Button";
import Modal from "../Modal/Modal";

const AddUser = ({ onClose }) => {
  return (
    <Modal title="Add user">
      <form>
        <label>Username</label>
        <input type="text" placeholder="Enter username" required />

        <label>Email</label>
        <input type="email" placeholder="Enter email" required />

        <label>Password</label>
        <input type="password" placeholder="Enter password" required />

        <div className="modal-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" disabled>
            Add user
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddUser;
