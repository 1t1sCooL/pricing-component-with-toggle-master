import { render, type InfernoNode } from 'inferno';
import { hydrate } from 'inferno-hydrate';

const mounted = new Set<HTMLElement>();

const mount = (container: HTMLElement): HTMLElement => {
  document.body.append(container);
  mounted.add(container);
  return container;
};

export const renderNode = (node: InfernoNode) => {
  const container = mount(document.createElement('div'));
  render(node, container);
  return {
    container,
    rerender: (next: InfernoNode) => render(next, container),
  };
};

/** Puts server HTML into the document; call `hydrate` to attach Inferno to it. */
export const withServerHtml = (serverHtml: string) => {
  const container = mount(document.createElement('div'));
  container.innerHTML = serverHtml;
  return {
    container,
    hydrate: (node: InfernoNode) => hydrate(node, container),
  };
};

export const cleanup = (): void => {
  for (const container of mounted) {
    render(null, container);
    container.remove();
  }
  mounted.clear();
};
