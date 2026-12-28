export type Smoother = {
  paused: (value?: boolean) => boolean;
  scrollTo: (target: Element | string | number, smooth?: boolean, position?: string) => void;
  scrollTop: (value?: number) => number;
};
type SmootherWindow = Window & { ScrollSmoother?: { get: () => Smoother | undefined }; ScrollTrigger?: { refresh: () => void } };

/** The running smooth scroller, if this page has one. */
export const getSmoother = () => (window as SmootherWindow).ScrollSmoother?.get();
export const refreshScroll = () => (window as SmootherWindow).ScrollTrigger?.refresh();
