import './style.css';
import { render } from 'hono/jsx/dom';

const container = document.getElementById('app');
if (container) render(<App />, container);

function App() {
  return <h1>Hello</h1>;
}
