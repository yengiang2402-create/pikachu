export const ANIMALS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
  13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
  25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
];

export interface AnimalInfo {
  char: string;
  name: string;
  bgColor: string;
  borderColor: string;
  shadowColor: string;
  ringColor: string;
}

// Vivid, saturated backgrounds – same animal = same distinctive color tile
export const ANIMAL_MAP: Record<number, AnimalInfo> = {
  1:  { char: "🐶", name: "Dog",         bgColor: "bg-red-500/50",      borderColor: "border-red-400/70",     shadowColor: "shadow-red-500/40",     ringColor: "focus:ring-red-400" },
  2:  { char: "🐱", name: "Cat",         bgColor: "bg-purple-500/50",   borderColor: "border-purple-400/70",  shadowColor: "shadow-purple-500/40",  ringColor: "focus:ring-purple-400" },
  3:  { char: "🐭", name: "Mouse",       bgColor: "bg-blue-500/50",     borderColor: "border-blue-400/70",    shadowColor: "shadow-blue-500/40",    ringColor: "focus:ring-blue-400" },
  4:  { char: "🐹", name: "Hamster",     bgColor: "bg-amber-500/50",    borderColor: "border-amber-400/70",   shadowColor: "shadow-amber-500/40",   ringColor: "focus:ring-amber-400" },
  5:  { char: "🐰", name: "Rabbit",      bgColor: "bg-pink-500/50",     borderColor: "border-pink-400/70",    shadowColor: "shadow-pink-500/40",    ringColor: "focus:ring-pink-400" },
  6:  { char: "🦊", name: "Fox",         bgColor: "bg-orange-500/50",   borderColor: "border-orange-400/70",  shadowColor: "shadow-orange-500/40",  ringColor: "focus:ring-orange-400" },
  7:  { char: "🐻", name: "Bear",        bgColor: "bg-yellow-700/50",   borderColor: "border-yellow-600/70",  shadowColor: "shadow-yellow-700/40",  ringColor: "focus:ring-yellow-600" },
  8:  { char: "🐼", name: "Panda",       bgColor: "bg-zinc-500/50",     borderColor: "border-zinc-400/70",    shadowColor: "shadow-zinc-500/40",    ringColor: "focus:ring-zinc-400" },
  9:  { char: "🐨", name: "Koala",       bgColor: "bg-slate-500/50",    borderColor: "border-slate-400/70",   shadowColor: "shadow-slate-500/40",   ringColor: "focus:ring-slate-400" },
  10: { char: "🐯", name: "Tiger",       bgColor: "bg-amber-600/50",    borderColor: "border-amber-500/70",   shadowColor: "shadow-amber-600/40",   ringColor: "focus:ring-amber-500" },
  11: { char: "🦁", name: "Lion",        bgColor: "bg-yellow-500/50",   borderColor: "border-yellow-400/70",  shadowColor: "shadow-yellow-500/40",  ringColor: "focus:ring-yellow-400" },
  12: { char: "🐮", name: "Cow",         bgColor: "bg-rose-600/50",     borderColor: "border-rose-500/70",    shadowColor: "shadow-rose-600/40",    ringColor: "focus:ring-rose-500" },
  13: { char: "🐷", name: "Pig",         bgColor: "bg-pink-400/50",     borderColor: "border-pink-300/70",    shadowColor: "shadow-pink-400/40",    ringColor: "focus:ring-pink-300" },
  14: { char: "🐸", name: "Frog",        bgColor: "bg-green-500/50",    borderColor: "border-green-400/70",   shadowColor: "shadow-green-500/40",   ringColor: "focus:ring-green-400" },
  15: { char: "🐵", name: "Monkey",      bgColor: "bg-amber-700/50",    borderColor: "border-amber-600/70",   shadowColor: "shadow-amber-700/40",   ringColor: "focus:ring-amber-600" },
  16: { char: "🐔", name: "Chicken",     bgColor: "bg-red-400/50",      borderColor: "border-red-300/70",     shadowColor: "shadow-red-400/40",     ringColor: "focus:ring-red-300" },
  17: { char: "🐧", name: "Penguin",     bgColor: "bg-sky-500/50",      borderColor: "border-sky-400/70",     shadowColor: "shadow-sky-500/40",     ringColor: "focus:ring-sky-400" },
  18: { char: "🐦", name: "Bird",        bgColor: "bg-teal-500/50",     borderColor: "border-teal-400/70",    shadowColor: "shadow-teal-500/40",    ringColor: "focus:ring-teal-400" },
  19: { char: "🐤", name: "Chick",       bgColor: "bg-yellow-400/50",   borderColor: "border-yellow-300/70",  shadowColor: "shadow-yellow-400/40",  ringColor: "focus:ring-yellow-300" },
  20: { char: "🦆", name: "Duck",        bgColor: "bg-emerald-600/50",  borderColor: "border-emerald-500/70", shadowColor: "shadow-emerald-600/40", ringColor: "focus:ring-emerald-500" },
  21: { char: "🦅", name: "Eagle",       bgColor: "bg-neutral-500/50",  borderColor: "border-neutral-400/70", shadowColor: "shadow-neutral-500/40", ringColor: "focus:ring-neutral-400" },
  22: { char: "🦉", name: "Owl",         bgColor: "bg-indigo-600/50",   borderColor: "border-indigo-500/70",  shadowColor: "shadow-indigo-600/40",  ringColor: "focus:ring-indigo-500" },
  23: { char: "🦇", name: "Bat",         bgColor: "bg-fuchsia-800/50",  borderColor: "border-fuchsia-600/70", shadowColor: "shadow-fuchsia-800/40", ringColor: "focus:ring-fuchsia-600" },
  24: { char: "🐺", name: "Wolf",        bgColor: "bg-stone-500/50",    borderColor: "border-stone-400/70",   shadowColor: "shadow-stone-500/40",   ringColor: "focus:ring-stone-400" },
  25: { char: "🐗", name: "Boar",        bgColor: "bg-orange-800/50",   borderColor: "border-orange-700/70",  shadowColor: "shadow-orange-800/40",  ringColor: "focus:ring-orange-700" },
  26: { char: "🐴", name: "Horse",       bgColor: "bg-amber-900/50",    borderColor: "border-amber-800/70",   shadowColor: "shadow-amber-900/40",   ringColor: "focus:ring-amber-800" },
  27: { char: "🦄", name: "Unicorn",     bgColor: "bg-fuchsia-400/50",  borderColor: "border-fuchsia-300/70", shadowColor: "shadow-fuchsia-400/40", ringColor: "focus:ring-fuchsia-300" },
  28: { char: "🐝", name: "Bee",         bgColor: "bg-yellow-300/50",   borderColor: "border-yellow-200/70",  shadowColor: "shadow-yellow-300/40",  ringColor: "focus:ring-yellow-200" },
  29: { char: "🐛", name: "Caterpillar", bgColor: "bg-lime-500/50",     borderColor: "border-lime-400/70",    shadowColor: "shadow-lime-500/40",    ringColor: "focus:ring-lime-400" },
  30: { char: "🦋", name: "Butterfly",   bgColor: "bg-cyan-400/50",     borderColor: "border-cyan-300/70",    shadowColor: "shadow-cyan-400/40",    ringColor: "focus:ring-cyan-300" },
  31: { char: "🐌", name: "Snail",       bgColor: "bg-amber-200/50",    borderColor: "border-amber-100/70",   shadowColor: "shadow-amber-200/40",   ringColor: "focus:ring-amber-100" },
  32: { char: "🐞", name: "Ladybug",     bgColor: "bg-red-600/50",      borderColor: "border-red-500/70",     shadowColor: "shadow-red-600/40",     ringColor: "focus:ring-red-500" },
  33: { char: "🐢", name: "Turtle",      bgColor: "bg-emerald-500/50",  borderColor: "border-emerald-400/70", shadowColor: "shadow-emerald-500/40", ringColor: "focus:ring-emerald-400" },
  34: { char: "🐍", name: "Snake",       bgColor: "bg-green-600/50",    borderColor: "border-green-500/70",   shadowColor: "shadow-green-600/40",   ringColor: "focus:ring-green-500" },
  35: { char: "🐙", name: "Octopus",     bgColor: "bg-rose-400/50",     borderColor: "border-rose-300/70",    shadowColor: "shadow-rose-400/40",    ringColor: "focus:ring-rose-300" },
  36: { char: "🐠", name: "Fish",        bgColor: "bg-cyan-500/50",     borderColor: "border-cyan-400/70",    shadowColor: "shadow-cyan-500/40",    ringColor: "focus:ring-cyan-400" },
};