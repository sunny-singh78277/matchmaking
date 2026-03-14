import { Routes, Route, BrowserRouter } from "react-router-dom";
import LandingPage from "./Component/LandingPage";
import JoinPage from "./Component/JoinPage";



function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<LandingPage/>} />
      <Route path="/join" element={<JoinPage />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;