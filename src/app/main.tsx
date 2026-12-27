import { hydrate } from 'inferno-hydrate';

import { App } from './ui/app';

import './styles/index.css';

const root = document.getElementById('root');

if (root) hydrate(<App />, root);
