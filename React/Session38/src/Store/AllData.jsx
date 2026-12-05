import axios from "axios";
import { useEffect, useState, createContext } from "react";
// eslint-disable-next-line react-refresh/only-export-components
export const dataContext = createContext([]);

export default function AllData({ children }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("/Api/villas.json").then((res) => {
      setItems(res.data.villas);
      console.log(res.data.villas);
    });
  }, []);
  return <dataContext.Provider value={items}>{children}</dataContext.Provider>;
}
