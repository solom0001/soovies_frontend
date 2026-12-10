import { useOutletContext, Link } from "react-router";
import { useEffect } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";

const Publishers = () => {
  const { fetchData, loading, error, setPath } = useOutletContext();

  useEffect(() => {
    setPath("/publishers");
  }, [setPath]);

  // console.log("these are the Publishers:", Publishers);
  return (
    <>
      <PageHeader title="Publishers" buttonText="+ Add publisher" />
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
