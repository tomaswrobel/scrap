/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Creates a root element for mounting UI frameworks
 * @copyright Tomáš Wróbel 2026
 */
export function createFrameworkRoot() {
	const div = document.createElement("div");
	div.style.setProperty("display", "contents", "!important");
	return document.body.appendChild(div);
}
