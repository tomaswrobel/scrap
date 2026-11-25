/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Runtime enum helpers
 * @copyright Tomáš Wróbel 2026
 */
export interface EnumConstructor {
	make<const T extends Enum.Object>(object: T): Readonly<T>;

	keys<T extends Enum.Object>(enumObject: T): (keyof T)[];
	values<T extends Enum.Object>(enumObject: T): T[keyof T][];
	entries<T extends Enum.Object>(enumObject: T): {[K in keyof T]: [K, T[K]]}[keyof T][];
}

export declare namespace Enum {
	export type Object = Record<string, string> | Record<string, number>;
	export type Infer<T extends Enum.Object> = T[keyof T];
}

export const Enum: EnumConstructor = {
	make: Object.freeze,
	keys: Object.keys,
	values: Object.values,
	entries: Object.entries,
};
