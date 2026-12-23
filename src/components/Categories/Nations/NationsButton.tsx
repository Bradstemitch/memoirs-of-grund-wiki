import React from 'react';
import latinize from 'latinize';

import { EMBLEM, THUMBNAIL } from '../../../images/_images';
import { ARMOURY_Core } from '../../../data/__DATA_Core';
import { magicItemTraitsDnD5e } from '../../../data/armouryMagic/stats/DnD5e/_stats';

function ImageButton({
  item,
  width,
  nameOverride,
  imageBool,
  rarityBool,
}: {
  item: any;
  width: number;
  nameOverride?: string,
  imageBool?: boolean,
  rarityBool?: boolean,
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };
  const rarity = rarityBool ?
    magicItemTraitsDnD5e[latinize(item.name).split(` `).join(`_`).replace(/[^\w.]|\s_-/g, ``).toUpperCase()] && magicItemTraitsDnD5e[latinize(item.name).split(` `).join(`_`).replace(/[^\w.]|\s_-/g, ``).toUpperCase()].rarity
    : ''
  const borderBool = rarityBool ? `solid` : `none`
  const rarityBorder = (
    rarity === `Common` ? `lightGrey` :
      rarity === `Uncommon` ? `lightGreen` :
        rarity === `Rare` ? `lightBlue` :
          rarity === `Very Rare` ? `lightpink` :
            rarity === `Legendary` ? `gold` :
              rarity === `Artifact` ? `purple` :
                `transparent`
  )

  return (
    // <div style={{
    //     'width': width + 'px',
    //     'display': 'inline-block',
    //     'verticalAlign': 'top',
    //     'textAlign': 'center',
    // }}>
    <button
      onClick={scrollToTop}
      className='ImageButton'
      style={{
        width: width + `px`,
      }}
    >
      {item.thumbImageLoc === undefined ? '' :
        <img
          src={item.thumbImageLoc}
          style={{
            width: width - 20 + `px`,
            minHeight: width - 20 + `px`,
            display: `inline-block`,
            borderStyle: borderBool,
            borderColor: rarityBorder,
            // borderColor: `gold`
          }}
        ></img>
      }
      <p style={{ margin: '4px', textAlign: 'center' }}>{nameOverride ? nameOverride : item.name}</p>
    </button>
    // </div>
  );
}

export default ImageButton;
