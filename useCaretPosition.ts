import { useEffect, useState } from "./deps/preact.tsx";
import {
  addCursorChangeListener,
  Position,
  removeCursorChangeListener,
} from "./deps/scrapbox-std.ts";
import type { Scrapbox } from "./deps/scrapbox.ts";
declare const scrapbox: Scrapbox;

const readCaretPosition = (): Position => {
  const cursor = scrapbox.Page.cursor;
  return cursor
    ? { line: cursor.line, char: cursor.char }
    : { line: 0, char: 0 };
};

export const useCaretPosition = (): Position => {
  const [position, setPosition] = useState<Position>(readCaretPosition);

  useEffect(() => {
    const update = () => setPosition(readCaretPosition());
    update();
    addCursorChangeListener(update);
    return () => removeCursorChangeListener(update);
  }, []);

  return position;
};
