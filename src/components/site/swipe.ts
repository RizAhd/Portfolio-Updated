/** Phones only: turns a list into a row that swipes sideways, bleeding to the screen edges. From `sm` up it changes nothing. */
export const SWIPE_ROW =
  'max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:scroll-px-5 max-sm:px-5 max-sm:[scrollbar-width:none]';

/** One item of a SWIPE_ROW; narrow enough that the next one peeks in. */
export const SWIPE_ITEM = 'max-sm:w-[84%] max-sm:shrink-0 max-sm:snap-start';
