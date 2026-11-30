# 3D Rooms Prototype - Design (approved)

## Intent
Test prototype of Street-View-style 3D building tour. Later becomes web app with building cards, many buildings, outside views through windows.

## Goals
- 3 connected rooms with doors, walkable by clicking door or minimap dot.
- Minimap top-left: small, ~15% opacity idle; grows/opaque on hover or click; clickable room dots; lines show connections; current room highlighted.
- Smooth camera move through door (ease to door A, through, to door B, fade hides room swap). Multi-room jump follows path through graph.
- Drag to look around.
- Data-driven: add building = add folder + data file.

## Non-goals
Prod polish, windows interaction (IDEA, noted for later), 360 photos, real outside view, building picker UI (later).

## Constraints / calls
- Next.js (App Router) + Tailwind + TypeScript.
- three.js via @react-three/fiber + drei; zustand for state.
- Procedural box rooms now; schema allows optional GLB `model` per room later.

## Approaches considered
1. Procedural boxes, GLB-ready schema (CHOSEN): fast, unblocked.
2. GLB-only: blocked on finding matching models.
3. 360 photos: weak interaction, no path to real 3D.

## Structure
```
src/buildings/<id>/building.ts   // data
src/buildings/registry.ts
src/app/building/[id]/page.tsx
```
Building { id, name, rooms[{id,name,model?,size,mapPos,spawn}], connections[{a:{room,doorPos},b:{room,doorPos}}] }

## Left to builder
Exact room sizes, colors, easing timing, look-controls details.
