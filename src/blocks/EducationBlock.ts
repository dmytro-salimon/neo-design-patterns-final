/**
 * Блок відображення освіти в резюме
 */

import { Education } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class EducationBlock implements IBlock {
  constructor(private d: Education) {}

  /**
   * Рендеринг блоку освіти
   */
  render(): HTMLElement {
    // Створюємо секцію
    const el = document.createElement("section");
    el.className = "section education";
    el.innerHTML = "<h2>Education</h2>";

    // Вміст про освіту
    const item = document.createElement("div");
    item.className = "education-item";
    item.innerHTML = `
      <strong>${this.d.institution}</strong><br/>
      ${this.d.degree}${this.d.field ? " in " + this.d.field : ""} — ${
      this.d.graduation
    }
    `;

    el.appendChild(item);
    return el;
  }
}
