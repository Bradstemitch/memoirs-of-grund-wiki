import { GIT_HOSTED } from '../../../images/_images';
import { coreNationBuilder } from '../../../utils/builders';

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

const ARCADIA = {
    ARCADIA_ASSERE: coreNationBuilder(`Assere`, GIT_HOSTED(`emblems`,`ArcadiaAssere.webp`), ``, [``, `City State`]),
    ARCADIA_CERESSE: coreNationBuilder(`Ceresse`, GIT_HOSTED(`emblems`,`ArcadiaCeresse.webp`), ``, [``, `City State`]),
    ARCADIA_COMINO: coreNationBuilder(`Comino`, GIT_HOSTED(`emblems`,`ArcadiaComino.webp`), ``, [``, `City State`]),
}

const BRYTTH = {
    BRYTTH_ALBION: coreNationBuilder(`Albion`, GIT_HOSTED(`emblems`,`Brytth.webp`), ``, [``, `Petty Kingdom`]),
    BRYTTH_CAMBRIA: coreNationBuilder(`Cambria`, GIT_HOSTED(`emblems`,`Brytth.webp`), ``, [``, `Petty Kingdom`]),
    BRYTTH_GLYNDEN: coreNationBuilder(`Glynden`, GIT_HOSTED(`emblems`,`Brytth.webp`), ``, [``, `Petty Kingdom`]),
}

const FOMOIRE = {
    FOMOIRE_ANUNDING: coreNationBuilder(`Clan Anunding`, GIT_HOSTED(`emblems`,`Fomoire.webp`), ``, [``, `Tribal`]),
    FOMOIRE_CIONAOITH: coreNationBuilder(`Clan Cionaoith`, GIT_HOSTED(`emblems`,`Fomoire.webp`), ``, [``, `Tribal`]),
    FOMOIRE_HADHOGUNG: coreNationBuilder(`Clan Hadhogung`, GIT_HOSTED(`emblems`,`Fomoire.webp`), ``, [``, `Tribal`]),
    FOMOIRE_HERMUNDING: coreNationBuilder(`Clan Hermunding`, GIT_HOSTED(`emblems`,`Fomoire.webp`), ``, [``, `Tribal`]),
    FOMOIRE_MORTUNG: coreNationBuilder(`Clan Mortung`, GIT_HOSTED(`emblems`,`Fomoire.webp`), ``, [``, `Tribal`]),
    FOMOIRE_MUIREANN: coreNationBuilder(`Clan Muireann`, GIT_HOSTED(`emblems`,`Fomoire.webp`), ``, [``, `Tribal`]),
    FOMOIRE_OTRYGGUND: coreNationBuilder(`Clan Otryggund`, GIT_HOSTED(`emblems`,`Fomoire.webp`), ``, [``, `Tribal`]),
    FOMOIRE_YRIING: coreNationBuilder(`Clan Yriing`, GIT_HOSTED(`emblems`,`Fomoire.webp`), ``, [``, `Tribal`]),
}

const GOL = {
    GOL_CRAB: coreNationBuilder(`Golscrab`, GIT_HOSTED(`emblems`,`Gol.webp`), ``, [``, `Tribal`]),
    GOL_YAK: coreNationBuilder(`Golyak`, GIT_HOSTED(`emblems`,`Gol.webp`), ``, [``, `Tribal`]),
}

const KRASAHEIM = {
    KRASAHEIM_TELLAND: coreNationBuilder(`Clan Telland`, GIT_HOSTED(`emblems`,`Krasaheim.webp`), ``, [``, `Petty Kingdom`]),
    KRASAHEIM_KNAY: coreNationBuilder(`Clan Knay`, GIT_HOSTED(`emblems`,`Krasaheim.webp`), ``, [``, `Petty Kingdom`]),
}

const MESSAR = {
    MESSAR_ATREA: coreNationBuilder(`Atrea`, GIT_HOSTED(`emblems`,`Messar.webp`), ``, [``, `Petty Kingdom`]),
    MESSAR_BABACA: coreNationBuilder(`Babaca`, GIT_HOSTED(`emblems`,`Messar.webp`), ``, [``, `Petty Kingdom`]),
    MESSAR_BRECCA: coreNationBuilder(`Brecca`, GIT_HOSTED(`emblems`,`MessarBrecca.webp`), ``, [``, `Petty Kingdom`]),
    MESSAR_ETHYE: coreNationBuilder(`Ethye`, GIT_HOSTED(`emblems`,`MessarEthye.webp`), ``, [``, `Petty Kingdom`]),
    MESSAR_MAARRA: coreNationBuilder(`Maarra`, GIT_HOSTED(`emblems`,`Messar.webp`), ``, [``, `Petty Kingdom`]),
    MESSAR_NEAXE: coreNationBuilder(`Neaxe`, GIT_HOSTED(`emblems`,`MessarNeaxe.webp`), ``, [``, `Petty Kingdom`]),
    MESSAR_SEAXE: coreNationBuilder(`Seaxe`, GIT_HOSTED(`emblems`,`MessarSeaxe.webp`), ``, [``, `Petty Kingdom`]),
    MESSAR_SUDAR: coreNationBuilder(`Sudar`, GIT_HOSTED(`emblems`,`Messar.webp`), ``, [``, `Petty Kingdom`]),
    MESSAR_TRIFE: coreNationBuilder(`Trife`, GIT_HOSTED(`emblems`,`MessarTrife.webp`), ``, [``, `Petty Kingdom`]),
    MESSAR_WEAXE: coreNationBuilder(`Weaxe`, GIT_HOSTED(`emblems`,`MessarWeaxe.webp`), ``, [``, `Petty Kingdom`]),
}

const MYCENAEAN_LEAGUE = {
    MYCENAEAN_LEAGUE_AEGINA: coreNationBuilder(`Aegina Polis`, GIT_HOSTED(`emblems`,`MycenaeanLeagueAegina.webp`), ``, [`Mycenae`, `City State`]),
    MYCENAEAN_LEAGUE_ELAE: coreNationBuilder(`Elae Polis`, GIT_HOSTED(`emblems`,`MycenaeanLeagueElae.webp`), ``, [`Mycenae`, `City State`]),
    MYCENAEAN_LEAGUE_KNOSSOS: coreNationBuilder(`Knossos Polis`, GIT_HOSTED(`emblems`,`MycenaeanLeagueKnossos.webp`), ``, [`Mycenae`, `City State`]),
    MYCENAEAN_LEAGUE_LACONIA: coreNationBuilder(`Laconia Polis`, GIT_HOSTED(`emblems`,`MycenaeanLeagueLaconia.webp`), ``, [`Mycenae`, `City State`]),
    MYCENAEAN_LEAGUE_LERNA: coreNationBuilder(`Lerna Polis`, GIT_HOSTED(`emblems`,`MycenaeanLeagueLerna.webp`), ``, [`Mycenae`, `City State`]),
    MYCENAEAN_LEAGUE_MYCENAE: coreNationBuilder(`Mycenae Polis`, GIT_HOSTED(`emblems`,`MycenaeanLeagueMycenae.webp`), ``, [`Mycenae`, `City State`]),
}

export const NATION_Core_HumanRealms = {
    ACRE: coreNationBuilder(`Bishopric of Acre`, GIT_HOSTED(`emblems`,`ArcadiaAcre.webp`), ``, [`Acre`, `Kingdom`]),
    AKITSUDO: coreNationBuilder(`Akitsudan Empire`, GIT_HOSTED(`emblems`,`Akitsudo.webp`), ``, [`Akitsudo`, `Empire`, `Human Realm`]),
    ALLAIRE: coreNationBuilder(`Allairan Empire`, GIT_HOSTED(`emblems`,`Allaire.webp`), ``, [`Allaire`, `Empire`, `Human Realm`]),
    ARCADIA: coreNationBuilder(`Republic of Arcadia`, GIT_HOSTED(`emblems`,`Arcadia.webp`), ``, [``, `Empire`, `Human Realm`]),
    ...ARCADIA,
    BRYTTH: coreNationBuilder(`Kingdom of Brytth`, GIT_HOSTED(`emblems`,`Brytth.webp`), ``, [`Brytth`, `Kingdom`, `Human Realm`]),
    ...BRYTTH,
    CALETH: coreNationBuilder(`Calethean Empire`, GIT_HOSTED(`emblems`,`Caleth.webp`), ``, [`Caleth`, `Empire`, `Human Realm`]),
    CARNA: coreNationBuilder(`Senātus Populusque Cārnānus`, GIT_HOSTED(`emblems`,`Carna.webp`), ``, [`Carna`, `Empire`, `Human Realm`]),
    FOMOIRE: coreNationBuilder(`Fomorian Clans`, GIT_HOSTED(`emblems`,`Fomoire.webp`), ``, [`Fomoire`, `Kingdom`, `Human Realm`]),
    ...FOMOIRE,
    GOL: coreNationBuilder(`Gol Clans`, GIT_HOSTED(`emblems`,`Gol.webp`), ``, [``, `Kingdom`, `Human Realm`]),
    ...GOL,
    KEBECH: coreNationBuilder(`Kebech`, GIT_HOSTED(`emblems`,`Kebech.webp`), ``, [`Kebech`, `Empire`, `Human Realm`]),
    KRASAHEIM: coreNationBuilder(`Isle of Krasaheim`, GIT_HOSTED(`emblems`,`Krasaheim.webp`), ``, [``, `Kingdom`, `Human Realm`]),
    ...KRASAHEIM,
    MESSAR: coreNationBuilder(`Messan Heptarchy`, GIT_HOSTED(`emblems`,`Messar.webp`), `May - sar`, [`Messar`, `Kingdom`, `Human Realm`]),
    ...MESSAR,
    MYCENAEAN_LEAGUE: coreNationBuilder(`Mycenaean League`, GIT_HOSTED(`emblems`,`MycenaeanLeague.webp`), ``, [`Mycenae`, `Kingdom`, `Human Realm`]),
    ...MYCENAEAN_LEAGUE,
    NAGRA: coreNationBuilder(`Nagra`, GIT_HOSTED(`emblems`,`ZZZ.webp`), ``, [`Nagra`, `Empire`, `Human Realm`]),
    TUATHA_DE_DANANN: coreNationBuilder(`Tuatha de Danann`, GIT_HOSTED(`emblems`,`TuathaDeDanann.webp`), ``, [`Tuatha`, `Kingdom`, `Human Realm`]),
    DUREGAR: coreNationBuilder(`Duregar`, GIT_HOSTED(`emblems`,`ZZZ.webp`), ``, [`Duregar`, `Kingdom`, `Dwarven Realm`]),
    URUK: coreNationBuilder(`Uruk`, GIT_HOSTED(`emblems`,`ZZZ.webp`), ``, [`Uruk`, `Kingdom`, `Orc Realm`]),
    STRIX: coreNationBuilder(`Strix`, GIT_HOSTED(`emblems`,`ZZZ.webp`), ``, [`Strix`, `City State`, `Minor Realm`]),
};

export const NATION_Core_ElvenRealms = {
    DROW: coreNationBuilder(`Drow Empire`, GIT_HOSTED(`emblems`,`Drow.webp`), ``, [`Drow`, `Empire`, 'Elven Realm',]),
    SYLVAN: coreNationBuilder(`Sylvan Realms`, GIT_HOSTED(`emblems`,`Sylvan.webp`), ``, [`Sylvan`, `Kingdom`, 'Elven Realm']),
    SYLVAN_ORCHID: coreNationBuilder(`Orchid Hall`, GIT_HOSTED(`emblems`,`Sylvan.webp`), ``, [`Sylvan`, `City State`]),
}

export const NATION_Core_GoblinRealms = {
    GOBLIN_EMPIRE_ERD: coreNationBuilder(`Zrol Erd`, GIT_HOSTED(`emblems`,`GoblinErd.webp`), ``, [``, `Tribal`, `Goblin Realm`]),
    GOBLIN_EMPIRE_JAAX: coreNationBuilder(`Ferd Jaax`, GIT_HOSTED(`emblems`,`GoblinJaax.webp`), ``, [``, `Tribal`, `Goblin Realm`]),
    GOBLIN_EMPIRE_KAAK: coreNationBuilder(`Zrol Kaak`, GIT_HOSTED(`emblems`,`GoblinKaak.webp`), ``, [``, `Tribal`, `Goblin Realm`]),
    GOBLIN_EMPIRE_KLIR: coreNationBuilder(`Ferd Klir`, GIT_HOSTED(`emblems`,`GoblinKlir.webp`), ``, [``, `Tribal`, `Goblin Realm`]),
    GOBLIN_EMPIRE_SRALB: coreNationBuilder(`Zrol Sralb`, GIT_HOSTED(`emblems`,`GoblinSralb.webp`), ``, [``, `Tribal`, `Goblin Realm`]),
}