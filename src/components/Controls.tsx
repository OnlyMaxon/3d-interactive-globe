import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowsClockwise, Hand, MagnifyingGlassPlus, MagnifyingGlassMinus, MapPin, Buildings, AirplaneTilt } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

interface ControlsProps {
  onReset: () => void
  onZoomIn: () => void
  onZoomOut: () => void
  isInteracting: boolean
}

export function Controls({ onReset, onZoomIn, onZoomOut, isInteracting }: ControlsProps) {
  const [showHints, setShowHints] = useState(true)
  const [hasInteracted, setHasInteracted] = useState(false)

  useEffect(() => {
    if (isInteracting && !hasInteracted) {
      setHasInteracted(true)
    }
  }, [isInteracting, hasInteracted])

  useEffect(() => {
    if (hasInteracted) {
      const timer = setTimeout(() => {
        setShowHints(false)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [hasInteracted])

  return (
    <>
      <div className="absolute top-6 left-6 z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-foreground text-3xl font-semibold tracking-tight">
            Interactive Globe
          </h1>
        </motion.div>
      </div>

      <div className="absolute top-6 right-6 z-10 flex gap-2">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-2"
        >
          <div className="flex flex-col gap-2">
            <Button
              onClick={onZoomIn}
              variant="secondary"
              size="icon"
              className="backdrop-blur-md bg-card/80 hover:bg-card border border-border"
            >
              <MagnifyingGlassPlus size={20} />
            </Button>
            <Button
              onClick={onZoomOut}
              variant="secondary"
              size="icon"
              className="backdrop-blur-md bg-card/80 hover:bg-card border border-border"
            >
              <MagnifyingGlassMinus size={20} />
            </Button>
          </div>
          <Button
            onClick={onReset}
            variant="secondary"
            size="sm"
            className="backdrop-blur-md bg-card/80 hover:bg-card border border-border h-full"
          >
            <ArrowsClockwise className="mr-2" />
            Reset View
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-6 right-6 z-10">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="backdrop-blur-md bg-card/80 border-border p-4">
            <div className="text-card-foreground text-sm font-medium mb-3">
              Location Markers
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ffaa00]"></div>
                <MapPin size={16} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Major Cities</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff3366]"></div>
                <Buildings size={16} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Famous Landmarks</span>
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-border/50">
                <AirplaneTilt size={16} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Flight Routes</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      <AnimatePresence>
        {showHints && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-6 left-6 right-6 z-10"
          >
            <Card className="backdrop-blur-md bg-card/80 border-border p-6">
              <div className="flex flex-col md:flex-row gap-6 text-card-foreground">
                <div className="flex items-start gap-3 flex-1">
                  <Hand className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-medium text-sm uppercase tracking-wide mb-1">
                      Drag to Rotate
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Click and drag to explore Earth
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 flex-1">
                  <MagnifyingGlassPlus className="text-primary flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-medium text-sm uppercase tracking-wide mb-1">
                      Zoom Controls
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Scroll or use zoom buttons
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
