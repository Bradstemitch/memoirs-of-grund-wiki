import React from 'react';

export const EMBLEM = import.meta.glob(`./emblems/*.webp`, {
  eager: true,
  import: `default`,
});

export const THUMBNAIL = import.meta.glob(`./characters/*.webp`, {
  eager: true,
  import: `default`,
});

export function GIT_HOSTED(fileLoc: string, string: string) {
  if (fileLoc === `emblems`) {
    return [
      `https://github.com/Bradstemitch/memoirs-of-grund-wiki/blob/main/src/images/${fileLoc}/${string}?raw=true`,
      `https://github.com/Bradstemitch/memoirs-of-grund-wiki/blob/main/src/images/${fileLoc}/${string}?raw=true`,
    ]
  }
  else {
    return [
      `https://github.com/Bradstemitch/memoirs-of-grund-wiki/blob/main/src/images/${fileLoc}/${string}?raw=true`,
      `https://github.com/Bradstemitch/memoirs-of-grund-wiki/blob/main/src/images/thumbnails/${fileLoc}/THUMBNAIL_${string}?raw=true`,
    ]
  }
}
