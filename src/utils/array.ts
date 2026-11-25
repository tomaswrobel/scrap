/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Tuple-preserving array helper
 * @copyright Tomáš Wróbel 2026
 */
import type {SpreadParameters} from "@juvofy/lib/utils/SpreadParameters";

export function array<const T extends SpreadParameters>(...array: T) {
	return array;
}
