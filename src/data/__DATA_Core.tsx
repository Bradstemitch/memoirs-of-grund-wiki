import {
  coreCharacterBuilder,
  coreCreatureBuilder,
  coreItemMagicBuilder,
  coreLocationBuilder,
  coreNationBuilder,
  coreOrganisationBuilder,
  coreReligionBuilder,
  coreSpeciesBuilder,
} from '../utils/builders';
import { EMBLEM } from '../images/_images';
import { CREATURE_Core_Humans } from './creatures/core/humans';
import { CREATURE_Core_Monsters } from './creatures/core/monsters';
import { CREATURE_Core_Undead } from './creatures/core/undead';
import { CREATURE_Core_Fiends } from './creatures/core/fiends';
import { CREATURE_Core_Humanoids } from './creatures/core/humanoids';
import { MAGIC_ITEMS_Core_WondrousItems } from './armouryMagic/core/wondrousItems';
import { MAGIC_ITEMS_Core_Weapons } from './armouryMagic/core/weapons';
import { MAGIC_ITEMS_Core_Armour } from './armouryMagic/core/armour';
import { NATION_Core_ElvenRealms, NATION_Core_GoblinRealms, NATION_Core_HumanRealms } from './nations/nationList/humanNations';
import { ORGANISATION_Core_organisations } from './organisations/organisations';
import { CITY_Core_Human } from './locations/humanCities';
import { LOCATION_Core_Mystical_Sites } from './locations/mysticalSites';
import { MAGIC_ITEMS_Core_Banners } from './armouryMagic/core/banners';
import { CHARACTER_Core_Sorting } from './characters/core/humans';

export const NATION_Core = {
  ...NATION_Core_HumanRealms,
  ...NATION_Core_ElvenRealms,
  ...NATION_Core_GoblinRealms,
};

export const CITY_Core = {
  ...CITY_Core_Human,
};

export const LOCATION_Core = {
  ...LOCATION_Core_Mystical_Sites,
}

export const CREATURE_Core = {
  ...CREATURE_Core_Fiends,
  ...CREATURE_Core_Humanoids,
  ...CREATURE_Core_Humans,
  ...CREATURE_Core_Monsters,
  ...CREATURE_Core_Undead,
  BLACK_SHUCK: coreCreatureBuilder(`Black Shuck`, `Fey`, `Black Shuck`, ``, [], [`Fey`, `Black Shuck`]), //Todo
  CU_SIDHE: coreCreatureBuilder(`Cú Sídhe`, `Fey`, `Cú Sídhe`, ``, [], [`Fey`, `Cú Sídhe`]), //Todo
  DRAGON_HIGH_ANCIENT: coreCreatureBuilder(`Ancient High Dragon`, `Dragon`, `High Dragon`, ``, [], [`Dragon`, `High Dragon`]), //Todo
  DRYAD_YOUNG: coreCreatureBuilder(`Young Dryad`, `Fey`, `Dryad`, ``, [``, `Treeform`], [`Fey`, `Dryad`]), //Todo
  // DRYAD_YOUNG_TREEFORM: coreCreatureBuilder(`Young Dryad`, `Fey`, `Dryad`, ``, [`Treeform`], [`Fey`, `Dryad`]),                //Todo
  NGIN_VANGUARD: coreCreatureBuilder(`Vanguard Mk XIII`, `Construct`, `Ngin`, ``, [], [`Construct`, `Ngin`]), //Todo
  ERINYS: coreCreatureBuilder(`Erinys`, `Celestial`, `Erinys`, ``, [], [`Celestial`, `Erinys`]), //Todo
  FOMORIAN: coreCreatureBuilder(`Fomorian`, `Giant`, `Fomorian`, ``, [], [`Giant`, `Fomorian`]), //Todo
  GIANT: coreCreatureBuilder(`Giant`, `Giant`, `Giant`, ``, [], [`Giant`]), //Todo
  GREY_TROLL: coreCreatureBuilder(`Grey Troll`, `Giant`, `Troll`, ``, [], [`Giant`, `Troll`]), //Todo
  GRYPHON: coreCreatureBuilder(`Gryphon`, `Monstrosity`, `Gryphon`, ``, [], [`Monstrosity`, `Gryphon`]), //Todo
  OGRE: coreCreatureBuilder(`Ogre`, `Giant`, `Ogre`, ``, [], [`Giant`, `Ogre`]), //Todo
  OLD_ONE_DEVOURER: coreCreatureBuilder(`Devourer`, `Aberration`, `Old One`, ``, [], [`Aberration`, `Old One`]), //Todo
  OLD_ONE_DWELLER: coreCreatureBuilder(`Dweller`, `Aberration`, `Old One`, ``, [], [`Aberration`, `Old One`]), //Todo
  OLD_ONE_PURSUER: coreCreatureBuilder(`Pursuer`, `Aberration`, `Old One`, ``, [], [`Aberration`, `Old One`]), //Todo
  OLD_ONE_WATCHER: coreCreatureBuilder(`Watcher`, `Aberration`, `Old One`, ``, [], [`Aberration`, `Old One`]), //Todo
  ONI: coreCreatureBuilder(`Oni`, `Giant`, `Ogre`, ``, [], [`Giant`, `Ogre`]), //Todo
  SCOURGE_BEHEMOTH: coreCreatureBuilder(`Scourge Behemoth`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`]), //Todo
  SCOURGE_CRAWLER: coreCreatureBuilder(`Scourge Crawler`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`]), //Todo
  SCOURGE_DRAGON: coreCreatureBuilder(`Scourge Dragon`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`]), //Todo
  SCOURGE_EMPRESS: coreCreatureBuilder(`Scourge Empress`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`]), //Todo
  SCOURGE_HIVE_QUEEN: coreCreatureBuilder(`Scourge Hive Queen`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`]), //Todo
  SCOURGE_HUNTER: coreCreatureBuilder(`Scourge Hunter`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`]), //Todo
  SCOURGE_QUEEN: coreCreatureBuilder(`Scourge Queen`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`]), //Todo
  SCOURGE_SPIDER_SWARM: coreCreatureBuilder(`Scourge Spider Swarm`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`, `Swarm`]), //Todo
  SCOURGE_SPIDER: coreCreatureBuilder(`Scourge Spider`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`]), //Todo
  SCOURGE_WARRIOR: coreCreatureBuilder(`Scourge Warrior`, `Aberration`, `Scourge`, ``, [], [`Aberration`, `Scourge`]), //Todo
  VALKYRIE: coreCreatureBuilder(`Valkyrie`, `Celestial`, `Valkyrie`, ``, [], [`Celestial`, `Valkyrie`]), //Todo
};

export const ARMOURY_Core = {
  ...MAGIC_ITEMS_Core_Armour,
  ...MAGIC_ITEMS_Core_Banners,
  ...MAGIC_ITEMS_Core_Weapons,
  ...MAGIC_ITEMS_Core_WondrousItems,
};

export const ORGANISATION_Core = {
  ...ORGANISATION_Core_organisations,
};

export const RELIGION_Core = {
  DRACONIC_PANTHEON: coreReligionBuilder(`Draconic Pantheon`, [``]),
};

export const SPECIES_Core = {
  HUMAN: coreSpeciesBuilder(`Human`, [``]),
  ELF: coreSpeciesBuilder(`Elf`, [``]),
  GOBLIN: coreSpeciesBuilder(`Goblin`, [``]),
  VAMPIRE: coreSpeciesBuilder(`Vampire`, [``]),
  HIGH_DRAGON: coreSpeciesBuilder(`High dragon`, [``]),
};

export const CHARACTER_Core = {
  ...CHARACTER_Core_Sorting,
};
