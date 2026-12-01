/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Export block as PNG image.
 * @copyright Tomáš Wróbel 2025
 *
 * Adds a block context menu item that downloads the block (with the
 * blocks attached below it) as a PNG. Inspired by Snap!.
 */
import * as Blockly from "blockly/core";
import {assert} from "@juvofy/lib/utils/assert";
import {stripIndent} from "common-tags";

/** Padding around the block, in output pixels. */
const PADDING = 2;

/** PNG is raster, so render bigger than on screen to keep it sharp. */
const SCALE = 2;

/** Properties copied from the live DOM, because page CSS does not apply inside an <img>. */
const STYLES = [
	"fill",
	"fill-opacity",
	"stroke",
	"stroke-width",
	"stroke-opacity",
	"opacity",
	"display",
	"visibility",
	"font-family",
	"font-size",
	"font-weight",
	"font-style",
	"dominant-baseline",
	"text-anchor",
	"white-space",
] as const;

function inlineStyles(source: Element, target: Element) {
	const computed = getComputedStyle(source);
	const {style} = (target as SVGElement);
	for (const prop of STYLES) {
		style.setProperty(prop, computed.getPropertyValue(prop));
	}
	for (let i = 0; i < source.children.length; i++) {
		inlineStyles(source.children[i], target.children[i]);
	}
}

export async function downloadBlockImage(block: Blockly.BlockSvg) {
	// Same fontsource entries as src/css/app.css. An <img> SVG cannot load anything, so the fonts are embedded.
	// Loaded lazily (they are large and only needed here); started first, awaited after the synchronous DOM work.
	const fonts = Promise.all([
		import("@fontsource/geist/400.css?inline-assets"),
		import("@fontsource/geist/600.css?inline-assets"),
	]);

	const root = block.getSvgRoot();
	const svg = root.cloneNode(true) as SVGGElement;
	inlineStyles(root, svg);

	svg.removeAttribute("transform"); // Position in the workspace.
	svg.removeAttribute("filter"); // Selection / highlight glow.

	const size = block.getHeightWidth();
	const width = Math.ceil(size.width * SCALE);
	const height = Math.ceil(size.height * SCALE);

	const fontCSS = (await fonts).map(module => module.default).join("");

	// viewBox stays in block units, width/height are scaled: that is what makes the PNG sharp.
	const svgData = stripIndent`
		<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${size.width} ${size.height}">
			<style>${fontCSS}</style>
			${new XMLSerializer().serializeToString(svg)}
		</svg>
	`;

	const img = new Image();
	img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgData)}`;
	await img.decode();

	const canvas = document.createElement("canvas");
	canvas.width = width + PADDING * 2;
  canvas.height = height + PADDING * 2;
  const context = canvas.getContext("2d");
  assert(context);
	context.drawImage(img, PADDING, PADDING, width, height);

	const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/png"));
	assert(blob);

	const url = URL.createObjectURL(blob);
	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.download = `${block.type}.png`;
	anchor.click();
	setTimeout(() => URL.revokeObjectURL(url));
}

Blockly.ContextMenuRegistry.registry.register({
	id: downloadBlockImage.name,
	weight: Infinity,
	displayText: "Download block image",
	scopeType: Blockly.ContextMenuRegistry.ScopeType.BLOCK,
	callback(scope) {
		assert(scope.block);
		void downloadBlockImage(scope.block);
	},
	preconditionFn(scope) {
		if (!scope.block || scope.block.isInFlyout || scope.block.type === "spritePanel") {
			return "hidden";
		}
		return "enabled";
	},
});
