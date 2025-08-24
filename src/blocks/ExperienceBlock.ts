/**
 * Патерн Composite (Компоновщик)
 *
 * Блок досвіду роботи, який містить дочірні блоки проєктів
 */

import { Experience } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";

export class ExperienceBlock implements IBlock {
  constructor(private d: Experience) {}

  /**
   * Рендеринг блоку досвіду роботи (композит + листові проєкти)
   */
  render(): HTMLElement {
    // Контейнер одного досвіду (без заголовка секції, щоб не дублювати <h2>)
    const container = document.createElement("div");
    container.className = "experience-item";
    container.innerHTML = `
      <h3>${this.d.position} — ${this.d.company}</h3>
      <p class="period">${this.d.start} — ${this.d.end}</p>
    `;

    // Проєкти
    const projectsWrap = document.createElement("div");
    projectsWrap.className = "projects";

    for (const proj of this.d.projects) {
      let block: IBlock = new ProjectBlock(proj);
      if (proj.isRecent) {
        block = new HighlightDecorator(block);
      }
      projectsWrap.appendChild(block.render());
    }

    container.appendChild(projectsWrap);
    return container;
  }
}
