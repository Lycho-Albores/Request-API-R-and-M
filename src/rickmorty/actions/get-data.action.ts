import axios from "axios";
import type { DataResponseCharacter } from "../interfaces/data.response.character";
import type { DataResponseLocation } from "../interfaces/data.response.location";
import type { DataResponseEpisode } from "../interfaces/data.response.episode";
import type { DatosPersonaje, Location, Episodios } from "../interfaces/data.interface";


export const getDataCharacters = async () : Promise <DatosPersonaje []> => {
    const response = await axios.get<DataResponseCharacter>('https://rickandmortyapi.com/api/character/');    
    return response.data.results.map(( character ) => ({
       id: character.id,
       nombre: character.name,
       estado: character.status,
       especie: character.species,
       genero: character.gender,
       origen: character.location,
       imagen: character.image,
       episodio: character.episode,
       url: character.url,
       fechaAparicion: character.created,
       ubicacion: character.location,
    }))
}

export const getDataLocations = async () : Promise <Location []> => {
    const response = await axios.get<DataResponseLocation>('https://rickandmortyapi.com/api/location/');
    return response.data.results.map(( location ) => ({
        id: location.id,
        nombreLugar: location.name,
        dimension: location.dimension,
        residentes: location.residents,
        url: location.url,
        fechaAparicion: location.created,
    }));
}

export const getDataByEpisodes = async () : Promise <Episodios []> => {
    const response = await axios.get<DataResponseEpisode>('https://rickandmortyapi.com/api/episode/');
    return response.data.results.map(( episode ) => ({
        id: episode.id,
        nombreEp: episode.name,
        fecha_emision: episode.air_date,
        episodio: episode.episode,
        personajes: episode.characters,
        url: episode.url,
        fechaAparicion: episode.created,
    }))
}

export const getDataByQueryCharacter = async ( query: string ): Promise <DatosPersonaje []> => {
    const response = await axios.get<DataResponseCharacter>(`https://rickandmortyapi.com/api/character/`,
        {
            params: {
               name: query, 
            }
        }
    );
    return response.data.results.map(( character ) => ({
       id: character.id,
       nombre: character.name,
       estado: character.status,
       especie: character.species,
       genero: character.gender,
       origen: character.location,
       imagen: character.image,
       episodio: character.episode,
       url: character.url,
       fechaAparicion: character.created,
       ubicacion: character.location,
    }));
}

export const getDataByQueryLocation = async ( query : string ): Promise <Location[]> =>  {
    const response = await axios.get<DataResponseLocation>(`https://rickandmortyapi.com/api/location/`,
        {
            params: {
                name: query,
            }
        }
    );
    return response.data.results.map(( location ) => ({
        id: location.id,
        nombreLugar: location.name,
        dimension: location.dimension,
        residentes: location.residents,
        url: location.url,
        fechaAparicion: location.created,
    }));

}