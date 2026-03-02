import {container} from './App.css';
import './mainstyle.css';
import {MainComponent} from "./Components/Game/MainComponent.tsx";

function App() {
  return (
    <div className={container}>
      <MainComponent></MainComponent>
    </div>
  );
}

export default App;
