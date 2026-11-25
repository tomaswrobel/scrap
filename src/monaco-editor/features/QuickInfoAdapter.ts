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
import {languages, type editor, type Position} from "monaco-editor";
import ts from "typescript";
import {Adapter} from "./Adapter";
import {tagToString} from "./tagToString";

@Adapter.providedBy(languages.registerHoverProvider)
export class QuickInfoAdapter extends Adapter implements languages.HoverProvider {
	public async provideHover(
		model: editor.ITextModel,
		position: Position,
	): Promise<languages.Hover | undefined> {
		const resource = model.uri;
		const offset = model.getOffsetAt(position);
		const worker = await this.worker(resource);

		if (model.isDisposed()) {
			return;
		}

		const info = await worker.getQuickInfoAtPosition(resource.toString(), offset);

		if (!info || model.isDisposed()) {
			return;
		}

		const documentation = ts.displayPartsToString(info.documentation);
		const tags = info.tags ? info.tags.map(tag => tagToString(tag)).join("  \n\n") : "";
		const contents = ts.displayPartsToString(info.displayParts);
		return {
			range: this.textSpanToRange(model, info.textSpan),
			contents: [
				{
					value: `\`\`\`typescript\n${contents}\n\`\`\`\n`,
				},
				{
					value: documentation + (tags ? `\n\n${tags}` : ""),
				},
			],
		};
	}
}
