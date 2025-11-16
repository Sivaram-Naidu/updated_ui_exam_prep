// client/js/loader.js

/**
 * Fetches an HTML component from the /components/ folder.
 * @param {string} componentName - The name of the html file (e.g., "landing")
 * @returns {Promise<string>} - A promise that resolves with the HTML text.
 */
async function loadComponent(componentName) {
  try {
    const response = await fetch(`./components/${componentName}.html`);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch ${componentName}.html: ${response.statusText}`
      );
    }
    return await response.text();
  } catch (error) {
    console.error(error);
    document.body.innerHTML = `<div style="color: red; padding: 2rem;">Error loading page components. Please check the console.</div>`;
    return null;
  }
}

/**
 * Loads all essential HTML components into the document body.
 * This runs before the main application logic.
 */
export async function loadAppShell() {
  // Define all the components to load
  const components = ["landing", "dashboard", "exam", "modal"];

  // Fetch all components in parallel
  const htmlStrings = await Promise.all(
    components.map((name) => loadComponent(name))
  );

  // Inject them into the <body>
  // We use insertAdjacentHTML to append them one after another
  const body = document.body;
  for (const html of htmlStrings) {
    if (html) {
      body.insertAdjacentHTML("beforeend", html);
    }
  }
}
