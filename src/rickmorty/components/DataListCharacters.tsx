import type { DatosPersonaje } from "../interfaces/data.interface";

interface Props {
   personajes: DatosPersonaje[]; 
}
export const DataList = ({personajes} : Props) => {
  return (
    <div className="gifs-container">
        {personajes.map((personaje) =>(
            <div key={personaje.id} className="gif-card">
                <img src={personaje.imagen} alt={personaje.nombre}/>
                <h2>{personaje.nombre}</h2>
                
                <ul>
                  <li ><div><p>Género: <b>{personaje.genero}</b></p></div></li>
                  <li ><div><p>Origen: <b>{personaje.origen.name}</b></p></div></li>
                  <li ><div><p>Estado: <b>{personaje.estado}</b></p></div></li>
                  <li ><div><p>Especie: <b>{personaje.especie}</b></p></div></li>
                </ul>
            </div>
        ))}
    </div>
  );
};
