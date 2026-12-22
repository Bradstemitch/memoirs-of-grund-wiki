import { dnd5e_arm_shield } from "../../../armoury/_DnD5e/armour/arm_shield"
import { dnd5e_arm_breastplate } from "../../../armoury/_DnD5e/armour/medium/arm_breastplate"
import { dnd5e_arm_halfPlate } from "../../../armoury/_DnD5e/armour/medium/arm_halfPlate"
import { dnd5e_wep_greataxe } from "../../../armoury/_DnD5e/weapons/melee/axeGreat"
import { dnd5e_wep_dart } from "../../../armoury/_DnD5e/weapons/melee/dart"
import { dnd5e_wep_longsword } from "../../../armoury/_DnD5e/weapons/melee/longsword"
import { dnd5e_wep_shortsword } from "../../../armoury/_DnD5e/weapons/melee/shortsword"
import { dnd5e_wep_spear } from "../../../armoury/_DnD5e/weapons/melee/spear"
import { dnd5e_wep_longbow } from "../../../armoury/_DnD5e/weapons/ranged/longbow"
import { dnd5e_wep_pike } from "../../../armoury/_DnD5e/weapons/wep_martial"
import { dnd5e_wep_dagger } from "../../../armoury/_DnD5e/weapons/wep_simple"
import { magicArmourTraitsDnD5e } from "./armour"
import { magicWeaponTraitsDnD5e } from "./weapons"

/*
TEMPLATE: {
      description: (<>
      <p>
      </p>
    </>),
},
*/
const magicBanners = {
  AQUILA_OF_THE_LOST_LEGION: {
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        Avatar of Jupiter.
        Whenever a friendly creature within 10 ft. of you makes an Attack roll or a Saving Throw, that creature can use its reaction to roll a d4 and add the number rolled to the Attack Roll or Saving Throw.
        “For the Eagle”.
        All of your units gain the following traits:
        Fearless. This unit automatically succeeds on Morale tests.
        Maneuver: Bloody Advance. As a reaction to succeeding on an Attack test, make a DC 15 Command test. On a success, the damage dealt by this unit’s next Power test is doubled. If this attack breaks an opposed unit, you can automatically use the Follow Up maneuver, and any remaining damage is inflicted on any opposed unit that was immediately behind the broken unit.
        Bearer of the Standard. Once per long rest, when you are reduced to 0 hit points, roll a 1d4. You remain alive for a number of rounds equal to the result before you fall unconscious and begin dying. Until you fall unconscious or regain hit points you are immune to all damage.
        Vengeance of the Legions. Once per week, you can use your action to summon the spirits of “The Lost Legion” to aid you in battle. The Lost Legion remains for 24 hours.

      </p>
    </>),
  },
}
const magicStaffs = {
  DRAGONHORN_STAFF: {
    description: (<>
      <p>
        Staff, Varies (Requires Attunement)

        Magic Staff. While holding this staff, you gain a bonus to spell attack rolls and melee damage rolls  as shown in the table below.
        Draconic Affinity. When you cast a spell that deals damage of the type associated with the kind of a dragon that provided the Dragon Horn, you cast that spell at one level higher than the spell slot used. In addition, you can add your Spellcasting modifier to one damage roll of spells of that type.

        Rarity
        Spell Attack Modifier
        Bonus Melee Damage


        Rare
        +1
        (1d4)


        Very Rare
        +2
        (1d4)


        Legendary
        +3
        (2d4)



        Crafting:
        Rare - Adult Dragon Horn
        Very Rare -
        Legendary - Ancient High Dragon Horn x2

      </p>
    </>),
  },
}
const magicWands = {
  DRAGONHORN_WAND: {
    description: (<>
      <p>
        Staff, Varies (Requires Attunement)

        Magic Staff. While holding this staff, you gain a bonus to spell attack rolls and melee damage rolls  as shown in the table below.
        Draconic Affinity. When you cast a spell that deals damage of the type associated with the kind of a dragon that provided the Dragon Horn, you cast that spell at one level higher than the spell slot used. In addition, you can add your Spellcasting modifier to one damage roll of spells of that type.

        Rarity
        Spell Attack Modifier
        Bonus Melee Damage


        Rare
        +1
        (1d4)


        Very Rare
        +2
        (1d4)


        Legendary
        +3
        (2d4)



        Crafting:
        Rare - Adult Dragon Horn
        Very Rare -
        Legendary - Ancient High Dragon Horn x2

      </p>
    </>),
  },
}
const magicWondrousItems = {
  ELIXIR: {
    description: (<>
      <p>
        Potion, Varies

        You regain hit points when you drink this potion. The number of hit points depends on the potion’s rarity, as shown in the Elixir of Healing table. Whatever its potency, the potion’s red liquid glimmers when agitated.

        Elixir of …


        Rarity
        HP Regained


        Healing
        Uncommon
        3d6 + 3


        Greater Healing
        Rare
        6d6 + 6


        Superior Healing
        Very Rare
        12d6 + 12


        Supreme Healing
        Legendary
        15d6 + 30



        Crafting (Alchemy Kit):
        Rarity
        Material
        Uncommon
        Young Dragon Blood (1 vial), High Dragon Wyrmling Blood (1 vial)
        Rare
        Adult Dragon Blood (1 vial), Young High Dragon Blood (1 vial), Oni Blood (1 vial)
        Very Rare
        Ancient Dragon Blood (1 vial), Adult High Dragon Blood (1 vial)
        Legendary
        Ancient High Dragon Blood (1 vial)


      </p>
    </>),
  },
  PETRIFICATION_ELIXIR: {
    description: (<>
      <p>
        Potion, Rare

        When you apply this Elixir to a petrified creature, it acts as if you had cast Greater Restoration
        When you drink this Elixir, you have Advantage on Saving Throws to resist Petrification for 1 hour.

        Crafting (Alchemy Kit):
        Rarity
        Material
        Uncommon
        Young Dragon Blood (1 vial), High Dragon Wyrmling Blood (1 vial)
        Rare
        Adult Dragon Blood (1 vial), Young High Dragon Blood (1 vial), Oni Blood (1 vial)
        Very Rare
        Ancient Dragon Blood (1 vial), Adult High Dragon Blood (1 vial)
        Legendary
        Ancient High Dragon Blood (1 vial)
      </p>
    </>),
  },
}
export const magicItemTraitsDnD5e = {
  ...magicBanners,
  ...magicArmourTraitsDnD5e,
  ...magicWeaponTraitsDnD5e,
  ...magicStaffs,
  ...magicWands,
  ...magicWondrousItems,

  BODHMALLS_LILY: {
    description: (<>
      <p>Fionn went to the Land of Promise to ask his old nurse Bodhmall to kill Diarmuid. Diarmuid was hunting in the forest beside the river Boyne and Bodhmall flew through the air on a flying water-lily.
        Carpet of Flying. Bodhmall’s Lily functions as a Carpet of Flying, however it has a maximum height of 20 ft. off the ground
        You can speak the carpet's command word as an action to make the carpet hover and fly. It moves according to your spoken directions, provided that you are within 30 feet of it.
        Size. 3 ft. x 5 ft.
        Capacity. 200 lb.
        Flying Speed. 80 ft.
        A carpet can carry up to twice the weight shown on the table, but it flies at half speed if it carries more than its normal capacity.
      </p>
    </>),
  },
  DRAGON_STONE: {
    variants: [
      [`DRAGON_STONE_DRAGONSTONE`, `Dragonstone`],
      [`DRAGON_STONE_HIGH_DRAGONSTONE`, `High Dragonstone`],
    ]
  },
  DRAGON_STONE_DRAGONSTONE: {
    description: (<>
      <p>
        A radiant gem taken from a Dragons thorax, and the source of their iconic breath attacks. The gem shares its colour with the species of dragon it was taken from and when observed seems to be filled with a swirling maelstrom of that dragon's element.
        *Type* Resistance. You have resistance to *Type* damage while you are holding this gem in your hand.
        The Dragonstone has ** charges. While holding it, you can use an action to expend 1 or more of its charges to channel a Dragon’s breath weapon attack.
        Each creature within their area must make a DC ** Dexterity saving throw, taking (3d4) *Type* Damage per charge used on a failed save, or half as much damage on a successful one.
        Charges Used  Area of Effect
        1-3           10 ft. cone
        4-5           15 ft. cone
        6-7           30 ft. cone
        The Dragonstone regains 2d6 + 4 expended charges daily at dawn. If you expend the Dragonstone‘s last charge, roll a d20. On a 1, the Dragonstone crumbles into ashes and is destroyed.
        **Type*. This refers to the damage type dealt by the Dragon the Dragonstone was taken from, e.g: Red Dragon = Fire.  The GM chooses the gem's type or determines it randomly.
        ** Three types of Dragonstone are known to exist, each depending on the age of the Dragon it was taken from. The Dragonstone’s type determines the Saving Throw DC for the breath weapon attack, as well as the number of charges and how many charges it regains daily at dawn. The GM chooses the horn's type or determines it randomly.
        Rarity  Dragonstone Type  Saving Throw DC Charges Max Charges Per Use
        Uncommon  Young Dragonstone 14  3 1
        Rare  Adult Dragonstone 15  6 2
        Very Rare Ancient Dragonstone 16  9 3
        Crafting (Arcana):
        Rarity    Material
        Uncommon  Young Dragon Stone
        Rare      Adult Dragon Stone
        Very Rare Ancient Dragon Stone
      </p >
    </>),
  },
  DRAGON_STONE_HIGH_DRAGONSTONE: {
    description: (<>
      <p>
        A radiant gem taken from a High Dragons thorax, and the source of their iconic breath attacks.The gem shares its colour with the species of dragon it was taken from and when observed seems to be filled with a swirling maelstrom of that dragon's element.
        * Type * Resistance.You have resistance to * Type * damage while you are holding this gem in your hand.
        The Dragonstone has ** charges.While holding it, you can use an action to expend 1 or more of its charges to channel a Dragon’s breath weapon attack.
        Each creature within their area must make a DC ** Dexterity saving throw, taking(3d4) * Type * Damage per charge used on a failed save, or half as much damage on a successful one.
        Charges Used  Area of Effect
        1 - 3           10 ft.cone
        4 - 5           15 ft.cone
        6 - 7           30 ft.cone
        The Dragonstone regains 2d6 + 4 expended charges daily at dawn.If you expend the Dragonstone‘s last charge, roll a d20.On a 1, the Dragonstone crumbles into ashes and is destroyed.
        ** Type *.This refers to the damage type dealt by the Dragon the Dragonstone was taken from, e.g: Red Dragon = Fire.The GM chooses the gem's type or determines it randomly.
        ** Three types of Dragonstone are known to exist, each depending on the age of the Dragon it was taken from.The Dragonstone’s type determines the Saving Throw DC for the breath weapon attack, as well as the number of charges and how many charges it regains daily at dawn.The GM chooses the horn's type or determines it randomly.
        Rarity  Dragonstone Type  Saving Throw DC Charges Max Charges Per Use
        Rare
        Young High Dragonstone
        15
        6
        2
        Very Rare
        Adult High Dragonstone
        16
        9
        3
        Legendary
        Ancient High Dragonstone
        17
        12
        4
        Crafting(Arcana):
        Rarity
        Material
        Rare
        Young High Dragon Stone
        Very Rare
        Adult High Dragon Stone
        Legendary
        Ancient High Dragon Stone
      </p >
    </>),
  },
  ELVEN_AMULET: {
    variants: [
      [`ELVEN_AMULET_ALDER`, `Alder`],
      [`ELVEN_AMULET_DROW`, `Drow`],
      [`ELVEN_AMULET_SYLVAN`, `Sylvan`],
    ]
  },
  ELVEN_AMULET_ALDER: {
    description: (<>
      <p>
        While you are in a forest you gain the following benefits
        Gain a + 4 bonus on initiative checks.
        Permanently gain the benefits of Half Cover.
        Advantage on Stealth Checks.
      </p >
    </>),
  },
  ELVEN_AMULET_DROW: {
    description: (<>
      <p>
        While you are not in direct sunlight, you gain the following benefits
        Gain a +4 bonus on initiative checks.
        Darkvision 120ft.
      </p >
    </>),
  },
  ELVEN_AMULET_SYLVAN: {
    description: (<>
      <p>
        While you are in a forest you gain the following benefits
        Gain a + 4 bonus on initiative checks.
        Permanently gain the benefits of Half Cover.
        Advantage on Stealth Checks.
      </p >
    </>),
  },
  MORRIGANS_BAND: {
    description: (<>
      <p>
        <strong>Fate Dice.</strong>
        The band stores a number of ‘fate dice’ equal to the number of feathers attached to it. Each fate dice is a number from 1 - 20 that can be used to change fate. When the band is found, the GM chooses the band’s current dice or determines it randomly.
      </p>
      <p>
        <strong>Change Fate.</strong>
        You can replace any Attack roll, Saving Throw, or Ability Check made by you or a creature that you can see with one of your fate dice. You must choose to do so after the roll, but before the outcome is determined. You change the ‘fate dice’ you have stord to the dice roll it has just replaced. You may only use this feature once per long rest.
      </p>
      <table>
        <tr><th>Rarity</th><th>Feathers</th></tr>
        <tr><td>Rare</td><td>1</td></tr>
        <tr><td>Very Rare</td><td>2</td></tr>
        <tr><td>Legendary</td><td>3</td></tr>
      </table>
    </>),
  },
  STYX_FLASK: {
    description: (<>
      <p>The flash has 8 charges. While it is on your person, you can use a bonus action to drink from the flask of the Styx, using 1 or more of its charges. When drinking from the flask, make a Constitution saving throw at the corresponding DC, regaining the associated hit points on a successful save, or gaining 2 points of Exhaustion on a failed save</p>
      <table>
        <tr><th>Charges</th><th>DC</th><th>Healing</th></tr>
        <tr><td>1</td><td>13</td><td>4d8 + 4</td></tr>
        <tr><td>2</td><td>15</td><td>8d8 + 8</td></tr>
        <tr><td>3</td><td>17</td><td>10d8 + 20</td></tr>
      </table>
      <p>If a creature attempts to drink from the flask more than once per long rest, it immediately fails the Constitution Saving Throw.</p>
      <p>Daily at dawn, the flask regains 1d4-1 expended charges. If you expend the flask's last charge, roll a d6. On a 1, the flask loses its magic and becomes just a normal flask.</p>
    </>),
  },
}