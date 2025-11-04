export interface Location {
  name: string
  lat: number
  lon: number
  type: 'city' | 'landmark'
}

export const majorLocations: Location[] = [
  { name: 'New York', lat: 40.7128, lon: -74.0060, type: 'city' },
  { name: 'London', lat: 51.5074, lon: -0.1278, type: 'city' },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503, type: 'city' },
  { name: 'Paris', lat: 48.8566, lon: 2.3522, type: 'city' },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, type: 'city' },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708, type: 'city' },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198, type: 'city' },
  { name: 'Hong Kong', lat: 22.3193, lon: 114.1694, type: 'city' },
  { name: 'Mumbai', lat: 19.0760, lon: 72.8777, type: 'city' },
  { name: 'São Paulo', lat: -23.5505, lon: -46.6333, type: 'city' },
  { name: 'Moscow', lat: 55.7558, lon: 37.6173, type: 'city' },
  { name: 'Los Angeles', lat: 34.0522, lon: -118.2437, type: 'city' },
  { name: 'Berlin', lat: 52.5200, lon: 13.4050, type: 'city' },
  { name: 'Cairo', lat: 30.0444, lon: 31.2357, type: 'city' },
  { name: 'Beijing', lat: 39.9042, lon: 116.4074, type: 'city' },
  { name: 'Seoul', lat: 37.5665, lon: 126.9780, type: 'city' },
  { name: 'Mexico City', lat: 19.4326, lon: -99.1332, type: 'city' },
  { name: 'Toronto', lat: 43.6532, lon: -79.3832, type: 'city' },
  { name: 'Rome', lat: 41.9028, lon: 12.4964, type: 'city' },
  { name: 'Istanbul', lat: 41.0082, lon: 28.9784, type: 'city' },
  
  { name: 'Eiffel Tower', lat: 48.8584, lon: 2.2945, type: 'landmark' },
  { name: 'Statue of Liberty', lat: 40.6892, lon: -74.0445, type: 'landmark' },
  { name: 'Great Wall', lat: 40.4319, lon: 116.5704, type: 'landmark' },
  { name: 'Taj Mahal', lat: 27.1751, lon: 78.0421, type: 'landmark' },
  { name: 'Pyramids of Giza', lat: 29.9792, lon: 31.1342, type: 'landmark' },
  { name: 'Colosseum', lat: 41.8902, lon: 12.4922, type: 'landmark' },
  { name: 'Christ the Redeemer', lat: -22.9519, lon: -43.2105, type: 'landmark' },
  { name: 'Machu Picchu', lat: -13.1631, lon: -72.5450, type: 'landmark' },
  { name: 'Stonehenge', lat: 51.1789, lon: -1.8262, type: 'landmark' },
  { name: 'Sydney Opera House', lat: -33.8568, lon: 151.2153, type: 'landmark' },
]

export function latLonToVector3(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)

  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)

  return { x, y, z }
}
