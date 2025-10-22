export interface DataResponseCharacter {
    info:    Info;
    results: PersonData[];
}

export interface Info {
    count: number;
    pages: number;
    next:  string;
    prev:  null;
}

export interface PersonData {
    id:       number;
    name:     string;
    status:   Status;
    species:  Species;
    type:     string;
    gender:   Gender;
    origin:   Location;
    location: Location;
    image:    string;
    episode:  string[];
    url:      string;
    created:  Date;
}

export type Gender ="Female"| "Male"| "unknown";


export interface Location {
    name: string;
    url:  string;
}

export type Species = "Alien" | "Human";

export type Status = "Alive" | "Dead" | "unknown";
