export type MaterialSymbolName =
  | 'shopping_bag'
  | 'menu'
  | 'close'
  | 'checkroom'
  | 'visibility'
  | 'photo_library'
  | 'architecture'
  | 'add_shopping_cart'
  | 'straighten'
  | 'delete'
  | 'local_shipping'
  | 'check_box'
  | 'add_photo_alternate'
  | 'content_cut'
  | 'schedule'
  | 'link'
  | 'work'
  | 'school'
  | 'mail'
  | 'person'
  | 'grid_view';

interface MaterialSymbolProps {
  name: MaterialSymbolName;
  className?: string;
}

/**
 * Official Material Symbols Sharp paths (24x24 grid)
 * Source collection: https://icones.js.org/collection/material-symbols
 */
const MATERIAL_SYMBOL_PATHS: Record<MaterialSymbolName, string> = {
  shopping_bag:
    'M4 22V6h4q0-1.65 1.175-2.825T12 2t2.825 1.175T16 6h4v16zm2-2h12V8h-2v3h-2V8h-4v3H8V8H6zm4-14h4q0-.825-.587-1.412T12 4t-1.412.588T10 6M6 20V8z',
  menu: 'M3 18v-2h18v2zm0-5v-2h18v2zm0-5V6h18v2z',
  close:
    'M6.4 19L5 17.6l5.6-5.6L5 6.4L6.4 5l5.6 5.6L17.6 5L19 6.4L13.4 12l5.6 5.6l-1.4 1.4l-5.6-5.6z',
  checkroom:
    'M2 19v-1.6l9-6.75V9.9q-1.275-.3-2.137-1.3T8 6.25q0-1.575 1.163-2.662T12 2.5q1.675 0 2.838 1.088T16 6.25h-2q0-.75-.587-1.25T12 4.5t-1.412.5T10 6.25t.588 1.25T12 8h1v2.65l9 6.75V19zm3.325-2h13.35L12 12z',
  visibility:
    'M12 16q1.875 0 3.188-1.312T16.5 11.5t-1.312-3.187T12 7T8.813 8.313T7.5 11.5t1.313 3.188T12 16m0-1.8q-1.125 0-1.912-.788T9.3 11.5t.788-1.912T12 8.8t1.913.788t.787 1.912t-.787 1.913T12 14.2m0 4.8q-3.65 0-6.65-2.037T1 11.5q1.35-3.425 4.35-5.462T12 4t6.65 2.038T23 11.5q-1.35 3.425-4.35 5.463T12 19m0-2q2.825 0 5.188-1.487T20.8 11.5q-1.25-2.525-3.613-4.012T12 6T6.813 7.488T3.2 11.5q1.25 2.525 3.613 4.013T12 17',
  photo_library:
    'M9 14h10l-3.45-4.5l-2.3 3l-1.55-2zm-3 4V2h16v16zm2-2h12V4H8zm-6 6V6h2v14h14v2zM8 4v12z',
  architecture:
    'M6.35 21.85L5 21l2.85-7.9q-.525-.425-.825-1.025T6.7 10.75q0-1.2.725-2.1T9.3 7.4V4h2.4v3.4q1.15.35 1.875 1.25t.725 2.1q0 .725-.3 1.325t-.825 1.025L16 21l-1.35.85L12 15.15V17h-3v-1.85zm4.15-9.6q.625 0 1.063-.437T12 10.75t-.437-1.062T10.5 9.25t-1.062.438T9 10.75t.438 1.063t1.062.437M18 19v-2h3v2zm0-4v-2h3v2zm0-4V9h3v2z',
  add_shopping_cart:
    'M11 9V6H8V4h3V1h2v3h3v2h-3v3zM7 22q-.825 0-1.412-.587T5 20t.588-1.412T7 18t1.413.588T9 20t-.587 1.413T7 22m10 0q-.825 0-1.412-.587T15 20t.588-1.412T17 18t1.413.588T19 20t-.587 1.413T17 22M1 4V2h3.275l4.25 9h7l3.9-7H21.7l-4.975 9H8.1L7 15h12v2H3.625L6.6 11.6L3 4z',
  straighten:
    'M2 18V6h20v12zm2-2h16V8h-3v4h-2V8h-2v4h-2V8H9v4H7V8H4zm3-4h2zm4 0h2zm4 0h2zm-3 0',
  delete:
    'M5 21V6H4V4h5V3h6v1h5v2h-1v15zm2-2h10V6H7zm2-2h2V8H9zm4 0h2V8h-2zM7 6v13z',
  local_shipping:
    'M1 17V4h15v4h4l3 4v5h-2q0 1.25-.875 2.125T18 20t-2.125-.875T15 17H9q0 1.25-.875 2.125T6 20t-2.125-.875T3 17zm5 1q.425 0 .713-.288T7 17t-.288-.712T6 16t-.712.288T5 17t.288.713T6 18m-3-3h.8q.425-.45.975-.725T6 14t1.225.275T8.2 15H14V6H3zm15 3q.425 0 .713-.288T19 17t-.288-.712T18 16t-.712.288T17 17t.288.713T18 18m-2-5h5.25L19 10h-3zm-5-2.5',
  check_box:
    'M10.6 16.2l7.05-7.05l-1.4-1.4l-5.65 5.65l-2.85-2.85l-1.4 1.4zM3 21V3h18v18zm2-2h14V5H5zm0 0V5z',
  add_photo_alternate:
    'M3 21V3h11v2H5v14h14v-9h2v11zm3-4h12l-3.75-5l-3 4L9 13zm11-8V7h-2V5h2V3h2v2h2v2h-2v2z',
  content_cut:
    'M19 21l-7-7l-2.3 2.3q.15.325.225.663T10 17.65q0 1.4-1 2.375T6.65 21t-2.375-.975T3.3 17.65t.975-2.375T6.65 14.3q.35 0 .688.075t.662.225L10.6 12L8 9.4q-.325.15-.662.225T6.65 9.7q-1.4 0-2.375-.975T3.3 6.35t.975-2.375T6.65 3t2.375.975T10 6.35q0 .35-.075.688T9.7 7.7L21 19v2zm-4.95-9.2l-1.4-1.4L19 4h2v2zm-7.4-4.1q.575 0 .963-.387T8 6.35t-.387-.962T6.65 5t-.962.388T5.3 6.35t.388.963t.962.387m0 11.3q.575 0 .963-.387T8 17.65t-.387-.962T6.65 16.3t-.962.388T5.3 17.65t.388.963t.962.387',
  schedule:
    'M15.3 16.7l1.4-1.4l-3.7-3.7V7h-2v5.4zM12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.325 0 5.663-2.337T20 12t-2.337-5.663T12 4T6.337 6.338T4 12t2.338 5.663T12 20',
  link: 'M11 17H7q-2.075 0-3.537-1.463T2 12t1.463-3.537T7 7h4v2H7q-1.25 0-2.125.875T4 12t.875 2.125T7 15h4zm-3-4v-2h8v2zm5 4v-2h4q1.25 0 2.125-.875T20 12t-.875-2.125T17 9h-4V7h4q2.075 0 3.538 1.463T22 12t-1.463 3.538T17 17z',
  work: 'M2 21V6h6V2h8v4h6v15zm2-2h16V8H4zm6-13h4V4h-4zM4 19V8z',
  school:
    'M12 21l-7-3.8v-6L1 9l11-6l11 6v8h-2v-6.9l-2 1.1v6zm0-8.3L18.85 9L12 5.3L5.15 9zm0 6.025l5-2.7V12.25L12 15l-5-2.75v3.775zm0-3.775',
  mail: 'M2 20V4h20v16zm10-7L4 8v10h16V8zm0-2l8-5H4zM4 8V6v12z',
  person:
    'M12 12q-1.65 0-2.825-1.175T8 8t1.175-2.825T12 4t2.825 1.175T16 8t-1.175 2.825T12 12m-8 8v-2.8q0-.85.438-1.562T5.6 14.55q1.55-.775 3.15-1.162T12 13t3.25.388t3.15 1.162q.725.375 1.163 1.088T20 17.2V20zm2-2h12v-.8q0-.275-.137-.5t-.363-.35q-1.35-.675-2.725-1.012T12 15t-2.775.338T6.5 16.35q-.225.125-.363.35T6 17.2zm6-8q.825 0 1.413-.587T14 8t-.587-1.412T12 6t-1.412.588T10 8t.588 1.413T12 10m0 8',
  grid_view:
    'M3 11V3h8v8zm0 10v-8h8v8zm10-10V3h8v8zm0 10v-8h8v8zM5 9h4V5H5zm10 0h4V5h-4zm0 10h4v-4h-4zM5 19h4v-4H5zm10-4',
};

export function MaterialSymbol({
  name,
  className = 'w-4 h-4 shrink-0',
}: MaterialSymbolProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={MATERIAL_SYMBOL_PATHS[name]} />
    </svg>
  );
}
