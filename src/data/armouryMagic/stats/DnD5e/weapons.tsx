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

const namedMagicWeapons = {
  ACHILLES_SPEAR: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  ASCALON: {
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        It has 3 charges, and it regains 1d3 expended charges daily at dawn. When you fail a Saving Throw against a dragon while carrying it, you can use your reaction to expend 1 of its charges to succeed on that Saving Throw instead.
      </p>
      <p>
        You can use your action to summon a weapon in your empty hand. You can choose either a Longsword or a Lance as the form this weapon takes each time you summon it. You are proficient with it while you wield it.
      </p>
      <p>
        This weapon disappears if it is more than 5 feet away from you for 1 minute or more. It also disappears if you use this feature again, if you dismiss the weapon (no action required), or if you die.
      </p>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this magic weapon.
        As a bonus action, you may morph Ascalon into a Lance or back to its original form
      </p>
      <p>
        <strong><em>{`   Dragonslayer. `}</em></strong>
        When you hit a dragon with this weapon, the dragon takes an extra 3d6 damage. For the purpose of this weapon, "dragon" refers to any creature with the dragon type, including dragon turtles and wyverns.

      </p>
    </>),
  },
  ASSASSINS_KISS: {
    type: 'Weapon',
    base: dnd5e_wep_dagger(false, 1),
    rarity: 'Very Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +3 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Poisoned. `}</em></strong>
        When you hit a creature it takes an additional 4d6 Poison damage and must make a DC 15 Constitution saving throw or be poisoned for 1 minute.
      </p>
    </>),
  },
  BALMUNG: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  BEAGALLTACH: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  CALADBOLG: {
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Random Properties. `}</em></strong>
        Caladbolg has the following random properties:
        <ul>
          <li>
            1 minor beneficial property
          </li>
          <li>
            1 major beneficial property
          </li>
          <li>
            1 minor detrimental property
          </li>
          <li>
            1 major detrimental property
          </li>
        </ul>

      </p>
      <p>
        <strong><em>{`   Hill Cleaver. `}</em></strong>
        Caladbolg deals double damage to objects and structures
      </p>
      <p>
        <strong><em>{`   Three Great Strokes. `}</em></strong>
        You can use an action to speak Caladbolg’s command word, sweeping it in an arc before you, cleaving a 60-ft cone. Each creature in that area must make a DC 18 Dexterity saving throw, taking (8d6 + 30) Force Damage.
      </p>
    </>),
  },
  CLARENT: {
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Sword of the King. `}</em></strong>
        Clarent can only be attuned by the being it deems to possess qualities worthy of a monarch.
      </p>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon and deal an additional die of its Damage.
      </p>
      <p>
        <strong><em>{`   Random Properties. `}</em></strong>
        Clarent has the following random properties:
        <ul>
          <li>
            1 minor beneficial property
          </li>
          <li>
            1 major beneficial property
          </li>
          <li>
            1 minor detrimental property
          </li>
          <li>
            1 major detrimental property
          </li>
        </ul>
      </p>
      <p>
        Blessings of Danu. While attuned to Clarent, you gain the following benefits:
        <li>
          <ul>
            Your Charisma score changes to 27. If your Charisma is already equal to or greater than this score, this ability has no effect on you.
          </ul>
          <ul>
            You have Advantage on Charisma (Persuasion) checks made to interact with Good creatures.
          </ul>
          <ul>
            While attuned to Clarent, the divine magic of the sword causes you to age more slowly. For every 10 years that pass, your body ages only 1 year.
          </ul>
        </li>
      </p>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        Holy Weapon. When you first draw Excalibur at the start of combat, you may speak the sword's name to cast Holy Weapon (DC 17) upon it as a free action. Once this ability is used it cannot be used again until the next dawn.
        Radiant Sword of the King. As an action, you, and all allies within a 30 foot radius centered on you, gain 20 temporary hit points and a 1d8 Combat Inspiration, as per the Valor Bard's Combat inspiration ability, to be used in the next 10 minutes. Once this ability is used it cannot be used again until a day the next dawn.
      </p>
    </>),
  },
  COSGARACH_MHOR: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  CRUADH_CHOSGARACH: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  DURENDAL: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  DYRNWYN: {
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +2 bonus to attack and damage rolls made with this Magic Weapon. When you hit an Undead with it, that target takes an extra 1d8 radiant damage.
        ???. This item appears to be a Longsword hilt. While grasping the hilt, you can use a Bonus Action to cause a blade of pure Radiance to spring into existence, or make the blade disappear. While the blade exists, this magic Longsword has the Finesse property. If you are proficient with shortswords or longswords, you are proficient with the sun blade.
        ???. The sword's luminous blade emits bright light in a 15-foot radius and dim light for an additional 15 feet. The light is sunlight. While the blade persists, you can use an action to expand or reduce its radius of bright and dim light by 5 feet each, to a maximum of 30 feet each or a minimum of 10 feet each.

      </p>
    </>),
  },
  EXCALIBUR: {
    type: 'Weapon',
    base: [
      dnd5e_wep_shortsword(false, 1),
      dnd5e_wep_longsword(false, 1),
    ],
    rarity: 'Artifact',
    description: (<>
      <p>
        <strong><em>{`   Properties Gift of The Lady of The Lake. `}</em></strong>
        Excalibur can only be attuned by the being it is gifted to by the Lady of The Lake and by those who the wielder allows to use it.
      </p>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +3 bonus to attack and damage rolls made with this Magic Weapon and deal an additional die of its Damage. Additionally, you may make a Ranged Weapon Attack using your Charisma with a normal range of 20 feet and a long range of 60 feet. When you hit with a Ranged Attack using this weapon, it deals (1d8) Radiant Damage or, if the target is a Fiend or Undead, (2d8) Radiant Damage.
      </p>
      <p>
        <strong><em>{`   Random Properties. `}</em></strong>
        Excalibur has the following randomly determined properties:
        2 minor beneficial properties
        1 major beneficial property
        2 minor detrimental properties
      </p>
      <p>
        Sword of Sharpness.
        Excalibur functions as a Sword of Sharpness.
        When you Attack an object with this magic sword and hit, maximize your weapon damage dice against the target.
        When you Attack a creature with this weapon and roll a 20 on the Attack roll, that target takes an extra 4d6 slashing damage.
        Then roll another d20. If you roll a 20, you lop off one of the target’s limbs, with the effect of such loss determined by the GM.
        If the creature has no limb to sever, you lop off a portion of its body instead.
        In addition, you can speak the sword’s Command word to cause the blade to shed bright light in a 10-foot radius and dim light for an additional 10 feet. Speaking the Command Word again or sheathing the sword puts out the light.
      </p>
      <p>
        Blessings of Danu. While attuned to Excalibur, you gain the following benefits:
        Your Charisma score changes to 23. If your Charisma is already equal to or greater than this score, this ability has no effect on you.
        You have Advantage on Charisma (Persuasion) checks made to interact with Good creatures.
        While attuned to Excalibur, the divine magic of the sword causes you to age more slowly. For every 10 years that pass, your body ages only 1 year.
      </p>
      <p>
        Holy Weapon.
        When you first draw Excalibur at the start of combat, you may speak the sword's name to cast Holy Weapon (DC 17) upon it as a free action. Once this ability is used it cannot be used again until the next dawn.
      </p>
      <p>
        Radiant Sword of the King.
        As an action, you, and all allies within a 30 foot radius centered on you, gain 20 temporary hit points and a 1d8 Combat Inspiration, as per the Valor Bard's Combat inspiration ability, to be used in the next 10 minutes. Once this ability is used it cannot be used again until a day the next dawn.
      </p>
      <p>
        Excalibur’s Scabbard
      </p>
      <p>
        Restoration.
        While you wear the scabbard, you stabilize whenever you are dying at the start of Your Turn. In addition, whenever you roll a Hit Die to regain Hit Points, double the number of Hit Points it restores. When you are reduced to 0 Hit Points but not killed outright, you can drop to 1 hit point instead. You can’t use this feature again until you finish a Long Rest.
      </p>
      <p>
        Excalibur and its Scabbard
      </p>
      <p>
        In addition the the bonuses from Excalibur and Excalibur’s Scabbard, you gain:
        Resistance to Piercing and Slashing damage.
        You do not bleed, however your hit points can be reduced as normal.
        Attacks made with Excalibur ignore all resistances and immunities.
      </p>
      <p>
        Light of 30 Torches.
        As an action, you can expend 1 charge to cause the blade to give off the brilliant light of 30 torches, shedding bright light in a 150-foot radius and dim light for an additional 150 feet. When a creature enters the bright lit area for the first time on a turn or starts its turn there, you can force it to make a DC 10 Constitution saving throw. On a failure, the creature is blinded until the end of their next turn. On a success, they are immune to this effect for the next 24 hours. The light lasts for 1 hour, or until you fall unconscious or dismiss it as a bonus action.
      </p>
    </>),
  },
  EXETUS: {
    type: 'Weapon',
    base: dnd5e_wep_longbow(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        As a bonus action, speak a command word for following benefits
        Shield Breaker. If the Attack Roll is 13 or greater before adding Dexterity or Proficiency, it hits even if it does not exceed the target's AC.
        Hellfire. ?.
        “Always wound on a 2+”
        Lancer. ?.
        “S10 vs vehicles or d3 wounds”
      </p>
    </>),
  },
  FAILNAUGHT: {
    type: 'Weapon',
    base: dnd5e_wep_longbow(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        When making an attack with this bow, instead of rolling to hit, the target must make a DC 25 Dexterity Saving Throw, taking half damage on a success

        Longbow

        Gain a bonus damage equal to your proficiency bonus

      </p>
    </>),
  },
  FANGS_OF_CERBERUS: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  FIACLA: {
    type: 'Weapon',
    base: dnd5e_wep_greataxe(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +2 bonus to attack and damage rolls made with this Magic Weapon.
        Frost Brand. Fiacla functions as a Frost brand.
        When you hit with an attack using this magic sword, the target takes an extra (1d6) Cold Damage. In addition, while you hold the sword, you have resistance to fire damage.
        In freezing temperatures, the blade sheds bright light in a 10-foot radius and dim light for an additional 10 feet.
        When you draw this weapon, you can extinguish all non-magical flames within 30 feet of you. This property can be used no more than once per hour.
      </p>
    </>),
  },
  FRAGARACH: {
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
      </p>
    </>),
  },
  GAE_ASSAIL: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  GAE_BULG: {
    type: 'Weapon',
    base: dnd5e_wep_spear(false, 2),
    rarity: 'Artifact',
    description: (<>
      <p>
        Scáthach’s Gift. To become attuned to Gae Bolg the wielder must complete special training. This requires 10 days of downtime, during which the player must travel to the wilderness and use the spear to defeat a beast of Large or greater size in single combat.
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +3 bonus to attack and damage rolls made with this Magic Weapon and deal an additional die of its Damage. In addition when you attack a creature with this weapon, you score a critical hit on a 19 or 20.
        You must not be wearing armour to use these additional powers.
        Gáe Bulg. When thrown, Gáe Bulg deals an additional (2d6) points of damage and impales its victim. The target must succeed on a DC 20 Strength saving throw or become immobile as the spear roots them to the ground. Immobile foes cannot take the move action. If they take any other actions, they must succeed on a DC 20 Constitution saving throw or take an additional (2d6) points of damage from the weapon’s barbs as the spines twist and tear their internal organs. To remove the weapon, the target must succeed on a DC 20 Constitution saving throw, and takes damage as though they had been hit. On a failure, they remain immobile.
        Scáthach’s Blessing. The wielder of Gáe Bulg gains proficiency in Acrobatics and Athletics, or doubles their bonus with these skills if they are already proficient.

      </p>
    </>),
  },
  GAE_BUIDHE: {
    type: 'Weapon',
    base: dnd5e_wep_spear(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        Magic Weapon (Gáe Buidhe). You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
    </>),
  },
  GAE_DEARG: {
    type: 'Weapon',
    base: dnd5e_wep_pike(false, 1),
    rarity: 'Legendary',
    description: (<>
      <p>
        Magic Weapon (Gáe Dearg). You gain a +2 bonus to attack and damage rolls made with this Magic Weapon.
        Hit Points lost to this weapon’s damage can be regained only through a short or Long Rest, rather than by regeneration, magic, or any other means.
        Once per turn, when you hit a creature with an Attack using this Magic Weapon, you can wound the target. At the start of each of the wounded creature’s turns, it takes 1d4 necrotic damage for each time you’ve wounded it, and it can then make a DC 15 Constitution saving throw, Ending the Effect of all such wounds on itself on a success. Alternatively, the wounded creature, or a creature within 5 feet of it, can use an action to make a DC 15 Wisdom (Medicine) check, Ending the Effect of such wounds on it on a success.

      </p>
    </>),
  },
  GRAM: {
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        Dragonslayer. When you hit a dragon with this weapon, the dragon takes an extra 3d6 damage. For the purpose of this weapon, "dragon" refers to any creature with the dragon type, including dragon turtles and wyverns.

      </p>
    </>),
  },
  LUIN: {
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +2 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
    </>),
  },
  ODYSSEUS_BOW: {
    type: 'Weapon',
    base: dnd5e_wep_longbow(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  SHARD: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
}

const magicWeapons = {
  ALDER_BLADE: {
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to Attack and Damage Rolls made with this Magic Weapon. In addition:
        <strong><em>{`   Arcane Channelling. `}</em></strong>
        You gain a +1 bonus to Spell Attack Rolls and Spell Save DC.
        <strong><em>{`   Elven Blade. `}</em></strong>
        When you take the attack action, you may make one additional attack with this weapon as a Bonus Action.
        <strong><em>{`   Mithril. `}</em></strong>
        Gains the Light and Finesse properties, in addition the weapon counts as silvered.
        <strong><em>{`   Spellcasting Focus. `}</em></strong>
        You may use the Alder Blade as a spellcasting focus, regardless of your spellcasting class.
      </p>
    </>),
  },
  BODHMALLS_DARTS: {
    type: 'Weapon',
    base: dnd5e_wep_dart(false, 1, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        Armourbane.
        <strong><em>{`   Armourbane. `}</em></strong>
        An attack roll of 15 or higher automatically hits a target if it is wearing non-magical medium or heavy armour.
      </p>
      <p>
        Poisoned.
        When you hit a creature it takes an additional 1d4 Poison damage and must make a DC 15 Constitution saving throw or be poisoned for 1 minute.
      </p>
    </>),
  },
  ELVEN_BLADE: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  ELVEN_BOW: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  FIREBOW: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  JADE: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  MAC_AN_LUIN: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  MERVEILLEUSE: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  MORALLTACH: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  MYRMIDON_SPEAR: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  SECACE: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  SOMMERSWERD: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  SYLVAN_BOW: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  TALON: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  TRACE: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  TONBOKIRI: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  XIPHOS_PELEUS: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  JOHNNY_JUMP_UP: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  KNIGHT_ELIXIR: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  CORRBOLG: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  DRAGONBONE_WEAPON: { //TODO
    type: 'Weapon',
    base: dnd5e_wep_longsword(false, 1),
    rarity: 'Rare',
    description: (<>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +1 bonus to attack and damage rolls made with this Magic Weapon.
      </p>
      <p>
        <strong><em>{`   Mighty. `}</em></strong>
        Odysseus’ Bow can only be used by those with 17 or higher strength, adding both the user's strength and dexterity modifiers to its damage rolls. Additionally it deals double damage to inanimate objects.
      </p>
    </>),
  },
  /*Dragonbone Weapon

Weapon (See Below), Varies

You regain hit points when you drink this potion. The number of hit points depends on the potion’s rarity, as shown in the Elixir of Healing table. Whatever its potency, the potion’s red liquid glimmers when agitated.
Rarity    Attack & Damage Roll Modifier   Bonus Damage
Rare      +1                              (1d6) <Type> Damage
Very Rare +2                              (1d6) <Type> Damage
Legendary
+3
(2d6) <Type> Damage

*<Type>. This refers to the damage type dealt by the High Dragon the Dragonstone was taken from, e.g: Red Dragon = Fire

Arrows, Bolts & Bullets

Weapon (Arrow, Bolt or Bullet), Varies

   Magic Ammunition. You have a bonus to attack and damage rolls made with this piece of magic ammunition and deal bonus damage as shown in the Dragonbone Weapon table above. Once it hits a target, the ammunition is no longer magical.

Crafting (Smiths Tools):
Rare - Young High Dragon Bone, Adult Dragon Bone
Very Rare - Adult High Dragon Bone, Ancient Dragon Bone
Legendary - Ancient High Dragon Bone

Axes, Swords & Polearms

Weapon (Any Piercing or Slashing), Varies

   <strong><em>{`   Magic Weapon. `}</em></strong>
        You have a bonus to attack and damage rolls made with this magic weapon and deal bonus damage as shown in the Dragonbone Weapon table above

Crafting (Smiths Tools):
Rare - Young High Dragon Bone, Adult Dragon Bone
Very Rare - Adult High Dragon Bone, Ancient Dragon Bone
Legendary - Ancient High Dragon Bone



Dragonhorn Bow

Weapon (Longbow), Varies

   <strong><em>{`   Magic Weapon. `}</em></strong>
        You deal bonus damage with this Magic Weapon, as shown in the table below. In addition when you attack a creature with this weapon, you score a critical hit on a 19 or 20.
*<Type>. This refers to the damage type dealt by the High Dragon the Dragonstone was taken from, e.g: Red Dragon = Fire
Rarity
Str Required
Bonus Damage


Rare
11
(1d4)


Very Rare
13
(2d4)


Legendary
15
(2d6)




Crafting:
Rare - 
Very Rare - 
Legendary - Ancient High Dragonhorn

High Dragonhorn Bow

Weapon (Longbow), Varies (Requires Attunement)

   <strong><em>{`   Magic Weapon. `}</em></strong>
        You deal bonus damage with this Magic Weapon, as shown in the table below. In addition when you attack a creature with this weapon, you score a critical hit on a 19 or 20.
*<Type>. This refers to the damage type dealt by the High Dragon the Dragonstone was taken from, e.g: Red Dragon = Fire
Rarity
Radius
Damage


Rare
15 ft.
(4d4)


Very Rare
30 ft.
(6d4)


Legendary
60 ft.
(6d8)




Crafting:
Rare - 
Very Rare - 
Legendary - Ancient High Dragonhorn
*/
}

const magicWeapon_Umbra = {
  UMBRA: {
    description: (<div>
      <p>
        <strong><em>{`   Magic Weapon. `}</em></strong>
        You gain a +2 bonus to attack and damage rolls made with this Magic Weapon, which deals Psychic Damage instead of Slashing Damage. In addition, the Sword of Shadows ignores Immunity to Psychic Damage, treating it as Resistance instead.
      </p>
      <p>
        <strong><em>{`   Ethereal Blade. `}</em></strong>
      </p>
      <p>
        <strong><em>Cursed. </em></strong>
      </p>
      <strong><em>Split Weapon. </em></strong>
      While you are attuned to at least 1 piece of this set, you can attune to the other pieces without using an attunement slot.
      <table>
        <thead>
          <tr><th>Items Attuned</th><th>Benefits</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Melee Weapon attacks deal an additional die of their damage</td></tr>
          <tr><td>2</td><td>-</td></tr>
          <tr><td>3</td><td>Magic Weapon becomes +3 bonus</td></tr>
          <tr><td>4</td><td>-</td></tr>
          <tr><td>5</td><td>Melee Weapon attacks deal two additional die of their damage</td></tr>
          <tr><td>6</td><td>-</td></tr>
          <tr><td>7</td><td>Melee Weapon attacks deal three additional die of their damage</td></tr>
        </tbody>
      </table>
    </div>),
    splitItem: [
      [`UMBRA_ENVY`, `Envy`],
      [`UMBRA_GLUTTONY`, `Gluttony`],
      [`UMBRA_GREED`, `Greed`],
      [`UMBRA_LUST`, `Lust`],
      [`UMBRA_PRIDE`, `Pride`],
      [`UMBRA_SLOTH`, `Sloth`],
      [`UMBRA_WRATH`, `Wrath`],
    ]
  },
  UMBRA_ENVY: {
    type: `Wondrous Item`,
    rarity: `Rare`,
    description: (<>
      <p>
        Shrouded by Shadow. You cloak yourself in shadow, Wisdom (Perception) checks made to see you have disadvantage, and you have advantage on Dexterity (Stealth) checks made to hide, as the shadows shift to camouflage you. Cloaking or uncloaking yourself in shadows requires an action.
      </p>
    </>),
  },
  UMBRA_GLUTTONY: {
    type: `Wondrous Item`,
    rarity: `Rare`,
    description: (<>
      <p>
        functions as a sword of life stealing, additionally
        Once per turn when you kill one or more creatures with Umbra, you regain hit points equal to three times Umbras current strength. You don't gain this benefit for killing constructs or undead.
      </p>
    </>),
  },
  UMBRA_GREED: {
    description: (<>
      <p>
      </p>
    </>),
  },
  UMBRA_LUST: {
    description: (<>
      <p>
        You can use an action to cast charm person (save DC 13) with no maximum duration (A creature that passes its save against Umbral Lust's Charm Person automatically passes its saves against this ability for the next 24 hours). As long as you maintain concentration on the spell, you can use a bonus action to send a telepathic message to a creature you are focused on. It can reply--using a bonus action to do so--while your focus on it continues.
        While focusing on a creature with charm person, you can use an action to cast the suggestion spell (save DC 13) on that creature. Once used, the suggestion property can't be used again until the next dawn.
      </p>
      <table>
        <thead>
          <tr><th>Umbra Strength</th><th>DC</th><th>Simultaneous Targets</th><th>Suggestion Charges</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>13</td><td>1</td><td>1</td></tr>
          <tr><td>3</td><td>15</td><td>2</td><td>2</td></tr>
          <tr><td>5</td><td>17</td><td>3</td><td>3</td></tr>
          <tr><td>7</td><td>19</td><td>4</td><td>4</td></tr>
        </tbody>
      </table>
    </>),
  },
  UMBRA_PRIDE: {
    type: `Wondrous Item`,
    rarity: `Rare`,
    description: (<>
      <p>
        You can use an action to call forth your servants. In response, shadows subservient to umbra appear within 60 feet of you. They return to Umbra after 1 hour or when they drop to 0 hit points. Once you call your retinue, it can't be repeated again until 7 days have passed.
        The current strength of Umbra determines how many shadows answer its summons.
      </p>
      <table>
        <thead>
          <tr><th>Umbra Strength</th><th>Shadows</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>1d4+1</td></tr>
          <tr><td>3</td><td>2d4+2</td></tr>
          <tr><td>5</td><td>3d4+3</td></tr>
          <tr><td>7</td><td>4d4+4</td></tr>
        </tbody>
      </table>
      <p>
        When 1 hour has passed, you can prevent a number of shadows equal to your proficiency bonus + charisma bonus from returning to umbra, they will follow your instructions until you next call forth your servants, where they and any shadows they create will return to umbra after 1 hour
      </p>
    </>),
  },
  UMBRA_SLOTH: {
    description: (<>
      <p>
      </p>
    </>),
  },
  UMBRA_WRATH: {
    description: (<>
      <p>
      </p>
    </>),
  },
}

export const magicWeaponTraitsDnD5e = {
  ...namedMagicWeapons,
  ...magicWeapons,
  ...magicWeapon_Umbra,
}