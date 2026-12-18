import '@webcomponents/scoped-custom-element-registry';
import { mount } from 'svelte';
import App from './App.svelte';
import '@sl-design-system/button/register.js';
import '@sl-design-system/button-bar/register.js';
import '@sl-design-system/accordion/register.js';
import '@sl-design-system/avatar/register.js';
import '@sl-design-system/breadcrumbs/register.js';
import '@sl-design-system/callout/register.js';
import '@sl-design-system/checkbox/register.js';
import '@sl-design-system/combobox/register.js';
import '@sl-design-system/dialog/register.js';
import '@sl-design-system/menu/register.js';
import '@sl-design-system/calendar/register.js';
import '@sl-design-system/switch/register.js';
import '@sl-design-system/link/register.js';
import '@sl-design-system/panel/register.js';
import '@sl-design-system/text-field/register.js';
import '@sl-design-system/time-field/register.js';
import '@sl-design-system/tool-bar/register.js';
import { setup } from '@sl-design-system/sanoma-learning';

setup();

export default mount(App, {
  target: document.body,
});
