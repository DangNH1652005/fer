import ColorSwitcher from "./ColorSwitcher";
import ControlledInput from "./ControlledInput";
import Counter from "./Counter";
import DragAndDropList from "./DragAndDropList";
import SearchFilterItem from "./SearchFilterItem";
import TodoList from "./TodoList";
import ToggleVisibility from "./ToggleVisibility";


const Assign12 = () => {
  return (
    <div className="container">
      <div className="row mb-2">
        <p>
          1. Creating a simple counter component that increments a number every time a button is clicked.
        </p>
       <Counter />
      </div>
      <div className="row mb-2">
        <p>
          2. Controlled Input Field
        </p>
        <ControlledInput />
      </div>
      <div className="row mb-2">
        <p>
          3. Toggle Visibility
        </p>
        <ToggleVisibility />
      </div>
      <div className="row mb-2">
        <p>
          4. Todo List
        </p>
        <TodoList />
      </div>
       <div className="row mb-2">
        <p>
          5. Color Switcher
        </p>
        <ColorSwitcher />
      </div>
      <div className="row mb-2">
        <p>
          6. Search Filter
        </p>
        <SearchFilterItem />
      </div>
       <div className="row mb-2">
        <p>
          7. Drag and Drop List
        </p>
        <DragAndDropList />
      </div>
    </div>
  );
};

export default Assign12;
