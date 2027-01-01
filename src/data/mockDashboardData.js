export const mockDashboardData = {
  overview: [
    { label: "Entries", value: 128, icon: "book-open" },
    { label: "Characters", value: 4, icon: "users" },
    { label: "Campaigns", value: 2, icon: "map" },
    { label: "Favorites", value: 16, icon: "star" },
  ],

  categories: [
    { name: "Monsters", count: 32, icon: "skull" },
    { name: "Spells", count: 28, icon: "wand-sparkles" },
    { name: "Items", count: 24, icon: "gem" },
    { name: "Weapons", count: 18, icon: "swords" },
    { name: "Classes", count: 12, icon: "shield" },
    { name: "Locations", count: 14, icon: "map-pin" },
  ],

  recentEntries: [
    {
      id: 1,
      name: "Ancient Red Dragon",
      category: "Monster",
      description: "A mighty dragon with immense destructive power.",
      updated: "Today",
      icon: "flame",
    },
    {
      id: 2,
      name: "Fireball",
      category: "Spell",
      description: "A powerful explosion of magical fire.",
      updated: "Yesterday",
      icon: "wand-sparkles",
    },
    {
      id: 3,
      name: "Vorpal Sword",
      category: "Weapon",
      description: "A legendary blade with deadly precision.",
      updated: "2 days ago",
      icon: "swords",
    },
  ],

  favorites: [
    { id: 4, name: "Beholder", category: "Monster" },
    { id: 5, name: "Healing Potion", category: "Item" },
    { id: 6, name: "Misty Step", category: "Spell" },
  ],
};