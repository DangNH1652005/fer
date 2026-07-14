import { useState } from "react";
import Assign13 from "../components/activity-13/Assign13";

const Activity13 = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => setShow(!show)}
      >
        Activity 13
      </button>
      {show && <Assign13 />}
    </div>
  );
};

export default Activity13;
