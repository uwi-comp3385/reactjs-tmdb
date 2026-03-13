import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import HomeView from "./views/HomeView";
import AboutView from "./views/AboutView";
import MoviesView from "./views/MoviesView";
import MovieDetailsView from "./views/MovieDetailsView";
import "./scss/styles.scss";

function App() {
  return (
    <AppProvider>
      <Router>
        <header>
          <nav className="navbar navbar-expand-lg bg-success">
            <div className="container-fluid">
              <Link to="/" className="navbar-brand text-white">
                Movie React
              </Link>
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent"
              >
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                  <li className="nav-item">
                    <Link
                      to="/"
                      className="nav-link active text-white"
                      aria-current="page"
                    >
                      Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/about" className="nav-link text-white">
                      About
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/movies" className="nav-link text-white">
                      Movies
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </header>

        <main className="mt-5">
          <div className="container">
            <Routes>
              <Route path="/" element={<HomeView />} />
              <Route path="/about" element={<AboutView />} />
              <Route path="/movies" element={<MoviesView />} />
              <Route path="/movies/:id" element={<MovieDetailsView />} />
            </Routes>
          </div>
        </main>

        <footer className="mt-5 bg-light p-3">
          <p className="text-center">
            © 2024 Movie React. All rights reserved.
          </p>
        </footer>
      </Router>
    </AppProvider>
  );
}

export default App;
