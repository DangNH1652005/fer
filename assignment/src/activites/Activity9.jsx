import { useState } from "react";
import Assign9 from "../components/activity-9/Assign9";

const Activity9 = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button type="button" className="btn btn-primary" onClick={() => setShow(!show)}>Activity_9</button>
      {show && <Assign9 />}
    </div>
  )
}

export default Activity9;
