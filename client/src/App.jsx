import { useEffect, useState } from "react";
import NavBar from "./components/layouts/NavBar";
import Discover from "./pages/Discover";
import { fontsApi } from "./api/fontsApi";

function App() {
  const [fonts, setFonts] = useState([]);
  useEffect(() => {
    const fetchFonts = async () => {
      try {
        const response = await fontsApi.get("/");
        console.log(response.data);
        
        setFonts(response.data?.fonts);
      } catch (err) {
        console.error(err);
      }
    };
    fetchFonts();
  }, []);
  return (
    <>
      <NavBar />
      <Discover fonts={fonts} />
    </>
  );
}

export default App;
