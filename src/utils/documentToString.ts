/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Serializes a Document including its DOCTYPE
 * @copyright Tomáš Wróbel 2026
 */
export function documentToString(document: Document) {
	let doctype = "";

	if (document.doctype) {
		// 2. Reconstruct the DOCTYPE string
		doctype += `<!DOCTYPE ${document.doctype.name}`;

		if (document.doctype.publicId) {
			doctype += ` PUBLIC "${document.doctype.publicId}"`;
		}

		if (document.doctype.systemId) {
			doctype += ` "${document.doctype.systemId}"`;
		}

		doctype += ">\n";
	}

	return doctype + document.documentElement.outerHTML;
}
