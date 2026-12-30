import Link from 'next/link';
import Data from '../data/data.json';
import styled from 'styled-components';
import { pageSize } from '../styles/mixin';
import cssVariables from '../styles/variables.json';


const variable = cssVariables.variable;
const title = Data.header.title;
const text = Data.header.text;


// Style
const HeaderTag = styled.header`
  text-align: center;
  background: ${variable.bgColor_g};
  .wrapper {
    ${pageSize}
    padding: 30px;
  }
  h1 {
    font-size: 2em;
  }
  nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 0.5em;
  }
  nav span, nav a {
    white-space: nowrap;
  }
`;


// Component
function Header() {
  return (
    <HeaderTag>
      <div className="wrapper">
        <h1>{ title }</h1>
        <p dangerouslySetInnerHTML={{ __html: text }}></p>
        <nav>
          <span>MENU:</span>
          <Link href="/">Home</Link>
          <Link href="/chord_type">Chord Type</Link>
          <Link href="/chord_progression">Chord Progression</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </HeaderTag>
  );
}

export default Header;
