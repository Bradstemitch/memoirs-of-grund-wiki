import { EMBLEM } from '../../../images/_images';
import { coreOrganisationBuilder } from '../../utils/builders';

const fiend = [`fiend`];

const species = {
  vampire: [...fiend, `Vampire`],
  Allaire: [...fiend, `Allairan Empire`],
  ArcadiaE: [...fiend, `Arcadian Empire`],
  ArcadiaR: [...fiend, `Republic of Arcadia`],
  Brytth: [...fiend, `Brytthonic Kingdoms`],
  Carne: [...fiend, `S.P.Q.C`],
  Fomoire: [...fiend, `Fomorian Clans`],
  Krasaheim: [...fiend, `Isle of Krasaheim`],
  Messar: [...fiend, `Messan Heptarchy`],
  Mycenae: [...fiend, `Mycenaean League`],
  VindictisC: [...fiend, `Vindictis Confederation`],
  Outlaw: [...fiend, `Outlaws`],
};
export const ARCADIA_MERCENARIES = {
  PALE_HOST: coreOrganisationBuilder(`Pale Host`, `emblems/ZZZ.webp`, [``]),
  BAND_OF_SONS: coreOrganisationBuilder(`Band of Sons`, `emblems/ZZZ.webp`, [``]),
  JADE_ROSES: coreOrganisationBuilder(`Jade Roses`, `emblems/JadeRoses.webp`, [``]),
  RED_STAGS: coreOrganisationBuilder(`Red Stags`, `emblems/RedStags.webp`, [``]),
  EBONBLADES: coreOrganisationBuilder(`Ebonblades`, `emblems/Ebonblades.webp`, [``]),
  BLACK_KNIGHTS: coreOrganisationBuilder(`Black Knights`, `emblems/BrytthBlackKnights.webp`, [``]),
  KNIGHTS_WARDEN: coreOrganisationBuilder(`Knights Warden`, `emblems/AllaireKnightsWarden.webp`, [``]),
  KNIGHTS_BLUE_ROSE: coreOrganisationBuilder(`Knights of the Blue Rose`, `emblems/AllaireBlueRose.webp`, [``]),
}


export const ORGANISATION_Core_organisations = {
  ...ARCADIA_MERCENARIES,
  SWORDS_OF_DAMOCLES: coreOrganisationBuilder(`Swords of Damocles`, `emblems/Damocles.webp`, [``]),
  SHARDS_OF_DAMOCLES: coreOrganisationBuilder(`Shards of Damocles`, `emblems/DamoclesShards.webp`, [``]),
  KNIGHT_COMMANDO: coreOrganisationBuilder(`Knight Commando`, `emblems/DamoclesKnightCommando.webp`, [``]),
  REMNANT: coreOrganisationBuilder(`The Remnant`, `emblems/DamoclesRemnant.webp`, [``]),
  HARLEQUINS_REVELRY: coreOrganisationBuilder(`Harlequin's Revelry`, `emblems/ZZZ.webp`, [``]),
  VINDICTIS: coreOrganisationBuilder(`Vindictis`, `emblems/ZZZ.webp`, [``]),
  PROMETHEUS_INITIATIVE: coreOrganisationBuilder(`Prometheus Initiative`, `emblems/Prometheus.webp`, [``]),
  LEGION: coreOrganisationBuilder(`The Legion`, `emblems/ZZZ.webp`, [``]),
  MESSAN_REBELLION: coreOrganisationBuilder(`Messan Rebellion`, `emblems/ZZZ.webp`, [``]),
  TRINITY: coreOrganisationBuilder(`Trinity`, `emblems/ZZZ.webp`, [``]),
  ZEALOTS: coreOrganisationBuilder(`Zealots`, `emblems/ZZZ.webp`, [``]),
  ALKAS: coreOrganisationBuilder(`Alkas Family`, `emblems/Alkas.webp`, [``]),
  RAVENSKRIEG: coreOrganisationBuilder(`Ravenskrieg Family`, `emblems/Ravenskrieg.webp`, [``]),
  ROYAL_OAK: coreOrganisationBuilder(`Royal Oak`, `emblems/RoyalOak.webp`, [``]),
};
