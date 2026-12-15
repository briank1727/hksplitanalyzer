/**
 * Reelbug tracker data.
 *
 * To fill this in:
 *  1. Add every area to the `Area` enum below, always with a string value
 *     (e.g. `Bonebottom = "Bonebottom"`); the string is what the filter shows.
 *  2. Add the areas each reelbug can be found in to its `areas` array
 *     (a reelbug can be listed in as many areas as needed).
 *  3. Fix any `name` that differs from the in-game name.
 *
 * Do NOT change an `id` once the page is live: players' saved progress is
 * keyed by it. `image` is the filename inside public/reelbugs.
 */

export enum Area {
  // Add areas here, e.g.:
  // Bonebottom = "Bonebottom",
  Abyss = "The Abyss",
  Bilewater = "Bilewater",
  BoneBottom = "Bone Bottom",
  ClambiteCove = "Clambite Cove",
  DeepDocks = "Deep Docks",
  DrownedDepths = "Drowned Depths",
  FarFields = "Far Fields",
  Gamorga = "Gamorga",
  Greymoor = "Greymoor",
  HatcheryRock = "Hatchery Rock",
  HighHalls = "High Halls",
  Marrow = "The Marrow",
  Memorium = "Memorium",
  MossGrotto = "Moss Grotto",
  MountFay = "Mount Fay",
  PharloomBay = "Pharloom Bay",
  Pillars = "The Pillars",
  PutrifiedDucts = "Putrified Ducts",
  ReelersRaft = "Reeler's Raft",
  SaltbreakManor = "Saltbreak Manor",
  SaltyShell = "The Salty Shell",
  ScourersFort = "Scourer's Fort",
  SharpshoalReef = "Sharpshoal Reef",
  Shellwood = "Shellwood",
  SinnersRoad = "Sinner's Road",
  Slab = "The Slab",
  TwinIsles = "Twin Isles",
  Underworks = "Underworks",
  WeavenestAtla = "Weavenest Atla",
  WeavenestMurglin = "Weavenest Murglin",
  WispThicket = "Wisp Thicket",
  Wormways = "Wormways",
}

export type Reelbug = {
  id: string;
  name: string;
  image: string;
  areas: Area[];
};

const REELBUG_DATA: Reelbug[] = [
  {
    id: "borne",
    name: "Borne",
    image: "Borne.png",
    areas: [
      Area.Abyss,
      Area.BoneBottom,
      Area.DeepDocks,
      Area.FarFields,
      Area.WeavenestAtla,
    ],
  },
  {
    id: "chask",
    name: "Chask",
    image: "Chask.png",
    areas: [
      Area.BoneBottom,
      Area.Wormways,
      Area.WeavenestAtla,
      Area.Abyss,
      Area.FarFields,
      Area.Marrow,
      Area.DeepDocks,
    ],
  },
  {
    id: "chuttle",
    name: "Chuttle",
    image: "Chuttle.png",
    areas: [
      Area.BoneBottom,
      Area.Wormways,
      Area.WeavenestAtla,
      Area.Abyss,
      Area.FarFields,
      Area.Marrow,
      Area.DeepDocks,
    ],
  },
  {
    id: "cone-hermit",
    name: "Cone Hermit",
    image: "Cone_Hermit.png",
    areas: [Area.SharpshoalReef],
  },
  {
    id: "crust-urchin",
    name: "Crust Urchin",
    image: "Crust_Urchin.png",
    areas: [Area.Slab],
  },
  {
    id: "cuegong",
    name: "Cuegong",
    image: "Cuegong.png",
    areas: [Area.Pillars, Area.SaltbreakManor],
  },
  { id: "engel", name: "Engel", image: "Engel.png", areas: [Area.HighHalls] },
  {
    id: "fleur",
    name: "Fleur",
    image: "Fleur.png",
    areas: [Area.PutrifiedDucts, Area.PharloomBay],
  },
  {
    id: "flinnlin",
    name: "Flinnlin",
    image: "Flinnlin.png",
    areas: [
      Area.ScourersFort,
      Area.SaltbreakManor,
      Area.ReelersRaft,
      Area.HatcheryRock,
    ],
  },
  {
    id: "floonid",
    name: "Floonid",
    image: "Floonid.png",
    areas: [Area.PutrifiedDucts, Area.PharloomBay, Area.Bilewater],
  },
  {
    id: "gem-chuttle",
    name: "Gem Chuttle",
    image: "Gem_Chuttle.png",
    areas: [
      Area.WeavenestAtla,
      Area.Abyss,
      Area.FarFields,
      Area.Marrow,
      Area.DeepDocks,
    ],
  },
  {
    id: "gildspindle",
    name: "Gildspindle",
    image: "Gildspindle.png",
    areas: [Area.HighHalls],
  },
  {
    id: "golsac",
    name: "Golsac",
    image: "Golsac.png",
    areas: [Area.PutrifiedDucts, Area.SinnersRoad, Area.Bilewater],
  },
  {
    id: "gorrag",
    name: "Gorrag",
    image: "Gorrag.png",
    areas: [Area.PutrifiedDucts],
  },
  {
    id: "grand-sea-gel",
    name: "Grand Sea Gel",
    image: "Grand_Sea_Gel.png",
    areas: [Area.DrownedDepths],
  },
  {
    id: "greenleaf",
    name: "Greenleaf",
    image: "Greenleaf.png",
    areas: [Area.Memorium],
  },
  {
    id: "greyleaf",
    name: "Greyleaf",
    image: "Greyleaf.png",
    areas: [Area.Greymoor, Area.WispThicket],
  },
  {
    id: "ladys-veil",
    name: "Lady's Veil",
    image: "Lady's_Veil.png",
    areas: [Area.DrownedDepths],
  },
  {
    id: "laoma",
    name: "Laoma",
    image: "Laoma.png",
    areas: [Area.DrownedDepths],
  },
  {
    id: "lavaslig",
    name: "Lavaslig",
    image: "Lavaslig.png",
    areas: [Area.Abyss, Area.DeepDocks, Area.FarFields, Area.WeavenestAtla],
  },
  {
    id: "lydra",
    name: "Lydra",
    image: "Lydra.png",
    areas: [Area.DrownedDepths],
  },
  {
    id: "mandara",
    name: "Mandara",
    image: "Mandara.png",
    areas: [Area.Shellwood],
  },
  {
    id: "marrowmunda",
    name: "Marrowmunda",
    image: "Marrowmunda.png",
    areas: [
      Area.Marrow,
      Area.Abyss,
      Area.FarFields,
      Area.DeepDocks,
      Area.WeavenestAtla,
    ],
  },
  {
    id: "mneminite",
    name: "Mneminite",
    image: "Mneminite.png",
    areas: [Area.MountFay],
  },
  {
    id: "mnemonodite",
    name: "Mnemonodite",
    image: "Mnemonodite.png",
    areas: [Area.MountFay],
  },
  {
    id: "morg",
    name: "Morg",
    image: "Morg.png",
    areas: [
      Area.PutrifiedDucts,
      Area.PharloomBay,
      Area.SinnersRoad,
      Area.WispThicket,
      Area.Bilewater,
    ],
  },
  {
    id: "mosspuggle",
    name: "Mosspuggle",
    image: "Mosspuggle.png",
    areas: [
      Area.MossGrotto,
      Area.WeavenestAtla,
      Area.BoneBottom,
      Area.Wormways,
    ],
  },
  {
    id: "mucklip",
    name: "Mucklip",
    image: "Mucklip.png",
    areas: [
      Area.PharloomBay,
      Area.SinnersRoad,
      Area.Bilewater,
      Area.WispThicket,
    ],
  },
  {
    id: "okara-kara",
    name: "Okara-kara",
    image: "Okara-kara.png",
    areas: [Area.MountFay],
  },
  {
    id: "ooglig",
    name: "Ooglig",
    image: "Ooglig.png",
    areas: [Area.WispThicket],
  },
  {
    id: "pendralin",
    name: "Pendralin",
    image: "Pendralin.png",
    areas: [
      Area.Memorium,
      Area.BoneBottom,
      Area.Wormways,
      Area.MossGrotto,
      Area.WeavenestAtla,
    ],
  },
  {
    id: "plasmamor",
    name: "Plasmamor",
    image: "Plasmamor.png",
    areas: [Area.DrownedDepths],
  },
  {
    id: "plasmella",
    name: "Plasmella",
    image: "Plasmella.png",
    areas: [Area.Gamorga],
  },
  {
    id: "plasmified-gel",
    name: "Plasmified Gel",
    image: "Plasmified_Gel.png",
    areas: [Area.DrownedDepths],
  },
  {
    id: "plasmified-squibble",
    name: "Plasmified Squibble",
    image: "Plasmified_Squibble.png",
    areas: [
      Area.Gamorga,
      Area.SaltbreakManor,
      Area.ReelersRaft,
      Area.HatcheryRock,
    ],
  },
  {
    id: "pod-hermit",
    name: "Pod Hermit",
    image: "Pod_Hermit.png",
    areas: [Area.SharpshoalReef],
  },
  {
    id: "pondpollo",
    name: "Pondpollo",
    image: "Pondpollo.png",
    areas: [Area.Memorium, Area.Shellwood],
  },
  { id: "raggle", name: "Raggle", image: "Raggle.png", areas: [Area.Greymoor] },
  {
    id: "red-grendis",
    name: "Red Grendis",
    image: "Red_Grendis.png",
    areas: [Area.ClambiteCove, Area.Pillars, Area.HatcheryRock],
  },
  {
    id: "salornia",
    name: "Salornia",
    image: "Salornia.png",
    areas: [Area.FarFields],
  },
  {
    id: "salt-urchin",
    name: "Salt Urchin",
    image: "Salt_Urchin.png",
    areas: [Area.ClambiteCove, Area.SaltyShell],
  },
  {
    id: "scradlug",
    name: "Scradlug",
    image: "Scradlug.png",
    areas: [Area.PharloomBay, Area.Bilewater],
  },
  {
    id: "scutter",
    name: "Scutter",
    image: "Scutter.png",
    areas: [
      Area.Memorium,
      Area.Greymoor,
      Area.Shellwood,
      Area.Slab,
      Area.WeavenestAtla,
      Area.WispThicket,
      Area.SinnersRoad,
    ],
  },
  {
    id: "sea-criggle",
    name: "Sea Criggle",
    image: "Sea_Criggle.png",
    areas: [Area.PharloomBay, Area.ClambiteCove],
  },
  {
    id: "sea-gel",
    name: "Sea Gel",
    image: "Sea_Gel.png",
    areas: [Area.DrownedDepths],
  },
  {
    id: "servitor-lis",
    name: "Servitor Lis",
    image: "Servitor_Lis.png",
    areas: [Area.WeavenestAtla, Area.WeavenestMurglin],
  },
  {
    id: "shardfin",
    name: "Shardfin",
    image: "Shardfin.png",
    areas: [Area.FarFields, Area.Underworks],
  },
  {
    id: "shell-hermit",
    name: "Shell Hermit",
    image: "Shell_Hermit.png",
    areas: [Area.SharpshoalReef],
  },
  {
    id: "skurklin",
    name: "Skurklin",
    image: "Skurklin.png",
    areas: [Area.Abyss, Area.FarFields, Area.DeepDocks, Area.WeavenestAtla],
  },
  {
    id: "slig",
    name: "Slig",
    image: "Slig.png",
    areas: [
      Area.PharloomBay,
      Area.DrownedDepths,
      Area.ScourersFort,
      Area.SaltyShell,
      Area.TwinIsles,
      Area.WeavenestMurglin,
    ],
  },
  { id: "smelg", name: "Smelg", image: "Smelg.png", areas: [Area.Underworks] },
  {
    id: "sorsha",
    name: "Sorsha",
    image: "Sorsha.png",
    areas: [Area.DrownedDepths],
  },
  {
    id: "spindlefin",
    name: "Spindlefin",
    image: "Spindlefin.png",
    areas: [Area.Pillars, Area.SaltyShell],
  },
  {
    id: "spit-squittle",
    name: "Spit Squittle",
    image: "Spit_Squittle.png",
    areas: [Area.PutrifiedDucts],
  },
  {
    id: "splinterswim",
    name: "Splinterswim",
    image: "Splinterswim.png",
    areas: [Area.Memorium, Area.Shellwood],
  },
  { id: "squarb", name: "Squarb", image: "Squarb.png", areas: [Area.Greymoor] },
  {
    id: "squibble",
    name: "Squibble",
    image: "Squibble.png",
    areas: [
      Area.PharloomBay,
      Area.ScourersFort,
      Area.TwinIsles,
      Area.SaltbreakManor,
      Area.WeavenestMurglin,
    ],
  },
  {
    id: "squittle",
    name: "Squittle",
    image: "Squittle.png",
    areas: [Area.PharloomBay, Area.SinnersRoad, Area.Bilewater],
  },
  {
    id: "watertokk",
    name: "Watertokk",
    image: "Watertokk.png",
    areas: [Area.Gamorga],
  },
  {
    id: "whitewing",
    name: "Whitewing",
    image: "Whitewing.png",
    areas: [Area.PutrifiedDucts, Area.FarFields],
  },
];

/** All reelbugs, sorted alphabetically by display name. */
export const REELBUGS: Reelbug[] = [...REELBUG_DATA].sort((a, b) =>
  a.name.localeCompare(b.name),
);

/** All areas, in the order they are declared in the enum. */
export const AREAS = Object.values(Area) as unknown as Area[];
