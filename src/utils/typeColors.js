export const typeColors = {
  normal: {
    border: "border-gray-400",
    bg: "bg-gray-400",
    softBg: "bg-gray-100",
    text: "text-gray-900",
  },
  fire: {
    border: "border-orange-500",
    bg: "bg-orange-500",
    softBg: "bg-orange-50",
    text: "text-white",
  },
  water: {
    border: "border-blue-500",
    bg: "bg-blue-500",
    softBg: "bg-blue-50",
    text: "text-white",
  },
  electric: {
    border: "border-yellow-400",
    bg: "bg-yellow-400",
    softBg: "bg-yellow-50",
    text: "text-black",
  },
  grass: {
    border: "border-green-500",
    bg: "bg-green-500",
    softBg: "bg-green-50",
    text: "text-white",
  },
  ice: {
    border: "border-cyan-300",
    bg: "bg-cyan-300",
    softBg: "bg-cyan-50",
    text: "text-black",
  },
  fighting: {
    border: "border-red-700",
    bg: "bg-red-700",
    softBg: "bg-red-50",
    text: "text-white",
  },
  poison: {
    border: "border-purple-500",
    bg: "bg-purple-500",
    softBg: "bg-purple-50",
    text: "text-white",
  },
  ground: {
    border: "border-yellow-600",
    bg: "bg-yellow-600",
    softBg: "bg-yellow-50",
    text: "text-white",
  },
  flying: {
    border: "border-indigo-400",
    bg: "bg-indigo-400",
    softBg: "bg-indigo-50",
    text: "text-white",
  },
  psychic: {
    border: "border-pink-500",
    bg: "bg-pink-500",
    softBg: "bg-pink-50",
    text: "text-white",
  },
  bug: {
    border: "border-lime-500",
    bg: "bg-lime-500",
    softBg: "bg-lime-50",
    text: "text-black",
  },
  rock: {
    border: "border-stone-500",
    bg: "bg-stone-500",
    softBg: "bg-stone-100",
    text: "text-white",
  },
  ghost: {
    border: "border-violet-800",
    bg: "bg-violet-800",
    softBg: "bg-violet-100",
    text: "text-white",
  },
  dragon: {
    border: "border-indigo-700",
    bg: "bg-indigo-700",
    softBg: "bg-indigo-100",
    text: "text-white",
  },
  steel: {
    border: "border-slate-400",
    bg: "bg-slate-400",
    softBg: "bg-slate-100",
    text: "text-black",
  },
  fairy: {
    border: "border-pink-300",
    bg: "bg-pink-300",
    softBg: "bg-pink-50",
    text: "text-black",
  },
  dark: {
    border: "border-gray-800",
    bg: "bg-gray-800",
    softBg: "bg-gray-200",
    text: "text-white",
  },
};

export const getTypeStyles = (type) => {
  return typeColors[type] || typeColors.normal;
};
