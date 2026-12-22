import { GIT_HOSTED } from '../../images/_images';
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
  PALE_HOST: coreOrganisationBuilder(`Pale Host`, GIT_HOSTED(`emblems`,`ZZZ.webp`), [``]),
  BAND_OF_SONS: coreOrganisationBuilder(`Band of Sons`, GIT_HOSTED(`emblems`,`ZZZ.webp`), [``]),
  JADE_ROSES: coreOrganisationBuilder(`Jade Roses`, GIT_HOSTED(`emblems`,`JadeRoses.webp`), [``]),
  RED_STAGS: coreOrganisationBuilder(`Red Stags`, GIT_HOSTED(`emblems`,`RedStags.webp`), [``]),
  EBONBLADES: coreOrganisationBuilder(`Ebonblades`, GIT_HOSTED(`emblems`,`Ebonblades.webp`), [``]),
  BLACK_KNIGHTS: coreOrganisationBuilder(`Black Knights`, GIT_HOSTED(`emblems`,`BrytthBlackKnights.webp`), [``]),
  KNIGHTS_WARDEN: coreOrganisationBuilder(`Knights Warden`, GIT_HOSTED(`emblems`,`AllaireKnightsWarden.webp`), [``]),
  KNIGHTS_BLUE_ROSE: coreOrganisationBuilder(`Knights of the Blue Rose`, GIT_HOSTED(`emblems`,`AllaireBlueRose.webp`), [``]),
}


export const ORGANISATION_Core_organisations = {
  ...ARCADIA_MERCENARIES,
  SWORDS_OF_DAMOCLES: coreOrganisationBuilder(`Swords of Damocles`, GIT_HOSTED(`emblems`,`Damocles.webp`), [``]),
  SHARDS_OF_DAMOCLES: coreOrganisationBuilder(`Shards of Damocles`, GIT_HOSTED(`emblems`,`DamoclesShards.webp`), [``]),
  KNIGHT_COMMANDO: coreOrganisationBuilder(`Knight Commando`, GIT_HOSTED(`emblems`,`DamoclesKnightCommando.webp`), [``]),
  REMNANT: coreOrganisationBuilder(`The Remnant`, GIT_HOSTED(`emblems`,`DamoclesRemnant.webp`), [``]),
  HARLEQUINS_REVELRY: coreOrganisationBuilder(`Harlequin's Revelry`, GIT_HOSTED(`emblems`,`ZZZ.webp`), [``]),
  VINDICTIS: coreOrganisationBuilder(`Vindictis`, GIT_HOSTED(`emblems`,`ZZZ.webp`), [``]),
  PROMETHEUS_INITIATIVE: coreOrganisationBuilder(`Prometheus Initiative`, GIT_HOSTED(`emblems`,`Prometheus.webp`), [``]),
  LEGION: coreOrganisationBuilder(`The Legion`, GIT_HOSTED(`emblems`,`ZZZ.webp`), [``]),
  MESSAN_REBELLION: coreOrganisationBuilder(`Messan Rebellion`, GIT_HOSTED(`emblems`,`ZZZ.webp`), [``]),
  TRINITY: coreOrganisationBuilder(`Trinity`, GIT_HOSTED(`emblems`,`ZZZ.webp`), [``]),
  ZEALOTS: coreOrganisationBuilder(`Zealots`, GIT_HOSTED(`emblems`,`ZZZ.webp`), [``]),
  ALKAS: coreOrganisationBuilder(`Alkas Family`, GIT_HOSTED(`emblems`,`Alkas.webp`), [``]),
  RAVENSKRIEG: coreOrganisationBuilder(`Ravenskrieg Family`, GIT_HOSTED(`emblems`,`Ravenskrieg.webp`), [``]),
  ROYAL_OAK: coreOrganisationBuilder(`Royal Oak`, GIT_HOSTED(`emblems`,`RoyalOak.webp`), [``]),
};
