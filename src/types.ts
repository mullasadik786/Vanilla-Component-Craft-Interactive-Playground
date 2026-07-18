export type ComponentType = 'modal' | 'accordion' | 'tabs';

export type ThemeType = 'indigo' | 'emerald' | 'amber' | 'crimson' | 'slate';

export interface AccordionConfig {
  multiExpand: boolean;
  transitionDuration: number; // in ms
  chevronPosition: 'left' | 'right';
  roundedCorners: 'none' | 'md' | 'lg' | 'full';
  hasBorder: boolean;
  itemSpacing: 'none' | 'sm' | 'md';
}

export interface ModalConfig {
  size: 'sm' | 'md' | 'lg';
  backdropBlur: 'none' | 'sm' | 'md' | 'lg';
  position: 'center' | 'top' | 'right-drawer';
  closeOnBackdrop: boolean;
  closeOnEscape: boolean;
  animateSpeed: 'fast' | 'normal' | 'slow';
  hasScrollLock: boolean;
}

export interface TabsConfig {
  orientation: 'horizontal' | 'vertical';
  style: 'pills' | 'underline' | 'card';
  alignment: 'start' | 'center' | 'end';
  animation: 'fade' | 'slide' | 'none';
  triggerOn: 'click' | 'hover';
}

export interface GeneratedCodeBundle {
  html: string;
  css: string;
  js: string;
  readme: string;
}

export interface FileItem {
  name: string;
  language: 'html' | 'css' | 'javascript' | 'markdown';
  content: string;
}
