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
import {type editor, languages, type Position, Uri} from "monaco-editor";
import type {TypeScriptMode} from "../tsMode";
import {Adapter} from "./Adapter";
import type {LibFiles} from "./LibFiles";

@Adapter.providedBy(languages.registerReferenceProvider)
export class ReferenceAdapter extends Adapter implements languages.ReferenceProvider {
	private readonly libFiles: LibFiles;
	constructor(libFiles: LibFiles, worker: TypeScriptMode) {
		super(worker);
		this.libFiles = libFiles;
	}

	public async provideReferences(
		model: editor.ITextModel,
		position: Position,
	): Promise<languages.Location[] | undefined> {
		const resource = model.uri;
		const offset = model.getOffsetAt(position);
		const worker = await this.worker(resource);

		if (model.isDisposed()) {
			return;
		}

		const entries = await worker.getReferencesAtPosition(resource.toString(), offset);

		if (!entries || model.isDisposed()) {
			return;
		}

		// Fetch lib files if necessary
		await this.libFiles.fetchLibFilesIfNecessary(
			entries.map(entry => Uri.parse(entry.fileName)),
		);

		if (model.isDisposed()) {
			return;
		}

		const result: languages.Location[] = [];
		for (const entry of entries) {
			const refModel = this.libFiles.getOrCreateModel(entry.fileName);
			if (refModel) {
				result.push({
					uri: refModel.uri,
					range: this.textSpanToRange(refModel, entry.textSpan),
				});
			}
		}
		return result;
	}
}
