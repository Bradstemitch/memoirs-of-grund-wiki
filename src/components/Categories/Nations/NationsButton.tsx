import React from 'react';
import { EMBLEM, THUMBNAIL } from '../../../images/_images';

function NationButton(nation: any, width: number, nameOverride?: string) {
  let githubLinkCheck = ''
  
  if (nation.imageLoc) {
    githubLinkCheck = `https://github.com/Bradstemitch/memoirs-of-grund-wiki/blob/main/src/images/${nation.imageLoc}?raw=true`
  } 
  else {
    githubLinkCheck = `https://github.com/Bradstemitch/memoirs-of-grund-wiki/blob/main/src/emblems/ZZZ.webp?raw=true`
  }
  // else {
  //     (nameOverride
  //       ? `https://github.com/Bradstemitch/memoirs-of-grund-wiki/blob/main/src/images/characters/ZZZ.webp?raw=true`
  //       : `https://github.com/Bradstemitch/memoirs-of-grund-wiki/blob/main/src/images/emblems/ZZZ.webp?raw=true`)
  // }
  return (
    // <div style={{
    //     'width': width + 'px',
    //     'display': 'inline-block',
    //     'verticalAlign': 'top',
    //     'textAlign': 'center',
    // }}>
    <button
      style={{
        width: width + `px`,
        display: `inline-block`,
        verticalAlign: `top`,
        textAlign: `center`,
        backgroundColor: `white`,
        border: `none`,
      }}
    >
      <img
        src={githubLinkCheck}
        style={{
          width: width - 20 + `px`,
          height: `auto`,
          display: `inline-block`,
        }}
      ></img>
      <p>{nameOverride ? nameOverride : nation.name}</p>
    </button>
    // </div>
  );
}

export default NationButton;
