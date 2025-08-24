import { ResumeImporter } from "../importer/ResumeImporter";

/**
 * Фасад: єдина точка входу.
 */
export class ResumePage {
  async init(jsonPath: string): Promise<void> {
    const raw = await this.fetchData(jsonPath);
    const importer = new ResumeImporter(raw);
    importer.import();
  }

  private async fetchData(path: string): Promise<unknown> {
    const res = await fetch(path);
    if (!res.ok) {
      throw new Error(`Не вдалося завантажити дані резюме: ${res.status}`);
    }
    return await res.json();
  }
}
