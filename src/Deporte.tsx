function Deporte() {
  const deportes = ["Futbol", "Basket","Gym", "Salir en bici", "Salir a correr"];

  return (
    <div>
      <h2>Mis deportes favoritos son:</h2>
      <ul style={{ listStyle: "none" }}>
        {deportes.map((dep, index) => (
          <li key={index}> {dep}</li>
        ))}
      </ul>
    </div>
  );
}

export default Deporte;
