import { useParams } from "react-router";

const NotFound = () => {
  const params = useParams();
  const urlpath = params["*"];
  return (
    <>
      <h4>Den side: /{urlpath} du forsøger at finde er her ikke</h4>
    </>
  );
};

export default NotFound;
