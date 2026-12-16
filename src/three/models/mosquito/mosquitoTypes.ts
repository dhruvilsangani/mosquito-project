import type { RefObject } from "react";
import type { Group } from "three";

export type MosquitoRig = {
  root: RefObject<Group | null>;
  leftWing: RefObject<Group | null>;
  rightWing: RefObject<Group | null>;
  abdomen: RefObject<Group | null>;
  antennae: RefObject<Group | null>;
  legs: RefObject<Group | null>;
};

export type Point3 = readonly [x: number, y: number, z: number];
