import { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [result, setResults] = useState([]);
  const [searchId, setSearchId] = useState("");

  const fetchData = async () => {
    const data = await fetch("https://jsonplaceholder.typicode.com/posts");
    const json = await data.json();
    setResults(json);
  };

  useEffect(() => {
    fetchData();
  }, []);

  console.log("Results", result);

  const handleDelete = (id) => {
    setResults(result.filter((item) => item.id !== id));
  };

  return (
    <div className="App">
      <h1>Fetching data</h1>
      <hr />
      <input
        type="text"
        placeholder="search here ..."
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
      />
      <div>
        {result
          .filter((item) =>
            searchId.toLowerCase() === ""
              ? item
              : item.title.toLowerCase().includes(searchId)
          )
          .map((item) => (
            <li key={item.id}>
              <spam>{item.title}</spam>
              <button onClick={() => handleDelete(item.id)}>Delete</button>
            </li>
          ))}
      </div>
    </div>
  );
}
