/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Monaco's own editor worker (editorWorkerService). It must not get Scrap's
 * TypeScript worker, which would treat its first request as createData.
 * @copyright Tomáš Wróbel 2026
 */
import "@monaco-editor/worker";
