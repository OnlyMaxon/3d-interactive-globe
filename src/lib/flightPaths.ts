import { Location, latLonToVector3 } from './locations'
import * as THREE from 'three'

export interface FlightPath {
  from: Location
  to: Location
  color: number
}

export const flightPaths: FlightPath[] = [
  { from: { name: 'New York', lat: 40.7128, lon: -74.0060, type: 'city' }, to: { name: 'London', lat: 51.5074, lon: -0.1278, type: 'city' }, color: 0x00aaff },
  { from: { name: 'London', lat: 51.5074, lon: -0.1278, type: 'city' }, to: { name: 'Tokyo', lat: 35.6762, lon: 139.6503, type: 'city' }, color: 0xff00aa },
  { from: { name: 'Tokyo', lat: 35.6762, lon: 139.6503, type: 'city' }, to: { name: 'Sydney', lat: -33.8688, lon: 151.2093, type: 'city' }, color: 0xaaff00 },
  { from: { name: 'Dubai', lat: 25.2048, lon: 55.2708, type: 'city' }, to: { name: 'Singapore', lat: 1.3521, lon: 103.8198, type: 'city' }, color: 0xff8800 },
  { from: { name: 'Singapore', lat: 1.3521, lon: 103.8198, type: 'city' }, to: { name: 'Hong Kong', lat: 22.3193, lon: 114.1694, type: 'city' }, color: 0x00ffaa },
  { from: { name: 'Paris', lat: 48.8566, lon: 2.3522, type: 'city' }, to: { name: 'Dubai', lat: 25.2048, lon: 55.2708, type: 'city' }, color: 0xaa00ff },
  { from: { name: 'Los Angeles', lat: 34.0522, lon: -118.2437, type: 'city' }, to: { name: 'Tokyo', lat: 35.6762, lon: 139.6503, type: 'city' }, color: 0xff0088 },
  { from: { name: 'São Paulo', lat: -23.5505, lon: -46.6333, type: 'city' }, to: { name: 'New York', lat: 40.7128, lon: -74.0060, type: 'city' }, color: 0x0088ff },
  { from: { name: 'Beijing', lat: 39.9042, lon: 116.4074, type: 'city' }, to: { name: 'Moscow', lat: 55.7558, lon: 37.6173, type: 'city' }, color: 0xffaa00 },
  { from: { name: 'Mumbai', lat: 19.0760, lon: 72.8777, type: 'city' }, to: { name: 'Dubai', lat: 25.2048, lon: 55.2708, type: 'city' }, color: 0x00aaff },
  { from: { name: 'Mexico City', lat: 19.4326, lon: -99.1332, type: 'city' }, to: { name: 'Los Angeles', lat: 34.0522, lon: -118.2437, type: 'city' }, color: 0xaa88ff },
  { from: { name: 'Seoul', lat: 37.5665, lon: 126.9780, type: 'city' }, to: { name: 'Beijing', lat: 39.9042, lon: 116.4074, type: 'city' }, color: 0xff8800 },
]

export function createArcCurve(fromLat: number, fromLon: number, toLat: number, toLon: number, radius: number, segments: number = 50): THREE.Vector3[] {
  const start = latLonToVector3(fromLat, fromLon, radius)
  const end = latLonToVector3(toLat, toLon, radius)
  
  const startVec = new THREE.Vector3(start.x, start.y, start.z)
  const endVec = new THREE.Vector3(end.x, end.y, end.z)
  
  const angle = startVec.angleTo(endVec)
  const arcHeight = Math.min(angle * 0.5, 0.4)
  
  const midPoint = new THREE.Vector3()
    .addVectors(startVec, endVec)
    .multiplyScalar(0.5)
  
  midPoint.normalize().multiplyScalar(radius + arcHeight)
  
  const curve = new THREE.QuadraticBezierCurve3(startVec, midPoint, endVec)
  
  return curve.getPoints(segments)
}

export function createFlightPathGeometry(points: THREE.Vector3[]): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry().setFromPoints(points)
  return geometry
}
