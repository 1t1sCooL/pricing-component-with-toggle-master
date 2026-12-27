import { renderToString } from 'inferno-server';

import { App } from '../ui/app';

export { injectApp } from './inject-app';

export const renderApp = (): string => renderToString(<App />);
