import type { Component } from "svelte";
import type { ListView } from "$lib/stores/profile.svelte";

interface HeaderActionBase {
  label: string;
  /** Group Cancel and Delete with the editor's Save button. */
  editAction?: boolean;
  icon?: Component;
  iconClass?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  disabled?: boolean;
  hideLabelOnMobile?: boolean;
  mobileLabel?: string;
}

type HeaderAction = HeaderActionBase &
  (
    | { saving: boolean; onclick: () => void; href?: never; target?: never }
    | {
        saving?: undefined;
        onclick?: () => void;
        href?: string;
        target?: "_blank" | "_self";
      }
  );

interface Breadcrumb {
  label: string;
  href?: string;
  onclick?: () => void;
}

interface ViewToggle {
  value: ListView;
  onchange: (v: ListView) => void;
}

class PageHeader {
  breadcrumbs = $state<Breadcrumb[]>([]);
  actions = $state<HeaderAction[]>([]);
  viewToggle = $state<ViewToggle | null>(null);

  separatesActions(index: number): boolean {
    if (index === 0) return false;
    const editing = (action: HeaderAction) => action.saving !== undefined || !!action.editAction;
    return editing(this.actions[index - 1]) !== editing(this.actions[index]);
  }

  get title(): string {
    const last = this.breadcrumbs.at(-1);
    return last ? `Hive - ${last.label}` : "Hive";
  }

  reset() {
    this.breadcrumbs = [];
    this.actions = [];
    this.viewToggle = null;
  }
}

export const pageHeader = new PageHeader();
