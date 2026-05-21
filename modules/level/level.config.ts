import { LevelConfig } from "@/types/Level";

export const LEVELS: LevelConfig[] = [

  // Level 1 – Start big: 12×8, 96 tiles, 48 pairs, 16 animal types
  {
    level: 1,
    rows: 8,
    cols: 12,
    animalCount: 16,
    movement: "STATIC",
    time: 240,
    hint: 5,
  },

  // Level 2 – 12×8, tiles shift left
  {
    level: 2,
    rows: 8,
    cols: 12,
    animalCount: 18,
    movement: "LEFT",
    time: 230,
    hint: 4,
  },

  // Level 3 – 14×8 = 112 tiles, shift right
  {
    level: 3,
    rows: 8,
    cols: 14,
    animalCount: 20,
    movement: "RIGHT",
    time: 220,
    hint: 4,
  },

  // Level 4 – 14×8, tiles shift up
  {
    level: 4,
    rows: 8,
    cols: 14,
    animalCount: 22,
    movement: "UP",
    time: 220,
    hint: 4,
  },

  // Level 5 – 14×10 = 140 tiles, shift down
  {
    level: 5,
    rows: 10,
    cols: 14,
    animalCount: 26,
    movement: "DOWN",
    time: 210,
    hint: 3,
  },

  // Level 6 – 14×10, vertical split
  {
    level: 6,
    rows: 10,
    cols: 14,
    animalCount: 28,
    movement: "VERTICAL_SPLIT",
    time: 200,
    hint: 3,
  },

  // Level 7 – 16×10 = 160 tiles, horizontal split
  {
    level: 7,
    rows: 10,
    cols: 16,
    animalCount: 32,
    movement: "HORIZONTAL_SPLIT",
    time: 200,
    hint: 3,
  },

  // Level 8 – 16×10, collapse center
  {
    level: 8,
    rows: 10,
    cols: 16,
    animalCount: 36,
    movement: "COLLAPSE_CENTER",
    time: 190,
    hint: 3,
  },

  // Level 9 – 18×12 = 216 tiles, random movement – boss level
  {
    level: 9,
    rows: 12,
    cols: 18,
    animalCount: 42,
    movement: "RANDOM",
    time: 180,
    hint: 3,
  },
];