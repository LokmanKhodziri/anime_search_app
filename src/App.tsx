import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import SearchPage from "./pages/SearchPage";
import DetailPage from "./pages/DetailPage";
import Header from "./components/Header";

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <div className="relative min-h-screen overflow-hidden bg-midnight-900 text-slate-100">
          <div className="pointer-events-none absolute inset-0 bg-anime-grid opacity-60"></div>
          <div className="pointer-events-none absolute inset-0 bg-anime-stripes opacity-35 mix-blend-screen"></div>
          <div className="pointer-events-none absolute -left-24 top-28 h-56 w-56 rounded-full bg-neon-purple/20 blur-3xl"></div>
          <div className="pointer-events-none absolute right-[-15%] top-[-8%] h-64 w-64 rounded-full bg-neon-blue/18 blur-3xl"></div>

          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <div className="flex flex-1 flex-col">
              <Routes>
                <Route path="/" element={<SearchPage />} />
                <Route path="/anime/:id" element={<DetailPage />} />
              </Routes>
            </div>
          </div>
        </div>
      </Router>
    </Provider>
  );
};

export default App;
