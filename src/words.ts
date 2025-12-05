export type wordy = {
  word: string;
  category: string;
  hint: string;
}[];

export const words: wordy = [
  // FOOD
  { word: "apple", category: "food", hint: "A common red or green fruit" },
  { word: "banana", category: "food", hint: "A yellow curved fruit" },
  { word: "pizza", category: "food", hint: "Round meal with cheese" },
  { word: "hamburger", category: "food", hint: "Beef patty in bread" },
  { word: "pasta", category: "food", hint: "Italian noodles" },
  { word: "orange", category: "food", hint: "A citrus fruit" },
  { word: "chocolate", category: "food", hint: "Sweet brown treat" },
  {
    word: "strawberry",
    category: "food",
    hint: "Red fruit with seeds on the outside",
  },

  // ANIMALS
  { word: "tiger", category: "animals", hint: "Striped big cat" },
  { word: "elephant", category: "animals", hint: "Largest land animal" },
  { word: "penguin", category: "animals", hint: "A bird that can't fly" },
  { word: "kangaroo", category: "animals", hint: "Australian jumper" },
  { word: "dolphin", category: "animals", hint: "Smart ocean mammal" },
  { word: "giraffe", category: "animals", hint: "Tallest land animal" },

  // SPACE
  { word: "planet", category: "space", hint: "Earth is one" },
  { word: "galaxy", category: "space", hint: "A system of millions of stars" },
  { word: "rocket", category: "space", hint: "Used to reach space" },
  { word: "asteroid", category: "space", hint: "Rock floating in space" },
  { word: "nebula", category: "space", hint: "Cloud of gas in space" },
  { word: "satellite", category: "space", hint: "Orbits a planet" },

  // NATURE
  { word: "forest", category: "nature", hint: "A big area full of trees" },
  { word: "mountain", category: "nature", hint: "Very tall natural structure" },
  { word: "ocean", category: "nature", hint: "Covers most of Earth" },
  { word: "desert", category: "nature", hint: "Hot sandy area" },
  { word: "river", category: "nature", hint: "Flows into oceans" },
  { word: "volcano", category: "nature", hint: "Mountain that erupts lava" },

  // OBJECTS
  { word: "camera", category: "objects", hint: "Used to take pictures" },
  { word: "guitar", category: "objects", hint: "Six-string instrument" },
  { word: "laptop", category: "objects", hint: "Portable computer" },
  { word: "bottle", category: "objects", hint: "Used to hold water" },
  {
    word: "headphones",
    category: "objects",
    hint: "Used to listen to music privately",
  },
  { word: "microphone", category: "objects", hint: "Used to record audio" },
  { word: "flashlight", category: "objects", hint: "Portable light source" },

  // JOBS
  { word: "doctor", category: "jobs", hint: "Helps sick people" },
  { word: "teacher", category: "jobs", hint: "Works in a classroom" },
  { word: "engineer", category: "jobs", hint: "Builds or designs things" },
  { word: "pilot", category: "jobs", hint: "Flies aircrafts" },
  { word: "chef", category: "jobs", hint: "Cooks professionally" },
  { word: "artist", category: "jobs", hint: "Creates paintings or drawings" },

  // SPORTS
  {
    word: "football",
    category: "sports",
    hint: "Sport played with a round ball",
  },
  { word: "boxing", category: "sports", hint: "Combat sport with gloves" },
  { word: "basketball", category: "sports", hint: "Sport with a hoop" },
  { word: "tennis", category: "sports", hint: "Played with rackets" },
  { word: "swimming", category: "sports", hint: "Sport done in water" },

  // TECHNOLOGY
  { word: "internet", category: "technology", hint: "World Wide Web" },
  {
    word: "software",
    category: "technology",
    hint: "Programs that run computers",
  },
  {
    word: "robot",
    category: "technology",
    hint: "Machine that can automate tasks",
  },
  {
    word: "database",
    category: "technology",
    hint: "Stores large sets of data",
  },
  {
    word: "algorithm",
    category: "technology",
    hint: "Step-by-step instructions",
  },

  // PLACES
  { word: "airport", category: "places", hint: "Where planes take off" },
  { word: "school", category: "places", hint: "Where students study" },
  { word: "museum", category: "places", hint: "Has historical objects" },
  { word: "hospital", category: "places", hint: "Provides medical care" },
  { word: "library", category: "places", hint: "Has many books" },

  // FANTASY
  { word: "dragon", category: "fantasy", hint: "Fire-breathing creature" },
  { word: "wizard", category: "fantasy", hint: "Practices magic" },
  { word: "unicorn", category: "fantasy", hint: "Horse with a horn" },
  { word: "potion", category: "fantasy", hint: "Magical liquid" },

  // TRANSPORT
  { word: "bicycle", category: "transport", hint: "Two-wheeled vehicle" },
  { word: "airplane", category: "transport", hint: "Flies in the sky" },
  {
    word: "motorcycle",
    category: "transport",
    hint: "Two wheels, engine-powered",
  },
  { word: "submarine", category: "transport", hint: "Travels underwater" },
];
