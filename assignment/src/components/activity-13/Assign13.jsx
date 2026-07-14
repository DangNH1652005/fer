import CountdownTimer from "./CountdownTimer";
import PostsList from "./PostsList";
import ValidatedInput from "./ValidatedInput";
import WindowSize from "./WindowSize";

const Assign13 = () => {
  return (
    <div className="container">
      <div className="row mb-2">
        <p>1. Data Fetching</p>
        <PostsList />
      </div>
      <div className="row mb-2">
        <p>2. Countdown Timer</p>
        <CountdownTimer />
      </div>
      <div className="row mb-2">
        <p>3. Window Resize Listener</p>
        <WindowSize />
      </div>
      <div className="row mb-2">
        <p>4. Form Input Validation</p>
        <ValidatedInput />
      </div>
    </div>
  );
};

export default Assign13;
