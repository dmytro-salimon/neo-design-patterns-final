/**
 * Блок відображення навичок резюме
 */

import { Skills } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class SkillsBlock implements IBlock {
  constructor(private d: Skills) {}

  /**
   * Рендеринг блоку навичок
   */
  render(): HTMLElement {
    const sec = document.createElement("section");
    sec.className = "section skills";
    sec.innerHTML = "<h2>Skills</h2>";

    const wrap = document.createElement("div");
    wrap.className = "skills-wrap";

    for (const [category, items] of Object.entries(this.d)) {
      const cat = document.createElement("div");
      cat.className = "skill-category";
      const title = document.createElement("h3");
      title.textContent = category[0].toUpperCase() + category.slice(1);
      const ul = document.createElement("ul");

      for (const s of items as string[]) {
        const li = document.createElement("li");
        li.textContent = s;
        ul.appendChild(li);
      }

      cat.appendChild(title);
      cat.appendChild(ul);
      wrap.appendChild(cat);
    }

    sec.appendChild(wrap);
    return sec;
  }
}
