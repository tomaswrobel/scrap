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
import {FormatBaseAdapter} from "./FormatBaseAdapter";

@FormatBaseAdapter.providedBy(languages.registerOnTypeFormattingEditProvider)
export class FormatOnTypeAdapter
	extends FormatBaseAdapter
	implements languages.OnTypeFormattingEditProvider
{
	public get autoFormatTriggerCharacters() {
		return [";", "}", "\n"];
	}

	public async provideOnTypeFormattingEdits(
		model: editor.ITextModel,
		position: Position,
		ch: string,
		options: languages.FormattingOptions,
	): Promise<languages.TextEdit[] | undefined> {
		const resource = model.uri;
		const offset = model.getOffsetAt(position);
		const worker = await this.worker(resource);

		if (model.isDisposed()) {
			return;
		}

		const edits = await worker.getFormattingEditsAfterKeystroke(
			resource.toString(),
			offset,
			ch,
			this.convertOptions(options),
		);

		if (model.isDisposed()) {
			return;
		}

		return edits.map(edit => this.convertTextChanges(model, edit));
	}
}
