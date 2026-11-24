import { describe, it, expect, beforeEach } from "vitest";
import { demo } from "@/buildings/demo/building";
import { useNav } from "./store";

beforeEach(() => useNav.getState().init(demo));

describe("useNav", () => {
  it("ignores current room", () => {
    useNav.getState().goTo("living");
    expect(useNav.getState().target).toBeNull();
  });
  it("ignores unreachable room", () => {
    useNav.setState({ building: { ...demo, connections: [demo.connections[0]] } });
    useNav.getState().goTo("bedroom");
    expect(useNav.getState().target).toBeNull();
  });
  it("new goTo replaces target mid-move", () => {
    useNav.getState().goTo("kitchen");
    useNav.getState().goTo("bedroom");
    expect(useNav.getState().target).toBe("bedroom");
  });
  it("arrived sets room and clears target", () => {
    useNav.getState().goTo("kitchen");
    useNav.getState().arrived("kitchen");
    expect(useNav.getState().currentRoom).toBe("kitchen");
    expect(useNav.getState().target).toBeNull();
  });
  it("reset clears building so a remount re-inits from scratch", () => {
    useNav.getState().goTo("kitchen");
    useNav.getState().reset();
    expect(useNav.getState().building).toBeNull();
    expect(useNav.getState().target).toBeNull();
  });
});
