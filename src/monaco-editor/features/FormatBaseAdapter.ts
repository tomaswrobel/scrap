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
import type {editor, languages} from "monaco-editor";
import type ts from "typescript";
import {Adapter} from "./Adapter";

export abstract class FormatBaseAdapter extends Adapter {
	protected convertOptions(options: languages.FormattingOptions): ts.FormatCodeSettings {
		return {
			convertTabsToSpaces: options.insertSpaces,
			tabSize: options.tabSize,
			indentSize: options.tabSize,
			indentStyle: 2,
			newLineCharacter: "\n",
			insertSpaceAfterCommaDelimiter: true,
			insertSpaceAfterSemicolonInForStatements: true,
			insertSpaceBeforeAndAfterBinaryOperators: true,
			insertSpaceAfterKeywordsInControlFlowStatements: true,
			insertSpaceAfterFunctionKeywordForAnonymousFunctions: true,
			insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: false,
			insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: false,
			insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: false,
			placeOpenBraceOnNewLineForControlBlocks: false,
			placeOpenBraceOnNewLineForFunctions: false,
		};
	}

	protected convertTextChanges(
		model: editor.ITextModel,
		change: ts.TextChange,
	): languages.TextEdit {
		return {
			text: change.newText,
			range: this.textSpanToRange(model, change.span),
		};
	}
}
