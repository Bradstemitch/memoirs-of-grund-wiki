import { GIT_HOSTED } from '../../../images/_images';
import { coreItemMagicBuilder } from '../../../utils/builders';

const human = [`Humanoid`, `humanoid`, `Human`];
const tags = [`Magical`, `Armour`];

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

const CREATURE_Core_AKITSUDO = {
};

export const MAGIC_ITEMS_Core_Armour = {
  ...CREATURE_Core_AKITSUDO,
  ACHILLES_ARMOUR: coreItemMagicBuilder([`Armour of Achilles`], [`First`, `Second`, `Third`], [` `, GIT_HOSTED(`items`, `Arm_Medium.webp`)[1]], [...tags]),
  ASPECT_ARMOUR: coreItemMagicBuilder([`Aspect Armour`], [], [`https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmMH1xQEojk_KlR8HjOytom9Y-RPGmunGT18DhTjBHTjVSkLoYwQTaEPA&s=10`, GIT_HOSTED(`items`, `Arm_Medium.webp`)[1]], [...tags]),
  BLACK_PLATE: coreItemMagicBuilder([`Black Plate`], [], [` `, GIT_HOSTED(`items`, `Arm_Medium.webp`)[1]], [...tags]),
  FOMORIAN_PLATE: coreItemMagicBuilder([`Fomorian Plate`], [], [` `, GIT_HOSTED(`items`, `Arm_Medium.webp`)[1]], [...tags]),
  ACHILLES_ARMOUR_REFORGED: coreItemMagicBuilder([`Achilles' Armour Reforged`], [`Armour`, `Shield`], [` `, GIT_HOSTED(`items`, `Arm_Medium.webp`)[1]], [...tags]),
  MOLON_LABE: coreItemMagicBuilder([`Molon Labe`], [], [` `, GIT_HOSTED(`items`, `Arm_Shield.webp`)[1]], [...tags]),
  MORTIS_GIFT: coreItemMagicBuilder([`Mortis' Gift`], [], [` `, GIT_HOSTED(`items`, `Arm_Medium.webp`)[1]], [...tags]),
  ASPIS_VALIANT_HIPPEIS: coreItemMagicBuilder([`Aspis of Valiant Hippeis`], [], [` `, GIT_HOSTED(`items`, `Arm_Medium.webp`)[1]], [...tags]),
  RAIMENT_WINTER_QUEEN: coreItemMagicBuilder([`Raiment of the Winter Queen`], [], [` `, GIT_HOSTED(`items`, `Arm_Medium.webp`)[1]], [...tags]),
  REAPERS_VESTMENTS: coreItemMagicBuilder([`Vestments of the Reaper`], [], [` `, GIT_HOSTED(`items`, `Arm_Medium.webp`)[1]], [...tags]),
};
