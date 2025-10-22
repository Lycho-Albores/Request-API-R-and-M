import { getDataCharacters, getDataByEpisodes, getDataLocations, getDataByQueryCharacter } from "../actions/get-data.action";
import type { DatosPersonaje } from "../interfaces/data.interface";
import  { useRef, useState } from "react";

// const charactersCache: Record<string, DatosPersonaje[]> = {}; 

export const useRMApp = () => {  
    const [previousTerms, setPreviousTerms] = useState <string[]> ([]);
    const [characters, setCharacters ] = useState <DatosPersonaje []> ([]);
    const [character, setCharacter] = useState <DatosPersonaje []> ([]);
    const charactersCache = useRef<Record<string, DatosPersonaje[]>>({}); // useRef para cache y no se vuelve a renderizar

    // Previous Searches
    const handleTermClicked = async (term: string) => {
        
      if(charactersCache.current[term]){        
      setCharacter(charactersCache.current[term]);
      return;   
      }

      const personajes = await getDataByQueryCharacter(term);
      setCharacter(personajes);

    }
    
    // Butón pruba, se borrará
    const handleGetCharacter = async () => {
    
      const personajes = await getDataCharacters();
      const episodios = await getDataByEpisodes();
      const ubicaciones = await getDataLocations();

      console.log({personajes});
      console.log({ubicaciones});
      console.log({episodios});
      setCharacters(personajes);
    }

    const handleSearch = async (query: string = '') => {      
      query = query.trim().toLowerCase();
      if(query.length === 0) return;
      if(previousTerms.includes(query)) return;
      const personaje = await getDataByQueryCharacter(query);
      setPreviousTerms([query, ...previousTerms].splice(0, 8));
      setCharacter(personaje);        
      charactersCache.current[query] = personaje;
    }


    return {
        // Properties
        previousTerms,
        characters,
        character,        
        // Methods
        handleTermClicked,
        handleGetCharacter,
        handleSearch,       

  }
}
