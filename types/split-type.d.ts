declare module "split-type" {
  interface SplitTypeOptions {
    types?: string;
    tagName?: string;
  }

  export default class SplitType {
    chars: HTMLElement[];
    words: HTMLElement[];
    lines: HTMLElement[];

    constructor(target: string | Element | Element[], options?: SplitTypeOptions);
    split(options?: SplitTypeOptions): void;
    revert(): void;
  }
}

