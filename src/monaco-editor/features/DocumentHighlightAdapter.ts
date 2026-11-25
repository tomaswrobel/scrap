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

@Adapter.providedBy(languages.registerDocumentHighlightProvider)
export class DocumentHighlightAdapter
	extends Adapter
	implements languages.DocumentHighlightProvider
{
	public async provideDocumentHighlights(
		model: editor.ITextModel,
		position: Position,
	): Promise<languages.DocumentHighlight[] | undefined> {
		const resource = model.uri;
		const offset = model.getOffsetAt(position);
		const worker = await this.worker(resource);

		if (model.isDisposed()) {
			return;
		}

		const entries = await worker.getDocumentHighlights(resource.toString(), offset, [
			resource.toString(),
		]);

		if (!entries || model.isDisposed()) {
			return;
		}

		return entries.flatMap(entry =>
			entry.highlightSpans.map<languages.DocumentHighlight>(highlightSpans => ({
				range: this.textSpanToRange(model, highlightSpans.textSpan),
				kind:
					highlightSpans.kind === ts.HighlightSpanKind.writtenReference
						? languages.DocumentHighlightKind.Write
						: languages.DocumentHighlightKind.Text,
			})),
		);
	}
}
