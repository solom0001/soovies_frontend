import Button from "../Button/Button";
import "./pageHeader.css";

export default function PageHeader({ title, buttonText, onClick }) {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      <Button onClick={onClick}>{buttonText}</Button>
    </div>
  );
}
