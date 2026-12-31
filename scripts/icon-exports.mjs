const RESERVED = new Set(
  ("break case catch class const continue debugger default delete do else enum export extends false finally for " +
    "function if import in instanceof new null return super switch this throw true try typeof var void while with " +
    "yield let static implements interface package private protected public await arguments eval undefined").split(" "),
);

function pascalCase(slug) {
  const name = slug
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join("");
  return /^\d/.test(name) ? `Icon${name}` : name;
}

export function iconNames(slug) {
  const component = pascalCase(slug);
  const name = component.charAt(0).toLowerCase() + component.slice(1);
  return { component, data: RESERVED.has(name) ? `${name}Icon` : name };
}

// Each style is a variant of the same export. React, Vue and React Native
// all re-export both the component and its Icon alias. Svelte uses core data.
export function exportProblems(icons, styles) {
  const components = new Map();
  const data = new Map();
  function record(names, name, slug) {
    if (!names.has(name)) names.set(name, []);
    names.get(name).push(slug);
  }
  for (const icon of icons) {
    record(components, icon.component, icon.slug);
    record(components, `${icon.component}Icon`, icon.slug);
    record(data, icon.data, icon.slug);
  }

  const problems = [];
  function report(names, packages) {
    for (const [name, slugs] of names) {
      if (slugs.length < 2) continue;
      const sources = slugs.map((slug) => `"${slug}"`).join(", ");
      problems.push(`Duplicate export "${name}" in ${packages} from ${sources} (styles: ${styles.join(", ")})`);
    }
  }
  report(components, "fmicon-react, fmicon-vue, fmicon-react-native");
  report(data, "fmicon");
  return problems;
}
