import React from 'react';
import { EMBLEM, THUMBNAIL } from '../../../images/_images';

function ImageButton({ item, width, nameOverride, imageBool }: { item: any; width: number; nameOverride?: string, imageBool?: boolean }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };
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
          }}
        ></img>
      }
      <p style={{ margin: '4px', textAlign: 'center' }}>{nameOverride ? nameOverride : item.name}</p>
    </button>
    // </div>
  );
}

export default ImageButton;
