/**
 * Патерн Decorator (Декоратор)
 *
 * Додає візуальне виділення до блоків резюме.
 */

import { IBlock } from "../blocks/BlockFactory";

export class HighlightDecorator implements IBlock {
  private wrapped: IBlock;

  constructor(block: IBlock) {
    this.wrapped = block;
  }

  /**
   * Викликає render() на обгорнутому блоці,
   * додає клас 'highlight' до елемента і повертає його
   */
  render(): HTMLElement {
    const el = this.wrapped.render();
    el.classList.add("highlight");
    return el;
  }
}
