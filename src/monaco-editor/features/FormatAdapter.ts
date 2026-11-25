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
import {languages, type editor, type Range} from "monaco-editor";
import {FormatBaseAdapter} from "./FormatBaseAdapter";

@FormatBaseAdapter.providedBy(languages.registerDocumentRangeFormattingEditProvider)
export class FormatAdapter
	extends FormatBaseAdapter
	implements languages.DocumentRangeFormattingEditProvider
{
	public readonly canFormatMultipleRanges = false;

	public async provideDocumentRangeFormattingEdits(
		model: editor.ITextModel,
		range: Range,
		options: languages.FormattingOptions,
	): Promise<languages.TextEdit[] | undefined> {
		const resource = model.uri;
		const startOffset = model.getOffsetAt({
			lineNumber: range.startLineNumber,
			column: range.startColumn,
		});
		const endOffset = model.getOffsetAt({
			lineNumber: range.endLineNumber,
			column: range.endColumn,
		});
		const worker = await this.worker(resource);

		if (model.isDisposed()) {
			return;
		}

		const edits = await worker.getFormattingEditsForRange(
			resource.toString(),
			startOffset,
			endOffset,
			this.convertOptions(options),
		);

		if (model.isDisposed()) {
			return;
		}

		return edits.map(edit => this.convertTextChanges(model, edit));
	}
}
