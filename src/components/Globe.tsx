import { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react'
import * as THREE from 'three'
import { majorLocations, latLonToVector3 } from '@/lib/locations'
import { flightPaths, createArcCurve, createFlightPathGeometry } from '@/lib/flightPaths'

interface GlobeProps {
  onInteractionStart?: () => void
  onInteractionEnd?: () => void
}

export interface GlobeRef {
  resetView: () => void
  zoomIn: () => void
  zoomOut: () => void
}

export const Globe = forwardRef<GlobeRef, GlobeProps>(({ onInteractionStart = () => {}, onInteractionEnd = () => {} }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const globeRef = useRef<THREE.Mesh | null>(null)
  const markersGroupRef = useRef<THREE.Group | null>(null)
  const flightPathsGroupRef = useRef<THREE.Group | null>(null)
  const animationFrameRef = useRef<number | undefined>(undefined)
  
  const isDraggingRef = useRef(false)
  const previousMousePositionRef = useRef({ x: 0, y: 0 })
  const rotationVelocityRef = useRef({ x: 0, y: 0 })
  const autoRotateRef = useRef(true)
  const lastInteractionRef = useRef(Date.now())

  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 2.5
    cameraRef.current = camera

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance'
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2)
    directionalLight.position.set(5, 3, 5)
    scene.add(directionalLight)

    const rimLight = new THREE.DirectionalLight(0x4488ff, 0.3)
    rimLight.position.set(-5, 0, -5)
    scene.add(rimLight)

    const geometry = new THREE.SphereGeometry(1, 256, 256)
    
    const markersGroup = new THREE.Group()
    markersGroupRef.current = markersGroup
    scene.add(markersGroup)
    
    const flightPathsGroup = new THREE.Group()
    flightPathsGroupRef.current = flightPathsGroup
    scene.add(flightPathsGroup)

    const createMarkers = () => {
      majorLocations.forEach((location) => {
        const { x, y, z } = latLonToVector3(location.lat, location.lon, 1.01)
        
        const markerGeometry = new THREE.SphereGeometry(0.012, 16, 16)
        const markerMaterial = new THREE.MeshBasicMaterial({
          color: location.type === 'city' ? 0xffaa00 : 0xff3366,
          transparent: true,
          opacity: 0.9,
        })
        const marker = new THREE.Mesh(markerGeometry, markerMaterial)
        marker.position.set(x, y, z)
        
        const pulseGeometry = new THREE.SphereGeometry(0.02, 16, 16)
        const pulseMaterial = new THREE.MeshBasicMaterial({
          color: location.type === 'city' ? 0xffaa00 : 0xff3366,
          transparent: true,
          opacity: 0.3,
        })
        const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial)
        pulse.position.set(x, y, z)
        
        marker.userData = { location, isPulse: false }
        pulse.userData = { location, isPulse: true, scale: 1 }
        
        markersGroup.add(marker)
        markersGroup.add(pulse)
      })
    }

    const createFlightPaths = () => {
      flightPaths.forEach((path, index) => {
        const points = createArcCurve(
          path.from.lat,
          path.from.lon,
          path.to.lat,
          path.to.lon,
          1.02,
          64
        )
        
        const geometry = createFlightPathGeometry(points)
        
        const material = new THREE.LineBasicMaterial({
          color: path.color,
          transparent: true,
          opacity: 0.6,
          linewidth: 2,
        })
        
        const line = new THREE.Line(geometry, material)
        line.userData = {
          pathIndex: index,
          animationProgress: Math.random(),
          points: points,
          isFlightPath: true
        }
        
        flightPathsGroup.add(line)
        
        const particleGeometry = new THREE.SphereGeometry(0.008, 8, 8)
        const particleMaterial = new THREE.MeshBasicMaterial({
          color: path.color,
          transparent: true,
          opacity: 0.9,
        })
        const particle = new THREE.Mesh(particleGeometry, particleMaterial)
        particle.userData = {
          pathIndex: index,
          points: points,
          animationProgress: Math.random(),
          isParticle: true
        }
        flightPathsGroup.add(particle)
      })
    }

    const textureLoader = new THREE.TextureLoader()
    
    Promise.all([
      new Promise<THREE.Texture>((resolve, reject) => {
        textureLoader.load(
          'https://unpkg.com/three-globe@2.31.1/example/img/earth-blue-marble.jpg',
          (texture) => {
            texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
            texture.minFilter = THREE.LinearMipmapLinearFilter
            texture.magFilter = THREE.LinearFilter
            texture.generateMipmaps = true
            resolve(texture)
          },
          undefined,
          reject
        )
      }),
      new Promise<THREE.Texture>((resolve) => {
        textureLoader.load(
          'https://unpkg.com/three-globe@2.31.1/example/img/earth-topology.png',
          (texture) => {
            texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
            texture.minFilter = THREE.LinearMipmapLinearFilter
            texture.magFilter = THREE.LinearFilter
            resolve(texture)
          },
          undefined,
          () => resolve(null as any)
        )
      }),
      new Promise<THREE.Texture>((resolve) => {
        textureLoader.load(
          'https://unpkg.com/three-globe@2.31.1/example/img/earth-water.png',
          (texture) => {
            texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
            texture.minFilter = THREE.LinearMipmapLinearFilter
            texture.magFilter = THREE.LinearFilter
            resolve(texture)
          },
          undefined,
          () => resolve(null as any)
        )
      }),
      new Promise<THREE.Texture>((resolve) => {
        textureLoader.load(
          'https://unpkg.com/three-globe@2.31.1/example/img/earth-night.jpg',
          (texture) => {
            texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
            texture.minFilter = THREE.LinearMipmapLinearFilter
            texture.magFilter = THREE.LinearFilter
            resolve(texture)
          },
          undefined,
          () => resolve(null as any)
        )
      })
    ]).then(([colorTexture, bumpTexture, specularTexture, nightTexture]) => {
      const material = new THREE.MeshPhongMaterial({
        map: colorTexture,
        bumpMap: bumpTexture || undefined,
        bumpScale: 0.05,
        specularMap: specularTexture || undefined,
        specular: new THREE.Color(0x666666),
        shininess: 25,
        emissiveMap: nightTexture || undefined,
        emissive: new THREE.Color(0xffcc88),
        emissiveIntensity: 0.2,
      })
      
      const globe = new THREE.Mesh(geometry, material)
      globeRef.current = globe
      scene.add(globe)
      
      const atmosphereGeometry = new THREE.SphereGeometry(1.015, 256, 256)
      const atmosphereMaterial = new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.BackSide,
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
            gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity;
          }
        `
      })
      const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial)
      globe.add(atmosphere)
      
      createMarkers()
      createFlightPaths()
      setIsLoading(false)
    }).catch(() => {
      const material = new THREE.MeshPhongMaterial({
        color: 0x2233ff,
        shininess: 10,
      })
      const globe = new THREE.Mesh(geometry, material)
      globeRef.current = globe
      scene.add(globe)
      createMarkers()
      createFlightPaths()
      setIsLoading(false)
    })

    const handleMouseDown = (event: MouseEvent) => {
      isDraggingRef.current = true
      autoRotateRef.current = false
      lastInteractionRef.current = Date.now()
      previousMousePositionRef.current = {
        x: event.clientX,
        y: event.clientY,
      }
      onInteractionStart?.()
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (!isDraggingRef.current || !globeRef.current) return

      const deltaX = event.clientX - previousMousePositionRef.current.x
      const deltaY = event.clientY - previousMousePositionRef.current.y

      rotationVelocityRef.current = {
        x: deltaY * 0.005,
        y: deltaX * 0.005,
      }

      globeRef.current.rotation.y += rotationVelocityRef.current.y
      globeRef.current.rotation.x += rotationVelocityRef.current.x

      globeRef.current.rotation.x = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, globeRef.current.rotation.x)
      )

      previousMousePositionRef.current = {
        x: event.clientX,
        y: event.clientY,
      }
    }

    const handleMouseUp = () => {
      isDraggingRef.current = false
      onInteractionEnd?.()
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      if (!cameraRef.current) return

      autoRotateRef.current = false
      lastInteractionRef.current = Date.now()

      const delta = event.deltaY * 0.001
      const newZ = cameraRef.current.position.z + delta
      
      cameraRef.current.position.z = Math.max(1.1, Math.min(10, newZ))
      
      onInteractionStart?.()
      setTimeout(() => onInteractionEnd?.(), 100)
    }

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 1) {
        isDraggingRef.current = true
        autoRotateRef.current = false
        lastInteractionRef.current = Date.now()
        previousMousePositionRef.current = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
        }
        onInteractionStart?.()
      }
    }

    const handleTouchMove = (event: TouchEvent) => {
      event.preventDefault()
      
      if (event.touches.length === 1 && isDraggingRef.current && globeRef.current) {
        const deltaX = event.touches[0].clientX - previousMousePositionRef.current.x
        const deltaY = event.touches[0].clientY - previousMousePositionRef.current.y

        rotationVelocityRef.current = {
          x: deltaY * 0.005,
          y: deltaX * 0.005,
        }

        globeRef.current.rotation.y += rotationVelocityRef.current.y
        globeRef.current.rotation.x += rotationVelocityRef.current.x

        globeRef.current.rotation.x = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, globeRef.current.rotation.x)
        )

        previousMousePositionRef.current = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
        }
      }
    }

    const handleTouchEnd = () => {
      isDraggingRef.current = false
      onInteractionEnd?.()
    }

    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current) return

      cameraRef.current.aspect = window.innerWidth / window.innerHeight
      cameraRef.current.updateProjectionMatrix()
      rendererRef.current.setSize(window.innerWidth, window.innerHeight)
    }

    renderer.domElement.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    renderer.domElement.addEventListener('wheel', handleWheel, { passive: false })
    renderer.domElement.addEventListener('touchstart', handleTouchStart, { passive: false })
    renderer.domElement.addEventListener('touchmove', handleTouchMove, { passive: false })
    renderer.domElement.addEventListener('touchend', handleTouchEnd)
    window.addEventListener('resize', handleResize)

    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate)

      if (globeRef.current) {
        if (!isDraggingRef.current) {
          rotationVelocityRef.current.x *= 0.95
          rotationVelocityRef.current.y *= 0.95

          globeRef.current.rotation.x += rotationVelocityRef.current.x
          globeRef.current.rotation.y += rotationVelocityRef.current.y

          const timeSinceInteraction = Date.now() - lastInteractionRef.current
          if (timeSinceInteraction > 2000) {
            autoRotateRef.current = true
          }

          if (autoRotateRef.current) {
            globeRef.current.rotation.y += 0.001
          }
        }

        if (markersGroupRef.current) {
          markersGroupRef.current.rotation.copy(globeRef.current.rotation)
          
          markersGroupRef.current.children.forEach((child) => {
            if (child.userData.isPulse) {
              const mesh = child as THREE.Mesh
              const material = mesh.material as THREE.MeshBasicMaterial
              
              child.userData.scale = child.userData.scale || 1
              child.userData.scale += 0.02
              
              if (child.userData.scale > 2) {
                child.userData.scale = 1
              }
              
              const scale = child.userData.scale
              mesh.scale.set(scale, scale, scale)
              material.opacity = 0.3 * (2 - scale)
            }
          })
        }

        if (flightPathsGroupRef.current) {
          flightPathsGroupRef.current.rotation.copy(globeRef.current.rotation)
          
          flightPathsGroupRef.current.children.forEach((child) => {
            if (child.userData.isParticle && child.userData.points) {
              const mesh = child as THREE.Mesh
              const points = child.userData.points as THREE.Vector3[]
              
              child.userData.animationProgress = child.userData.animationProgress || 0
              child.userData.animationProgress += 0.003
              
              if (child.userData.animationProgress > 1) {
                child.userData.animationProgress = 0
              }
              
              const progress = child.userData.animationProgress
              const index = Math.floor(progress * (points.length - 1))
              const nextIndex = Math.min(index + 1, points.length - 1)
              const localProgress = (progress * (points.length - 1)) - index
              
              const currentPoint = points[index]
              const nextPoint = points[nextIndex]
              
              mesh.position.lerpVectors(currentPoint, nextPoint, localProgress)
              
              const material = mesh.material as THREE.MeshBasicMaterial
              const fadeIn = Math.min(progress * 4, 1)
              const fadeOut = Math.min((1 - progress) * 4, 1)
              material.opacity = Math.min(fadeIn, fadeOut) * 0.9
            } else if (child.userData.isFlightPath) {
              const line = child as THREE.Line
              const material = line.material as THREE.LineBasicMaterial
              
              child.userData.animationProgress = child.userData.animationProgress || 0
              child.userData.animationProgress += 0.001
              
              if (child.userData.animationProgress > 2) {
                child.userData.animationProgress = 0
              }
              
              const pulse = Math.sin(child.userData.animationProgress * Math.PI * 2) * 0.5 + 0.5
              material.opacity = 0.3 + pulse * 0.3
            }
          })
        }
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current)
      }
    }

    animate()

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      renderer.domElement.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      renderer.domElement.removeEventListener('wheel', handleWheel)
      renderer.domElement.removeEventListener('touchstart', handleTouchStart)
      renderer.domElement.removeEventListener('touchmove', handleTouchMove)
      renderer.domElement.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('resize', handleResize)
      
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [onInteractionStart, onInteractionEnd])

  const resetView = () => {
    if (cameraRef.current) {
      const animate = () => {
        const current = cameraRef.current!.position.z
        const target = 2.5
        const diff = target - current
        
        if (Math.abs(diff) > 0.01) {
          cameraRef.current!.position.z += diff * 0.1
          requestAnimationFrame(animate)
        } else {
          cameraRef.current!.position.z = target
        }
      }
      animate()
    }
    if (globeRef.current) {
      const animateRotation = () => {
        const xDiff = 0 - globeRef.current!.rotation.x
        const yDiff = 0 - globeRef.current!.rotation.y
        
        if (Math.abs(xDiff) > 0.01 || Math.abs(yDiff) > 0.01) {
          globeRef.current!.rotation.x += xDiff * 0.1
          globeRef.current!.rotation.y += yDiff * 0.1
          requestAnimationFrame(animateRotation)
        } else {
          globeRef.current!.rotation.x = 0
          globeRef.current!.rotation.y = 0
        }
      }
      animateRotation()
    }
    rotationVelocityRef.current = { x: 0, y: 0 }
    autoRotateRef.current = true
    lastInteractionRef.current = Date.now() - 3000
  }

  const zoomIn = () => {
    if (!cameraRef.current) return
    autoRotateRef.current = false
    lastInteractionRef.current = Date.now()
    
    const animate = () => {
      const current = cameraRef.current!.position.z
      const target = Math.max(1.1, current - 0.5)
      const diff = target - current
      
      if (Math.abs(diff) > 0.01) {
        cameraRef.current!.position.z += diff * 0.15
        requestAnimationFrame(animate)
      } else {
        cameraRef.current!.position.z = target
      }
    }
    animate()
  }

  const zoomOut = () => {
    if (!cameraRef.current) return
    autoRotateRef.current = false
    lastInteractionRef.current = Date.now()
    
    const animate = () => {
      const current = cameraRef.current!.position.z
      const target = Math.min(10, current + 0.5)
      const diff = target - current
      
      if (Math.abs(diff) > 0.01) {
        cameraRef.current!.position.z += diff * 0.15
        requestAnimationFrame(animate)
      } else {
        cameraRef.current!.position.z = target
      }
    }
    animate()
  }

  useImperativeHandle(ref, () => ({
    resetView,
    zoomIn,
    zoomOut
  }))

  return (
    <div ref={containerRef} className="w-full h-full">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-foreground text-lg">Loading Earth...</div>
        </div>
      )}
    </div>
  )
})

Globe.displayName = 'Globe'
