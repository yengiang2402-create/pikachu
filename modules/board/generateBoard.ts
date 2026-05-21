import { ANIMALS } from "@/constants/animals";
import { Tile } from "@/types/Tile";
import { Board } from "./board.model";

// Trộn ngẫu nhiên mảng
function shuffleArray<T>(array: T[]): T[] {

  // Copy để không sửa mảng gốc
  const result = [...array];

  // Fisher-Yates shuffle
  for (let i = result.length - 1; i > 0; i--) {

    // Random vị trí
    const j = Math.floor(Math.random() * (i + 1));

    // Đổi chỗ
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}


// Sinh board game
export function generateBoard(
  rows: number,
  cols: number,
  animalCount: number
): Board {

  // Tổng số ô
  const totalTiles = rows * cols;

  // Board phải chẵn
  if (totalTiles % 2 !== 0) {
    throw new Error("Board must be even");
  }

  // Tổng số cặp
  const totalPairs = totalTiles / 2;

  // Lấy số animal cần dùng
  const animalPool = ANIMALS.slice(0, animalCount);

  // Danh sách pair
  const pairs: number[] = [];

  // Thêm animal vào pair
  for (const animalId of animalPool) {

    // Đủ pair thì dừng
    if (pairs.length >= totalPairs) break;

    // Thêm pair
    pairs.push(animalId);

    // Thêm tiếp nếu chưa đủ
    if (pairs.length < totalPairs) {
      pairs.push(animalId);
    }
  }

  // Nếu thiếu pair
  while (pairs.length < totalPairs) {

    // Random animal
    const randomAnimal =
      animalPool[
        Math.floor(Math.random() * animalPool.length)
      ];

    pairs.push(randomAnimal);
  }

  // Nhân đôi để tạo cặp rồi shuffle
  const flatTiles = shuffleArray([
    ...pairs,
    ...pairs
  ]);

  // Board kết quả
  const board: Board = [];

  // Index tile
  let index = 0;

  // ID tile
  let tileId = 1;

  // Duyệt hàng
  for (let row = 0; row < rows; row++) {

    const currentRow: Tile[] = [];

    // Duyệt cột
    for (let col = 0; col < cols; col++) {

      currentRow.push({

        // ID unique
        id: tileId++,

        // Animal
        animalId: flatTiles[index++],

        // Tọa độ
        position: { row, col },

        // Chưa chọn
        isSelected: false,

        // Chưa xóa
        isRemoved: false,
      });
    }

    // Thêm hàng vào board
    board.push(currentRow);
  }

  return board;
}