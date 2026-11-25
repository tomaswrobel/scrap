/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT [from-monaco-editor]
 * @fileoverview Just remapped imports.
 * @copyright Microsoft Corporation 2025
 */
export const Kind = {
	unknown: "",
	keyword: "keyword",
	script: "script",
	module: "module",
	class: "class",
	interface: "interface",
	type: "type",
	enum: "enum",
	variable: "var",
	localVariable: "local var",
	function: "function",
	localFunction: "local function",
	memberFunction: "method",
	memberGetAccessor: "getter",
	memberSetAccessor: "setter",
	memberVariable: "property",
	constructorImplementation: "constructor",
	callSignature: "call",
	indexSignature: "index",
	constructSignature: "construct",
	parameter: "parameter",
	typeParameter: "type parameter",
	primitiveType: "primitive type",
	label: "label",
	alias: "alias",
	const: "const",
	let: "let",
	warning: "warning",
} as const;
