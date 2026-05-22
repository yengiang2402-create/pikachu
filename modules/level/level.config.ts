import { LevelConfig } from "@/types/Level";

export const LEVELS: LevelConfig[] = [
  // Level 1 – Start big: 12×8, 96 tiles, 48 pairs, 48 animal types
  {
    level: 1,
    rows: 8,
    cols: 12,
    animalCount: 48,
    movement: "STATIC",
    time: 300,
    hint: 3,
  },

  // Level 2 – 12×8, tiles shift left
  {
    level: 2,
    rows: 8,
    cols: 12,
    animalCount: 48,
    movement: "LEFT",
    time: 280,
    hint: 3,
  },

  // Level 3 – 14×8 = 112 tiles, shift right
  {
    level: 3,
    rows: 8,
    cols: 14,
    animalCount: 56,
    movement: "RIGHT",
    time: 280,
    hint: 3,
  },

  // Level 4 – 14×8, tiles shift up
  {
    level: 4,
    rows: 8,
    cols: 14,
    animalCount: 56,
    movement: "UP",
    time: 280,
    hint: 3,
  },

  // Level 5 – 14×10 = 140 tiles, shift down
  {
    level: 5,
    rows: 10,
    cols: 14,
    animalCount: 70,
    movement: "DOWN",
    time: 280,
    hint: 3,
  },

  // Level 6 – 14×10, vertical split
  {
    level: 6,
    rows: 10,
    cols: 14,
    animalCount: 70,
    movement: "VERTICAL_SPLIT",
    time: 250,
    hint: 3,
  },

  // Level 7 – 16×10 = 160 tiles, horizontal split
  {
    level: 7,
    rows: 10,
    cols: 16,
    animalCount: 70,
    movement: "HORIZONTAL_SPLIT",
    time: 250,
    hint: 3,
  },

  // Level 8 – 16×10, collapse center
  {
    level: 8,
    rows: 10,
    cols: 16,
    animalCount: 70,
    movement: "COLLAPSE_CENTER",
    time: 250,
    hint: 3,
  },

  // Level 9 – 18×12 = 216 tiles, random movement – boss level
  {
    level: 9,
    rows: 12,
    cols: 18,
    animalCount: 70,
    movement: "RANDOM",
    time: 240,
    hint: 3,
  },
];