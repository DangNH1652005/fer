import BoostrapPage from "./pages/BoostrapPage";
import { Route, Routes } from "react-router-dom";
import ReactComponentPage from "./pages/ReactComponentPage";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/boostrap" element={<BoostrapPage />} />
        <Route path="/react-component" element={<ReactComponentPage />} />
      </Routes>
    </div>
  );
}
export default App;
