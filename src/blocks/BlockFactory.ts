/**
 * Патерн Factory Method (Фабричний метод)
 *
 * Клас BlockFactory відповідає за створення різних типів блоків резюме
 * залежно від типу, переданого як параметр.
 */

import {
  ResumeModel,
  Education,
  Experience,
  Skills,
} from "../models/ResumeModel";
import { HeaderBlock } from "./HeaderBlock";
import { SummaryBlock } from "./SummaryBlock";
import { ExperienceBlock } from "./ExperienceBlock";
import { EducationBlock } from "./EducationBlock";
import { SkillsBlock } from "./SkillsBlock";

export interface IBlock {
  render(): HTMLElement;
}

export type BlockType =
  | "header"
  | "summary"
  | "experience"
  | "education"
  | "skills";

export class BlockFactory {
  /**
   * Створює та повертає відповідний блок залежно від типу.
   * Другий аргумент може бути як усією моделлю, так і «слайсом» під конкретний блок.
   */
  createBlock(
    type: BlockType,
    m: ResumeModel | Experience | Education | Skills
  ): IBlock {
    switch (type) {
      case "header": {
        const model = m as ResumeModel;
        return new HeaderBlock(model.header);
      }
      case "summary": {
        const model = m as ResumeModel;
        return new SummaryBlock(model.summary);
      }
      case "experience": {
        const exp = m as Experience;
        return new ExperienceBlock(exp);
      }
      case "education": {
        const edu = m as Education;
        return new EducationBlock(edu);
      }
      case "skills": {
        const skills = m as Skills;
        return new SkillsBlock(skills);
      }
      default:
        throw new Error(`Unknown block type: ${type}`);
    }
  }
}
