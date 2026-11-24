import { create } from "zustand";
import type { Building } from "@/buildings/types";
import { findRoomPath } from "./path";

interface Nav {
  building: Building | null;
  currentRoom: string;
  target: string | null;
  init(b: Building): void;
  reset(): void;
  goTo(roomId: string): void;
  arrived(roomId: string): void;
}

export const useNav = create<Nav>((set, get) => ({
  building: null,
  currentRoom: "",
  target: null,
  init: (b) => set({ building: b, currentRoom: b.rooms[0].id, target: null }),
  reset: () => set({ building: null, currentRoom: "", target: null }),
  goTo: (roomId) => {
    const { building, currentRoom } = get();
    if (!building || roomId === currentRoom) return;
    if (!findRoomPath(building, currentRoom, roomId)) return;
    set({ target: roomId });
  },
  arrived: (roomId) => set({ currentRoom: roomId, target: null }),
}));
