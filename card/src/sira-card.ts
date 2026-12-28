/**
 * Halaqa Sira card (custom:halaqa-sira-card), the card of the sira module: the
 * life of the Prophet Muhammad (peace be upon him) by Ibn Kathir. It reads the
 * same way as the Anbiya card; only the book and a few labels change.
 */
import { customElement } from "lit/decorators.js";

import { HalaqaAnbiyaCard, HalaqaAnbiyaCardEditor, registerCard } from "./anbiya-card";
import { sirat } from "./sira-i18n";

@customElement("halaqa-sira-card")
export class HalaqaSiraCard extends HalaqaAnbiyaCard {
  protected readonly module = "sira";
  protected readonly labels = sirat;

  public static getConfigElement(): HTMLElement {
    return document.createElement("halaqa-sira-card-editor");
  }
}

@customElement("halaqa-sira-card-editor")
export class HalaqaSiraCardEditor extends HalaqaAnbiyaCardEditor {
  protected readonly module = "sira";
}

registerCard("halaqa-sira-card", "Halaqa Sira", sirat);
