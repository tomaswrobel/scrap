/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Re-keys a path map by file names
 * @copyright Tomáš Wróbel 2026
 */
import * as path from "path";

export function pathMapToFilenameMap<T>(pathMap: Record<string, T>): Record<string, T> {
	const result: Record<string, T> = {};
	for (const [key, value] of Object.entries(pathMap)) {
		const {name} = path.parse(key);
		result[name] = value;
	}
	return result;
}
