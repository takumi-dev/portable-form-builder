const icons: Record<string, string> = {
  text: "M4 7V4H20V7 M12 4V20 M8 20H16",
  email: "M2 5H22V19H2Z M2 6L12 14 22 6",
  tel: "M8 3H4Q1 8 8 16T21 20V16L16 13 13 16Q9 14 8 11L11 8Z",
  select: "M2 5H22V19H2Z M8 10L12 14 16 10",
  textarea: "M3 5H21 M3 10H16 M3 15H21 M3 20H12",
  number: "M9 3L6 21M18 3L15 21M3 9H22M2 15H21",
  checkbox: "M3 3H21V21H3Z M7 12L10 15 17 8",
  date: "M3 5H21V21H3Z M3 10H21M8 3V7M16 3V7",
  radio:
    "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12 M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",
  switch:
    "M8 6H16A6 6 0 1 1 16 18H8A6 6 0 1 1 8 6 M19 12A3 3 0 1 1 13 12A3 3 0 1 1 19 12",
  file: "M3 14V20H21V14M12 16V2 M6 8L12 2 18 8",
  image:
    "M3 3H21V21H3Z M3 17L9 11 13 15 17 11 21 15 M17 7A1 1 0 1 1 15 7A1 1 0 1 1 17 7",
  rating: "M12 2L15 9 22 10 17 15 18 22 12 18 6 22 7 15 2 10 9 9Z",
  section: "M3 3H21V9H3Z M3 13H21V21H3Z",
  time: "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12 M12 6V12L16 14",
  url: "M10 7L13 4A5 5 0 0 1 20 11L17 14 M7 10L4 13A5 5 0 0 0 11 20L14 17 M8 16L16 8",
  signature: "M3 21L4 16 17 3 21 7 8 20Z",
  repeat: "M3 3H16V8H8V16H3Z M8 8H21V21H8Z",
  calc: "M3 12H21M12 3V21",
  step: "M3 5H21M3 19H21 M3 12H6 M10 12H14M18 12H21",
  divider: "M3 12H21",
  range: "M2 12H7 M12 12H22M7 8H12V16H7Z",
  address: "M12 22Q-4 4 12 2Q28 4 12 22M14 9A2 2 0 1 1 10 9A2 2 0 1 1 14 9",
  postal: "M4 5H20M4 10H20M12 10V20",
  kana: "M4 5H21L15 12M11 10Q11 18 5 20",
  search: "M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21",
  eye: "M2 12Q12 -3 22 12Q12 27 2 12M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",
  down: "M6 9L12 15 18 9",
  desktop: "M2 4H22V17H2Z M8 21H16M12 17V21",
  tablet: "M5 2H19V22H5Z M11 19H13",
  mobile: "M7 2H17V22H7Z M11 19H13",
  undo: "M9 4L3 10 9 16M4 10H15A5 5 0 0 1 15 20",
  redo: "M15 4L21 10 15 16M20 10H9A5 5 0 0 0 9 20",
  minus: "M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21M7 10H13",
  plus: "M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21M7 10H13M10 7V13",
  close: "M5 5L19 19M5 19L19 5",
  settings: "M3 7H9M13 7H21M3 17H13M17 17H21M9 4H13V10H9ZM13 14H17V20H13Z",
};
export const icon = (type: string) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  (icons[type] || icons.textarea) +
  '"/></svg>';
