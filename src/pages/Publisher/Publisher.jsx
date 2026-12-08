import { useParams } from "react-router";
import { useOutletContext } from "react-router";

const Publisher = () => {
  const { id } = useParams();

  const outletContext = useOutletContext();

  const publisher = outletContext.fetchData.find((publisher) => publisher.id === Number(id));

  if (!publisher) {
    return <p>publisher not found.</p>;
  }

  return (
    <>
      <h1>Publisher</h1>
      <h2>publisher name:{publisher.Publisher}</h2>
      <h2>year:{publisher.country}</h2>
      
    </>
  );
};

export default Publisher;
