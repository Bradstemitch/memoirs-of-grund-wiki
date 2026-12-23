import { GIT_HOSTED } from '../../../images/_images';
import { coreCharacterBuilder, coreCreatureBuilder } from '../../../utils/builders';

const species: any = {
  Demon: [`Humanoid`, `humanoid`, `Demon`],
  Dwarf: [`Humanoid`, `humanoid`, `Dwarf`],
  Elf: {
    Alder: [`Humanoid`, `humanoid`, `Elf`, `Alder`],
    Sylvan: [`Humanoid`, `humanoid`, `Elf`, `Sylvan`],
    Drow: [`Humanoid`, `humanoid`, `Elf`, `Drow`],
  },
  Fey: {
    Dryad: [`Fey`, `Dryad`],
    Fairy: [`Fey`, `Fairy`],
  },
  Goblin: [`Humanoid`, `humanoid`, `Goblin`],
  Human: [`Humanoid`, `humanoid`, `Human`],
  Orc: [`Humanoid`, `humanoid`, `Orc`],
  Vampire: [`Humanoid`, `humanoid`, `Vampire`],
}

const factions: any = {
  ElvenRealms: {
    Alder: [`Elven Realms`, `Alder Kingdom`],
    Sylvan: [`Elven Realms`, `Sylvan Realms`],
    Drow: [`Elven Realms`, `Drow Empire`],
  },
  HumanRealms: {
    Akitsudo: [`Human Realms`, `Akitsudan Empire`],
    Allaire: [`Human Realms`, `Allairan Empire`],
    ArcadiaE: [`Human Realms`, `Arcadian Empire`],
    ArcadiaR: [`Human Realms`, `Republic of Arcadia`],
    Brytth: [`Human Realms`, `Brytthonic Kingdoms`],
    Carne: [`Human Realms`, `S.P.Q.C`],
    Fomoire: [`Human Realms`, `Fomorian Clans`],
    Gol: [`Human Realms`, `Gol Tribes`],
    Kebech: [`Human Realms`, `Kebech`],
    Krasaheim: [`Human Realms`, `Isle of Krasaheim`],
    Messar: [`Human Realms`, `Messan Heptarchy`],
    Mycenae: [`Human Realms`, `Mycenaean League`],
    Damocles: [`Human Realms`, `Damocles`],
    Legion: [`Human Realms`, `Legion`],
    Vindictis: [`Human Realms`, `Vindictis`],
    PrometheusI: [`Human Realms`, `Prometheus Initiative`],
    Outlaw: [`Human Realms`, `Outlaws`],
  }
};

const CHARACTER_Core_AKITSUDO = {
  KITAI_MASAMUNE: coreCharacterBuilder({ forname: `Kitai`, surname: `Masamune`, tags: [...species.Human, ...factions.HumanRealms.Akitsudo] }), //(鍛代 雅志)
};

const CHARACTER_Core_ALLAIRE = {
  ABRAHAM_VAN_HELSING: coreCharacterBuilder({ forname: `Abraham`, surname: `Van Helsing`, tags: [...species.Human, ...factions.HumanRealms.Allaire], imageLoc: GIT_HOSTED(`character`, `ZZZ.webp`) }),
  IRA: coreCharacterBuilder({ forname: `Ira`, surname: ``, tags: [`Dragon`, ...factions.HumanRealms.Allaire] }),
  LEALIAVAN_HELSING: coreCharacterBuilder({ forname: `Lealiavan`, surname: `Helsing`, tags: [...species.Human, ...factions.HumanRealms.Allaire] }),
};

const CHARACTER_Core_ARCADIA_E = {
};

const CHARACTER_Core_ARCADIA_R = {
  IRIS_VON_RAVENSKRIEG: coreCharacterBuilder({ forname: `Iris`, surname: `Von Ravenskrieg`, tags: [...species.Human, ...factions.HumanRealms.ArcadiaR], imageLoc: GIT_HOSTED(`character`, `ZZZ.webp`) }),
};

const CHARACTER_Core_BRYTTH = {
  ARTHUR_PENDRAGON: coreCharacterBuilder({ forname: `Arthur`, surname: `Pendragon`, tags: [...species.Human, ...factions.HumanRealms.Brytth] }),
  MORDRED: coreCharacterBuilder({ forname: `Mordred`, surname: ``, tags: [...species.Human, ...species.Vampire, ...factions.HumanRealms.Brytth, `Black Knight`] }),
  MORGAN_LE_FAY: coreCharacterBuilder({ forname: `Morgan`, surname: `Le Fay`, tags: [...species.Human, ...species.Vampire, ...factions.HumanRealms.Brytth] }),
  NIMUE: coreCharacterBuilder({ forname: `Nimue`, surname: ``, tags: [...species.Elf.Alder, ...factions.HumanRealms.Brytth], imageLoc: GIT_HOSTED(`character`, `ZZZ.webp`) }),
  ZUBEIR_ALKAS: coreCharacterBuilder({ forname: `Zubeir`, surname: `Alkas`, tags: [...species.Human, ...factions.HumanRealms.Brytth] }),
};

const CHARACTER_Core_CARNE = {
  BRYTTHANICUS: coreCharacterBuilder({ forname: `Brytthanicus`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Carne] }),
};

const CHARACTER_Core_FOMOIRE = {
  BALOR: coreCharacterBuilder({ forname: `Balor`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Fomoire] }),
  FIADH_O_CIONAOITH: coreCharacterBuilder({ forname: `Fiadh`, surname: `Ó Cionaoith`, tags: [...species.Human, ...factions.HumanRealms.Fomoire], pronunciation: `fee-a oh key-uh-nee` }),
  GUAIRE_O_RIAGAIN: coreCharacterBuilder({ forname: `Guaire`, surname: `Ó Riagáin`, tags: [...species.Human, ...factions.HumanRealms.Fomoire], pronunciation: `Goo-ore oh Ree-gone` }),
  NEMED: coreCharacterBuilder({ forname: `Nemed`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Fomoire] }),
};

const CHARACTER_Core_GOL = {
  THRESTROM: coreCharacterBuilder({ forname: `Threstrom`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Gol] }),
}

const CHARACTER_Core_KRASAHEIM = {
  DAG_INN_VAENI: coreCharacterBuilder({ forname: `Dag`, surname: `Inn Væni`, tags: [...species.Human, ...factions.HumanRealms.Krasaheim], pronunciation: `Dar-g inn ` }),
  NOTT_INN_RAUDI: coreCharacterBuilder({ forname: `Nótt`, surname: `Inn Rauði`, tags: [...species.Human, ...factions.HumanRealms.Krasaheim], pronunciation: `Nor-t inn Row-see` }),
};

const CHARACTER_Core_MESSAR = {
  ALEC: coreCharacterBuilder({ forname: `Alec`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Messar], pronunciation: `Alec the Valkyr` }),
  LETA: coreCharacterBuilder({ forname: `Leta`, surname: ``, tags: [`Dragon`, ...factions.HumanRealms.Messar] }),
  LILITH_FAIRE: coreCharacterBuilder({ forname: `Lilith`, surname: `Faire`, tags: [...species.Elf.Sylvan, ...factions.HumanRealms.Messar] }),
  LYRA_VITAE: coreCharacterBuilder({ forname: `Lyra`, surname: `Vitae`, tags: [`Dragon`, ...factions.HumanRealms.Messar] }),
  NOLA_THESOTI: coreCharacterBuilder({ forname: `Nola`, surname: `Thesoti`, tags: [...species.Human, ...factions.HumanRealms.Messar] }),
  PAX: coreCharacterBuilder({ forname: `Pax`, surname: ``, tags: [...species.Human, `Werewolf`, ...factions.HumanRealms.Messar] }),
  TAXMAN: coreCharacterBuilder({ forname: `TAXMAN`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Messar], imageLoc: GIT_HOSTED(`character`, `ZZZ.webp`) }),
};

const CHARACTER_Core_MYCENAE = {
  ACHILLES: coreCharacterBuilder({ forname: `Achilles`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Mycenae] }),
  MEDEA: coreCharacterBuilder({ forname: `Medea`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Mycenae] }),
};

const CHARACTER_Core_DAMOCLESE = {
  ANEURIN: coreCharacterBuilder({ forname: `Aneurin`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Damocles] }),
  ARLYSS_KNIGHT: coreCharacterBuilder({ forname: `Arlyss`, surname: `Knight`, tags: [...species.Human, `Dragon`, ...factions.HumanRealms.Damocles], pronunciation: `Arr-lys nigh-t` }),
  EZRA: coreCharacterBuilder({ forname: `Ezra`, surname: ``, tags: [...species.Elf.Sylvan, ...factions.HumanRealms.Damocles] }),
  KATHLEEN_SPENCER: coreCharacterBuilder({ forname: `Kathleen`, surname: `Spencer`, tags: [...species.Human, ...factions.HumanRealms.Damocles] }),
};

const CHARACTER_Core_LEGION = {
  AURELIA: coreCharacterBuilder({ forname: `Aurelia`, surname: ``, tags: [`Dragon`, ...factions.HumanRealms.Legion] }),
  CERBERUS: coreCharacterBuilder({ forname: `Cerberus`, surname: ``, tags: [...species.Human, ...species.Vampire, `Vindictis`, ...factions.HumanRealms.Legion] }),
  ELVA_KNIGHT: coreCharacterBuilder({ forname: `Elva`, surname: `Knight`, tags: [...species.Human, ...factions.HumanRealms.Legion] }),
  EMRY_BARNETT: coreCharacterBuilder({ forname: `Emry`, surname: `Barnett`, tags: [...species.Human, ...factions.HumanRealms.Legion] }),
  ESSYLT: coreCharacterBuilder({ forname: `Essylt`, surname: ``, tags: [`Scourge`, ...factions.HumanRealms.Legion] }),
  ICARUS: coreCharacterBuilder({ forname: `Icarus`, surname: ``, tags: [...species.Human, ...factions.HumanRealms.Legion] }),
  REAPER: coreCharacterBuilder({ forname: `Reaper`, surname: ``, tags: [...factions.HumanRealms.Legion] }),
}

const CHARACTER_Core_VINDICTIS = {
  ELIJAH_SPENCER: coreCharacterBuilder({ forname: `Elijah`, surname: `Spencer`, tags: [...species.Human, ...factions.HumanRealms.Vindictis] }),
  OBERON_VALERIAN: coreCharacterBuilder({ forname: `Oberon`, surname: `Valerian`, tags: [...species.Human, `Dragon`, ...factions.HumanRealms.Vindictis] }),
  TRENTIN_FULLERTON: coreCharacterBuilder({ forname: `Trentin`, surname: `Fullerton`, tags: [...species.Human, ...factions.HumanRealms.Vindictis] }),
};

const CHARACTER_Core_PROMETHEUS = {
};

const CHARACTER_Core_OUTLAW = {
};

export const CHARACTER_Core_Sorting = {
  SCATHACH: coreCharacterBuilder({ forname: `Scáthach`, surname: ``, tags: [...species.Elf.Sylvan, ...factions.ElvenRealms.Sylvan] }),
  RED: coreCharacterBuilder({ forname: `Red`, surname: ``, tags: [...species.Elf.Alder, `Red Stags`] }),

  ABADDON: coreCharacterBuilder({ forname: `Abaddon`, surname: ``, tags: [`Demon`] }),
  FORGOTTEN_KING: coreCharacterBuilder({ forname: `Forgotten King`, surname: ``, tags: [`Demon`] }),
  LEGION: coreCharacterBuilder({ forname: `Legion`, surname: ``, tags: [`Demon`] }),
  MAGNUS: coreCharacterBuilder({ forname: `Magnus`, surname: ``, tags: [`Demon`] }),
  MORRIGAN: coreCharacterBuilder({ forname: `Morrigan`, surname: ``, tags: [`Demon`] }),
  WRATH: coreCharacterBuilder({ forname: `Wrath`, surname: ``, tags: [`Demon`] }),
  MORRIGAN_BADB: coreCharacterBuilder({ forname: `Badb`, surname: `Morrigan`, tags: [`Demon`] }),
  MORRIGAN_MACHA: coreCharacterBuilder({ forname: `Macha`, surname: `Morrigan`, tags: [`Demon`] }),
  MORRIGAN_NEMAIN: coreCharacterBuilder({ forname: `Nemain`, surname: `Morrigan`, tags: [`Demon`] }),

  ANUBIS: coreCharacterBuilder({ forname: `Anubis`, surname: ``, tags: [`Inpw`, ...factions.HumanRealms.Kebech] }),
  SETT: coreCharacterBuilder({ forname: `Sett`, surname: ``, tags: [`Dragon`, ...factions.HumanRealms.Kebech] }),
  BARDR: coreCharacterBuilder({ forname: `Bárðr`, surname: ``, tags: [...species.Dwarf], pronunciation: `Par-wer` }),
  BEHEMOTH: coreCharacterBuilder({ forname: `Behemoth`, surname: ``, tags: [`Primordial`] }),
  LEVIATHAN: coreCharacterBuilder({ forname: `Leviathan`, surname: ``, tags: [`Primordial`] }),
  ZYZ: coreCharacterBuilder({ forname: `Zyz`, surname: ``, tags: [`Primordial`] }),
  NIAMH: coreCharacterBuilder({ forname: `Niamh`, surname: ``, tags: [...species.Fey.Fairy, ...factions.ElvenRealms.Sylvan] }),
  ASH: coreCharacterBuilder({ forname: `Ash`, surname: ``, tags: [...species.Fey.Dryad] }),
  ELM: coreCharacterBuilder({ forname: `Elm`, surname: ``, tags: [...species.Fey.Dryad] }),
  OAK: coreCharacterBuilder({ forname: `Oak`, surname: ``, tags: [...species.Fey.Dryad] }),
  THORN: coreCharacterBuilder({ forname: `Thorn`, surname: ``, tags: [...species.Fey.Dryad] }),
  THULKATAR: coreCharacterBuilder({ forname: `Thul'Katar`, surname: ``, tags: [...species.Orc] }),
  TWIG: coreCharacterBuilder({ forname: `Twig`, surname: ``, tags: [...species.Goblin] }),
  ...CHARACTER_Core_AKITSUDO,
  ...CHARACTER_Core_ALLAIRE,
  ...CHARACTER_Core_ARCADIA_E,
  ...CHARACTER_Core_ARCADIA_R,
  ...CHARACTER_Core_BRYTTH,
  ...CHARACTER_Core_CARNE,
  ...CHARACTER_Core_DAMOCLESE,
  ...CHARACTER_Core_LEGION,
  ...CHARACTER_Core_FOMOIRE,
  ...CHARACTER_Core_GOL,
  ...CHARACTER_Core_KRASAHEIM,
  ...CHARACTER_Core_MESSAR,
  ...CHARACTER_Core_MYCENAE,
  ...CHARACTER_Core_OUTLAW,
  ...CHARACTER_Core_PROMETHEUS,
  ...CHARACTER_Core_VINDICTIS,
};
