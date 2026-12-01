/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Vite environment types
 * @copyright Tomáš Wróbel 2026
 */
/// <reference types="svelte" />
/// <reference types="astro/client" />

declare interface ViteTypeOptions {
	strictImportMetaEnv: true;
}

declare interface ImportMetaEnv {
	PUBLIC_BLOCKLY_MEDIA_PATH: string;
}

declare module "@scrap/compiler/pkg" {
	export function parse(code: string): import("@oxc-project/types").Program;
	export function transform(code: string): string | null;
	export function getVariables(code: string): import("@scrap/types/Variable").Variable[];
}

declare module "*?icon" {
	import type {Component} from "svelte";
	import type {SVGAttributes} from "svelte/elements";

	const Icon: Component<SVGAttributes<SVGSVGElement>>;
	export default Icon;
}

declare module "*?inline-assets" {
	const css: string;
	export default css;
}

declare module "*?shiki";

declare module "*&shiki" {
	export {default} from "?shiki";
}
