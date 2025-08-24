/**
 * Конкретна реалізація імпортера резюме
 * Наслідується від AbstractImporter і реалізує абстрактні методи
 */

import { AbstractImporter } from "./AbstractImporter";
import { ResumeModel } from "../models/ResumeModel";
import { BlockFactory } from "../blocks/BlockFactory";

export class ResumeImporter extends AbstractImporter<ResumeModel> {
  /**
   * Перевіряє, чи відповідає JSON-об'єкт очікуваній структурі
   */
  protected validate(): void {
    const r = this.raw as Partial<ResumeModel> | null | undefined;

    if (!r || typeof r !== "object") {
      throw new Error("Неприпустимий формат JSON: очікується об'єкт");
    }

    const hasHeader =
      !!r.header &&
      typeof r.header.fullName === "string" &&
      typeof r.header.title === "string" &&
      r.header.contacts &&
      typeof r.header.contacts === "object";

    const hasSummary = !!r.summary && typeof r.summary.text === "string";

    const hasExperience =
      Array.isArray(r.experience) &&
      r.experience.every(
        (e) =>
          typeof e.position === "string" &&
          typeof e.company === "string" &&
          typeof e.start === "string" &&
          typeof e.end === "string" &&
          Array.isArray(e.projects) &&
          e.projects.every(
            (p) =>
              typeof p.name === "string" && typeof p.description === "string"
          )
      );

    const hasEducation =
      Array.isArray(r.education) &&
      r.education.every(
        (e) =>
          typeof e.degree === "string" &&
          typeof e.institution === "string" &&
          typeof e.graduation === "string"
      );

    const hasSkills =
      !!r.skills &&
      typeof r.skills === "object" &&
      Array.isArray(r.skills.core) &&
      Array.isArray(r.skills.tools) &&
      Array.isArray(r.skills.languages);

    if (
      !(hasHeader && hasSummary && hasExperience && hasEducation && hasSkills)
    ) {
      throw new Error(
        "Неприпустимий формат JSON: відсутні або некоректні обов'язкові розділи (header, summary, experience, education, skills)"
      );
    }
  }

  /**
   * Перетворює JSON-дані у внутрішню модель резюме
   */
  protected map(): ResumeModel {
    return this.raw as ResumeModel;
  }

  /**
   * Рендерить модель резюме у DOM
   */
  protected render(model: ResumeModel): void {
    const root = document.getElementById("resume-content")!;
    root.innerHTML = "";

    const factory = new BlockFactory();

    // Header
    root.appendChild(factory.createBlock("header", model).render());

    // Summary
    root.appendChild(factory.createBlock("summary", model).render());

    // Experience (заголовок секції один раз)
    const expSection = document.createElement("section");
    expSection.className = "section experience";
    expSection.innerHTML = "<h2>Experience</h2>";

    for (const exp of model.experience) {
      expSection.appendChild(factory.createBlock("experience", exp).render());
    }
    root.appendChild(expSection);

    // Education (кожен запис окремим блоком)
    for (const edu of model.education) {
      root.appendChild(factory.createBlock("education", edu).render());
    }

    // Skills
    root.appendChild(factory.createBlock("skills", model.skills).render());
  }
}
