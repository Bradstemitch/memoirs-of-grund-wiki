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
import { magicWeaponTraitsDnD5e } from "./weapons"

const namedMagicArmour = {
  BLACK_PLATE: {
    type: 'Armour',
    base: dnd5e_arm_halfPlate(false),
    rarity: 'Rare',
    description: (<>
      <p>
        Random Properties.
        The Black Plate has the following random properties:
        1 minor beneficial property
        1 major beneficial property
        1 minor detrimental property
        1 major detrimental property
      </p>
      <p>
        Evil Resistance.
        The suit of armour grants resistance to Necrotic damage while worn.
      </p>
      <p>
        Berserker’s Frenzy.
        As an action, the wearer of the Black Plate can speak its command word. Upon doing so the wearer gains +1 to all Strength checks, -1 to all Wisdom checks, +3 AC, +5 to Melee Attack and Damage Rolls, +20 ft. of movement speed, immunity to Frightened or Charmed and Advantage on Dexterity and Constitution saves. At the start of every turn the wearer is using Berserker’s Frenzy, they must succeed on a DC 12 Wisdom Saving Throw or suffer the effects of Berserker’s Fury.
      </p>
      <p>
        Berserker’s Fury.
        On the first round of combat involving the wearer, whenever the wearer becomes frightened or whenever something that makes the wearer angry happens, they must succeed a DC 12 Wisdom saving throw or have Berserker’s Fury activate. To end the Berserker Fury effects, the wearer must use a bonus action to make a DC 19 Wisdom saving throw, kill all creatures within a 100 ft. radius of the wearer, be magically put to sleep, or die.
      </p>
      <p>
        While Berserker’s Fury is active, the wearer activates Berserker’s Frenzy as a free action, and must move toward the nearest creature, friend or foe (ignoring any creatures of size tiny) and make an attack with every opportunity. They can not speak or understand any languages, and any creatures that attempt to telepathically communicate with them must succeed a DC 14 Charisma saving throw or be frightened for 1 minute. The frightened creature may reattempt this saving throw and the end of their turn.
      </p>
      <p>
        Undying Fury.
        If the wearer's hit points fall to 0 while under the effects of Berserker’s Frenzy, they can not fall unconscious. When the wearer's negative hit points is equivalent to or greater than the wearers maximum hit point total the wearer dies immediately.
      </p>
      <p>
        Vampires gain the following benefits while wearing the Black Plate:
        <li>
          <ul>
            While wearing the Black Plate you are immune to the effects of sunlight.
          </ul>
          <ul>
            You can go for a month without needing to consume blood.
          </ul>
        </li>
      </p>
      <p>
        Destroying the Black Plate.
        The Black Plate is indestructible like most artifacts, however, it can be destroyed by being swallowed by a good-aligned solar or some of the other more powerful good entities of the upper planes.
      </p>
    </>),
  },
}
const magicArmour = {
  ZZZZZ: {
    type: 'Armour',
    base: dnd5e_arm_halfPlate(false),
    rarity: 'Rare',
    description: (<>
      <p>
        Random Properties.
        The Black Plate has the following random properties:
        1 minor beneficial property
        1 major beneficial property
        1 minor detrimental property
        1 major detrimental property
      </p>
      <p>
        Evil Resistance.
        The suit of armour grants resistance to Necrotic damage while worn.
      </p>
      <p>
        Berserker’s Frenzy.
        As an action, the wearer of the Black Plate can speak its command word. Upon doing so the wearer gains +1 to all Strength checks, -1 to all Wisdom checks, +3 AC, +5 to Melee Attack and Damage Rolls, +20 ft. of movement speed, immunity to Frightened or Charmed and Advantage on Dexterity and Constitution saves. At the start of every turn the wearer is using Berserker’s Frenzy, they must succeed on a DC 12 Wisdom Saving Throw or suffer the effects of Berserker’s Fury.
      </p>
      <p>
        Berserker’s Fury.
        On the first round of combat involving the wearer, whenever the wearer becomes frightened or whenever something that makes the wearer angry happens, they must succeed a DC 12 Wisdom saving throw or have Berserker’s Fury activate. To end the Berserker Fury effects, the wearer must use a bonus action to make a DC 19 Wisdom saving throw, kill all creatures within a 100 ft. radius of the wearer, be magically put to sleep, or die.
      </p>
      <p>
        While Berserker’s Fury is active, the wearer activates Berserker’s Frenzy as a free action, and must move toward the nearest creature, friend or foe (ignoring any creatures of size tiny) and make an attack with every opportunity. They can not speak or understand any languages, and any creatures that attempt to telepathically communicate with them must succeed a DC 14 Charisma saving throw or be frightened for 1 minute. The frightened creature may reattempt this saving throw and the end of their turn.
      </p>
      <p>
        Undying Fury.
        If the wearer's hit points fall to 0 while under the effects of Berserker’s Frenzy, they can not fall unconscious. When the wearer's negative hit points is equivalent to or greater than the wearers maximum hit point total the wearer dies immediately.
      </p>
      <p>
        Vampires gain the following benefits while wearing the Black Plate:
        <li>
          <ul>
            While wearing the Black Plate you are immune to the effects of sunlight.
          </ul>
          <ul>
            You can go for a month without needing to consume blood.
          </ul>
        </li>
      </p>
      <p>
        Destroying the Black Plate.
        The Black Plate is indestructible like most artifacts, however, it can be destroyed by being swallowed by a good-aligned solar or some of the other more powerful good entities of the upper planes.
      </p>
    </>),
  },
}
const magicArmour_AchillesArmourRef = {
  ACHILLES_ARMOUR_REFORGED: {
    description: (<>
      <p>
        <strong><em>{`   Instinctive Fear. `}</em></strong>
        While wearing any piece of this armour set, you can use an action to expend a Charge. Each creature within a 60-ft. cone must succeed on a DC 13 Wisdom Saving Throw or become Frightened of you for 1 minute. At the end of each of its turns, a creature can repeat the saving throw, Ending the Effect on itself on a success.
      </p>
      <p>
        <strong><em>{`   Cursed. `}</em></strong>
        Critical hits against you deal an additional 14 Damage of their type
      </p>
      <p>
        <strong><em>{`   Split Item. `}</em></strong>
        While you are attuned to at least 1 piece of this set, you can attune to the other pieces without using an attunement slot.  In addition if you are attuned to multiple pieces, you gain the following benefits.
        <table>
          <thead>
            <tr><th>Items Attuned</th><th>Charges</th><th>Benefits</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>1</td><td>-</td></tr>
            <tr><td>2</td><td>2</td><td>You gain a +1 bonus to your AC while you have equipped 2 pieces of this set.</td></tr>
            <tr><td>3</td><td>3</td><td>Inspire Fear now only affects creatures of your choice.</td></tr>
            <tr><td>4</td><td>5</td><td>Your bonus to AC increases to +2 while you have equipped 4 pieces of this set.</td></tr>
            <tr><td>5</td><td>8</td><td>Inspire Fear affects creatures within 60 ft. of you instead of a 60-ft. cone</td></tr>
          </tbody>
        </table>
      </p>
    </>),
    splitItem: [
      [`ACHILLES_ARMOUR_REFORGED_CORINTHIAN`, `Helmet of Achilles`],
      [`ACHILLES_ARMOUR_REFORGED_BREASTPLATE`, `Breastplate of Achilles`],
      [`ACHILLES_ARMOUR_REFORGED_WRISTGUARDS`, `Wristguards of Achilles`],
      [`ACHILLES_ARMOUR_REFORGED_GREAVES`, `Greaves of Achilles`],
      [`ACHILLES_ARMOUR_REFORGED_SHIELD`, `Shield of Achilles`],
    ]
  },
  ACHILLES_ARMOUR_REFORGED_CORINTHIAN: {
    type: 'Wondrous Item',
    rarity: 'Rare',
    description: (<>
      <p>
        While wearing this helmet, the DC of Instinctive Fear increases to 17
      </p>
    </>),
  },
  ACHILLES_ARMOUR_REFORGED_BREASTPLATE: {
    type: 'Armour',
    base: dnd5e_arm_breastplate(false),
    rarity: 'Rare',
    description: (<>
      <p>
        While you are wearing this armour and are not incapacitated, all Bludgeoning, Piercing, and Slashing damage that you take is reduced by 5.
      </p>
    </>),
  },
  ACHILLES_ARMOUR_REFORGED_WRISTGUARDS: {
    type: 'Wondrous Item',
    rarity: 'Rare',
    description: (<>
      <p>
        +1 ac while not wearing heavy armour or half-plate
        While you are wearing these wristguards, the Thrown property of Spears and Javelins becomes 60/180 ft.
        weapons deal 1 extra die of damage when thrown
      </p>
    </>),
  },
  ACHILLES_ARMOUR_REFORGED_GREAVES: {
    type: 'Wondrous Item',
    rarity: 'Rare',
    description: (<>
      <p>
        While you are wearing these greaves you may dash as a bonus action.
        when dashing you may go an additional 10ft
      </p>
    </>),
  },
  ACHILLES_ARMOUR_REFORGED_SHIELD: {
    type: 'Armour',
    base: dnd5e_arm_shield(false),
    rarity: 'Rare',
    description: (<>
      <p>
        As a bonus action you can cause all attacks against you to suffer disadvantage until your next turn, this can only be done twice per day.
        You can spend an amount of movement equal to half your speed to have three-quarters cover until the start of your next turn. If you do this, then you have disadvantage on attack rolls and when you are an obstacle to a target you grant three-quarters cover instead of half cover.
      </p>
    </>),
  },
}
const magicArmour_AspectArmour = {
  ASPECT_ARMOUR: {
    type: 'Armour',
    base: dnd5e_arm_halfPlate(false),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   The Union. `}</em></strong>
        As an action, you can activate or deactivate The Union. A single suit of Aspect Armour provides no benefit from The Union unless another character with another suit of the same kind is within range.
        All characters wearing Aspect Armour within range of one another can communicate telepathically among themselves, and their minds mesh in a close joining. If one such character is aware of a particular danger, they all are. If one character in a group is not flat-footed, none of them are. No such character in a group is considered flanked unless all of them are.
      </p>
      <p>
        <strong><em>{`   Sentience. `}</em></strong>
        The Aspect Armour is filled with the souls of those who died wearing it, while wearing the armour they merge with the wearer ... (mechanics).
      </p>
      <p>
        <strong><em>{`   Split Item. `}</em></strong>
        While you are attuned to the Aspect Armour, you can attune to up to 6 of the following pieces without using an attunement slot, however you can only attune to a maximum of 2 wrist crystals at once. In addition if you are attuned to multiple pieces, you gain the following benefits.
      </p>
      <table>
        <thead>
          <tr><th>Slotted Crystals</th><th>The Union</th></tr>
        </thead>
        <tbody>
          <tr><td>0</td><td>30ft</td></tr>
          <tr><td>1</td><td>60ft</td></tr>
          <tr><td>2</td><td>90ft</td></tr>
          <tr><td>3</td><td>120ft</td></tr>
          <tr><td>4</td><td>150ft</td></tr>
          <tr><td>5</td><td>180ft</td></tr>
          <tr><td>6</td><td>240ft</td></tr>
        </tbody>
      </table>
    </>),
    splitItem: [
      [`ASPECT_ARMOUR_DHALA`, `The Ḍhāla`],
      [`ASPECT_ARMOUR_PATA`, `The Pata (Wrist)`],
      [`ASPECT_ARMOUR_FORCE`, `The ??? (Wrist)`],
    ]
  },
  ASPECT_ARMOUR_DHALA: {
    type: 'Wondrous Item',
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   The Ḍhāla. `}</em></strong>
        Grants the following number of Temporary Hit Points. While these hit points remain you have +2 AC.
      </p>

      <table>
        <thead>
          <tr><th>Slotted Crystals</th><th>Temporary Hit Points</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>40</td></tr>
          <tr><td>3</td><td>60</td></tr>
          <tr><td>5</td><td>80</td></tr>
        </tbody>
      </table>
    </>),
  },
  ASPECT_ARMOUR_PATA: {
    type: 'Wondrous Item',
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   The Pata. `}</em></strong>
        Shortsword that deals an extra die of damage, Force Damage, May use Charisma instead of Strength/Dex.
      </p>

      <table>
        <thead>
          <tr><th>Slotted Crystals</th><th>Attack/Damage Bonus</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>1</td></tr>
          <tr><td>3</td><td>2</td></tr>
          <tr><td>5</td><td>3</td></tr>
        </tbody>
      </table>
    </>),
  },
  ASPECT_ARMOUR_FORCE: {
    type: 'Wondrous Item',
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   The ??? (Wrist). `}</em></strong>
        You gain the eldritch blast cantrip and the repelling blast evocation as if you were a warlock.
      </p>

      <table>
        <thead>
          <tr><th>Slotted Crystals</th><th>Damage Bonus</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>0</td></tr>
          <tr><td>2</td><td>1</td></tr>
          <tr><td>3</td><td>2</td></tr>
          <tr><td>4</td><td>3</td></tr>
          <tr><td>5</td><td>4</td></tr>
          <tr><td>6</td><td>5</td></tr>
        </tbody>
      </table>
    </>),
  },
}
const magicArmour_ReapersVestments = {
  REAPERS_VESTMENTS: {
    description: (<>
      <p>
        Items Attuned Benefits
        1
        2
        3             When you are reduced to 0 Hit Points but not killed outright, you can drop to 1 hit point instead. You can’t use this feature again until you finish a Long Rest.
        4             You gain the aBility to pass between the planes in a blink of an eye. When you use the Attack action, you can teleport up to 30 ft. before each attack to an unoccupied space you can see.
        If you attack at least two different creatures with the action, you can make one additional attack with it against a third creature.
        Ranger: Horizon Walker Conclave with Distant Strike can make one additional attack with it against a fourth creature after the third.
        5

      </p>
    </>),
    splitItem: [
      [`REAPERS_VESTMENTS_EVE`, `Eve`],
      [`REAPERS_VESTMENTS_TEMPORAL_BRACER`, `Temporal Bracer`],
      [`REAPERS_VESTMENTS_BLACK_RING`, `Black Ring`],
      [`UMBRA_LUST`, `Lust`],
      [`UMBRA_PRIDE`, `Pride`],
      [`UMBRA_SLOTH`, `Sloth`],
      [`UMBRA_WRATH`, `Wrath`],
    ]
  },
  REAPERS_VESTMENTS_EVE: {
    description: (<>
      <p>
        You gain a +2 bonus to AC and Saving Throws while wearing Eve.
        Resistance to Bludgeoning, Piercing and Slashing damage from non-magical weapons.
        While you are wearing Eve, you stabilise whenever you are dying at the start of Your Turn. In addition, whenever you roll a Hit Die to regain Hit Points, double the number of Hit Points it restores.
        Acts as a fully usable prosthetic for lost limbs

      </p>
    </>),
  },
  REAPERS_VESTMENTS_TEMPORAL_BRACER: {
    description: (<>
      <p>
        Temporal Shift. You can use an action to activate the bracer and cast the teleport spell. If your intended destination is highly familiar to you (spent at least a month there), there is no chance of a mishap or arriving somewhere unexpected. You can't use this property again until 3 days have passed.

      </p>
    </>),
  },
  REAPERS_VESTMENTS_BLACK_RING: {
    description: (<>
      <p>
      </p>
    </>),
  },
}
export const magicArmourTraitsDnD5e = {
  ...namedMagicArmour,
  ...magicArmour,
  ...magicArmour_AchillesArmourRef,
  ...magicArmour_AspectArmour,
  ...magicArmour_ReapersVestments,
}