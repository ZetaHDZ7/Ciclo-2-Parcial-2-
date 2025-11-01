import { useState } from "react";

interface NotaProps {
  nota: number;
}

function Nota({ nota }: NotaProps) {
  const [mensaje, setMensaje] = useState("");

  const procesarNota = () => {
    if (nota < 0 || nota > 10) {
      setMensaje("Nota Incorrecta");
    } else if (nota < 7) {
      setMensaje("Nota Reprobada");
    } else {
      setMensaje("Nota Aprobada");
    }
  };

  return (
    <div style={{ margin: "15px" }}>
      <p>Nota ingresada: {nota}</p>
      <button onClick={procesarNota}>Procesar Nota</button>
      {mensaje && <p><strong>{mensaje}</strong></p>}
    </div>
  );
}

export default Nota;
