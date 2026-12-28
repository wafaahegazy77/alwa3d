// Swiper 5 ships without types. Only what the site uses is described.
declare module "swiper" {
  export default class Swiper {
    constructor(container: HTMLElement, options?: Record<string, unknown>);
    realIndex: number;
    autoplay: { start(): void; stop(): void };
    slideNext(): void;
    slidePrev(): void;
    destroy(deleteInstance?: boolean, cleanStyles?: boolean): void;
  }
}
