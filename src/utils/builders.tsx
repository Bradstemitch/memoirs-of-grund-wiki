import latinize from 'latinize';
import { GIT_HOSTED, THUMBNAIL } from '../images/_images';

function coreBuilder(
  {
    name,
    filename,
    fileLoc,
    imageLoc,
    thumbImageLoc,
    pronunciation,
    tags }: {
      name: any,
      filename: any,
      fileLoc: any,
      imageLoc: string,
      thumbImageLoc: string,
      pronunciation: any,
      tags: string[]
    }
) {
  return {
    name: name,
    fileName: latinize(filename),
    fileLoc: fileLoc,
    imageLoc: imageLoc,
    thumbImageLoc: thumbImageLoc,
    pronunciation: pronunciation,
    tags: tags,
  };
}

export function coreCharacterBuilder(
  {
    forname,
    surname,
    imageLoc,
    tags,
    pronunciation
  }: {
    forname: string,
    surname: string,
    tags: string[],
    imageLoc?: string[],
    pronunciation?: string
  }
) {
  const nameObj = {
    fore: forname,
    sur: surname,
  };
  const image = imageLoc ? imageLoc : GIT_HOSTED(`characters`, `${latinize((forname + surname).replace(/\s/g, ``))}.webp`)
  return coreBuilder({
    name: nameObj,
    filename: (forname + surname).replace(/\s/g, ``),
    fileLoc: `characters`,
    imageLoc: image[0] || '',
    thumbImageLoc: image[1] || '',
    pronunciation: pronunciation,
    tags: tags
  });
}
export function coreCreatureBuilder(
  name: string,
  creatureType: string,
  species: string,
  faction: string,
  weapons: string[],
  tags: string[],
  group?: string
) {
  return {
    ...coreBuilder({
      name: name,
      filename: (faction + name).replace(/\s/g, ``),
      fileLoc: `creatures`,
      imageLoc: ``,
      thumbImageLoc: ``,
      pronunciation: ``,
      tags: tags
    }),
    creatureType: creatureType,
    species: species,
    faction: faction,
    group: group || ``,
    weapons: weapons,
  };
}

export function coreLocationBuilder(
  name: any,
  pronunciation: string,
  tags: string[]
) {
  return coreBuilder({
    name: name,
    filename: name.toLowerCase(),
    fileLoc: `locations`,
    imageLoc: ``,
    thumbImageLoc: ``,
    pronunciation: pronunciation,
    tags: tags
  });
}
export function coreNationBuilder(
  name: any,
  imageLoc: string[],
  pronunciation: string,
  tags: string[]
) {
  return coreBuilder({
    name: name,
    filename: name.replace(/\s/g, ``),
    fileLoc: `nations`,
    imageLoc: imageLoc[0] || ``,
    thumbImageLoc: imageLoc[1] || ``,
    pronunciation: pronunciation,
    tags: tags
  });
}
export function coreOrganisationBuilder(
  name: any,
  imageLoc: string[],
  tags: string[]) {
  return coreBuilder({
    name: name,
    filename: name.replace(/\s/g, ``),
    fileLoc: `organisation`,
    imageLoc: imageLoc[0] || ``,
    thumbImageLoc: imageLoc[1] || ``,
    pronunciation: ``,
    tags: tags
  });
}
export function coreReligionBuilder(name: any, tags: string[]) {
  return coreBuilder({
    name: name,
    filename: name.replace(/\s/g, ``),
    fileLoc: `religions`,
    imageLoc: ``,
    thumbImageLoc: ``,
    pronunciation: ``,
    tags: tags
  });
}
export function coreSpeciesBuilder(name: any, tags: string[]) {
  return coreBuilder({
    name: name,
    filename: name.replace(/\s/g, ``),
    fileLoc: `species`,
    imageLoc: ``,
    thumbImageLoc: ``,
    pronunciation: ``,
    tags: tags
  });
}

export function detailBuilder(name: any, detail: string) {
  return {
    detail: detail,
    data: { name: name },
  };
}

export function coreItemMagicBuilder(
  name: string[],
  variants: string[],
  imageLoc: string[],
  tags: string[]
) {
  return {
    ...coreBuilder({
      name: name[0],
      filename: name[0].replace(/\s/g, ``),
      fileLoc: `magicItems`,
      imageLoc: imageLoc[0] || ``,
      thumbImageLoc: imageLoc[1] || ``,
      pronunciation: ``,
      tags: tags
    }),
    // variants: variants,
    epitath: name[1] || undefined,
  };
}
