/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Type declarations for @monaco-editor/worker
 * @copyright Tomáš Wróbel 2026
 */
declare module "@monaco-editor/worker" {
	export function initialize(
		callback: (ctx: worker.IWorkerContext, createData: never) => void,
	): void;
	export function isWorkerInitialized(): boolean;
}
