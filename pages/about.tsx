import styled from 'styled-components';
import Head from 'next/head';
import Header from '../components/Header';
import Profile from '../components/Profile';
import Footer from '../components/Footer';
import Data from '../data/data.json';


const headerTitle = Data.header.title;
const pageTitle = 'このアプリについて';
const pageText = 'いろいろなコード（和音）を鍵盤で鳴らしてコードの構成音も確認できるコードプレイヤーです。キーの変更、和音の変更、コード進行、転回による違いを調べることができます。';
const headTitle = pageTitle + ' | ' + headerTitle;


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
    ol {
        padding: 0 0 0 1.5em;
        margin: 0 0 10px;
        li {
            line-height: 1.75;
        }
    }
    dl.help {
        display: grid;
        grid-template-columns: max-content minmax(0, 1fr);
        column-gap: 12px;
        margin: 0 0 10px;
        dt {
            font-weight: bold;
            margin: 0;
        }
        dd {
            margin: 0 0 8px;
            line-height: 1.75;
        }
        @media (max-width: 600px) {
            grid-template-columns: 1fr;
            dd {
                margin: 0 0 10px 1em;
            }
        }
    }
    table {
        width: 100%;
        border-collapse: collapse;
        margin: 0 0 10px;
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
    }
`;


// Component
function About() {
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
                <h2>使い方</h2>
                <section>
                    <h3>用途</h3>
                    <p>下記のような用途に活用できます。</p>
                    <ul>
                        <li>「根音」で鍵盤から単音を鳴らせます</li>
                        <li>「三和音」「四和音」「五和音」で和音を鳴らせます</li>
                        <li>和音の構成音を鍵盤の色や文字情報で調べることができます</li>
                        <li>ルートの鍵盤は音名が円で囲まれ、どの音がルートか分かります</li>
                        <li>和音の種類を変えると同じキーでの構成音の違いを比較できます</li>
                        <li>コード進行を選び、次へ／戻るで各コードを順に調べられます</li>
                        <li>転回やテンションの配置を変えて、同じコードの並べ方を比べられます</li>
                        <li>単音モードで、構成音を1音ずつ鳴らせます</li>
                    </ul>
                </section>
                <section>
                    <h3>学習の順</h3>
                    <p>画面は、上から次の順に使えるように並べています。</p>
                    <ol>
                        <li>コードの確認 … 1つのコードの構成音を確かめる</li>
                        <li>コード進行 … 進行でコードがどう移るかを見る</li>
                        <li>転回 … 同じコードの並べ方を変える</li>
                        <li>単音モード … 必要なら、構成音を1音ずつ聴く</li>
                    </ol>
                </section>
                <section>
                    <h3>コードを鳴らす</h3>
                    <p>初期状態はルート（根音）で単音の音が鳴ります。コードタイプを変えると和音が鳴り、構成音の鍵盤に色が付きます。ルートの音名は円で囲まれます。</p>
                    <table>
                        <thead>
                            <tr><th>鍵盤</th><th>和音モードでの役割</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>C4〜C5</td><td>押すとルートになり、和音が鳴る</td></tr>
                            <tr><td>C3〜B3</td><td>表示のみ。転回で下がった構成音を示す</td></tr>
                            <tr><td>C#5〜B6</td><td>表示のみ。テンションを示す</td></tr>
                        </tbody>
                    </table>
                    <dl className="help">
                        <dt>構成音</dt>
                        <dd>ルート（1）から数えて何番目の鍵盤か。マイナー・メジャー・セブンスなら 1, 4, 8, 12</dd>
                        <dt>音名</dt>
                        <dd>低い順に並び、ルートは括弧で囲む</dd>
                    </dl>
                </section>
                <section>
                    <h3>キーの変更</h3>
                    <p>和音モードで別の鍵盤を押すと、別のキーの構成音がわかります。キーを変えても、構成音の番号は変わりません。単音モードでは、鍵盤を押してもキーは変わりません。</p>
                </section>
                <section>
                    <h3>コードの変更</h3>
                    <p>コードタイプを変更すると同じキーの別のコードの構成音がわかります。マイナー・メジャー・セブンスからマイナー・セブンスに変えると、構成音の最後が12から11に変わります。</p>
                </section>
                <section>
                    <h3>コード進行</h3>
                    <dl className="help">
                        <dt>種類</dt>
                        <dd>進行を選ぶと、1番目のコードの色と文字が出る。まだ鍵盤を押していなければ、キーは C。名前や別名は <a href="/chord_progression">Chord Progression</a> にあります</dd>
                        <dt>◀ ▶</dt>
                        <dd>前後のコードへ進む。押しても音は出ない。最後の次は最初へ、最初の前は最後へ戻る</dd>
                        <dt>進行</dt>
                        <dd><code>C → [G] → Am → F</code> のように、いまのコードを括弧で囲む</dd>
                        <dt>キー</dt>
                        <dd>和音モードで進行中に鍵盤を押すと、その鍵盤がキー（I）になり、いまのステップの和音が鳴る。「キー」の印の鍵盤でも同じ。別の鍵盤を押すと、いまのステップのまま進行全体がそのキーへ移る。単音モードでは、鍵盤を押してもキーは変わらない</dd>
                        <dt>コードタイプ</dt>
                        <dd>進行中は進行の指定を使う。ボタンは選べなくなり、いまのステップのコードタイプが選ばれた状態で表示される。「なし」に戻すと、進行の前のコードタイプに戻る</dd>
                        <dt>テンション</dt>
                        <dd>チェックを入れると、いまのステップのままテンション版に切り替わる。通常の形と聴き比べられる</dd>
                    </dl>
                </section>
                <section>
                    <h3>転回</h3>
                    <p>ボイシングの「転回」で、基本形と第1〜第3転回を選べます。選んだだけでは音は出ません。音は、そのあと鍵盤を押して確かめます。転回するとルートはそのままの高さに残り、ほかの構成音が下へ移ります。</p>
                    <table>
                        <thead>
                            <tr><th>転回</th><th>いちばん下の音</th><th>表示の例</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>基本形</td><td>ルート</td><td>C</td></tr>
                            <tr><td>第1転回</td><td>3度</td><td>C/E</td></tr>
                            <tr><td>第2転回</td><td>5度</td><td>C/G</td></tr>
                            <tr><td>第3転回</td><td>7度</td><td>C7/B♭</td></tr>
                        </tbody>
                    </table>
                    <p>転回したコードは、コード名の後ろに「/」といちばん下の音を付けて表示します。<code>C/E</code> は「C オン E」と読みます。この書き方をスラッシュコード、またはオンコードといいます。詳しくは <a href="/chord_type#slash_chord">Chord Type</a> にあります。</p>
                    <dl className="help">
                        <dt>積み上げ</dt>
                        <dd>テンションを、今の高さのまま上に重ねる</dd>
                        <dt>詰める</dt>
                        <dd>テンションを1オクターブ下げ、ほかの構成音のあいだに入れる</dd>
                        <dt>おすすめ</dt>
                        <dd>進行中にチェックを入れると、前後の移動が少ない転回をコードごとに選ぶ。テンションを含むコードでは、積み上げか詰めるかも選ぶ。選ばれた転回と配置は表示され、自分では変えられない。外すと、オンにする前の選択に戻る。基本形のまま聴いたあとおすすめに切り替えると、鍵盤の色の動きが小さくなる</dd>
                    </dl>
                </section>
                <section>
                    <h3>単音モード</h3>
                    <p>コード情報の下の「鳴らし方」で、「和音」と「単音」を切り替えられます。初期値は和音です。</p>
                    <ul>
                        <li>押した鍵盤の1音だけが鳴る。ルートは変わらない</li>
                        <li>色の付いていない鍵盤も、その高さの1音として鳴る。キー変更の打鍵とは分けられないので、鍵盤を押してもキーは変わらない</li>
                        <li>キーを変えるときは、和音に戻して鍵盤を押し、また単音にする</li>
                        <li>グレーの鍵盤も押せる。上のテンションや、転回で下がったバスも確かめられる</li>
                        <li>次の音を鳴らしても、前の音はすぐには止まらない</li>
                        <li>進行の次へ／戻るは、色と文字だけが変わる</li>
                        <li>和音に戻すと、C4〜C5 を押してまたルートを選び、和音が鳴る</li>
                    </ul>
                </section>
            </section>
            <section>
                <h2>このアプリで扱わない弾き方</h2>
                <p>次の弾き方は紹介にとどめ、機能としては作っていません。</p>
                <ul>
                    <li>左手でルートを弾き、右手で転回形を弾く伴奏。このアプリでは、構成音を1オクターブ以内に詰めて並べる転回形までを扱い、左手と右手は分けない</li>
                    <li>オープンボイシング。構成音を1オクターブより広く配置する。ジャズピアノのように、1つのコードを両手で分け、左手にルートや3度・7度、右手にテンションを置く形がある</li>
                    <li>ドロップ2、ドロップ3。上から2番目や3番目の音を1オクターブ下げる</li>
                </ul>
            </section>
            <section>
                <h2>今後の課題</h2>
                <ul>
                    <li>コード進行のテンポ付き自動再生</li>
                    <li>プリセットの一部差し替え</li>
                    <li>オリジナルの進行の入力</li>
                </ul>
                <p>ジャズのような両手ボイシングと、ドロップ2・ドロップ3は、このアプリの対象外のままです。</p>
            </section>
            <section>
                <h2>詳細</h2>
                <section>
                    <h3>ブログ</h3>
                    <p><a href="https://www.i-ryo.com/entry/2021/10/27/064429">【React & Tone.js】コードプレイヤーを作った（鍵盤でいろいろなコードを調べるアプリ） - クモのようにコツコツと</a></p>
                </section>
                <section>
                    <h3>ソースコード（GitHub）</h3>
                    <p><a href="https://github.com/ryo-i/chord-player">リポジトリ</a></p>
                </section>
            </section>
            <Profile />
        </Main>
        <Footer />
        </>
    );
}

export default About;
