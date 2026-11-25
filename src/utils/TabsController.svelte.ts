/**
 * This file is a part of Scrap, an app for helping to migrate
 * from block-based programming into text-based programming languages.
 *
 * You should have received a copy of the MIT License, if not, please
 * visit https://opensource.org/licenses/MIT. To verify the code, visit
 * the official repository at https://github.com/tomaswrobel/scrap.
 *
 * @license MIT
 * @fileoverview Reactive tabs controller
 * @copyright Tomáš Wróbel 2026
 */
import {SvelteSet} from "svelte/reactivity";
import type {NonEmptyArray} from "./NonEmptyArray";

export class TabsController<const ID extends string> {
	public ids: ID[];
	public currentTab: ID;
	public disabledIds = new SvelteSet<ID>();

	constructor(...ids: NonEmptyArray<ID>) {
		this.ids = $state(ids);
		this.currentTab = $state(ids[0]);
	}

	public disable(id: ID) {
		this.disabledIds.add(id);
	}
}
