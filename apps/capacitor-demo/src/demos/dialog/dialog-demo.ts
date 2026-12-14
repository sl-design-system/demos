import type { ScopedElementsMap } from '@open-wc/scoped-elements/lit-element.js';
import { Button } from '@sl-design-system/button';
import { DateField } from '@sl-design-system/date-field';
import { Dialog } from '@sl-design-system/dialog';
import { Form, FormField } from '@sl-design-system/form';
import { Icon } from '@sl-design-system/icon';
import { Option } from '@sl-design-system/listbox';
import { Select } from '@sl-design-system/select';
import { TextArea } from '@sl-design-system/text-area';
import { TimeField } from '@sl-design-system/time-field';
import { html, type TemplateResult } from 'lit';
import { query } from 'lit/decorators.js';
import { DemoPage, demoSection } from '../demo-page.js';
import styles from './dialog-demo.css' with { type: 'css' };

export class DialogDemo extends DemoPage {
  static override scopedElements: ScopedElementsMap = {
    'sl-button': Button,
    'sl-date-field': DateField,
    'sl-dialog': Dialog,
    'sl-form': Form,
    'sl-form-field': FormField,
    'sl-icon': Icon,
    'sl-option': Option,
    'sl-select': Select,
    'sl-text-area': TextArea,
    'sl-time-field': TimeField,
  };

  static override styles = [DemoPage.styles, styles];

  @query('#basic') private basicDialog?: Dialog;
  @query('#report-absence') private reportAbsenceDialog?: Dialog;
  @query('#required') private requiredDialog?: Dialog;

  override render(): TemplateResult {
    return html`
      ${demoSection(
        'Basic',
        html`
          <sl-button fill="solid" @click=${() => this.basicDialog?.showModal()}>
            Open dialog
          </sl-button>
        `,
        {
          hint: 'On small screens the dialog fills more of the screen. Close it with the X, by tapping outside, or with the Android back button.',
        },
      )}
      ${demoSection(
        'With a form',
        html`
          <sl-button
            fill="solid"
            @click=${() => this.reportAbsenceDialog?.showModal()}
          >
            Report absence
          </sl-button>
        `,
        {
          hint: 'On small screens Cancel becomes an X and "Report absence" becomes "Report", in the header. A screen reader only reads the label you see. Check that the fields stay visible when the keyboard opens.',
        },
      )}
      ${demoSection(
        'Requires a choice',
        html`
          <sl-button
            fill="solid"
            variant="danger"
            @click=${() => this.requiredDialog?.showModal()}
          >
            Leave the test
          </sl-button>
        `,
        {
          hint: 'With disable-cancel, tapping outside and the back button do not close the dialog.',
        },
      )}

      <sl-dialog id="basic" close-button>
        <span slot="title">About this course</span>
        <p>
          Mathematics for year 2: 12 chapters, each with explanations, worked
          examples and practice exercises.
        </p>
        <sl-button
          slot="primary-actions"
          fill="solid"
          variant="primary"
          @click=${() => this.basicDialog?.close()}
        >
          Got it
        </sl-button>
      </sl-dialog>

      <sl-dialog id="report-absence">
        <span slot="title">Report absence for Cecilia</span>
        <sl-form>
          <sl-form-field label="Reason">
            <sl-select name="reason" value="sick">
              <sl-option value="sick">Sick</sl-option>
              <sl-option value="doctor">Doctor's appointment</sl-option>
              <sl-option value="leave">Leave</sl-option>
            </sl-select>
          </sl-form-field>

          <div class="dates">
            <sl-form-field label="Start date">
              <sl-date-field
                name="startDate"
                value="2025-12-12"
              ></sl-date-field>
            </sl-form-field>
            <sl-form-field label="Start time">
              <sl-time-field
                name="startTime"
                placeholder="HH:MM"
              ></sl-time-field>
            </sl-form-field>
            <sl-form-field label="End date">
              <sl-date-field name="endDate" value="2025-12-12"></sl-date-field>
            </sl-form-field>
            <sl-form-field label="End time">
              <sl-time-field name="endTime" placeholder="HH:MM"></sl-time-field>
            </sl-form-field>
          </div>

          <sl-form-field
            hint="Do not share privacy-sensitive information here. This note is visible to parents and students."
            label="Note"
          >
            <sl-text-area name="note"></sl-text-area>
          </sl-form-field>

          <sl-form-field hint="Only visible to staff." label="Internal note">
            <sl-text-area name="internalNote"></sl-text-area>
          </sl-form-field>
        </sl-form>
        <sl-button aria-label="Cancel" slot="primary-actions" sl-dialog-close>
          <span class="label-text">Cancel</span>
          <sl-icon class="label-icon" name="xmark"></sl-icon>
        </sl-button>
        <sl-button slot="primary-actions" variant="primary" sl-dialog-close>
          <span class="label-long">Report absence</span>
          <span class="label-short">Report</span>
        </sl-button>
      </sl-dialog>

      <sl-dialog id="required" dialog-role="alertdialog" disable-cancel>
        <span slot="title">Leave the test?</span>
        <p>Your answers so far are saved, but the timer keeps running.</p>
        <sl-button
          slot="secondary-actions"
          fill="outline"
          @click=${() => this.requiredDialog?.close()}
        >
          Stay
        </sl-button>
        <sl-button
          slot="primary-actions"
          fill="solid"
          variant="danger"
          @click=${() => this.requiredDialog?.close()}
        >
          Leave
        </sl-button>
      </sl-dialog>
    `;
  }
}
