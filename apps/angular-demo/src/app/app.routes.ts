import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'sl-accordion', pathMatch: 'full' },
  {
    path: 'sl-avatar',
    loadComponent: () =>
      import('./components/sl-avatar/sl-avatar.component').then(
        (m) => m.AvatarPageComponent,
      ),
  },
  {
    path: 'sl-accordion',
    loadComponent: () =>
      import('./components/sl-accordion/sl-accordion.component').then(
        (m) => m.AccordionPageComponent,
      ),
  },
  {
    path: 'sl-breadcrumbs',
    loadComponent: () =>
      import('./components/sl-breadcrumbs/sl-breadcrumbs.component').then(
        (m) => m.BreadcrumbsPageComponent,
      ),
  },
  {
    path: 'sl-button',
    loadComponent: () =>
      import('./components/sl-button/sl-button.component').then(
        (m) => m.ButtonPageComponent,
      ),
  },
  {
    path: 'sl-button-bar',
    loadComponent: () =>
      import('./components/sl-button-bar/sl-button-bar.component').then(
        (m) => m.ButtonBarPageComponent,
      ),
  },
  {
    path: 'sl-calendar',
    loadComponent: () =>
      import('./components/sl-calendar/sl-calendar.component').then(
        (m) => m.CalendarPageComponent,
      ),
  },
  {
    path: 'sl-callout',
    loadComponent: () =>
      import('./components/sl-callout/sl-callout.component').then(
        (m) => m.CalloutPageComponent,
      ),
  },
  {
    path: 'sl-card',
    loadComponent: () =>
      import('./components/sl-card/sl-card.component').then(
        (m) => m.CardPageComponent,
      ),
  },
  {
    path: 'sl-checkbox',
    loadComponent: () =>
      import('./components/sl-checkbox/sl-checkbox.component').then(
        (m) => m.CheckboxPageComponent,
      ),
  },
  {
    path: 'sl-combobox',
    loadComponent: () =>
      import('./components/sl-combobox/sl-combobox.component').then(
        (m) => m.ComboboxPageComponent,
      ),
  },
  {
    path: 'sl-date-field',
    loadComponent: () =>
      import('./components/sl-date-field/sl-date-field.component').then(
        (m) => m.DateFieldPageComponent,
      ),
  },
  {
    path: 'sl-dialog',
    loadComponent: () =>
      import('./components/sl-dialog/sl-dialog.component').then(
        (m) => m.DialogPageComponent,
      ),
  },
  {
    path: 'sl-dialog-service',
    loadComponent: () =>
      import('./components/sl-dialog-service/sl-dialog-service.component').then(
        (m) => m.DialogServicePageComponent,
      ),
  },
  {
    path: 'sl-form-field',
    loadComponent: () =>
      import('./components/sl-form-field/sl-form-field.component').then(
        (m) => m.FormFieldPageComponent,
      ),
  },
  {
    path: 'sl-form-reactive',
    loadComponent: () =>
      import('./components/sl-form-reactive/sl-form-reactive.component').then(
        (m) => m.FormReactivePageComponent,
      ),
  },
  {
    path: 'sl-form-template',
    loadComponent: () =>
      import('./components/sl-form-template/sl-form-template.component').then(
        (m) => m.FormTemplatePageComponent,
      ),
  },
  {
    path: 'sl-inline-message',
    loadComponent: () =>
      import('./components/sl-inline-message/sl-inline-message.component').then(
        (m) => m.InlineMessagePageComponent,
      ),
  },
  {
    path: 'sl-infotip',
    loadComponent: () =>
      import('./components/sl-infotip/sl-infotip.component').then(
        (m) => m.InfotipPageComponent,
      ),
  },
  {
    path: 'sl-month-view',
    loadComponent: () =>
      import('./components/sl-month-view/sl-month-view.component').then(
        (m) => m.MonthViewPageComponent,
      ),
  },
  {
    path: 'sl-number-field',
    loadComponent: () =>
      import('./components/sl-number-field/sl-number-field.component').then(
        (m) => m.NumberFieldPageComponent,
      ),
  },
  {
    path: 'sl-text-area',
    loadComponent: () =>
      import('./components/sl-text-area/sl-text-area.component').then(
        (m) => m.TextAreaPageComponent,
      ),
  },
  {
    path: 'sl-text-field',
    loadComponent: () =>
      import('./components/sl-text-field/sl-text-field.component').then(
        (m) => m.TextFieldPageComponent,
      ),
  },
  {
    path: 'sl-tab-group',
    loadComponent: () =>
      import('./components/sl-tab-group/sl-tab-group.component').then(
        (m) => m.TabGroupPageComponent,
      ),
  },
  {
    path: 'sl-menu',
    loadComponent: () =>
      import('./components/sl-menu/sl-menu.component').then(
        (m) => m.MenuPageComponent,
      ),
  },
  {
    path: 'sl-message-dialog',
    loadComponent: () =>
      import('./components/sl-message-dialog/sl-message-dialog.component').then(
        (m) => m.MessageDialogPageComponent,
      ),
  },
  {
    path: 'sl-message-dialog-service',
    loadComponent: () =>
      import('./components/sl-message-dialog-service/sl-message-dialog-service.component').then(
        (m) => m.MessageDialogServicePageComponent,
      ),
  },
  {
    path: 'sl-paginator',
    loadComponent: () =>
      import('./components/sl-paginator/sl-paginator.component').then(
        (m) => m.PaginatorPageComponent,
      ),
  },
  {
    path: 'sl-link',
    loadComponent: () =>
      import('./components/sl-link/sl-link.component').then(
        (m) => m.LinkPageComponent,
      ),
  },
  {
    path: 'sl-panel',
    loadComponent: () =>
      import('./components/sl-panel/sl-panel.component').then(
        (m) => m.PanelPageComponent,
      ),
  },
  {
    path: 'sl-select',
    loadComponent: () =>
      import('./components/sl-select/sl-select.component').then(
        (m) => m.SelectPageComponent,
      ),
  },
  {
    path: 'sl-switch',
    loadComponent: () =>
      import('./components/sl-switch/sl-switch.component').then(
        (m) => m.SwitchPageComponent,
      ),
  },
  {
    path: 'sl-popover',
    loadComponent: () =>
      import('./components/sl-popover/sl-popover.component').then(
        (m) => m.PopoverPageComponent,
      ),
  },
  {
    path: 'sl-tag',
    loadComponent: () =>
      import('./components/sl-tag/sl-tag.component').then(
        (m) => m.TagPageComponent,
      ),
  },
  {
    path: 'sl-toggle-button',
    loadComponent: () =>
      import('./components/sl-toggle-button/sl-toggle-button.component').then(
        (m) => m.ToggleButtonPageComponent,
      ),
  },
  {
    path: 'sl-time-field',
    loadComponent: () =>
      import('./components/sl-time-field/sl-time-field.component').then(
        (m) => m.TimeFieldPageComponent,
      ),
  },
  {
    path: 'sl-toggle-group',
    loadComponent: () =>
      import('./components/sl-toggle-group/sl-toggle-group.component').then(
        (m) => m.ToggleGroupPageComponent,
      ),
  },
  {
    path: 'sl-tool-bar',
    loadComponent: () =>
      import('./components/sl-tool-bar/sl-tool-bar.component').then(
        (m) => m.ToolBarPageComponent,
      ),
  },
  {
    path: 'sl-tooltip',
    loadComponent: () =>
      import('./components/sl-tooltip/sl-tooltip.component').then(
        (m) => m.TooltipPageComponent,
      ),
  },
  {
    path: 'sl-tree',
    loadComponent: () =>
      import('./components/sl-tree/sl-tree.component').then(
        (m) => m.TreePageComponent,
      ),
  },
  {
    path: 'sl-search-field',
    redirectTo: 'sl-search-field-reactive',
    pathMatch: 'full',
  },
  {
    path: 'sl-search-field-reactive',
    loadComponent: () =>
      import('./components/sl-search-field-reactive/sl-search-field-reactive.component').then(
        (m) => m.SearchFieldReactivePageComponent,
      ),
  },
  {
    path: 'sl-search-field-template',
    loadComponent: () =>
      import('./components/sl-search-field-template/sl-search-field-template.component').then(
        (m) => m.SearchFieldTemplatePageComponent,
      ),
  },
  {
    path: 'sl-radio-group-reactive',
    loadComponent: () =>
      import('./components/sl-radio-group-reactive/sl-radio-group-reactive.component').then(
        (m) => m.RadioGroupReactivePageComponent,
      ),
  },
  {
    path: 'sl-radio-group-template',
    loadComponent: () =>
      import('./components/sl-radio-group-template/sl-radio-group-template.component').then(
        (m) => m.RadioGroupTemplatePageComponent,
      ),
  },
];
