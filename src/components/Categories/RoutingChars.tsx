import React from 'react';
import { Link, Outlet, Route, Routes } from 'react-router-dom';
import { CharacterList } from '../../data/_CharacterList';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import { StyledTab } from '../../utils/common';
import TabPanel from '@mui/lab/TabPanel';
import { categoryBuilder } from '../../data/CategoryList';
import { Table, TableCell, TableRow } from '@mui/material';
import { THUMBNAIL } from '../../images/_images';
import WikiPageBuilder from './wikiPage';
import ImageButton from './Nations/NationsButton';

function CharacterRouting(props: any) {
  const [value, setValue] = React.useState(`Affiliation`);
  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };
  return (
    <Routes>
      <Route path="/" element={
        <div>
          <Outlet />
        </div>
      }
      >
        <Route index element={
          <div>
            <h2>Characters</h2>
            <TabContext value={value}>
              <TabList onChange={handleChange} aria-label="lab API tabs example" >
                <StyledTab label={`Affiliation`} value={`Affiliation`} />
                <StyledTab label={`Species`} value={`Species`} />
                <StyledTab label={`None`} value={`None`} />
              </TabList>

              <TabPanel value={`Affiliation`}>
                {affiliationLayout()}
              </TabPanel>
              <TabPanel value={`Species`}>
                {speciesLayout()}
              </TabPanel>
              <TabPanel value={`None`}>
                {CharacterList.map((character) => {
                  return (
                    <Link key={character.fileName + `-creaturePage-Link`} to={`/${character.fileLoc}/${character.fileName}`} >
                      {ImageButton({ item: character, width: 80, nameOverride: `${character.name.fore} ${character.name.sur}` })}
                    </Link>
                  )

                })}
              </TabPanel>
            </TabContext>
          </div>} />
        {CharacterList.map((char) => {
          return (
            <Route key={char.fileName + `-creaturePage-Route`}
              path={char.fileName}
              element={<WikiPageBuilder key={char.fileName + `-creaturePage-CreatureBox`} width={`100%`} height={`auto`} roleplaySystem={props.roleplaySystem} context={char} />}
            />);
        })}
      </Route>
    </Routes>
  );
}

function affiliationLayout() {
  const factions: any = [
    categoryBuilder(`Elven Realm`, null, [
      categoryBuilder(`Alder Kingdom`, null),
      categoryBuilder(`Sylvan Realms`, null),
      categoryBuilder(`Drow Empire`, null),
    ]),
    categoryBuilder(`Human Realm`, null, [
      categoryBuilder(`Akitsudan Empire`, null),
      categoryBuilder(`Allairan Empire`, null),
      categoryBuilder(`Republic of Arcadia`, null),
      categoryBuilder(`Brytthonic Kingdoms`, null),
      categoryBuilder(`S.P.Q.C`, null),
      categoryBuilder(`Fomorian Clans`, null),
      categoryBuilder(`Gol Tribes`, `Gol Tribes`),
      categoryBuilder(`Kebech`, null),
      categoryBuilder(`Isle of Krasaheim`, null),
      categoryBuilder(`Legion`, null),
      categoryBuilder(`Messan Heptarchy`, null),
      categoryBuilder(`Mycenaean League`, null),
      categoryBuilder(`Damocles`, `Damocles`, [``]),
      categoryBuilder(`Vindictis`, `Vindictis`, [``]),
    ]),
    categoryBuilder(`Dryad`, null, [``]),
    categoryBuilder(`Primordial`, null, [``]),
    categoryBuilder(`Promethean`, null, [``]),
  ];

  return (
    <Table size="small" aria-label="purchases" >
      <tbody>
        {
          factions.map((faction: any) => {
            const withFaction = CharacterList.filter((i: any) => i.tags!.some((e: any) => e === faction.plural));
            const factionSubCategories = faction.subCat.map((e: any) => e.single)
            const noSubCategories = withFaction.filter((i: any) => !i.tags!.some((e: any) => factionSubCategories.includes(e)))
            const withSubCategories = withFaction.filter((i: any) => i.tags!.some((e: any) => factionSubCategories.includes(e)))

            return (
              <>
                <TableRow>
                  <TableCell colSpan={2}>
                    <strong> {faction.plural} </strong>
                  </TableCell>
                </TableRow>

                {tobenamed(noSubCategories, '')}

                {faction.subCat && faction.subCat.map((system: any) => {
                  return (
                    <>
                      {tobenamed(withSubCategories.filter((i: any) => i.tags!.some((e: any) => e === system.searchCat)), system.single)}
                    </>
                  );
                })}

              </>
            );

          })}
      </tbody >
    </Table >
  )

}

function speciesLayout() {
  const species: any = [
    categoryBuilder(`Demon`, null, [``]),
    categoryBuilder(`Dragon`, null, [``]),
    categoryBuilder(`Dwarf`, null, [``]),
    categoryBuilder(`Elf`, `Elves`, [
      categoryBuilder(`Alder`, `Alder`),
      categoryBuilder(`Sylvan`, null),
      categoryBuilder(`Drow`, `Drow`),
    ]),
    categoryBuilder(`Fey`, `Fey`, [
      categoryBuilder(`Dryad`, null),
    ]),
    categoryBuilder(`Human`, null, [
      // categoryBuilder(`Akitsudo`, null),
      // categoryBuilder(`Allaire`, null),
      // categoryBuilder(`Brytth`, null),
      // categoryBuilder(`Carne`, null),
      // categoryBuilder(`Damocles`, null),
      // categoryBuilder(`Fomoire`, null),
      // categoryBuilder(`Gol`, `Gol`),
      // categoryBuilder(`Krasaheim`, null),
      // categoryBuilder(`Legion`, null),
      // categoryBuilder(`Messar`, null),
      // categoryBuilder(`Mycenae`, null),
      // categoryBuilder(`Vindictis`, null),
    ]),
    categoryBuilder(`Primordial`, null, [``]),
  ]
  return (
    <Table size="small" aria-label="purchases">
      <tbody>
        {
          species.map((currentSpecies: any) => {
            const withSpecies = CharacterList.filter((i: any) => i.tags!.some((e: any) => e === currentSpecies.single));
            const currentSpeciesSubSpecies = currentSpecies.subCat.map((e: any) => e.single)
            const noSubSpecies = withSpecies.filter((i: any) => !i.tags!.some((e: any) => currentSpeciesSubSpecies.includes(e)))
            const withSubSpecies = withSpecies.filter((i: any) => i.tags!.some((e: any) => currentSpeciesSubSpecies.includes(e)))
            return (
              <>
                <TableRow>
                  <TableCell colSpan={2}>
                    <strong>
                      {currentSpecies.plural} </strong>
                  </TableCell>
                </TableRow>

                {tobenamed(noSubSpecies, '')}

                {currentSpecies.subCat && currentSpecies.subCat.map((system: any) => {
                  return (
                    <>
                      {tobenamed((withSubSpecies.filter((i: any) => i.tags!.some((e: any) => e === system.searchCat))), system.single)}
                    </>
                  )
                })}
              </>
            )

          })}
      </tbody>
    </Table>
  )
}

function tobenamed(activeList: any, name: string) {
  return (
    <TableRow sx={{ '& > .MuiTableCell-root': { borderBottom: `unset`, }, }} key={name + `-creaturesRouting-creatureSubType-tableRow`} >
      <TableCell style={{ minWidth: `65px`, width: `70px`, textAlign: `right`, verticalAlign: `top`, paddingRight: 0, }} >
        <strong>{name}</strong>
      </TableCell>
      <TableCell>
        {activeList.map((character: any) => {
          return (
            <Link key={character.fileName + `-creaturePage-Link`} to={`/${character.fileLoc}/${character.fileName}`} >
              {ImageButton({ item: character, width: 80, nameOverride: `${character.name.fore} ${character.name.sur}` })}
            </Link>
          );
        })}
      </TableCell>
    </TableRow>
  );

}
export default CharacterRouting;

