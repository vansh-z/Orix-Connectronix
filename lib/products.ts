// The product catalogue. Add, remove or edit products here.
// `image` is a file in /public. `price` is optional, in rupees per unit.

export type Unit = "pieces" | "metres" | "kg";

export type Product = {
  slug: string;
  name: string;
  group: GroupId;
  summary: string;
  description: string;
  uses: string[];
  unit: Unit;
  image: string;
  price?: number;
  keywords?: string; // other words people may search for
};

export const groups = [
  { id: "vehicles", name: "For vehicles", blurb: "Ready-made wiring for two-wheelers, buses, cars and taxi meters." },
  { id: "appliances", name: "For home appliances", blurb: "Wiring sets for kitchen and home machines." },
  { id: "machines", name: "For machines and electronics", blurb: "Wiring for generators, weighing machines and circuit boards." },
  { id: "wires", name: "Wires and cables", blurb: "Loose wire and cable, sold by length or weight." },
] as const;

export type GroupId = (typeof groups)[number]["id"];

export const products: Product[] = [
  {
    slug: "two-wheeler",
    name: "Two-wheeler wiring harness",
    group: "vehicles",
    summary: "Connects the lights, horn, switches and battery.",
    description:
      "A ready-made set of wires with the plugs already fitted. It links the battery to the lights, horn and switches on a scooter or motorcycle.",
    uses: ["Scooters", "Motorcycles"],
    unit: "pieces",
    image: "/products/two-wheeler.svg",
    keywords: "scooter bike motorcycle scooty activa",
  },
  {
    slug: "automobile",
    name: "Automobile wiring harness",
    group: "vehicles",
    summary: "Full wiring sets for buses, cars and trucks.",
    description:
      "The main bundle of wires that carries power and signals around a vehicle. Tell us the make and model when you order so we can match the plugs.",
    uses: ["Buses", "Cars", "Trucks"],
    unit: "pieces",
    image: "/products/automobile.svg",
    keywords: "bus car truck vehicle auto",
  },
  {
    slug: "taxi-meter",
    name: "Taxi meter wiring harness",
    group: "vehicles",
    summary: "Connects a digital fare meter to the vehicle.",
    description:
      "A sleeved cable with plugs at each end. It connects a digital taxi or auto-rickshaw meter to the vehicle.",
    uses: ["Taxi meters", "Auto-rickshaw meters"],
    unit: "pieces",
    image: "/products/taxi-meter.svg",
    keywords: "autometer rickshaw fare digital",
  },
  {
    slug: "refrigerator",
    name: "Refrigerator wiring harness",
    group: "appliances",
    summary: "Connects the compressor, fan and controls.",
    description:
      "A wiring set for refrigerators. It connects the compressor, relay, fan and controls, with the plugs already fitted.",
    uses: ["Refrigerators", "Freezers"],
    unit: "pieces",
    image: "/products/refrigerator.svg",
    keywords: "fridge freezer compressor",
  },
  {
    slug: "mixer",
    name: "Mixer wiring harness",
    group: "appliances",
    summary: "Connects the motor, speed knob and power cord.",
    description:
      "A wiring set for kitchen mixers and grinders. It connects the motor to the speed knob and the power cord.",
    uses: ["Mixer grinders", "Juicers"],
    unit: "pieces",
    image: "/products/mixer.svg",
    keywords: "mixie grinder juicer blender",
  },
  {
    slug: "water-filter",
    name: "Water filter wiring harness",
    group: "appliances",
    summary: "Connects the pump, lamp and power supply.",
    description:
      "A wiring set for electric water purifiers. It connects the pump, lamp and power supply inside the filter.",
    uses: ["Water purifiers", "RO systems"],
    unit: "pieces",
    image: "/products/water-filter.svg",
    keywords: "ro purifier aquaguard uv",
  },
  {
    slug: "chimney",
    name: "Kitchen chimney wiring harness",
    group: "appliances",
    summary: "Connects the fan motor, lamps and buttons.",
    description:
      "A wiring set for kitchen chimneys. It connects the fan motor, lamps and button panel, with labels on the ends.",
    uses: ["Kitchen chimneys", "Cooker hoods"],
    unit: "pieces",
    image: "/products/chimney.svg",
    keywords: "hood exhaust kitchen",
  },
  {
    slug: "coffee-maker",
    name: "Coffee maker wiring harness",
    group: "appliances",
    summary: "Connects the heater, pump and switches.",
    description:
      "A wiring set for coffee machines. It connects the heater, pump and switches, with the plugs already fitted.",
    uses: ["Coffee makers", "Espresso machines"],
    unit: "pieces",
    image: "/products/coffee-maker.svg",
    keywords: "espresso machine tea",
  },
  {
    slug: "generator",
    name: "Generator wiring harness",
    group: "machines",
    summary: "Heavy-duty cable with ring ends for generators.",
    description:
      "A thick, sleeved cable with metal ends. It connects the generator to its battery and control panel.",
    uses: ["Portable generators", "Backup power sets"],
    unit: "pieces",
    image: "/products/generator.svg",
    keywords: "genset dg backup power",
  },
  {
    slug: "weighing-machine",
    name: "Weighing machine wiring harness",
    group: "machines",
    summary: "Small multi-colour cables for electronic scales.",
    description:
      "Slim cables with small plugs. They connect the display, battery and sensor inside an electronic weighing scale.",
    uses: ["Shop scales", "Platform scales"],
    unit: "pieces",
    image: "/products/weighing-machine.svg",
    keywords: "scale weight balance shop",
  },
  {
    slug: "ata-data-cable",
    name: "ATA data cable, 40-pin",
    group: "machines",
    summary: "Flat grey cable that links computer drives.",
    description:
      "A flat 40-pin cable with three connectors. It links a computer's main board to one or two drives.",
    uses: ["Older desktop computers", "Industrial computers"],
    unit: "pieces",
    image: "/products/ata-data-cable.svg",
    keywords: "ide computer hard disk ribbon",
  },
  {
    slug: "connector-harness",
    name: "Connector harness",
    group: "machines",
    summary: "Short cables with a plug at each end.",
    description:
      "Wires cut to length with plugs fitted at both ends. Used to join circuit boards, displays and switches. Tell us the length and number of wires you need.",
    uses: ["Circuit boards", "Control panels"],
    unit: "pieces",
    image: "/products/connector-harness.svg",
    keywords: "plug pcb jumper jst molex",
  },
  {
    slug: "flexible-wire",
    name: "Flexible wire",
    group: "wires",
    summary: "Soft single wire that bends easily.",
    description:
      "Many thin copper strands inside a soft coloured cover. It bends easily, so it suits most general wiring jobs.",
    uses: ["General wiring", "Appliances", "Control panels"],
    unit: "metres",
    image: "/products/flexible-wire.svg",
    keywords: "single core hook up",
  },
  {
    slug: "pvc-cable",
    name: "PVC insulated cable",
    group: "wires",
    summary: "Everyday cable with a tough plastic cover.",
    description:
      "Copper wire with a PVC plastic cover. A common choice for everyday electrical work.",
    uses: ["General wiring", "Equipment"],
    unit: "metres",
    image: "/products/pvc-cable.svg",
    keywords: "plastic electric",
  },
  {
    slug: "multicore-cable",
    name: "Multicore cable",
    group: "wires",
    summary: "Several coloured wires inside one cover.",
    description:
      "Two or more separate wires held inside one outer cover. Each wire has its own colour, so it is easy to connect the right one.",
    uses: ["Machines", "Control panels", "Power cords"],
    unit: "metres",
    image: "/products/multicore-cable.svg",
    keywords: "multi core 2 core 3 core 4 core",
  },
  {
    slug: "auto-cable",
    name: "Auto cable",
    group: "wires",
    summary: "Thin striped wires made for vehicles.",
    description:
      "Single wires made for vehicle wiring. Colours and stripes help you tell one wire from another.",
    uses: ["Cars", "Two-wheelers", "Buses"],
    unit: "metres",
    image: "/products/auto-cable.svg",
    keywords: "automobile car bike vehicle",
  },
  {
    slug: "ribbon-wire",
    name: "Ribbon wire",
    group: "wires",
    summary: "Flat strip of coloured wires, side by side.",
    description:
      "Thin wires joined side by side in a flat strip. It keeps small electronics tidy and is easy to split.",
    uses: ["Electronics", "Displays", "Circuit boards"],
    unit: "metres",
    image: "/products/ribbon-wire.svg",
    keywords: "flat rainbow",
  },
  {
    slug: "shielded-wire",
    name: "Shielded wire",
    group: "wires",
    summary: "Has a metal layer that blocks interference.",
    description:
      "A metal layer sits under the outer cover. It blocks electrical noise, so sound and signals stay clear.",
    uses: ["Audio", "Sensors", "Signal lines"],
    unit: "metres",
    image: "/products/shielded-wire.svg",
    keywords: "screened noise signal audio",
  },
  {
    slug: "braided-wire",
    name: "Braided wire",
    group: "wires",
    summary: "Woven outer layer for extra strength.",
    description:
      "A woven layer covers the wire. It protects against rubbing and pulling while staying flexible.",
    uses: ["Appliance cords", "Machines"],
    unit: "metres",
    image: "/products/braided-wire.svg",
    keywords: "woven braid breaded",
  },
  {
    slug: "single-lining-cable",
    name: "Single lining cable",
    group: "wires",
    summary: "One protective layer over the wire.",
    description: "Copper wire with one protective layer. Slim and light, for wiring inside equipment.",
    uses: ["Inside equipment"],
    unit: "metres",
    image: "/products/single-lining-cable.svg",
    keywords: "single layer",
  },
  {
    slug: "double-lining-cable",
    name: "Double lining cable",
    group: "wires",
    summary: "Two protective layers over the wire.",
    description: "Copper wire with two protective layers. Choose it when the cable needs extra protection.",
    uses: ["Equipment", "Exposed wiring"],
    unit: "metres",
    image: "/products/double-lining-cable.svg",
    keywords: "double layer",
  },
  {
    slug: "limited-fire-hazard-cable",
    name: "Limited fire hazard cable",
    group: "wires",
    summary: "Made for places where fire safety matters.",
    description:
      "Cable made to limit the danger if there is a fire. Tell us where you plan to use it and we will confirm the right type.",
    uses: ["Public buildings", "Transport"],
    unit: "metres",
    image: "/products/limited-fire-hazard-cable.svg",
    keywords: "lfh fire safe smoke",
  },
  {
    slug: "high-temperature-cable",
    name: "High temperature furnace cable",
    group: "wires",
    summary: "For wiring near furnaces and heaters.",
    description:
      "Special cable for very hot places such as furnaces. Tell us the working temperature and we will confirm the right type.",
    uses: ["Furnaces", "Ovens", "Heaters"],
    unit: "metres",
    image: "/products/high-temperature-cable.svg",
    keywords: "heat hot furnace oven heater",
  },
  {
    slug: "silicone-rubber-cable",
    name: "Silicone rubber cable",
    group: "wires",
    summary: "Very soft cable that handles heat well.",
    description: "Copper wire with a silicone rubber cover. It stays soft and flexible, and handles heat well.",
    uses: ["Heaters", "Lighting", "Appliances"],
    unit: "metres",
    image: "/products/silicone-rubber-cable.svg",
    keywords: "silicon heat soft",
  },
  {
    slug: "tinned-copper-wire",
    name: "Tinned copper wire",
    group: "wires",
    summary: "Bare copper wire with a tin coating, 0.12 mm to 3 mm.",
    description:
      "Bare copper wire coated with tin. The coating protects the copper and makes the wire easier to solder. Available from 0.12 mm to 3 mm thick.",
    uses: ["Making cables", "Soldering", "Electronics"],
    unit: "kg",
    image: "/products/tinned-copper-wire.svg",
    keywords: "tin bare spool solder",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

// Quantity filled in when a product is first added.
export const startQty: Record<Unit, number> = { pieces: 1, metres: 100, kg: 1 };

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });
export const formatPrice = (amount: number) => rupees.format(amount);

const singular: Record<Unit, string> = { pieces: "piece", metres: "metre", kg: "kg" };
export const formatUnit = (unit: Unit, qty = 1) => (qty === 1 ? singular[unit] : unit);
