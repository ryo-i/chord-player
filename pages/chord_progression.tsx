import styled from 'styled-components';
import Head from 'next/head';
import Header from '../components/Header';
import Profile from '../components/Profile';
import Footer from '../components/Footer';
import Data from '../data/data.json';


const headerTitle = Data.header.title;
const pageTitle = 'コード進行一覧';
const pageText = '本アプリで用意しているコード進行を一覧にしています。別名や、このアプリで扱わない進行も紹介します。';
const headTitle = pageTitle + ' | ' + headerTitle;

const keyNotes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const majorRomans: Record<number, string> = {0: 'I', 2: 'II', 4: 'III', 5: 'IV', 7: 'V', 9: 'VI'};
const minorRomans: Record<number, string> = {0: 'I', 2: 'II', 5: 'IV', 7: 'V', 8: 'VI', 10: 'VII'};

type ProgressionStep = {
    offset: number;
    chordValue: string;
    tensionChordValue: string;
};

type Progression = {
    id: string;
    name: string;
    minor?: boolean;
    steps: ProgressionStep[];
};

const notes: Record<string, {alias?: string; text: string}> = {
    three_chord: {
        alias: '基本',
        text: 'ロックやフォークでよく使う、いちばん基本の進行です。I に戻した C F G C も同じ仲間です。'
    },
    pops: {
        alias: '1564、Let It Be 進行',
        text: 'ポップスで非常によく使う進行です。'
    },
    fifties: {
        alias: '1645',
        text: '1950年代のバラードなどでよく使う進行です。'
    },
    komuro: {
        alias: '6451',
        text: '1990年代の J-POP でよく使われた進行です。メジャーキーの vi から始まる形として置いています。キー C では Am から始まるので、Am を i と読むとマイナーの進行としても聴けます。'
    },
    royal_road: {
        alias: '4536',
        text: '日本のポップスでよく使う進行です。キー C では Am で終わるので、A マイナーの進行としても聴けます。'
    },
    canon: {
        text: 'パッヘルベルのカノンに由来する進行です。ルートが順に下がっていく動きがあります。'
    },
    cycle: {
        alias: '1625',
        text: 'I から vi、ii、V へ回り、また I へ戻りやすい進行です。ジャズやポップスのつなぎにも使います。'
    },
    two_five_one: {
        alias: '251',
        text: 'ジャズの基本の終止です。ii から V を経て I へ戻ります。'
    },
    short_blues: {
        alias: 'スリーコードのセブンス',
        text: 'ブルースのスリーコードをセブンスにした短い形です。12小節のブルースより短く、型だけを確かめられます。'
    },
    marusa: {
        alias: 'Just the Two of Us 進行',
        text: 'IVM7 のあと、半音下がる III7 を挟みます。III7 と I7 は、キーの音階の外の音を含みます。'
    },
    minor_three_chord: {
        text: 'マイナーキーの基本の進行です。最後の V はセブンスにして、i へ戻りやすくしています。'
    },
    aeolian: {
        text: '自然短音階の i VI VII i です。ロックやポップスでもよく使います。'
    },
    andalusian: {
        text: 'i から VII、VI、V へ下がる進行です。フラメンコなどでよく知られています。'
    },
    minor_two_five_one: {
        text: 'マイナーキーの ii V i です。ii は m7(-5) です。m7(-5) には対応するテンションのコードタイプがないので、テンション版でもそのままにしています。'
    }
};


function chordSymbol(chordValue: string): string {
    const chord = Data.inner.chordTypes.find((val) => val.chordValue === chordValue);
    return !chord || chord.chordName === '(M)' ? '' : chord.chordName;
}


function stepName(step: ProgressionStep, tension: boolean): string {
    return keyNotes[step.offset] + chordSymbol(tension ? step.tensionChordValue : step.chordValue);
}


function stepDegree(step: ProgressionStep, minor: boolean, tension: boolean): string {
    const symbol = chordSymbol(tension ? step.tensionChordValue : step.chordValue);
    const minorChord = symbol.startsWith('m') && !symbol.startsWith('M');
    const roman = (minor ? minorRomans : majorRomans)[step.offset];
    const degree = minorChord ? roman.toLowerCase() : roman;
    if (symbol === '' || symbol === 'm') {
        return degree;
    }
    return degree + symbol;
}


function joinSteps(progression: Progression, tension: boolean, kind: 'name' | 'degree'): string {
    return progression.steps.map((step) =>
        kind === 'name' ? stepName(step, tension) : stepDegree(step, !!progression.minor, tension)
    ).join(' → ');
}


const progressions = Data.inner.progressions as Progression[];
const majorProgressions = progressions.filter((val) => !val.minor);
const minorProgressions = progressions.filter((val) => val.minor);


// CSS in JS
const Main = styled.main`
    h2 {
        background: #eee;
        margin: 60px 0 20px;
        padding: 10px;
        border-radius: 3px;
    }
    h3 {
        margin: 40px 0 10px;
        padding: 0 0 10px;
        border-bottom: 1px solid #ddd;
    }
    .alias {
        margin: 0 0 10px;
    }
    .table_wrap {
        overflow-x: auto;
        margin: 0 0 10px;
    }
    table {
        width: 100%;
        border-collapse: collapse;
        th, td {
            border: 1px solid #ddd;
            padding: 6px 10px;
            text-align: left;
            line-height: 1.5;
            vertical-align: top;
        }
        th {
            background: #f7f7f7;
            white-space: nowrap;
        }
        td.chords, td.degrees {
            white-space: nowrap;
        }
        td.name {
            white-space: nowrap;
        }
        @media (max-width: 600px) {
            td.chords, td.degrees {
                white-space: normal;
            }
            th.alias, td.alias {
                display: none;
            }
        }
    }
`;


function ProgressionTable({items}: {items: Progression[]}) {
    return (
        <div className="table_wrap">
            <table>
                <thead>
                    <tr>
                        <th>名前</th>
                        <th className="alias">別名</th>
                        <th>度数</th>
                        <th>キー C</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((progression) =>
                        <tr key={progression.id}>
                            <td className="name"><a href={'#' + progression.id}>{progression.name}</a></td>
                            <td className="alias">{notes[progression.id].alias || '—'}</td>
                            <td className="degrees">{joinSteps(progression, false, 'degree')}</td>
                            <td className="chords">{joinSteps(progression, false, 'name')}</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}


function ProgressionSection({progression}: {progression: Progression}) {
    const note = notes[progression.id];
    return (
        <section id={progression.id}>
            <h3>{progression.name}</h3>
            {note.alias && <p className="alias"><strong>別名:</strong> {note.alias}</p>}
            <p>{note.text}</p>
            <div className="table_wrap">
                <table>
                    <tbody>
                        <tr><th>度数</th><td className="degrees">{joinSteps(progression, false, 'degree')}</td></tr>
                        <tr><th>キー C</th><td className="chords">{joinSteps(progression, false, 'name')}</td></tr>
                        <tr><th>テンション</th><td className="chords">{joinSteps(progression, true, 'name')}</td></tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
}


// Component
function ChordProgression() {
    return (
        <>
        <Head>
            <title>{ headTitle }</title>
            <meta name="description" content={ pageText } />
            <meta property="og:title" content={ headTitle } />
            <meta property="og:description" content={ pageText } />
        </Head>

        <Header />
        <Main>
            <h1>{ pageTitle }</h1>
            <p dangerouslySetInnerHTML={{ __html: pageText }}></p>
            <section>
                <h2>進行の分類</h2>
                <p>進行は、メジャーキーとマイナーキーに分かれます。それぞれの中は、基本から応用へ進む順です。</p>
                <ul>
                    <li><a href="#major">メジャーキー</a></li>
                    <li><a href="#minor">マイナーキー</a></li>
                    <li><a href="#out_of_scope">このアプリで扱わない進行</a></li>
                </ul>
                <section id="guide">
                    <h3>このページの見方</h3>
                    <p>度数とキー C の例は、Home のプリセットと同じ並びです。Home では、コード進行の「種類」から選んで、次へ／戻るで各コードを調べられます。テンションにチェックを入れると、いまのステップのままテンション版に切り替わります。操作の仕方は <a href="/about">About</a> にあります。</p>
                    <p>メジャーキーの進行では、押した鍵盤が I になります。マイナーキーの進行では、押した鍵盤が i になります。</p>
                </section>
            </section>
            <section id="major">
                <h2>メジャーキー</h2>
                <ProgressionTable items={majorProgressions} />
                {majorProgressions.map((progression) =>
                    <ProgressionSection key={progression.id} progression={progression} />
                )}
            </section>
            <section id="minor">
                <h2>マイナーキー</h2>
                <ProgressionTable items={minorProgressions} />
                {minorProgressions.map((progression) =>
                    <ProgressionSection key={progression.id} progression={progression} />
                )}
            </section>
            <section id="out_of_scope">
                <h2>このアプリで扱わない進行</h2>
                <p>次の進行は紹介にとどめ、Home のプリセットには入れていません。</p>
                <ul>
                    <li><strong>アーメン進行</strong> … IV → I。キー C なら F → C。2コードと短く、進行というより終わり方の型です。教会の「アーメン」の終わり方として知られます</li>
                    <li><strong>12小節ブルース</strong> … I7 IV7 V7 を12小節で回す形です。キー C なら C7 を4小節、F7 を2小節、C7 を2小節、G7 F7 C7 G7。小節数が多いので、短いブルースで型を見せています</li>
                    <li><strong>ジャズブルース</strong> … 12小節ブルースにツーファイブを足した形です。12小節と長く、コードの数も多いです</li>
                    <li><strong>Just the Two of Us の長い形</strong> … IVM7 III7 vim7 vm7 I7。キー C なら FM7 E7 Am7 Gm7 C7。丸サ進行の長い形で、4小節目に Gm7 と C7 があります</li>
                </ul>
            </section>
            <Profile />
        </Main>
        <Footer />
        </>
    );
}

export default ChordProgression;
