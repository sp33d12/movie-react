import "./css/App.css";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import { MovieProvider } from "./contexts/MovieContext";
import NavBar from "./components/NavBar";

function App() {
  return (
    <div style={{width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#242424'}}>
      <MovieProvider>
        <NavBar />
        <main className="main-content" style={{flex: 1, padding: '2rem', backgroundColor: '#242424'}}>
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </MovieProvider>
    </div>
  );
}

export default App;
