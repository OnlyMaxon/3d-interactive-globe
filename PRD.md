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
- **Functionality**: Renders a photorealistic 3D Earth with textures
- **Purpose**: Provides the core visual experience and sense of place
- **Trigger**: Loads automatically when the application starts
- **Progression**: Application loads → Globe appears in center → Textures load → Ready for interaction
- **Success criteria**: Globe renders at 60fps, textures are crisp, sphere geometry is smooth

### Mouse Rotation Control
- **Functionality**: Click and drag to rotate the globe in any direction
- **Purpose**: Allows exploration of different regions of Earth
- **Trigger**: User clicks and drags on the globe
- **Progression**: Mouse down → Drag movement → Globe rotates in drag direction → Mouse up → Momentum continues briefly
- **Success criteria**: Rotation feels natural, follows cursor smoothly, has slight momentum effect

### Zoom Control
- **Functionality**: Mouse wheel or pinch gestures to zoom in/out on the globe
- **Purpose**: Allows closer inspection of regions or full Earth view
- **Trigger**: User scrolls mouse wheel or uses pinch gesture
- **Progression**: Scroll event → Camera moves closer/farther → Zoom limits prevent going inside or too far
- **Success criteria**: Smooth zoom transitions, appropriate min/max limits, works with both scroll and gesture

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

## Edge Case Handling

- **Rapid zoom changes**: Implement smooth easing to prevent jarring camera jumps
- **Extreme drag speeds**: Cap rotation velocity to maintain visual clarity
- **Touch device support**: Detect and handle touch events for mobile/tablet users with pinch-to-zoom
- **WebGL unavailable**: Show friendly message if browser doesn't support WebGL
- **Slow devices**: Reduce texture quality or geometry detail if frame rate drops
- **Overlapping markers**: Markers may overlap at certain zoom levels; keep them small to minimize occlusion

## Design Direction

The design should feel sophisticated and educational, like a premium planetarium experience - clean, focused on the globe itself with minimal UI chrome, emphasizing the beauty of Earth while maintaining intuitive controls that fade into the background.

## Color Selection

Custom palette - A deep space aesthetic that makes the Earth stand out as the hero element, with vibrant accent colors for location markers.

- **Primary Color**: Deep Space Blue (oklch(0.15 0.05 250)) - Communicates depth and the vastness of space, used for background
- **Secondary Colors**: Subtle grays (oklch(0.3 0 0)) for UI elements when needed, maintaining focus on the globe
- **Accent Color**: Bright White (oklch(0.98 0 0)) for control hints and text, providing clear contrast
- **Marker Colors**: 
  - Cities: Warm Orange (#ffaa00) for major metropolitan areas
  - Landmarks: Hot Pink (#ff3366) for famous monuments and sites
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

Animations should emphasize fluid, physics-based motion that mimics real-world globe interaction - everything moves with subtle easing and momentum to create a tangible, satisfying feel.

- **Purposeful Meaning**: Smooth rotation and zoom convey precision and quality; momentum effects make interactions feel physical and responsive
- **Hierarchy of Movement**: Globe rotation is primary motion; zoom transitions are secondary; UI hints fade subtly in the background

## Component Selection

- **Components**: 
  - Card for control instructions overlay and legend (with backdrop blur for glassmorphic effect)
  - Button for reset view control
- **Customizations**: 
  - Canvas element for Three.js WebGL rendering (full viewport)
  - Custom control hints with fade-in/fade-out animations
  - Pulsing sphere markers with transparency for location indicators
  - Legend card showing marker types with color-coded dots
- **States**: 
  - Globe: interactive (responds to mouse), auto-rotating (gentle spin), loading (initial state)
  - Controls: visible (on hover), hidden (after 3 seconds of no movement)
  - Markers: pulsing animation loop, synchronized rotation with globe
- **Icon Selection**: 
  - ArrowsClockwise for reset view
  - Hand for drag hint
  - MagnifyingGlassPlus for zoom hint
  - MapPin for cities in legend
  - Buildings for landmarks in legend
- **Spacing**: Consistent 16px padding for control cards, 24px margins from viewport edges
- **Mobile**: 
  - Full-screen canvas maintained
  - Touch controls overlay with larger hit targets (56px minimum)
  - Pinch-to-zoom gesture support
  - Simplified instructions for touch devices
  - Legend remains visible but repositioned for mobile layout
