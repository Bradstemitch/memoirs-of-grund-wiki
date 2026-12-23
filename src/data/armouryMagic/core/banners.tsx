import { GIT_HOSTED } from '../../../images/_images';
import { coreItemMagicBuilder } from '../../../utils/builders';

const human = [`Humanoid`, `humanoid`, `Human`];
const tags = [`Magical`, `Weapon`];

const factions = {
  Akitsudo: [...human, `Akitsudan Empire`],
  Allaire: [...human, `Allairan Empire`],
  ArcadiaE: [...human, `Arcadian Empire`],
  ArcadiaR: [...human, `Republic of Arcadia`],
  Brytth: [...human, `Brytthonic Kingdoms`],
  Carne: [...human, `S.P.Q.C`],
  Fomoire: [...human, `Fomorian Clans`],
  Krasaheim: [...human, `Isle of Krasaheim`],
  Messar: [...human, `Messan Heptarchy`],
  Mycenae: [...human, `Mycenaean League`],
  VindictisC: [...human, `Vindictis Confederation`],
  PrometheusI: [...human, `Prometheus Initiative`],
  Outlaw: [...human, `Outlaws`],
};

export const MAGIC_ITEMS_Core_Banners = {
  AQUILA_LOST_LEGION: coreItemMagicBuilder([`Aquila of the Lost Legion`], [], [` `, GIT_HOSTED(`items`, `Wep_Banner.webp`)[1]], [...tags]),
};
