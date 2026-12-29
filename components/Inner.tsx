import React, { useState, useEffect, useRef }  from 'react';
import styled from 'styled-components';
import Data from '../data/data.json';
import cssVariables from '../styles/variables.json';

const { inner } = Data;
import * as Tone from 'tone';


// CSS in JS
const keyWidth = '37px'
const whiteKeyCount = 28

const CoadPlayer = styled.div`
  color: #fff;
  #key {
    max-width: calc(${keyWidth} * ${whiteKeyCount});
    margin: 0 auto;
    overflow-x: scroll;
    .key_inner {
      background: #333;
      width: calc(${keyWidth} * ${whiteKeyCount});
      display: block;
      padding: 0 0 10px;
      position: relative;
      button {
        width: ${keyWidth};
        text-align: center;
        display: inline-block;
      }
      .w_key {
        background: #FFF;
        border: 1px solid #333;
        color: #000;
        padding:  90px 0 10px;
      }
      .b_key {
        position: absolute;
        z-index: 10;
        top: 0;
        margin: 0 -20px;
        padding: 34px 0 0;
        background: #000;
        border: 1px solid #fff;
        border-top-width: 0;
        color: #fff;
        height: 75px;
      }
      .w_key.exclusion {
        background: #ccc;
      }
      .b_key.exclusion {
        background: #444;
      }
      .w_key.current,
      .w_key.root {
        background: #edced2;
      }
      .b_key.current,
      .b_key.root {
        background: ${cssVariables.variable.baseColor};
      }
      .root span {
        display: inline-block;
        width: 26px;
        height: 26px;
        margin: -5px 0;
        line-height: 26px;
        border-radius: 50%;
      }
      .w_key.root span {
        background: ${cssVariables.variable.baseColor};
        color: #fff;
      }
      .b_key.root span {
        background: #edced2;
        color: #000;
      }
    }
  }

  #chord_text {
    margin: 15px 0;
    text-align: center;
    h2 {
      margin: 0 0 5px;
      font-size: 20px;
      color: #fff;
      line-height: 1.25;
    }
    p {
      margin: 0;
    }
  }

  #chord_types {
    margin: 0 auto ;
    max-width: 700px;
    border: 1px solid #eee;
    border-radius: 10px;
    padding: 10px 10px 0;
    text-align: left;
    dl {
      padding: 5px 0 0;
      display: flex;
      margin: 0;
      &:not(:last-child) {
        border-bottom: 1px solid #eee;
      }
      dt {
        font-weight: bold;
        width: 15%;
      }
      dd {
        margin: 0;
        display: inline-block;
        width: 85%;
        label {
          margin: 0 10px 10px 0;
          display: inline-block;
          &:hover {
            cursor: pointer;
          }
        }
      }
    }
  }
`;


// Component
function Inner() {
  // Hooks
  const [synth, setSynth] = useState(null);
  const [rootNote, setRootNote] = useState<string | null>(null);
  const [rootKey, setRootKey] = useState('-');
  const [chordsInterval, setChordInterval] = useState('-');
  const [chordValue, setChordValue] = useState(inner.chordTypes[0].chordValue);
  const [chordName, setChordName] = useState(inner.chordTypes[0].chordName);
  const [chordKeys, setChordKeys] = useState(inner.chordTypes[0].chordKeys.join(','));
  const keyElement = useRef<HTMLInputElement>(null);
  const keyScrollElement = useRef<HTMLDivElement>(null);


  // オブジェクト設定
  interface chordTypes {
    chordValue: string;
    chordName: string;
    chordKeys: number[];
  };

  interface keyButtons {
    value: string;
    className: string;
    onClick: boolean;
    keyName: string;
  };

  interface chordTypeButtons {
    id: string;
    value: string;
    cohrdTypeName: string;
    defaultChecked: boolean;
  };


  // シンセ設定
  useEffect(() => {
    setSynth(new Tone.PolySynth().toDestination());
  },[]);


  // 初期表示で C4 を左端に見せる
  useEffect(() => {
    const firstRootKey = keyElement.current.querySelector<HTMLButtonElement>(`button[value="${inner.keys[0][0]}"]`);
    if (firstRootKey) {
      keyScrollElement.current.scrollLeft = firstRootKey.offsetLeft;
    }
  },[]);


  // 鍵盤リセット
  const resetKey = (): void => {
    const keyElements: HTMLCollection = keyElement.current.children;
    for (let i = 0; i < keyElements.length; i++) {
      keyElements[i].classList.remove('current', 'root');
    }
  };


  // 鍵盤カレント
  const currentKey = (currentChord: string[], root: string): void => {
    const keyElements: HTMLCollection = keyElement.current.children;
    for (let i = 0; i < keyElements.length; i++) {
      const getKeyElement: HTMLButtonElement = keyElements[i] as HTMLButtonElement;
      const keyText: string = getKeyElement.value;
      if (keyText === root) {
        keyElements[i].classList.add('root');
      } else if (currentChord.includes(keyText)) {
        keyElements[i].classList.add('current');
      }
    }
  };


  // 鍵盤の構成音のテキスト取得
  const chordKeysText = (chord: string[], root: string): string[] => {
    return chord.map((note: string) => {
      const noteName: string = note.slice(0, -1);
      return note === root ? `[${noteName}]` : noteName;
    });
  };


  // コードの色と文字を表示
  const showChord = (root: string, currentChord: string[]): void => {
    resetKey();
    currentKey(currentChord, root);
    setRootNote(root);
    setRootKey(root.slice(0, -1));
    setChordInterval(chordKeysText(currentChord, root).join(', '));
  };


  // 鍵盤クリックイベント
  const clickKey = (e: React.MouseEvent<HTMLButtonElement>): void => {
    const KeyValue: string = e.currentTarget.value;
    const getCurrentChord: string[] = getChord(KeyValue, getChordTypes(chordValue));
    showChord(KeyValue, getCurrentChord);

    synth.triggerAttackRelease(getCurrentChord, 0.4);
  };


  // コードタイプ取得
  const getChordTypes = (getChordValue: string): chordTypes => {
    let getchordTypes: chordTypes;
    for (let i = 0; i < inner.chordTypes.length; i++) {
      if (inner.chordTypes[i].chordValue === getChordValue) {
        getchordTypes = inner.chordTypes[i];
      }
    }
    return getchordTypes;
  };


  // ルートの音名からコードを取得（低い順）
  const getChord = (root: string, chordTypes: chordTypes): string[] => {
    const rootIndex: number = inner.scale.indexOf(root);
    return chordTypes.chordKeys
      .map((chordKey: number) => rootIndex + chordKey - 1)
      .sort((a: number, b: number) => a - b)
      .map((index: number) => inner.scale[index]);
  };


  //コードタイプ変更イベント
  const chordTypeSelect = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const getChordValue: string = e.target.value;
    const getCurrentChordTypes: chordTypes = getChordTypes(getChordValue);
    setChordValue(getCurrentChordTypes.chordValue);
    setChordName(getCurrentChordTypes.chordName);
    setChordKeys(getCurrentChordTypes.chordKeys.join(', '));

    if (rootNote) {
      showChord(rootNote, getChord(rootNote, getCurrentChordTypes));
    }
  }


  // JSX
  return (
    <>
      <CoadPlayer>
        <div id="key" ref={keyScrollElement}>
          <div className="key_inner" ref={keyElement}>
            {inner.keyButtons.map((val: keyButtons) =>
              <button key={val.value} value={val.value} className={val.className}
              onClick={val.onClick ? clickKey : null}><span>{val.keyName}</span></button>
            )}
          </div>
        </div>
        <div id="chord_type">
          <section id="chord_text">
            <h2 id="chord_type">{chordValue}</h2>
            <p id="chord_keys">構成音: {chordKeys}</p>
            <p id="chord_name">{rootKey}{chordName}: {chordsInterval}</p>
          </section>
          <div id="chord_types">
            <dl id="root">
              <dt>根音</dt>
              <dd>
                {inner.chordTypeButtons.root.map((val: chordTypeButtons) =>
                  <label key={val.id}><input key={val.id} type="radio" id={val.id} name="chord_type" value={val.value} onChange={chordTypeSelect}
                  defaultChecked={val.defaultChecked || null} />{val.cohrdTypeName}</label>
                )}
              </dd>
            </dl>
            <dl id="triad">
              <dt>三和音</dt>
              <dd>
                {inner.chordTypeButtons.triad.map((val: chordTypeButtons) =>
                  <label key={val.id}><input key={val.id} type="radio" id={val.id} name="chord_type" value={val.value} onChange={chordTypeSelect}
                  defaultChecked={val.defaultChecked || null} />{val.cohrdTypeName}</label>
                )}
              </dd>
            </dl>
            <dl id="seventh">
              <dt>四和音</dt>
              <dd>
                {inner.chordTypeButtons.seventh.map((val: chordTypeButtons) =>
                  <label key={val.id}><input key={val.id} type="radio" id={val.id} name="chord_type" value={val.value} onChange={chordTypeSelect}
                  defaultChecked={val.defaultChecked || null} />{val.cohrdTypeName}</label>
                )}
              </dd>
            </dl>
            <dl id="tension">
              <dt>五和音</dt>
              <dd>
                {inner.chordTypeButtons.tension.map((val: chordTypeButtons) =>
                  <label key={val.id}><input key={val.id} type="radio" id={val.id} name="chord_type" value={val.value} onChange={chordTypeSelect}
                  defaultChecked={val.defaultChecked || null} />{val.cohrdTypeName}</label>
                )}
              </dd>
            </dl>
          </div>
        </div>
      </CoadPlayer>
    </>
  );
}

export default Inner;
