
const brainrots = [
  {
    name: "Strawberry Elephant",
    value: 125000,
    rarity: "OG",
    demand: "Mega High 🔥🔥",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: false
    }
  },
  {
    name: "Meowl",
    value: 70000,
    rarity: "OG",
    demand: "Super High 🔥🔥",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: false
    }
  },
  {
    name: "Skibidi Toilet",
    value: 65000,
    rarity: "OG",
    demand: "Super High 🔥🔥",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: false
    }
  },

  // شخصيات أقل (اختياري تبقيهم)
  {
    name: "Dragon",
    value: 25000,
    rarity: "High secret",
    demand: "Super High 🔥",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: false
    }
  },
  {
    name: "Cerburs (New)",
    value: 8000,
    rarity: "High secret",
    demand: "Very High 🔥🔥",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Dragon Gingerini",
    value: 16000,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Headless Horseman",
    value: 13000,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Capitano Moby",
    value: 7900,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Cooki and Milki",
    value: 7950,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Burguro and Fryuro",
    value: 8050,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Reinito Sleighito",
    value: 7700,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "La Secret Combinasion",
    value: 7200,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Fragrama and Chocrama",
    value: 7700,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "La Casa Boo",
    value: 7500,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Spooky and Pumpky",
    value: 7350,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Ginger Gerat",
    value: 7000,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Spaghettis",
    value: 6850,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Festive 67",
    value: 6700,
    rarity: "Limited",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Spaghetti Tualetti",
    value: 6500,
    rarity: "Lucky block",
    demand: "High 🔥",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Garama and Madundung",
    value: 6000,
    rarity: "High secret",
    demand: "High 🔥",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Lavadorito Spinito",
    value: 5500,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Jolly Jolly Sahur",
    value: 5500,
    rarity: "Santa shop",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Ketchuru and Musturu",
    value: 5750,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Swaggy Bros",
    value: 5650,
    rarity: "Limited",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "La Supreme Combinasion",
    value: 6000,
    rarity: "Old Fuse",
    demand: "High",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: false
    }
  },
  {
    name: "Orcaledon",
    value: 5500,
    rarity: "Fishing",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Tictac Sahur",
    value: 5250,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Ketupat Kepat",
    value: 5150,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "La Taco Combinasion",
    value: 5000,
    rarity: "Limited",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Tang Tang Keletang",
    value: 5050,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Tacoritas",
    value: 5000,
    rarity: "Limited",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Eviledon",
    value: 4400,
    rarity: "Witch Fuse",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Los Primos",
    value: 4400,
    rarity: "Craft & Fishing",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "W OR L",
    value: 4250,
    rarity: "LIMITED",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "La Jolly Grande",
    value: 4250,
    rarity: "LIMITED",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Esok Sekolah",
    value: 3000,
    rarity: "Lucky block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Los Puggies",
    value: 3250,
    rarity: "Brainrot trader",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Tralaledon",
    value: 3300,
    rarity: "Fishing",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Gobblino Uniciclino",
    value: 3000,
    rarity: "event spawn",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Tuff Toucan",
    value: 2950,
    rarity: "Limited",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Mieteteira Bicicleteira",
    value: 2800,
    rarity: "Witch Fuse",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Money Money Reindeer",
    value: 3000,
    rarity: "Event Spawn",
    demand: "Good",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Chipso and Queso",
    value: 2950,
    rarity: "Limited",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Chillin Chili",
    value: 2800,
    rarity: "Limited",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "La Spooky Grande",
    value: 3500,
    rarity: "Limited",
    demand: "High",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Bros",
    value: 2650,
    rarity: "Craft Machine",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "La Extinct Grande",
    value: 3550,
    rarity: "Limited",
    demand: "High",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Candies",
    value: 2300,
    rarity: "Santa Fuse Machine",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Celularcini Viciosini",
    value: 2800,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los 67",
    value: 2250,
    rarity: "Los lucky block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Mobilis",
    value: 2000,
    rarity: "Witch Fuse",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Money Money Puggy",
    value: 2650,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Jolly Combinasionas",
    value: 2450,
    rarity: "Festival Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Spooky Combinasionas",
    value: 2500,
    rarity: "Spooky Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Hotspositos",
    value: 3500,
    rarity: "Old Fuse machine",
    demand: "High",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Planitos",
    value: 2350,
    rarity: "Brainrot trader",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Las Sis",
    value: 3000,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Tacorita Bicicleta",
    value: 3200,
    rarity: "old Limeted",
    demand: "High",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Fishino Clownino",
    value: 2150,
    rarity: "Fishing",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Combinasionas",
    value: 2500,
    rarity: "Los Lucky Block",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Nuclearo Dinossauro",
    value: 2800,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Chimnino",
    value: 1900,
    rarity: "Festival Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Swag Soda",
    value: 2000,
    rarity: "Brainrot Trader",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Mariachi Corazoni",
    value: 2500,
    rarity: "Mexico Event",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "La Grande Combinasion",
    value: 2750,
    rarity: "Admin Lucky Block",
    demand: "High",
    trade: {
      overpaid: true,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los 25",
    value: 1500,
    rarity: "Festival Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Burritos",
    value: 1250,
    rarity: "Los taco Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Donkeyturbo Express",
    value: 1500,
    rarity: "North Pole Event",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Donkeyturbo Express",
    value: 1500,
    rarity: "North Pole Event",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "67",
    value: 1767,
    rarity: "Admin Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Chicleteiras",
    value: 1800,
    rarity: "Ritual",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Guest 666",
    value: 1750,
    rarity: "Ritual",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Noo my Present",
    value: 1200,
    rarity: "North Pole Event",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Rang Ring Bus",
    value: 1200,
    rarity: "Indonesia Event",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Nooo My Hotspotsitos",
    value: 1000,
    rarity: "Taco Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Noo my Candy",
    value: 800,
    rarity: "North Pole Event",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Los Quesadillas",
    value: 950,
    rarity: "Los taco Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Chicleteirina Bicicleteirina",
    value: 1200,
    rarity: "Secret",
    demand: "High",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Burrito Bandito",
    value: 750,
    rarity: "Taco Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Quesadillo Vampiro",
    value: 1000,
    rarity: "Limited",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Chicleteira Bicicleteira",
    value: 500,
    rarity: "Secret",
    demand: "Not bad",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Brunito Marsito",
    value: 150,
    rarity: "Event",
    demand: "No demand",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "Ho Ho Ho Sahur",
    value: 300,
    rarity: "Santa Fuse",
    demand: "Not bad",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Naughty Naughty",
    value: 250,
    rarity: "North Pole Event",
    demand: "Not bad",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Bunito Bunito Spinito",
    value: 250,
    rarity: "New Year Event",
    demand: "Not bad",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Pot Pumpkin",
    value: 250,
    rarity: "Spooky Lucky Block",
    demand: "Not bad",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Quesadilla Crocodila",
    value: 350,
    rarity: "Taco Lucky Block",
    demand: "Not bad",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Horegini Boom",
    value: 450,
    rarity: "Secret",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Santa Hotspot",
    value: 400,
    rarity: "Festival Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Santa Hotspot",
    value: 400,
    rarity: "Festival Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "25",
    value: 150,
    rarity: "Calender Reward",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Pirulitoita Bicicleteira",
    value: 250,
    rarity: "Brainrot Trader",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Pot Hotspot",
    value: 400,
    rarity: "Secret Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "To to to Sahur",
    value: 120,
    rarity: "Secret",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "Telemorte",
    value: 100,
    rarity: "Spooky Lucky Block",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "La Sahur Combinasion",
    value: 125,
    rarity: "Craft Machine",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  },
  {
    name: "List List List Sahur",
    value: 70,
    rarity: "Winter Hour",
    demand: "Not Bad",
    trade: {
      overpaid: false,
      downgrade: true,
      normal: true
    }
  },
  {
    name: "La Sahur Combinasion",
    value: 125,
    rarity: "Craft Machine",
    demand: "Good",
    trade: {
      overpaid: false,
      downgrade: false,
      normal: true
    }
  }
];
const cardsDiv = document.getElementById("cards");
const searchInput = document.getElementById("search");

let currentList = brainrots;

// =====================
// CREATE CARD
// =====================
function createCard(br) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <h2>${br.name}</h2>
    <p><b>Value:</b> ${br.value}</p>
    <p><b>Rarity:</b> ${br.rarity}</p>
    <p><b>Demand:</b> ${br.demand}</p>
    <p><b>Trade:</b>
      ${br.trade.overpaid ? "Overpaid For • " : ""}
      ${br.trade.downgrade ? "Downgrade • " : ""}
      ${br.trade.normal ? "Normal" : ""}
    </p>
  `;

  cardsDiv.appendChild(card);
}

// =====================
// RENDER
// =====================
function render(list) {
  cardsDiv.innerHTML = "";
  list.forEach(createCard);
}

// =====================
// SEARCH (FIXED)
// =====================
searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase();

  render(
    currentList.filter(br =>
      br.name.toLowerCase().includes(text)
    )
  );
});

// =====================
// FILTER SYSTEM
// =====================
function filterBy(type) {
  if (type === "All") currentList = brainrots;
  if (type === "OG") currentList = brainrots.filter(b => b.rarity === "OG");
  if (type === "Overpaid") currentList = brainrots.filter(b => b.trade.overpaid);
  if (type === "BestValue") currentList = brainrots.filter(b => b.value >= 10000);
  if (type === "MegaDemand") currentList = brainrots.filter(b => b.demand.includes("Mega"));

  render(currentList);
}

// =====================
// INIT
// =====================
render(brainrots);
