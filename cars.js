/* EMAAR MOTORS: edit this file to change contact details and cars. */
const SITE = {
  whatsapp: "254118289110",   // digits only with country code, e.g. "2547XXXXXXXX"
  phone: "0118 289110",      // as it should be shown, e.g. "+254 7XX XXX XXX"
  location: "Archbishop Makarios Road, Ganjoni, Mombasa. Next to Ganjoni Primary School",   // e.g. "Street, Mombasa"
  mapLink: "https://www.google.com/maps?cid=14893204253157728495",    // Google Maps link
  hours: "",      // e.g. "Mon to Sat, 8am to 6pm"
  instagram: "emaarmotors",   // username without @
  tiktok: "emaarmotorskenya"
};

/* To add a car: put its photos in assets/cars/<id>/ as 01.jpg, 02.jpg...
   then copy the block below. Leave a value as "" or 0 if unknown; the site hides it.
   type (SUV, Sedan, Hatchback) helps the chat assistant suggest cars.
   Two colours: "Red / White". widePhotos: true is for landscape photos.
   price 0 shows "Ask for price". Set sold: true to mark a car as sold. */
const CARS = [
  {
    id: "prado-2020",
    type: "SUV",
    make: "Toyota",
    model: "Land Cruiser Prado",
    year: 2020,
    colour: "Black",
    engine: "",
    fuel: "",
    gearbox: "",
    mileage: 0,
    price: 0,
    sold: false,
    photos: 13,
    widePhotos: true,
    features: ["Black leather seats", "All-terrain tyres", "JAOS mud flaps", "Touchscreen display"]
  },
  {
    id: "toyota-raize",
    type: "Small SUV",
    make: "Toyota",
    model: "Raize",
    year: 0,
    colour: "White",
    engine: "",
    fuel: "",
    gearbox: "Automatic",
    mileage: 0,
    price: 0,
    sold: false,
    photos: 10,
    features: ["Touchscreen display", "Multifunction steering wheel", "Red interior accents", "Alloy wheels"]
  },
  {
    id: "toyota-axio-hybrid",
    type: "Sedan",
    make: "Toyota",
    model: "Axio Hybrid",
    year: 0,
    colour: "White",
    engine: "",
    fuel: "Hybrid",
    gearbox: "",
    mileage: 0,
    price: 0,
    sold: true,
    photos: 11,
    features: []
  },
  {
    id: "daihatsu-rocky",
    type: "Small SUV",
    make: "Daihatsu",
    model: "Rocky",
    year: 0,
    colour: "Red",
    engine: "",
    fuel: "",
    gearbox: "",
    mileage: 0,
    price: 0,
    sold: false,
    photos: 11,
    features: ["Black roof", "Touchscreen display", "Alloy wheels"]
  },
  {
    id: "nissan-note-e13",
    type: "Hatchback",
    make: "Nissan",
    model: "Note E13",
    year: 0,
    colour: "Silver / Grey",
    engine: "1.2L",
    fuel: "",
    gearbox: "Automatic",
    mileage: 0,
    price: 0,
    sold: false,
    photos: 9,
    features: ["Nissan safety technology"]
  },
  {
    id: "mazda-cx-5",
    type: "SUV",
    make: "Mazda",
    model: "CX-5",
    year: 0,
    colour: "Red",
    engine: "",
    fuel: "Diesel",
    gearbox: "Automatic",
    mileage: 0,
    price: 0,
    sold: true,
    photos: 7,
    features: ["5 seats", "Leather seats", "Infotainment display", "Alloy wheels"]
  },
  {
    id: "nissan-note-nismo-2019",
    type: "Hatchback",
    make: "Nissan",
    model: "Note e-Power Nismo",
    year: 2019,
    colour: "Black",
    engine: "",
    fuel: "Hybrid",
    gearbox: "Automatic",
    mileage: 0,
    price: 0,
    sold: true,
    photos: 8,
    features: ["Spider Edition", "Nismo sport package", "Nismo sport seats", "Alloy wheels"]
  },
  {
    id: "vw-arteon-2019",
    type: "Sedan",
    make: "Volkswagen",
    model: "Arteon Elegance",
    year: 2019,
    colour: "White",
    engine: "2.0L",
    fuel: "",
    gearbox: "Automatic",
    mileage: 144000,
    price: 0,
    sold: true,
    photos: 11,
    features: ["TSI turbocharged engine", "Sunroof", "LED lights", "4 doors"]
  }
];

// Lets the chat assistant (api/chat.js) read the same list
if (typeof module !== "undefined") module.exports = { SITE, CARS };
