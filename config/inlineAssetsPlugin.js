import {dirname, resolve} from "node:path";
import {readFileSync} from "node:fs";

const INLINE_ASSETS = "?inline-assets";

/**
 * `import css from "x.css?inline-assets"` gives the raw CSS string with every
 * relative url() embedded as a data URL. Needed where the CSS cannot fetch
 * anything, e.g. inside an SVG drawn through <img>.
 *
 * The assets go through Vite's own `?url&inline`, so Vite reads them,
 * picks the MIME type and watches them.
 * @returns {import("vite").Plugin}
 */
export function inlineAssetsPlugin() {
	// The ".js" suffix keeps Vite's CSS plugin from treating the module as CSS.
	const PREFIX = "\0inline-assets:";
	return {
		name: "inline-assets",
		enforce: "pre",
		async resolveId(source, importer) {
			if (!source.endsWith(INLINE_ASSETS)) {
				return;
			}
			const resolved = await this.resolve(
				source.slice(0, -INLINE_ASSETS.length),
				importer,
				{skipSelf: true},
			);
			if (resolved) {
				return `${PREFIX}${resolved.id}.js`;
			}
		},
		load(id) {
			if (!id.startsWith(PREFIX)) {
				return;
			}
			const file = id.slice(PREFIX.length, -".js".length);
			this.addWatchFile(file);

			const css = readFileSync(file, "utf-8");

			/** @type {string[]} */
			const imports = [];
			/** JS expressions concatenated into the exported string. */
			const parts = [];
			let end = 0;

			for (const match of css.matchAll(
				/url\((?<quote>["']?)(?<path>\.[^)"']+)\k<quote>\)/g,
			)) {
				const name = `asset${imports.length}`;
				const {path} = /** @type {{path: string}} */ (match.groups); // Always set: the regex has the group.
				const asset = resolve(dirname(file), path).replaceAll("\\", "/");

				imports.push(`import ${name} from ${JSON.stringify(`${asset}?url&inline`)};`);
				parts.push(
					JSON.stringify(css.slice(end, match.index)),
					`"url(" + ${name} + ")"`,
				);
				end = match.index + match[0].length;
			}
			parts.push(JSON.stringify(css.slice(end)));

			return `${imports.join("\n")}\nexport default ${parts.join(" + ")};`;
		},
	};
}
