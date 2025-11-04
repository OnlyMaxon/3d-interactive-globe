import { useState, useRef } from 'react'
import { Globe, GlobeRef } from '@/components/Globe'
import { Controls } from '@/components/Controls'

function App() {
  const [isInteracting, setIsInteracting] = useState(false)
  const globeRef = useRef<GlobeRef>(null)

  const handleReset = () => {
    globeRef.current?.resetView()
  }

  const handleZoomIn = () => {
    globeRef.current?.zoomIn()
  }

  const handleZoomOut = () => {
    globeRef.current?.zoomOut()
  }

  return (
    <div className="w-screen h-screen overflow-hidden bg-background relative">
      <Globe
        ref={globeRef}
        onInteractionStart={() => setIsInteracting(true)}
        onInteractionEnd={() => setIsInteracting(false)}
      />
      <Controls 
        onReset={handleReset} 
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        isInteracting={isInteracting} 
      />
    </div>
  )
}

export default App