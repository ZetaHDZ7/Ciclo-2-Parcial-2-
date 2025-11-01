import { Deporte } from "./main";
import Nota from "./Nota";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Fernando José Hernandez Guardado</h2>
      <p>"Porque amar a alguien que no te ve con ojos de amor"</p>
      <p>-Farid Diec</p>
      <hr />

      <Deporte />

      <hr />

      <h2>Evaluacion de notas</h2>
      <Nota nota={6.9} />
      <Nota nota={8.5} />
      <Nota nota={14} />
    </div>
  );
}

export default App;
