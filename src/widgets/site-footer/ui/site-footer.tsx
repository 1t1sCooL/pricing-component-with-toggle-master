import './site-footer.css';

const LINK_PROPS = { target: '_blank', rel: 'noopener noreferrer' } as const;

export const SiteFooter = () => (
  <footer className="site-footer">
    <p>
      Challenge by{' '}
      <a href="https://www.frontendmentor.io?ref=challenge" {...LINK_PROPS}>
        Frontend Mentor
      </a>
      . Coded by{' '}
      <a href="https://mmalabugin.ru/" {...LINK_PROPS}>
        1t1sCooL
      </a>
      .
    </p>
  </footer>
);
