import { useEffect, useState } from "react";
import "./App.css";
import { Outlet } from "react-router";
import Header from "./components/UtilityComponents/Header/Header.jsx";
import FetchUrl from "./path.js";

function parseResponse(data) {
  return Array.isArray(data) ? data : (data.items ?? []);
}

function App() {
  const [data, setData] = useState([]);
  const [path, setPath] = useState("/movies");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [refreshKey, setRefreshKey] = useState(0);

  const refreshData = () => {
    setRefreshKey((prev) => prev + 1);
  };

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const url = new FetchUrl("http://localhost:3000", path).createUrl();
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        const responseData = await response.json();

        setData(parseResponse(responseData));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [path, refreshKey]);

  return (
    <>
      <Header />
      <div className="content-grid">
        <Outlet
          context={{
            fetchData: data,
            loading,
            error,
            setPath,
            refreshData,
            setData,
          }}
        />
      </div>
    </>
  );
}

export default App;
