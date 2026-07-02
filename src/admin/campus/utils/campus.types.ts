export type CampusResponseDTO = {
    id: number
    campusCode: string
    name: string
    address: string
    description: string
    latitude: number
    longitude: number
}

export type CampusRequestDTO = {
    campusCode: string
    name: string
    address: string
    description: string
    latitude: number
    longitude: number
}

export type CampusValues = {
    campusCode: string
    name: string
    address: string
    description: string
    latitude: string
    longitude: string
}

export type CampusErrors = {
    campusCode: string
    name: string
    address: string
    description: string
    latitude: string
    longitude: string
    error: string
}
