import { useOutletContext, Link } from "react-router";
import { useEffect } from "react";

const Publishers = () => {
  const { fetchData, loading, error, setPath } = useOutletContext();

  useEffect(() => {
    setPath("/publishers");
  }, [setPath]);

  // console.log("these are the Publishers:", Publishers);
  return (
    <>
      <h2>Publishers page</h2>
      <ul>
        {fetchData.map((publisher) => (
          <li key={publisher.id} className="flex flex-row gap-5 justify-center">
            <span className=" flex flex-row gap-2">
              <h3>{publisher.Publisher}</h3>
              <h3>{publisher.country}</h3>
            </span>
            <Link to={`/publishers/${publisher.id}`}>:se mere</Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Publishers;
