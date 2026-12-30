import styled from 'styled-components';
import Head from 'next/head';
import Header from '../components/Header';
import Profile from '../components/Profile';
import Footer from '../components/Footer';
import ChordFigure from '../components/ChordFigure';
import Data from '../data/data.json';
import cssVariables from '../styles/variables.json';


const headerTitle = Data.header.title;
const pageTitle = 'コードタイプ一覧';
const pageText = '本アプリで用意しているコードの種類を一覧にしています。扱わないコードも紹介します。';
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
    .usage {
        font-size: 0.9em;
    }
    .frequency {
        display: inline-block;
        margin: 0 10px 0 0;
        padding: 0 8px;
        border-radius: 3px;
        font-weight: bold;
        border: 1px solid ${cssVariables.variable.baseColor};
        &.high {
            background: ${cssVariables.variable.baseColor};
            color: ${cssVariables.variable.textColor_w};
        }
        &.mid {
            background: ${cssVariables.keyboard.whiteKeyCurrent};
            border-color: ${cssVariables.keyboard.whiteKeyCurrent};
        }
        &.low {
            background: ${cssVariables.variable.bgColor_g};
            border-color: ${cssVariables.variable.bgColor_g};
            color: #777;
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
                <h2>コードの分類</h2>
                <p>コードの種類は構成音の数によって下記に分かれます。</p>
                <ul>
                    <li><a href="#root">根音（ルート）</a></li>
                    <li><a href="#triad">三和音（トライアド）</a></li>
                    <li><a href="#seventh">四和音（セブンスコード）</a></li>
                    <li><a href="#tension">五和音（テンションコード）</a></li>
                    <li><a href="#out_of_scope">このアプリで扱わないコード</a></li>
                </ul>
                <section id="usage_guide">
                    <h3>使用頻度とジャンル</h3>
                    <p>各コードには、使用頻度とよく使われるジャンルを添えています。使用頻度はポップスやロックを中心にした目安で、ジャンルによって変わります。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><span className="frequency mid">ときどき使う</span><span className="frequency low">あまり使わない</span></p>
                </section>
                <section id="slash_chord">
                    <h3>スラッシュコード（オンコード）</h3>
                    <p>ルート以外の音がいちばん下に来る転回形では、コード名の後ろに「/」といちばん下の音を付けます。C の第1転回なら C/E と書き、「C オン E」と読みます。C on E と書くこともあります。</p>
                </section>
            </section>
            <section id="root">
                <h2>根音（ルート）</h2>
                <p>和音の土台になる根音（ルート）と、そこに五度（フィフス）を加えた二和音。</p>
                <section>
                    <h3>根音（ルート）：(R)</h3>
                    <p>単音は和音（コード）ではないが、この単音を根音（ルート）としてその上に構成音を重ねていくと和音になる。このルートを鍵盤の１番目で構成音の1とする。単音なので記号はないが他と区別するためにルートの頭文字(R)とした。</p>
                    <ChordFigure chordName="(R)" />
                </section>
                <section>
                    <h3>パワーコード：5</h3>
                    <p>三和音（トライアド）に完全五度（フィフス）を加えた二和音。構成音は1,8。完全五度はルートともっとも調和し単音より力強い響きになる。メジャー、マイナーの性格は持たない。記号はルートに五度だけを足すので「5」がつく。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ロック、メタル、パンク</p>
                    <ChordFigure chordName="5" />
                </section>
            </section>
            <section id="triad">
                <h2>三和音（トライアドコード）</h2>
                <p>ルートに三度（サード）、五度（フィフス）の音を加えた三和音。シンプルな響きのコード。</p>
                <section>
                    <h3>メジャー：(M)</h3>
                    <p>パワーコードに長三度の音を足す。構成音は1,5,8。明るい響き。記号は大文字のMだが略されることが多いため(M)とした。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ほぼすべてのジャンル</p>
                    <ChordFigure chordName="(M)" />
                </section>
                <section>
                    <h3>マイナー：m</h3>
                    <p>メジャーコードの長三度を半音下げる（短三度）。構成音は1,4,8。悲しい響き。記号は小文字のm。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ほぼすべてのジャンル</p>
                    <ChordFigure chordName="m" />
                </section>
                <section>
                    <h3>ディミニッシュ：dim</h3>
                    <p>マイナーコードから完全五度を半音下げる（減五度）。構成音は1, 4, 7。ちょっと不穏な響き。記号はdim。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> クラシック、ジャズ、ポップス</p>
                    <ChordFigure chordName="dim" />
                </section>
                <section>
                    <h3>オーギュメント：aug</h3>
                    <p>メジャーコードから完全五度を半音上げる（増五度）。構成音は1, 5, 9。マイナーほど暗くないがちょっと不思議な響き。記号はaug。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ポップス、ジャズ、映画音楽</p>
                    <ChordFigure chordName="aug" />
                </section>
                <section>
                    <h3>サスペンデッド2nd：sus2</h3>
                    <p>メジャーコードから長三度を長二度に下げる。構成音は1, 3, 8。明るく開放的な響き。記号はsus2。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ポップス、ロック、アコースティック</p>
                    <ChordFigure chordName="sus2" />
                </section>
                <section>
                    <h3>サスペンデッド4th：sus4</h3>
                    <p>メジャーコードから長三度を完全四度（フォース）に上げる。構成音は1, 6, 8。まだ続きがありそう（未解決的）な響き。記号はsus4。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ポップス、ロック、ゴスペル</p>
                    <ChordFigure chordName="sus4" />
                </section>
            </section>
            <section id="seventh">
                <h2>四和音（セブンスコード）</h2>
                <p>トライアドの上に七度（セブンス）の音を加えた四和音。トライアドより豊かな響きになる。</p>
                <section>
                    <h3>メジャー・セブンス：M7</h3>
                    <p>メジャーコードに長七度（メジャーセブンス）を加える。構成音は1, 5, 8, 12。メジャーコードと比べるとより明るく豊かな響き。記号はM7。大文字Mは七度にかかる（三度のメジャーのMは略されている）</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ポップス、ジャズ、シティポップ</p>
                    <ChordFigure chordName="M7" />
                </section>
                <section>
                    <h3>セブンス：7</h3>
                    <p>メジャー・セブンスから長七度を半音下げる（短七度）。構成音は1, 5, 8, 11。メジャーセブンスより少し悲しい響き。七度ではマイナーのmが略されるので記号は数字の7のみ。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ブルース、ロック、ジャズ</p>
                    <ChordFigure chordName="7" />
                </section>
                <section>
                    <h3>マイナー・メジャー・セブンス：mM7</h3>
                    <p>マイナーコードに長七度（メジャーセブンス）を加える。構成音は1, 4, 8, 12。マイナーコードに力強さが加わる響き。記号はmM7。小文字mは三度、大文字Mは七度にかかる。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、映画音楽</p>
                    <ChordFigure chordName="mM7" />
                </section>
                <section>
                    <h3>マイナー・セブンス：m7</h3>
                    <p>マイナー・メジャー・セブンスの長七度を半音下げる（短七度）。構成音は1, 4, 8, 11。マイナー・メジャー・セブンスより寂しげな響き。記号はm7。小文字mは三度にかかる。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ポップス、ジャズ、R&B</p>
                    <ChordFigure chordName="m7" />
                </section>
                <section>
                    <h3>マイナー・セブンス・フラット・ファイブ：m7(-5)</h3>
                    <p>マイナー・セブンスの完全五度を半音下げる（減五度）。構成音は1, 4, 7, 11。マイナー・セブンスよりさらに寂しげな響き。記号はm7(-5)。-5はカッコでくくる。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ジャズ、ボサノヴァ、ポップス</p>
                    <ChordFigure chordName="m7(-5)" />
                </section>
                <section>
                    <h3>ディミニッシュ・セブンス：dim7</h3>
                    <p>ディミニッシュに短七度をさらに半音下げ（減七度）た音を加える。構成音は1, 4, 7, 10。マイナー・セブンス・フラット・ファイブの短七度をさらに半音下げる（減七度）とも言える。減七度は長六度でもあるが、すべての構成音が+3の位置関係になる特殊なコード。記号はdim7。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> クラシック、ジャズ、ポップス</p>
                    <ChordFigure chordName="dim7" />
                </section>
                <section>
                    <h3>オーギュメント・メジャー・セブンス：augM7</h3>
                    <p>オーギュメントに長七度（メジャーセブンス）を加える。構成音は1, 5, 9, 12。オーギュメントの響きに力強さが加わる。記号はaugM7。大文字Mは七度にかかる。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、映画音楽</p>
                    <ChordFigure chordName="augM7" />
                </section>
                <section>
                    <h3>オーギュメント・セブンス：aug7</h3>
                    <p>オーギュメント・メジャー・セブンスの長七度を半音下げる（短七度）。構成音は1, 5, 9, 11。オーギュメント・メジャー・セブンスより寂しげな響き。記号はaug7。七度のmは略される。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、ブルース</p>
                    <ChordFigure chordName="aug7" />
                </section>
                <section>
                    <h3>メジャー・セブンス・サスペンデッド4th：M7sus4</h3>
                    <p>メジャーセブンスの長三度を完全四度（フォース）に上げる。構成音は1, 6, 8, 12。サスフォーに長七度を加えるとも言える。メジャーセブンスよりも続きがありそう（未解決的）な響き。記号はM7sus4。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、アンビエント</p>
                    <ChordFigure chordName="M7sus4" />
                </section>
                <section>
                    <h3>セブンス・サスペンデッド4th：7sus4</h3>
                    <p>セブンスの長三度を完全四度（フォース）に上げる。構成音は1, 6, 8, 11。サスフォーに短七度を加えるともいえる。セブンスよりもよりも続きがありそう（未解決的）な響き。記号は7sus4。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ポップス、R&B、ゴスペル</p>
                    <ChordFigure chordName="7sus4" />
                </section>
                <section>
                    <h3>シックスス：6</h3>
                    <p>メジャーコードに長六度を加える。構成音は1, 5, 8, 10。セブンスの短七度をさらに半音下げる（長六度）とも言える。また、六度は五和音（テンション）の十三度と同じ高さ。記号は6のみ。
                    </p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ジャズ、ポップス、カントリー</p>
                    <ChordFigure chordName="6" />
                </section>
                <section>
                    <h3>マイナー・シックスス：m6</h3>
                    <p>マイナーコードに長六度を加える。構成音は1, 4, 8, 10。こちらも長十三度を1オクターブ下げて七度を省略した和音。シックススより悲しい響き。記号はm6で小文字mは三度にかかる。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ジャズ、ボサノヴァ、映画音楽</p>
                    <ChordFigure chordName="m6" />
                </section>
                <section>
                    <h3>アド・ナインス：add9</h3>
                    <p>メジャーコードに長九度を加える。構成音は1, 5, 8, 15。七度を含まないので、ナインスよりすっきりした明るい響き。記号はadd9。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ポップス、ロック、アコースティック</p>
                    <ChordFigure chordName="add9" />
                </section>
                <section>
                    <h3>マイナー・アド・ナインス：madd9</h3>
                    <p>マイナーコードに長九度を加える。構成音は1, 4, 8, 15。マイナーコードより少し切なく豊かな響き。記号はmadd9で小文字mは三度にかかる。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ポップス、ロック、映画音楽</p>
                    <ChordFigure chordName="madd9" />
                </section>
            </section>
            <section id="tension">
                <h2>五和音（テンションコード）</h2>
                <p>1オクターブ上の音を加えた五和音。九度＝二度、十一度＝四度、十三度＝六度とセブンスに含まない音を加えた複雑な響き。構成音の近さによって種類が限定される。</p>
                <section>
                    <h3>メジャー・ナインス：M9</h3>
                    <p>メジャー・セブンスに長九度を加える。構成音は1, 5, 8, 12, 15。メジャーセブンスよりさらに豊かな響きになる。記号はM9で大文字Mは七度にかかる。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ジャズ、R&B、シティポップ</p>
                    <ChordFigure chordName="M9" />
                </section>
                <section>
                    <h3>ナインス：9</h3>
                    <p>セブンスに長九度を加える。構成音は1, 5, 8, 11, 15。メジャーナインスより寂しいがセブンスより豊かは響き。記号は9のみ（七度のmは省略）。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ファンク、ブルース、ジャズ</p>
                    <ChordFigure chordName="9" />
                </section>
                <section>
                    <h3>マイナー・メジャー・ナインス：mM9</h3>
                    <p>マイナー・メジャー・セブンスに長九度を加える。構成音は1, 4, 8, 12, 15。緊張感のある不思議な響き。記号はmM9で小文字mは三度、大文字Mは七度にかかる。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、映画音楽</p>
                    <ChordFigure chordName="mM9" />
                </section>
                <section>
                    <h3>マイナー・ナインス：m9</h3>
                    <p>マイナー・セブンスに長九度を加える。構成音は1, 4, 8, 11, 15。マイナー・セブンスより柔らかく豊かな響き。記号はm9で小文字mは三度にかかる。</p>
                    <p className="usage"><span className="frequency high">よく使う</span><strong>ジャンル:</strong> ジャズ、R&B、ネオソウル</p>
                    <ChordFigure chordName="m9" />
                </section>
                <section>
                    <h3>ナインス・サスペンデッド4th：9sus4</h3>
                    <p>ナインスの長三度を完全四度（フォース）に上げる。構成音は1, 6, 8, 11, 15。セブンス・サスペンデッド4thに長九度を加えるとも言える。柔らかく浮遊感のある響き。記号は9sus4。7sus4(9)とも書く。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ポップス、R&B、ゴスペル</p>
                    <ChordFigure chordName="9sus4" />
                </section>
                <section>
                    <h3>セブンス・フラット・ナインス：7(-9)</h3>
                    <p>ナインスの長九度を半音下げる（短九度）。構成音は1, 5, 8, 11, 14。ナインスよりさらに寂しい響き。記号は7(-9)でセブンスに-9（短九度）を加える、という書き方。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ジャズ、ボサノヴァ</p>
                    <ChordFigure chordName="7(-9)" />
                </section>
                <section>
                    <h3>セブンス・シャープ・ナインス：7(+9)</h3>
                    <p>ナインスの長九度を半音上げる（増九度）。構成音は1, 5, 8, 11, 16。ナインスより広がりのある響き。記号は7(+9)でセブンスに+9（増九度）を加える、という書き方。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ファンク、ロック、ジャズ</p>
                    <ChordFigure chordName="7(+9)" />
                </section>
                <section>
                    <h3>マイナー・セブンス・イレブンス：m7(11)</h3>
                    <p>マイナー・セブンスに完全十一度を加える。構成音は1, 4, 8, 11, 18。マイナー・セブンスより明るい響き。記号はm7(11)で小文字mは三度にかかる。11をカッコに入れることで九度の省略の意味になる。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ジャズ、R&B、ネオソウル</p>
                    <ChordFigure chordName="m7(11)" />
                </section>
                <section>
                    <h3>メジャー・セブンス・シャープ・イレブンス：M7(+11)</h3>
                    <p>メジャー・セブンスに増十一度を加える。構成音は1, 5, 8, 12, 19。明るく浮遊感のある響き。記号はM7(+11)で大文字Mは七度にかかる。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ジャズ、シティポップ、映画音楽</p>
                    <ChordFigure chordName="M7(+11)" />
                </section>
                <section>
                    <h3>セブンス・シャープ・イレブンス：7(+11)</h3>
                    <p>セブンスに完全十一度をさらに半音上げ（増十一度）た音を加える。構成音は1, 5, 8, 11, 19。セブンスよりさらに不穏な響き。記号は7(+11)。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、フュージョン</p>
                    <ChordFigure chordName="7(+11)" />
                </section>
                <section>
                    <h3>メジャー・セブンス・サーティーンズ：M7(13)</h3>
                    <p>メジャー・セブンスに長十三度を加える。構成音は1, 5, 8, 12, 22。メジャー・セブンスよりさらに豊かな響き。記号はM7(13)で大文字Mは七度にかかる。13をカッコに入れることで九度、十一度の省略の意味になる。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、シティポップ</p>
                    <ChordFigure chordName="M7(13)" />
                </section>
                <section>
                    <h3>セブンス・サーティーンズ：7(13)</h3>
                    <p>セブンスに長十三度を加える。構成音は1, 5, 8, 11, 22。メジャー・セブンス・サーティーンズより少し寂しい響き。記号は7(13)。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ジャズ、ファンク、ブルース</p>
                    <ChordFigure chordName="7(13)" />
                </section>
                <section>
                    <h3>マイナー・セブンス・サーティーンズ：m7(13)</h3>
                    <p>マイナー・セブンスに長十三度を加える。構成音は1, 4, 8, 11, 22。マイナー・セブンスより明るく豊かな響き。記号はm7(13)で小文字mは三度にかかる。13をカッコに入れることで九度、十一度の省略の意味になる。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、フュージョン、ネオソウル</p>
                    <ChordFigure chordName="m7(13)" />
                </section>
                <section>
                    <h3>セブンス・フラット・サーティーンズ：7(-13)</h3>
                    <p>セブンス・サーティーンズの長十三度を半音下げる（減十三度）。構成音は1, 5, 8, 11, 21。セブンス・サーティーンズよりさらに不穏な響き。記号は7(-13)。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、ボサノヴァ</p>
                    <ChordFigure chordName="7(-13)" />
                </section>
                <section>
                    <h3>シックス・ナインス：69</h3>
                    <p>シックススに長九度を加える。構成音は1, 5, 8, 10, 15。ナインスの短七度を半音下げる（長六度）とも言える。六度は十三度と同じ高さなのでナインスとサーティーンズが合わさるニュアンス。記号は69。</p>
                    <p className="usage"><span className="frequency mid">ときどき使う</span><strong>ジャンル:</strong> ジャズ、ボサノヴァ、ポップス</p>
                    <ChordFigure chordName="69" />
                </section>
                <section>
                    <h3>マイナー・シックス・ナインス：m69</h3>
                    <p>シックス・ナインスの長三度を半音下げる（短三度）。構成音は1, 4, 8, 10, 15。シックス・ナインスより悲しい響き。記号はm69で小文字mは三度にかかる。</p>
                    <p className="usage"><span className="frequency low">あまり使わない</span><strong>ジャンル:</strong> ジャズ、ボサノヴァ</p>
                    <ChordFigure chordName="m69" />
                </section>
            </section>
            <section id="out_of_scope">
                <h2>このアプリで扱わないコード</h2>
                <p>次のコードは紹介にとどめ、Home のコードタイプには入れていません。</p>
                <section>
                    <h3>イレブンス、サーティーンズ：m11、11、13</h3>
                    <p>セブンスに九度と十一度、または十三度まで積んだ六和音です。Cm11 なら構成音は C, E♭, G, B♭, D, F です。片手では押さえにくいので、このアプリでは扱いません。</p>
                    <p><strong>近いコード:</strong> m11 は m7(11) に九度を足した形、13 は 7(13) に九度を足した形、11 はセブンスに九度と十一度を足した形です。六和音から音を減らすと、m7(11)、7(13)、M7(13) になります。</p>
                    <p className="usage"><strong>ジャンル:</strong> ジャズ、R&B、ネオソウル、フュージョン</p>
                </section>
                <section>
                    <h3>アド・イレブンス：add11</h3>
                    <p>メジャーコードに完全十一度を加える。Cadd11 なら構成音は C, E, G, F です。メジャーでは三度と十一度が半音でぶつかるので、このアプリでは扱いません。</p>
                    <p><strong>近いコード:</strong> add9 と同じく、三和音にテンションを足した形です。三度を十一度に替えると sus4 に近くなります。</p>
                    <p className="usage"><strong>ジャンル:</strong> ポップス、ロック</p>
                </section>
                <section>
                    <h3>マイナー・セブンス・フラット・ファイブ・イレブンス：m7(-5)(11)</h3>
                    <p>マイナー・セブンス・フラット・ファイブに完全十一度を加える。Dm7(-5)(11) なら構成音は D, F, A♭, C, G です。名前としてはあまり一般的ではないので、このアプリでは扱いません。</p>
                    <p><strong>近いコード:</strong> m7(-5) に十一度を足した形です。十一度の足し方は m7(11) と同じです。マイナーのツーファイブワンでは、m7(-5) のままにしています。</p>
                    <p className="usage"><strong>ジャンル:</strong> ジャズ、ボサノヴァ</p>
                </section>
            </section>
            <Profile />
        </Main>
        <Footer />
        </>
    );
}

export default About;