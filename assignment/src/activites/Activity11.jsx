import { useState } from "react";
import Assign11 from "../components/activity-11/Assign11";

const Activity11 = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button type="button" className="btn btn-primary" onClick={() => setShow(!show)}>Activity_11</button>
      {show && <Assign11/>}
    </div>
  )
}

export default Activity11;
