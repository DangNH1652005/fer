import Activity11 from "./activites/Activity11";
import Activity12 from "./activites/Activity12";
import Activity13 from "./activites/Activity13";
import Activity9 from "./activites/Activity9";
import "./App.css";

function App() {
  return (
    <div>
      <div className="d-flex justify-content-center">
        <h1>Home work</h1>
      </div>
      <div className="container">
        <div className="row mb-3">
          <Activity9 />
        </div>
        <div className="row mb-3">
          <Activity11 />
        </div>
        <div className="row mb-3">
          <Activity12 />
        </div>
        <div className="row mb-3">
          <Activity13 />
        </div>
      </div>
    </div>
  );
}

export default App;
