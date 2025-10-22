import { CustomHeader } from "./shared/components/CustomHeader"
import { PreviousSearches } from "./rickmorty/components/PreviousSearches"
import { SearchBar } from "./shared/components/SearchBar"
import { DataList } from "./rickmorty/components/DataListCharacters"
import { useRMApp } from "./rickmorty/hooks/useRMApp"

// Aplicación principal.
export const RickMortyApp = () => {

  const {handleSearch, previousTerms, characters, character, handleTermClicked, handleGetCharacter } = useRMApp();

  return (
    <>

    {/* Header */}
    <CustomHeader 
    title='Rick & Morty Data Base' 
    description='Consumo de API de la famosa serie de Rick & Morty'
    />

    {/* SearchBar  */}
    <SearchBar onQuery={handleSearch} placeholder="Busca al personaje que necesites:" />
  

    {/* Previous Search */}
    <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked}/>

    {/* Data List */}
    <DataList personajes={characters}/>
    <DataList personajes={character}/>
    <button onClick={handleGetCharacter}>Click get Data!</button>
    
    </>
  )
}
