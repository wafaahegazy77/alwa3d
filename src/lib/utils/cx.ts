type Styles = Record<string, string>;

/**
 * Builds a class resolver for one or more CSS Modules. Names defined in a module
 * get their scoped version, and shared utilities (Bootstrap, .butn, icons) pass through.
 */
export function scoped(...modules: Styles[]) {
  return (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(" ").split(/\s+/).filter(Boolean)
    .flatMap((name) => {
      const matches = modules.map((styles) => styles[name]).filter(Boolean);
      return matches.length ? matches : [name];
    }).join(" ");
}
