export type GameItem = 'key' | 'improvement' | 'level-up';

export interface Cell {
  id: number;
  item: GameItem;
  revealed: boolean;
}

const GRID_SIZE = 12;
const NUM_KEYS = 2;

function shuffle<T>(array: T[]): T[] {
  let currentIndex = array.length, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }

  return array;
}

export function generateGrid(): Cell[] {
  const items: GameItem[] = [];

  for (let i = 0; i < NUM_KEYS; i++) {
    items.push('key');
  }

  const numImprovements = Math.floor(Math.random() * 6);
  for (let i = 0; i < numImprovements; i++) {
    items.push('improvement');
  }
  
  const remainingCells = GRID_SIZE - items.length;
  for (let i = 0; i < remainingCells; i++) {
    items.push('level-up');
  }

  const shuffledItems = shuffle(items);

  return shuffledItems.map((item, index) => ({
    id: index,
    item,
    revealed: false,
  }));
}
