import styled from 'styled-components';
import Data from '../data/data.json';
import cssVariables from '../styles/variables.json';

const { inner } = Data;
const { keyboard } = cssVariables;

// C4〜B5 の2オクターブ
const startIndex = inner.keyButtons.findIndex((key) => key.value === 'C4');
const keys = inner.keyButtons.slice(startIndex, startIndex + 24);
const whiteKeyCount = 14;
const whiteKeyWidth = 100 / whiteKeyCount;

const positionedKeys = keys.reduce((list, key) => {
  const whiteIndex = list.filter((item) => !item.black).length;
  const black = key.className.includes('b_key');
  const left = black ? whiteIndex * whiteKeyWidth - whiteKeyWidth / 2 : whiteIndex * whiteKeyWidth;
  return [...list, { ...key, black, left }];
}, []);


// CSS in JS
const Figure = styled.figure`
  container-type: inline-size;
  max-width: 520px;
  margin: 0 0 30px;
  padding: min(6%, 31px) min(6%, 31px) min(5%, 26px);
  background: ${keyboard.bgColor};
  color: ${cssVariables.variable.textColor_w};
  text-align: center;
  box-shadow: 0 0 15px 2px rgb(0 0 0 / 10%);
  @media (max-width: 600px) {
    padding: 4%;
  }
  .keyboard {
    position: relative;
    width: 100%;
    aspect-ratio: 518 / 118;
    font-size: 2.4cqw;
    line-height: 1;
  }
  .key {
    position: absolute;
    top: 0;
    width: ${whiteKeyWidth}%;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    span {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 1.7em;
      height: 1.7em;
      border-radius: 50%;
    }
  }
  .w_key {
    height: 100%;
    padding-bottom: 1.2cqw;
    background: ${keyboard.whiteKey};
    border: 1px solid ${keyboard.bgColor};
    color: ${keyboard.whiteKeyText};
  }
  .b_key {
    z-index: 1;
    height: 64%;
    padding-bottom: 2.4cqw;
    background: ${keyboard.blackKey};
    border: 1px solid ${keyboard.blackKeyText};
    border-top-width: 0;
    color: ${keyboard.blackKeyText};
  }
  .w_key.exclusion {
    background: ${keyboard.whiteKeyExclusion};
  }
  .b_key.exclusion {
    background: ${keyboard.blackKeyExclusion};
  }
  .w_key.current,
  .w_key.root {
    background: ${keyboard.whiteKeyCurrent};
  }
  .b_key.current,
  .b_key.root {
    background: ${cssVariables.variable.baseColor};
  }
  .w_key.root span {
    background: ${cssVariables.variable.baseColor};
    color: ${keyboard.blackKeyText};
  }
  .b_key.root span {
    background: ${keyboard.whiteKeyCurrent};
    color: ${keyboard.whiteKeyText};
  }
  .name {
    margin: 4cqw 0 1cqw;
    font-size: max(14px, 3.6cqw);
    font-weight: bold;
    line-height: 1.25;
  }
  .detail {
    margin: 0;
    font-size: max(11px, 2.6cqw);
    line-height: 1.6;
  }
`;


// Component
function ChordFigure({ chordName }: { chordName: string }) {
  const chord = inner.chordTypes.find((type) => type.chordName === chordName);
  const offsets = chord.chordKeys.map((key) => key - 1);
  const notes = offsets.map((offset) => keys[offset].keyName);
  const label = `C${chord.chordName}: ${notes.join(', ')}`;

  return (
    <Figure role="img" aria-label={`${chord.chordValue} ${label}`}>
      <div className="keyboard" aria-hidden="true">
        {positionedKeys.map((key, index) => {
          const state = index === 0 ? ' root' : offsets.includes(index) ? ' current' : '';
          return (
            <div key={key.value} className={`key ${key.className}${state}`} style={{ left: `${key.left}%` }}>
              <span>{key.keyName}</span>
            </div>
          );
        })}
      </div>
      <div aria-hidden="true">
        <p className="name">{chord.chordValue}</p>
        <p className="detail">構成音: {chord.chordKeys.join(', ')}</p>
        <p className="detail">{label}</p>
      </div>
    </Figure>
  );
}

export default ChordFigure;
