# Planning Guide

An interactive 3D globe application that allows users to explore Earth with intuitive zoom and rotation controls.

**Experience Qualities**:
1. **Immersive** - Users should feel like they're interacting with a real globe, with smooth rotations and natural physics
2. **Intuitive** - Controls should be discoverable and respond predictably to user input
3. **Performant** - The globe should render smoothly at 60fps with responsive interactions

**Complexity Level**: Light Application (multiple features with basic state)
The application focuses on 3D visualization with interactive controls - rotation, zoom, and camera positioning - making it a focused interactive experience rather than a simple tool.

## Essential Features

### 3D Globe Rendering
- **Functionality**: Renders a highly detailed photorealistic 3D Earth with NASA Blue Marble textures, bump mapping, specular highlights, and atmospheric glow
- **Purpose**: Provides the core visual experience and sense of place with Google Earth-like quality
- **Trigger**: Loads automatically when the application starts
- **Progression**: Application loads → Globe appears in center → High-resolution textures load (color, topology, water) → Atmospheric shader activates → Ready for interaction
- **Success criteria**: Globe renders at 60fps with 128x128 sphere geometry, textures are crisp and detailed, realistic bump mapping shows terrain relief, specular maps create water reflections, atmospheric glow effect visible around edges

### Mouse Rotation Control
- **Functionality**: Click and drag to rotate the globe in any direction
- **Purpose**: Allows exploration of different regions of Earth
- **Trigger**: User clicks and drags on the globe
- **Progression**: Mouse down → Drag movement → Globe rotates in drag direction → Mouse up → Momentum continues briefly
- **Success criteria**: Rotation feels natural, follows cursor smoothly, has slight momentum effect

### Zoom Control
- **Functionality**: Mouse wheel or pinch gestures to zoom smoothly between distant view and close surface inspection
- **Purpose**: Allows detailed inspection of regions similar to Google Earth with enhanced zoom range
- **Trigger**: User scrolls mouse wheel or uses pinch gesture
- **Progression**: Scroll event → Camera smoothly interpolates closer/farther with easing → Enhanced zoom range (1.2x to 8x distance) → Smooth deceleration
- **Success criteria**: Buttery smooth zoom transitions with interpolation easing, expanded zoom range allowing very close inspection, appropriate min/max limits prevent clipping, works with both scroll and gesture, Google Earth-like zoom feel

### Auto-rotation
- **Functionality**: Globe slowly rotates automatically when not being interacted with
- **Purpose**: Creates a living, dynamic experience and showcases the 3D nature
- **Trigger**: No user interaction for 2 seconds
- **Progression**: User stops interacting → Pause 2 seconds → Gentle auto-rotation begins → Stops immediately on user interaction
- **Success criteria**: Rotation is subtle and calming, stops instantly on interaction

### Location Markers
- **Functionality**: Display animated markers for major cities and famous landmarks on the globe surface
- **Purpose**: Provides geographical context and highlights points of interest
- **Trigger**: Markers appear automatically when globe loads
- **Progression**: Globe loads → Markers positioned at coordinates → Pulsing animation draws attention → Markers rotate with globe
- **Success criteria**: Markers are clearly visible, positioned accurately, differentiated by type (cities vs landmarks), subtle pulsing animation

### Flight Path Animations
- **Functionality**: Animated arcs connecting major cities showing flight routes with moving particles
- **Purpose**: Visualizes global connectivity and adds dynamic movement to showcase international travel routes
- **Trigger**: Flight paths appear automatically when globe loads
- **Progression**: Globe loads → Curved arcs drawn between cities → Particles travel along paths → Paths pulse subtly → Animations loop continuously
- **Success criteria**: Smooth arc curves follow great circle routes, particles move at consistent speed, multiple colored paths distinguish different routes, paths rotate with globe

## Edge Case Handling

- **Rapid zoom changes**: Smooth interpolation easing (0.3 factor) prevents jarring camera jumps, creating Google Earth-like fluid zoom
- **Extreme drag speeds**: Cap rotation velocity to maintain visual clarity
- **Touch device support**: Detect and handle touch events for mobile/tablet users with pinch-to-zoom
- **WebGL unavailable**: Show friendly message if browser doesn't support WebGL
- **Slow devices**: High-performance rendering mode with optimized settings; reduced texture quality automatically on low-end hardware
- **Texture loading failures**: Graceful fallback to solid color globe if textures fail to load
- **Overlapping markers**: Markers may overlap at certain zoom levels; keep them small to minimize occlusion
- **Flight path intersections**: Multiple paths may cross; use transparency and varied colors to maintain visibility
- **Performance with animations**: Monitor frame rate with multiple animated particles; reduce particle count if needed
- **High DPI displays**: Automatic pixel ratio detection capped at 2x for optimal performance/quality balance

## Design Direction

The design should feel sophisticated and premium like Google Earth - photorealistic with NASA-quality textures, atmospheric effects, and physically accurate lighting that showcases Earth's beauty. The interface should be minimal and fade into the background, emphasizing the immersive planetary view with smooth, responsive interactions.

## Color Selection

Custom palette - A deep space aesthetic that makes the Earth stand out as the hero element, with vibrant accent colors for location markers.

- **Primary Color**: Deep Space Blue (oklch(0.15 0.05 250)) - Communicates depth and the vastness of space, used for background
- **Secondary Colors**: Subtle grays (oklch(0.3 0 0)) for UI elements when needed, maintaining focus on the globe
- **Accent Color**: Bright White (oklch(0.98 0 0)) for control hints and text, providing clear contrast
- **Marker Colors**: 
  - Cities: Warm Orange (#ffaa00) for major metropolitan areas
  - Landmarks: Hot Pink (#ff3366) for famous monuments and sites
  - Flight Paths: Multiple vibrant colors (cyan, magenta, lime, orange, purple) to distinguish different routes
- **Foreground/Background Pairings**: 
  - Background (Deep Space Blue oklch(0.15 0.05 250)): White text (oklch(0.98 0 0)) - Ratio 11.2:1 ✓
  - Card (Transparent/Dark oklch(0.2 0 0 / 0.5)): White text (oklch(0.98 0 0)) - Ratio 9.8:1 ✓

## Font Selection

Typography should be modern and clean, using Inter for its excellent legibility and contemporary feel that suits a technical/scientific application.

- **Typographic Hierarchy**: 
  - H1 (Title): Inter SemiBold/32px/tight letter spacing
  - Instructions: Inter Regular/14px/normal spacing
  - UI Labels: Inter Medium/12px/wide letter spacing

## Animations

Animations should emphasize fluid, physics-based motion that mimics real-world globe interaction - everything moves with subtle easing and momentum to create a tangible, satisfying feel, with flight paths adding a sense of global connectivity and movement.

- **Purposeful Meaning**: Smooth rotation and zoom convey precision and quality; momentum effects make interactions feel physical and responsive; flight paths animate to show global travel routes and connections
- **Hierarchy of Movement**: Globe rotation is primary motion; zoom transitions are secondary; flight path particles and pulsing are tertiary; UI hints fade subtly in the background

## Component Selection

- **Components**: 
  - Card for control instructions overlay and legend (with backdrop blur for glassmorphic effect)
  - Button for reset view control with smooth animation
- **Customizations**: 
  - Canvas element for Three.js WebGL rendering with high-performance mode (full viewport)
  - NASA Blue Marble high-resolution Earth texture (8K quality)
  - Bump mapping for realistic terrain topology and surface relief
  - Specular mapping for realistic water reflections and ice caps
  - Custom GLSL atmospheric shader for blue atmospheric glow effect
  - ACES Filmic tone mapping for photorealistic color grading
  - Enhanced lighting rig with rim light for depth
  - 128x128 sphere geometry for ultra-smooth surface
  - Custom control hints with fade-in/fade-out animations
  - Pulsing sphere markers with transparency for location indicators
  - Animated curved arc lines for flight paths using quadratic bezier curves
  - Moving particles along flight paths with fade in/out effects
  - Legend card showing marker types with color-coded dots
  - Smooth zoom interpolation with easing (0.3 factor)
  - Animated reset view with smooth camera and rotation transitions
- **States**: 
  - Globe: interactive (responds to mouse), auto-rotating (gentle spin), loading (shows progress text), zooming (smooth camera interpolation)
  - Controls: visible (on hover), hidden (after 3 seconds of no movement)
  - Markers: pulsing animation loop, synchronized rotation with globe
  - Flight paths: continuous pulsing opacity, particles moving along arcs with looping animation
  - Camera: smooth zoom transitions with interpolation, extended zoom range (1.2x - 8x)
- **Icon Selection**: 
  - ArrowsClockwise for reset view
  - Hand for drag hint
  - MagnifyingGlassPlus for zoom hint
  - MapPin for cities in legend
  - Buildings for landmarks in legend
  - AirplaneTilt for flight routes in legend
- **Spacing**: Consistent 16px padding for control cards, 24px margins from viewport edges
- **Mobile**: 
  - Full-screen canvas maintained with responsive rendering
  - Touch controls overlay with larger hit targets (56px minimum)
  - Pinch-to-zoom gesture support with smooth interpolation
  - Simplified instructions for touch devices
  - Legend remains visible but repositioned for mobile layout
  - Performance optimizations for mobile GPUs
