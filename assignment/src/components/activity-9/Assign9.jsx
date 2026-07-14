import Counter from "./Counter";
import HelloWorld from "./HelloWorld";
import ProfileCard from "./ProfileCard";

const Assign9 = () => {
  return (
    <div className="container">
      <div className="row mb-2">
        <p>
          1. Create a React component that displays your name and a brief
          message about yourself.
        </p>

        <ProfileCard />
      </div>
      <div className="row mb-2">
        <p>2. Create a simple React component that renders “Hello, World!”</p>

        <HelloWorld />
      </div>
      <div className="row mb-2">
        <p>
          3. Build a counter application with buttons to increment and decrement
          the count
        </p>

        <Counter />
      </div>
      <div className="row mb-2">
        <p>4. Create Simple Card (chua lam)</p>
      </div>
      <div className="row mb-2">
        <p>5. Create Simple Website (chua lam)</p>
      </div>
    </div>
  );
};

export default Assign9;
