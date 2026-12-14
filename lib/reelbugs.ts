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
}

export type Reelbug = {
  id: string;
  name: string;
  image: string;
  areas: Area[];
};

const REELBUG_DATA: Reelbug[] = [
  { id: "borne", name: "Borne", image: "Borne.png", areas: [] },
  { id: "chask", name: "Chask", image: "Chask.png", areas: [] },
  { id: "chuttle", name: "Chuttle", image: "Chuttle.png", areas: [] },
  { id: "cone-hermit", name: "Cone Hermit", image: "Cone_Hermit.png", areas: [] },
  { id: "crust-urchin", name: "Crust Urchin", image: "Crust_Urchin.png", areas: [] },
  { id: "cuegong", name: "Cuegong", image: "Cuegong.png", areas: [] },
  { id: "engel", name: "Engel", image: "Engel.png", areas: [] },
  { id: "fleur", name: "Fleur", image: "Fleur.png", areas: [] },
  { id: "flinnlin", name: "Flinnlin", image: "Flinnlin.png", areas: [] },
  { id: "floonid", name: "Floonid", image: "Floonid.png", areas: [] },
  { id: "gem-chuttle", name: "Gem Chuttle", image: "Gem_Chuttle.png", areas: [] },
  { id: "gildspindle", name: "Gildspindle", image: "Gildspindle.png", areas: [] },
  { id: "golsac", name: "Golsac", image: "Golsac.png", areas: [] },
  { id: "gorrag", name: "Gorrag", image: "Gorrag.png", areas: [] },
  { id: "grand-sea-gel", name: "Grand Sea Gel", image: "Grand_Sea_Gel.png", areas: [] },
  { id: "greenleaf", name: "Greenleaf", image: "Greenleaf.png", areas: [] },
  { id: "greyleaf", name: "Greyleaf", image: "Greyleaf.png", areas: [] },
  { id: "ladys-veil", name: "Lady's Veil", image: "Lady's_Veil.png", areas: [] },
  { id: "laoma", name: "Laoma", image: "Laoma.png", areas: [] },
  { id: "lavaslig", name: "Lavaslig", image: "Lavaslig.png", areas: [] },
  { id: "lydra", name: "Lydra", image: "Lydra.png", areas: [] },
  { id: "mandara", name: "Mandara", image: "Mandara.png", areas: [] },
  { id: "marrowmunda", name: "Marrowmunda", image: "Marrowmunda.png", areas: [] },
  { id: "mneminite", name: "Mneminite", image: "Mneminite.png", areas: [] },
  { id: "mnemonodite", name: "Mnemonodite", image: "Mnemonodite.png", areas: [] },
  { id: "morg", name: "Morg", image: "Morg.png", areas: [] },
  { id: "mosspuggle", name: "Mosspuggle", image: "Mosspuggle.png", areas: [] },
  { id: "mucklip", name: "Mucklip", image: "Mucklip.png", areas: [] },
  { id: "okara-kara", name: "Okara-kara", image: "Okara-kara.png", areas: [] },
  { id: "ooglig", name: "Ooglig", image: "Ooglig.png", areas: [] },
  { id: "pendralin", name: "Pendralin", image: "Pendralin.png", areas: [] },
  { id: "plasmamor", name: "Plasmamor", image: "Plasmamor.png", areas: [] },
  { id: "plasmella", name: "Plasmella", image: "Plasmella.png", areas: [] },
  { id: "plasmified-gel", name: "Plasmified Gel", image: "Plasmified_Gel.png", areas: [] },
  { id: "plasmified-squibble", name: "Plasmified Squibble", image: "Plasmified_Squibble.png", areas: [] },
  { id: "pod-hermit", name: "Pod Hermit", image: "Pod_Hermit.png", areas: [] },
  { id: "pondpollo", name: "Pondpollo", image: "Pondpollo.png", areas: [] },
  { id: "raggle", name: "Raggle", image: "Raggle.png", areas: [] },
  { id: "red-grendis", name: "Red Grendis", image: "Red_Grendis.png", areas: [] },
  { id: "salornia", name: "Salornia", image: "Salornia.png", areas: [] },
  { id: "salt-urchin", name: "Salt Urchin", image: "Salt_Urchin.png", areas: [] },
  { id: "scradlug", name: "Scradlug", image: "Scradlug.png", areas: [] },
  { id: "scutter", name: "Scutter", image: "Scutter.png", areas: [] },
  { id: "sea-criggle", name: "Sea Criggle", image: "Sea_Criggle.png", areas: [] },
  { id: "sea-gel", name: "Sea Gel", image: "Sea_Gel.png", areas: [] },
  { id: "servitor-lis", name: "Servitor Lis", image: "Servitor_Lis.png", areas: [] },
  { id: "shardfin", name: "Shardfin", image: "Shardfin.png", areas: [] },
  { id: "shell-hermit", name: "Shell Hermit", image: "Shell_Hermit.png", areas: [] },
  { id: "skurklin", name: "Skurklin", image: "Skurklin.png", areas: [] },
  { id: "slig", name: "Slig", image: "Slig.png", areas: [] },
  { id: "smelg", name: "Smelg", image: "Smelg.png", areas: [] },
  { id: "sorsha", name: "Sorsha", image: "Sorsha.png", areas: [] },
  { id: "spindlefin", name: "Spindlefin", image: "Spindlefin.png", areas: [] },
  { id: "spit-squittle", name: "Spit Squittle", image: "Spit_Squittle.png", areas: [] },
  { id: "splinterswim", name: "Splinterswim", image: "Splinterswim.png", areas: [] },
  { id: "squarb", name: "Squarb", image: "Squarb.png", areas: [] },
  { id: "squibble", name: "Squibble", image: "Squibble.png", areas: [] },
  { id: "squittle", name: "Squittle", image: "Squittle.png", areas: [] },
  { id: "watertokk", name: "Watertokk", image: "Watertokk.png", areas: [] },
  { id: "whitewing", name: "Whitewing", image: "Whitewing.png", areas: [] },
];

/** All reelbugs, sorted alphabetically by display name. */
export const REELBUGS: Reelbug[] = [...REELBUG_DATA].sort((a, b) =>
  a.name.localeCompare(b.name),
);

/** All areas, in the order they are declared in the enum. */
export const AREAS = Object.values(Area) as unknown as Area[];
