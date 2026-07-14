import { useState } from "react";
import Assign12 from "../components/activity-12/Assign12";

const Activity12 = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button type="button" className="btn btn-primary" onClick={() => setShow(!show)}>Activity_12</button>
      {show && <Assign12 />}
    </div>
  )
}

export default Activity12;
