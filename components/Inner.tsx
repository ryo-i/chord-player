import React, { useState, useEffect, useRef }  from 'react';
import styled from 'styled-components';
import Data from '../data/data.json';
import cssVariables from '../styles/variables.json';

const { inner } = Data;
import * as Tone from 'tone';


// CSS in JS
const keyWidth = '37px'
const whiteKeyCount = 28
const chordTypeGroups = [
  { id: 'root', name: '根音' },
  { id: 'triad', name: '三和音' },
  { id: 'seventh', name: '四和音' },
  { id: 'tension', name: '五和音' },
]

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
      padding: 0 0 28px;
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
      .w_key.key_mark {
        position: relative;
      }
      .key_mark::before {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 4px;
        background: #f5a020;
      }
      .key_mark::after {
        content: 'キー';
        position: absolute;
        left: 50%;
        top: calc(100% + 4px);
        transform: translateX(-50%);
        padding: 2px 3px;
        border-radius: 3px;
        font-size: 10px;
        line-height: 1;
        font-weight: bold;
        white-space: nowrap;
        background: #f5a020;
        color: #333;
        pointer-events: none;
      }
      .b_key.key_mark::after {
        top: 6px;
      }
    }
  }

  #chord_text {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin: 0;
    padding: 10px;
    border: 1px solid #eee;
    border-radius: 10px;
    text-align: center;
    @media (max-width: 640px) {
      padding: 8px;
    }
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
    &.disabled label:not(.active) {
      opacity: 0.4;
      &:hover {
        cursor: default;
      }
    }
    &.disabled label.active {
      font-weight: bold;
      input {
        appearance: none;
        width: 13px;
        height: 13px;
        margin: 3px 3px 0 5px;
        border-radius: 50%;
        background: ${cssVariables.variable.baseColor};
        border: 2px solid #fff;
        vertical-align: middle;
      }
    }
  }

  #chord_status {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: stretch;
    gap: 15px;
    max-width: 700px;
    margin: 10px auto 15px;
    @media (max-width: 640px) {
      gap: 8px;
    }
  }

  .control_panel {
    margin: 0;
    border: 1px solid #eee;
    border-radius: 10px;
    padding: 10px;
    text-align: left;
    h3 {
      margin: 0 0 8px;
      font-size: 1em;
    }
    .control_row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      & + .control_row {
        margin-top: 8px;
      }
    }
    select, button {
      font-size: 1em;
      padding: 4px 10px;
      border-radius: 5px;
      border: 1px solid #eee;
      cursor: pointer;
    }
    select {
      max-width: 100%;
      background: #fff;
      color: #333;
    }
    button {
      background: ${cssVariables.variable.baseColor};
      color: #fff;
      &:disabled {
        opacity: 0.4;
        cursor: default;
      }
    }
    .step_row {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      #progression_step {
        text-align: center;
        line-height: 1.3;
      }
      button {
        width: 32px;
        padding: 4px 0;
      }
    }
    @media (max-width: 640px) {
      padding: 8px;
      select {
        width: 100%;
        padding: 4px 6px;
      }
      .step_row {
        gap: 4px;
        #progression_step {
          font-size: 0.8em;
        }
        button {
          width: 26px;
        }
      }
    }
  }
`;


// Component
function Inner() {
  // Hooks
  const [synth, setSynth] = useState(null);
  const [keyNote, setKeyNote] = useState<string | null>(null);
  const [rootKey, setRootKey] = useState('-');
  const [chordsInterval, setChordInterval] = useState('-');
  const [chordValue, setChordValue] = useState(inner.chordTypes[0].chordValue);
  const [progressionId, setProgressionId] = useState('');
  const [stepIndex, setStepIndex] = useState(0);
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

  interface progressionStep {
    offset: number;
    chordValue: string;
  };

  interface progression {
    id: string;
    name: string;
    steps: progressionStep[];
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
      keyElements[i].classList.remove('current', 'root', 'key_mark');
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
    setRootKey(root.slice(0, -1));
    setChordInterval(chordKeysText(currentChord, root).join(', '));
  };


  // 鍵盤クリックイベント
  const clickKey = (e: React.MouseEvent<HTMLButtonElement>): void => {
    const KeyValue: string = e.currentTarget.value;
    setKeyNote(KeyValue);
    const getCurrentChord: string[] = progression
      ? showStep(KeyValue, progression.steps[stepIndex])
      : showSingleChord(KeyValue, chordValue);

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


  // 単体のコードを表示
  const showSingleChord = (root: string, value: string): string[] => {
    const currentChord: string[] = getChord(root, getChordTypes(value));
    showChord(root, currentChord);
    return currentChord;
  };


  // 進行のステップのルート
  const getStepRoot = (key: string, step: progressionStep): string => {
    return inner.scale[inner.scale.indexOf(key) + step.offset];
  };


  // 進行のステップを表示
  const showStep = (key: string, step: progressionStep): string[] => {
    const currentChord: string[] = showSingleChord(getStepRoot(key, step), step.chordValue);
    keyElement.current.querySelector(`button[value="${key}"]`).classList.add('key_mark');
    return currentChord;
  };


  // 進行のステップのコード名
  const getStepName = (key: string, step: progressionStep): string => {
    const name: string = getChordTypes(step.chordValue).chordName;
    return getStepRoot(key, step).slice(0, -1) + (name === '(M)' ? '' : name);
  };


  const progression: progression | undefined = inner.progressions.find((p: progression) => p.id === progressionId);
  const currentStep: progressionStep | undefined = progression?.steps[stepIndex];
  const currentChordType: chordTypes = getChordTypes(currentStep ? currentStep.chordValue : chordValue);


  //コードタイプ変更イベント
  const chordTypeSelect = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const getChordValue: string = e.target.value;
    setChordValue(getChordValue);

    if (keyNote) {
      showSingleChord(keyNote, getChordValue);
    }
  }


  // コード進行の選択
  const progressionSelect = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const id: string = e.target.value;
    const nextProgression: progression | undefined = inner.progressions.find((p: progression) => p.id === id);
    const key: string = keyNote || inner.keys[0][0];
    setProgressionId(id);
    setStepIndex(0);
    setKeyNote(key);

    if (nextProgression) {
      showStep(key, nextProgression.steps[0]);
    } else {
      showSingleChord(key, chordValue);
    }
  };


  // コード進行の次へ／戻る
  const moveStep = (diff: number): void => {
    const length: number = progression.steps.length;
    const nextIndex: number = (stepIndex + diff + length) % length;
    setStepIndex(nextIndex);
    showStep(keyNote, progression.steps[nextIndex]);
  };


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
        <div id="chord_status">
          <section id="chord_text">
            <h2 id="chord_type">{currentChordType.chordValue}</h2>
            <p id="chord_keys">構成音: {currentChordType.chordKeys.join(', ')}</p>
            <p id="chord_name">{rootKey}{currentChordType.chordName}: {chordsInterval}</p>
          </section>
          <section id="progression" className="control_panel">
            <h3>コード進行</h3>
            <div className="control_row">
              <select aria-label="コード進行" value={progressionId} onChange={progressionSelect}>
                <option value="">なし</option>
                {inner.progressions.map((val: progression) =>
                  <option key={val.id} value={val.id}>{val.name}</option>
                )}
              </select>
              <span id="progression_key">キー: {progression ? keyNote.slice(0, -1) : '-'}</span>
            </div>
            <div className="control_row step_row">
              <button type="button" aria-label="戻る" title="戻る" onClick={() => moveStep(-1)} disabled={!progression}>◀</button>
              <span id="progression_step">{progression ? `${stepIndex + 1} / ${progression.steps.length} · ${getStepName(keyNote, currentStep)}` : '-'}</span>
              <button type="button" aria-label="次へ" title="次へ" onClick={() => moveStep(1)} disabled={!progression}>▶</button>
            </div>
          </section>
        </div>
        <div id="chord_type">
          <div id="chord_types" className={progression ? 'disabled' : ''}>
            {chordTypeGroups.map((group) =>
              <dl id={group.id} key={group.id}>
                <dt>{group.name}</dt>
                <dd>
                  {inner.chordTypeButtons[group.id].map((val: chordTypeButtons) =>
                    <label key={val.id} className={val.value === currentChordType.chordValue ? 'active' : ''}><input type="radio" id={val.id} name="chord_type" value={val.value} onChange={chordTypeSelect}
                    checked={val.value === currentChordType.chordValue} disabled={!!progression} />{val.cohrdTypeName}</label>
                  )}
                </dd>
              </dl>
            )}
          </div>
        </div>
      </CoadPlayer>
    </>
  );
}

export default Inner;
