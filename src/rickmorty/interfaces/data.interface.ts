//Interfaz para los datos obtenidos especialmente para la app -> api

//Datos de personsaje:
export interface DatosPersonaje {
        id:       number;
        nombre:   string;
        estado:   Estado;
        especie:  Especies;        
        genero:   Genero;
        origen:   Ubicacion;
        ubicacion: Ubicacion;
        imagen:    string;
        episodio:  string[];
        url:      string;
        fechaAparicion:  Date;
}

export type Genero = "Female"| "Male"| "unknown";


export interface Ubicacion {
    name: string;
    url:  string;
}

export type Especies = "Alien" | "Human";

export type Estado = "Alive" | "Dead" | "unknown";

// Datos de Ubicacion:
export interface Location {
    id:        number;
    nombreLugar:      string;
    dimension: string;
    residentes: string[];
    url:       string;
    fechaAparicion:   Date;
}


// Datos episodios:
export interface Episodios {
    id:         number;
    nombreEp:       string;
    fecha_emision:   string;
    episodio:    string;
    personajes: string[];
    url:        string;
    fechaAparicion:    Date;
}
