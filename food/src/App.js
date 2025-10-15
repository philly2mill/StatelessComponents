import './App.css';
import Chicken from './Components/chicken';
import Grill from './Components/Grill';

function App() {
  return (
    <div className="App" style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>🍗 React Grill Station</h1>

      <section>
        <h2>Stateless Component</h2>
        <Chicken type="Fried Chicken" />
      </section>

      <section style={{ marginTop: "40px" }}>
        <h2>Stateful Component</h2>
        <Grill />
      </section>
    </div>
  );
}

export default App;

