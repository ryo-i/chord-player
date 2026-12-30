import React, { useState, useEffect, useRef }  from 'react';
import styled from 'styled-components';
import Data from '../data/data.json';
import cssVariables from '../styles/variables.json';
import { voicingNames, maxInversion, hasTension, voiceChord, recommendVoicings } from '../modules/chord/voicing';

const { inner } = Data;
const { keyboard } = cssVariables;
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
const progressionGroups = [
  { name: 'メジャーキー', minor: false },
  { name: 'マイナーキー', minor: true },
]

const CoadPlayer = styled.div`
  color: #fff;
  #key {
    max-width: calc(${keyWidth} * ${whiteKeyCount});
    margin: 0 auto;
    overflow-x: scroll;
    .key_inner {
      background: ${keyboard.bgColor};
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
        background: ${keyboard.whiteKey};
        border: 1px solid ${keyboard.bgColor};
        color: ${keyboard.whiteKeyText};
        padding:  90px 0 10px;
      }
      .b_key {
        position: absolute;
        z-index: 10;
        top: 0;
        margin: 0 -20px;
        padding: 34px 0 0;
        background: ${keyboard.blackKey};
        border: 1px solid ${keyboard.blackKeyText};
        border-top-width: 0;
        color: ${keyboard.blackKeyText};
        height: 75px;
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
        color: ${keyboard.blackKeyText};
      }
      .b_key.root span {
        background: ${keyboard.whiteKeyCurrent};
        color: ${keyboard.whiteKeyText};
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
        background: ${keyboard.keyMark};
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
        background: ${keyboard.keyMark};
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
    .chord_info {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    #play_mode {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
      .mode_label {
        font-weight: bold;
        white-space: nowrap;
      }
      .mode_buttons {
        flex: 1;
        display: grid;
        grid-template-columns: 1fr 1fr;
      }
      button {
        font-size: 1em;
        padding: 4px 0;
        border: 1px solid #eee;
        background: transparent;
        color: #fff;
        cursor: pointer;
        &:first-child {
          border-radius: 5px 0 0 5px;
        }
        &:last-child {
          border-radius: 0 5px 5px 0;
          border-left-width: 0;
        }
        &[aria-pressed="true"] {
          background: ${cssVariables.variable.baseColor};
          font-weight: bold;
        }
      }
    }
    margin: 0;
    padding: 10px;
    border: 1px solid #eee;
    border-radius: 10px;
    text-align: left;
    h2 {
      margin: 0 0 5px;
      font-size: 20px;
      color: #fff;
      line-height: 1.25;
    }
    dl {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      column-gap: 10px;
      margin: 0;
      dt {
        font-weight: bold;
      }
      dd {
        margin: 0;
      }
    }
    @media (max-width: 640px) {
      padding: 8px;
      h2 {
        font-size: 16px;
      }
      dl {
        column-gap: 6px;
        font-size: 0.85em;
      }
      #play_mode {
        gap: 6px;
        font-size: 0.85em;
      }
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

  #progression {
    dl {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: baseline;
      gap: 4px 10px;
      margin: 0 0 8px;
      dt {
        font-weight: bold;
      }
      dd {
        margin: 0;
      }
    }
    select {
      width: 100%;
    }
    @media (max-width: 640px) {
      .panel_header {
        font-size: 0.85em;
        h3 {
          font-size: 1.1em;
        }
        input {
          margin: 0 2px 0 0;
        }
      }
      dl {
        gap: 2px 6px;
        font-size: 0.85em;
      }
      select {
        font-size: 0.9em;
        padding: 4px 2px;
      }
    }
  }

  #voicing {
    max-width: 700px;
    margin: 15px auto 0;
    label {
      cursor: pointer;
    }
    padding-bottom: 0;
    dl {
      padding: 5px 0 0;
      display: flex;
      margin: 0;
      border-top: 1px solid #eee;
      dt {
        font-weight: bold;
        width: 15%;
        min-width: 5.5em;
      }
      dd {
        margin: 0;
        flex: 1;
        label {
          margin: 0 10px 10px 0;
          display: inline-block;
        }
      }
    }
    label.unavailable,
    dl.unavailable dt,
    dl.unavailable dd {
      opacity: 0.4;
      cursor: default;
      label {
        cursor: default;
      }
    }
    label.active {
      font-weight: bold;
      cursor: default;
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
    .panel_header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 4px 8px;
      margin-bottom: 8px;
      h3 {
        margin: 0;
      }
      label {
        cursor: pointer;
        white-space: nowrap;
      }
      label.unavailable {
        opacity: 0.4;
        cursor: default;
      }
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
  const [chordValue, setChordValue] = useState(inner.chordTypes[0].chordValue);
  const [progressionId, setProgressionId] = useState('');
  const [stepIndex, setStepIndex] = useState(0);
  const [voicing, setVoicing] = useState(0);
  const [recommend, setRecommend] = useState(false);
  const [compactTension, setCompactTension] = useState(false);
  const [progressionTension, setProgressionTension] = useState(false);
  const [singleNote, setSingleNote] = useState(false);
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
    tensionChordValue: string;
  };

  interface progression {
    id: string;
    name: string;
    minor?: boolean;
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


  const progression: progression | undefined = inner.progressions.find((p: progression) => p.id === progressionId);
  const currentStep: progressionStep | undefined = progression?.steps[stepIndex];
  const getStepChordType = (step: progressionStep): chordTypes =>
    getChordTypes(progressionTension ? step.tensionChordValue : step.chordValue);
  const currentChordType: chordTypes = currentStep ? getStepChordType(currentStep) : getChordTypes(chordValue);

  // おすすめは、どのキーでも C3〜B6 に収まる範囲で選ぶ
  const recommended = progression && recommend
    ? recommendVoicings(
      progression.steps.map((step: progressionStep) => ({ offset: step.offset, chordKeys: getStepChordType(step).chordKeys })),
      1 - inner.scale.indexOf(inner.keys[0][0]),
      inner.scale.length - 1 - inner.scale.indexOf(inner.keys[inner.keys.length - 1][0]),
    )[stepIndex]
    : null;

  const appliedInversion: number = recommended
    ? recommended.inversion
    : Math.min(voicing, maxInversion(currentChordType.chordKeys));
  const appliedCompactTension: boolean = recommended ? recommended.compactTension : compactTension;

  // 進行全体でいちばん高い音
  const progressionTop: number = progression && !recommended
    ? Math.max(...progression.steps.map((step: progressionStep) =>
      step.offset + Math.max(...voiceChord(getStepChordType(step).chordKeys, voicing, compactTension))))
    : 0;

  // キーの音名から、いまのコードのルートと構成音を求める
  const buildChord = (key: string): { root: string; notes: string[] } => {
    const keyIndex: number = inner.scale.indexOf(key);
    // 鍵盤の上端を超えるときは、進行全体を1オクターブ下げる
    const shift: number = progression && keyIndex + progressionTop > inner.scale.length - 1 ? -12 : 0;
    const rootOffset: number = recommended ? recommended.root : currentStep ? currentStep.offset + shift : 0;
    const offsets: number[] = recommended
      ? recommended.notes
      : voiceChord(currentChordType.chordKeys, appliedInversion, compactTension).map((n: number) => n + rootOffset);
    return {
      root: inner.scale[keyIndex + rootOffset],
      notes: offsets.map((n: number) => inner.scale[keyIndex + n]),
    };
  };

  const currentChord = keyNote ? buildChord(keyNote) : null;
  const currentChordId: string = currentChord ? [keyNote, currentChord.root, ...currentChord.notes, !!progression].join(',') : '';


  // コードの色と印を鍵盤に付ける
  useEffect(() => {
    if (!currentChord) return;
    resetKey();
    currentKey(currentChord.notes, currentChord.root);
    if (progression) {
      keyElement.current.querySelector(`button[value="${keyNote}"]`).classList.add('key_mark');
    }
  }, [currentChordId]);


  // 鍵盤クリックイベント
  const clickKey = (e: React.MouseEvent<HTMLButtonElement>): void => {
    const KeyValue: string = e.currentTarget.value;
    // 単音モードでは、押した鍵の1音だけを鳴らす
    if (singleNote) {
      synth.triggerAttackRelease(KeyValue, 0.4);
      return;
    }
    setKeyNote(KeyValue);
    synth.triggerAttackRelease(buildChord(KeyValue).notes, 0.4);
  };


  // 進行のステップのコード名
  const getStepName = (key: string, step: progressionStep): string => {
    const name: string = getStepChordType(step).chordName;
    const root: string = inner.scale[inner.scale.indexOf(key) + step.offset];
    return root.slice(0, -1) + (name === '(M)' ? '' : name);
  };


  //コードタイプ変更イベント
  const chordTypeSelect = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setChordValue(e.target.value);
  }


  // コード進行の選択
  const progressionSelect = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const id: string = e.target.value;
    setProgressionId(id);
    setStepIndex(0);
    setKeyNote(keyNote || inner.keys[0][0]);
    if (!id) {
      setRecommend(false);
      setProgressionTension(false);
    }
  };


  // コード進行の次へ／戻る
  const moveStep = (diff: number): void => {
    const length: number = progression.steps.length;
    setStepIndex((stepIndex + diff + length) % length);
  };


  // 選べる転回の上限。進行中は、進行の中でいちばん音数の多いコードに合わせる
  const selectableInversion: number = progression
    ? Math.max(...progression.steps.map((step: progressionStep) => maxInversion(getStepChordType(step).chordKeys)))
    : maxInversion(currentChordType.chordKeys);

  const tensionAvailable: boolean = hasTension(currentChordType.chordKeys);

  // 転回したときのスラッシュコード。例: C/E
  const slashChord: string = currentChord && appliedInversion > 0
    ? `${currentChord.root.slice(0, -1)}${currentChordType.chordName === '(M)' ? '' : currentChordType.chordName}/${currentChord.notes[0].slice(0, -1)}`
    : '';



  // JSX
  return (
    <>
      <CoadPlayer>
        <div id="key" ref={keyScrollElement}>
          <div className="key_inner" ref={keyElement}>
            {inner.keyButtons.map((val: keyButtons) =>
              <button key={val.value} value={val.value} className={val.className}
              onClick={val.onClick || singleNote ? clickKey : null}><span>{val.keyName}</span></button>
            )}
          </div>
        </div>
        <div id="chord_status">
          <section id="chord_text">
            <div className="chord_info">
              <h2 id="chord_type">{currentChordType.chordValue}</h2>
              <dl>
                <dt>コード</dt>
                <dd id="chord_name">{slashChord || `${currentChord ? currentChord.root.slice(0, -1) : '-'}${currentChordType.chordName}`}</dd>
                <dt>構成音</dt>
                <dd id="chord_keys">{currentChordType.chordKeys.join(', ')}</dd>
                <dt>音名</dt>
                <dd id="chord_notes">{currentChord ? chordKeysText(currentChord.notes, currentChord.root).join(', ') : '-'}</dd>
                <dt>転回</dt>
                <dd id="chord_voicing">{voicingNames[appliedInversion]}</dd>
                {tensionAvailable &&
                  <>
                    <dt>テンション</dt>
                    <dd id="chord_tension">{appliedCompactTension ? '詰める' : '積み上げ'}</dd>
                  </>
                }
              </dl>
            </div>
            <div id="play_mode" role="group" aria-labelledby="play_mode_label">
              <span id="play_mode_label" className="mode_label">鳴らし方</span>
              <div className="mode_buttons">
                <button type="button" aria-pressed={!singleNote} onClick={() => setSingleNote(false)}>和音</button>
                <button type="button" aria-pressed={singleNote} onClick={() => setSingleNote(true)}>単音</button>
              </div>
            </div>
          </section>
          <section id="progression" className="control_panel">
            <div className="panel_header">
              <h3>コード進行</h3>
              <label id="progression_tension_toggle" className={progression ? '' : 'unavailable'}><input type="checkbox" checked={progressionTension} disabled={!progression} onChange={(e) => setProgressionTension(e.target.checked)} />テンション</label>
            </div>
            <dl>
              <dt><label htmlFor="progression_select">種類</label></dt>
              <dd>
                <select id="progression_select" value={progressionId} onChange={progressionSelect}>
                  <option value="">なし</option>
                  {progressionGroups.map((group) =>
                    <optgroup key={group.name} label={group.name}>
                      {inner.progressions.filter((val: progression) => !!val.minor === group.minor).map((val: progression) =>
                        <option key={val.id} value={val.id}>{val.name}</option>
                      )}
                    </optgroup>
                  )}
                </select>
              </dd>
              <dt>キー</dt>
              <dd id="progression_key">{progression ? keyNote.slice(0, -1) : '-'}</dd>
              <dt>進行</dt>
              <dd id="progression_list">{progression
                ? progression.steps.map((step: progressionStep, i: number) => i === stepIndex ? `[${getStepName(keyNote, step)}]` : getStepName(keyNote, step)).join(' → ')
                : '-'}</dd>
            </dl>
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
        <section id="voicing" className="control_panel">
          <div className="panel_header">
            <h3>ボイシング</h3>
            <label id="recommend_toggle" className={progression ? '' : 'unavailable'}><input type="checkbox" checked={recommend} disabled={!progression} onChange={(e) => setRecommend(e.target.checked)} />おすすめ</label>
          </div>
          <dl id="inversion">
            <dt>転回</dt>
            <dd>
              {voicingNames.map((name: string, n: number) => {
                const selected = n === appliedInversion;
                const disabled = recommend || n > selectableInversion;
                return (
                  <label key={n} className={selected && disabled ? 'active' : disabled ? 'unavailable' : ''}><input type="radio" name="voicing" checked={selected} disabled={disabled} onChange={() => setVoicing(n)} />{name}</label>
                );
              })}
            </dd>
          </dl>
          <dl id="tension_layout" className={tensionAvailable ? '' : 'unavailable'}>
            <dt>テンション</dt>
            <dd>
              {[false, true].map((compact: boolean) => {
                const selected = compact === appliedCompactTension;
                const locked = tensionAvailable && recommend;
                return (
                  <label key={String(compact)} className={locked ? (selected ? 'active' : 'unavailable') : ''}><input type="radio" name="tension" checked={selected} disabled={!tensionAvailable || recommend} onChange={() => setCompactTension(compact)} />{compact ? '詰める' : '積み上げ'}</label>
                );
              })}
            </dd>
          </dl>
        </section>
      </CoadPlayer>
    </>
  );
}

export default Inner;
