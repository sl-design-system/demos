import type { ScopedElementsMap } from '@open-wc/scoped-elements/lit-element.js';
import { Button } from '@sl-design-system/button';
import { Dialog } from '@sl-design-system/dialog';
import {
  Notification,
  type NotificationOptions,
  type NotificationVariant,
} from '@sl-design-system/notification';
// The first Notification.add() appends <sl-notification-stack> to the document
// body, so the notification elements must be defined globally rather than as
// scoped elements.
import '@sl-design-system/notification/register.js';
import { html, type TemplateResult } from 'lit';
import { query } from 'lit/decorators.js';
import { DemoPage, demoSection } from '../demo-page.js';
import styles from './notification-demo.css' with { type: 'css' };

const MESSAGES: Record<NotificationVariant, NotificationOptions[]> = {
  info: [
    {
      label: '“Fractions – week 3” saved as draft',
      description: 'Only you can see it until you publish.',
    },
    {
      label: 'A new version of the app is ready',
      description: 'It is used the next time you open the app.',
    },
  ],
  success: [
    {
      label: '“Fractions – week 3” published',
      description: 'Students in 2B can now see it.',
    },
    {
      label: 'Grades for 2B synced',
      description: '24 results sent to the student administration.',
    },
  ],
  warning: [
    {
      label: 'Connection is unstable',
      description: 'Your answers are saved on this device until you are back online.',
    },
    {
      label: '3 students couldn’t be imported',
      description: 'Choose per student how to fix it.',
    },
  ],
  error: [
    {
      label: 'Grades for 2B weren’t sent',
      description: 'The student administration didn’t respond.',
    },
    {
      label: 'Class report couldn’t be generated',
      description: 'Something went wrong while exporting 2B’s results.',
    },
  ],
};

const counts: Record<NotificationVariant, number> = {
  info: 0,
  success: 0,
  warning: 0,
  error: 0,
};

/** Adds the next example message of the given variant. */
function notify(
  variant: NotificationVariant,
  extra: Partial<NotificationOptions> = {},
): Notification {
  const list = MESSAGES[variant];
  const message = list[counts[variant]++ % list.length]!;

  return Notification.add({ ...message, ...extra, variant });
}

export class NotificationDemo extends DemoPage {
  static override scopedElements: ScopedElementsMap = {
    'sl-button': Button,
    'sl-dialog': Dialog,
  };

  static override styles = [DemoPage.styles, styles];

  @query('sl-dialog') private dialog?: Dialog;

  override render(): TemplateResult {
    return html`
      ${demoSection(
        'Variants',
        html`
          <sl-button @click=${() => notify('info')}>Info</sl-button>
          <sl-button @click=${() => notify('success')}>Success</sl-button>
          <sl-button @click=${() => notify('warning')}>Warning</sl-button>
          <sl-button @click=${() => notify('error')}>Error</sl-button>
        `,
        {
          hint: 'In the iOS and Android app, notifications are native once you allow them; the first one asks for permission. In a browser they pile up in the app: tap the pile to expand it. Errors stay until you dismiss them.',
          layout: 'wrap',
        },
      )}
      ${demoSection(
        'With an action',
        html`
          <sl-button
            fill="solid"
            @click=${() =>
              Notification.add({
                label: 'Note archived',
                description: '“Parents’ evening” is no longer in your notes.',
                action: {
                  label: 'Undo',
                  handler: (notification) => notification.dismiss('user'),
                },
              })}
          >
            Archive note
          </sl-button>
        `,
        {
          hint: 'A notification with an action stays until you dismiss it.',
        },
      )}
      ${demoSection(
        'Above a dialog',
        html`
          <sl-button fill="solid" @click=${() => this.dialog?.showModal()}>
            Open dialog
          </sl-button>
        `,
        {
          hint: 'Notifications sent while a dialog is open appear above it, and can still be used.',
        },
      )}
      ${demoSection(
        'History',
        html`
          <sl-button @click=${() => Notification.markAllRead()}>
            Mark all as read
          </sl-button>
          <sl-button fill="ghost" @click=${() => Notification.clear()}>
            Clear
          </sl-button>
        `,
        {
          hint: 'The bell in the header shows the number of unread notifications, and opens the history.',
          layout: 'wrap',
        },
      )}

      <sl-dialog close-button>
        <span slot="title">Publish assignment?</span>
        <p>Students in 2B can see “Fractions – week 3” once it is published.</p>
        <div class="dialog-actions">
          <sl-button @click=${() => notify('info')}>Save as draft</sl-button>
          <sl-button @click=${() => notify('error')}>Fail to publish</sl-button>
        </div>
        <sl-button
          slot="primary-actions"
          fill="solid"
          variant="primary"
          @click=${() => {
            notify('success');
            this.dialog?.close();
          }}
        >
          Publish
        </sl-button>
      </sl-dialog>
    `;
  }
}
