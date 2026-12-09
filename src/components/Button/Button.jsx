import "./button.css";

export default function Button({ children, onClick }) {
  return (
    <button type="button" className="primary-button" onClick={onClick}>
      {children}
    </button>
  );
}
