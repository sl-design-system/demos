import { html, LitElement, TemplateResult } from 'lit';
import {
  ScopedElementsMixin,
  type ScopedElementsMap,
} from '@open-wc/scoped-elements/lit-element.js';
import { Link } from '@sl-design-system/link';
import styles from './sl-link.scss.js';

export class LinkPage extends ScopedElementsMixin(LitElement) {
  static scopedElements: ScopedElementsMap = {
    'sl-link': Link,
  };

  static override styles = styles;

  override render(): TemplateResult {
    return html`
      <div class="links">
        <sl-link>
          <a href="/sl-button">Internal link</a>
        </sl-link>
        <sl-link icon-position="start" variant="primary">
          <a href="/sl-accordion">Back to accordion</a>
        </sl-link>
        <sl-link fill="outline">
          <a href="/sl-button" target="_blank">Internal link in new tab</a>
        </sl-link>
        <sl-link fill="ghost">
          <a href="https://sanomalearning.design">External link</a>
        </sl-link>
        <sl-link shape="pill">
          <a href="mailto:team@sanomalearning.design">Email link</a>
        </sl-link>
        <sl-link size="sm">
          <a href="tel:+31201234567">Telephone link</a>
        </sl-link>
      </div>
    `;
  }
}
