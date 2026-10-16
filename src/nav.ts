/** Screen ids in play order — used for keyboard + dot navigation. */
export const SCREEN_IDS = [
  'title',
  'ready',
  'menu',
  'about',
  'skills',
  'rules',
  'journey',
  'projects',
  'achievements',
  'contact',
] as const;

/** Props every game screen receives from App. */
export interface GameScreenProps {
  /** pixel-wipe to another screen */
  goTo: (id: string) => void;
  /** open the MAIN MENU section list */
  openMenu: () => void;
}
