export const APP_PLACEHOLDER = '<!--app-html-->';

export const injectApp = (template: string, appHtml: string): string => {
  if (!template.includes(APP_PLACEHOLDER)) {
    throw new Error(`index.html has no ${APP_PLACEHOLDER} placeholder`);
  }
  return template.replace(APP_PLACEHOLDER, () => appHtml);
};
