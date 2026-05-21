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

// Khử các ô giống nhau nằm liền kề để tránh các cặp quá dễ ngay cạnh nhau
function declusterTiles(flatTiles: number[], rows: number, cols: number): number[] {
  const arr = [...flatTiles];
  const total = rows * cols;
  
  for (let pass = 0; pass < 5; pass++) {
    let swaps = 0;
    for (let i = 0; i < total; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const val = arr[i];
      
      // Kiểm tra ô bên phải
      const hasRight = c + 1 < cols && arr[i + 1] === val;
      // Kiểm tra ô bên dưới
      const hasDown = r + 1 < rows && arr[i + cols] === val;
      
      if (hasRight || hasDown) {
        // Tìm 1 ô ngẫu nhiên khác để tráo đổi
        for (let attempt = 0; attempt < 50; attempt++) {
          const j = Math.floor(Math.random() * total);
          if (j === i) continue;
          if (arr[j] === val) continue;
          
          const r2 = Math.floor(j / cols);
          const c2 = j % cols;
          
          // Kiểm tra xem đặt val (từ i) vào vị trí j có an toàn không
          const jSafe = 
            (c2 > 0 && arr[j - 1] === val ? false : true) &&
            (c2 + 1 < cols && arr[j + 1] === val ? false : true) &&
            (r2 > 0 && arr[j - cols] === val ? false : true) &&
            (r2 + 1 < rows && arr[j + cols] === val ? false : true);
            
          // Kiểm tra xem đặt val2 (từ j) vào vị trí i có an toàn không
          const val2 = arr[j];
          const iSafe = 
            (c > 0 && arr[i - 1] === val2 ? false : true) &&
            (c + 1 < cols && (i + 1 === j ? val : arr[i + 1]) === val2 ? false : true) &&
            (r > 0 && arr[i - cols] === val2 ? false : true) &&
            (r + 1 < rows && (i + cols === j ? val : arr[i + cols]) === val2 ? false : true);
            
          if (jSafe && iSafe) {
            arr[i] = val2;
            arr[j] = val;
            swaps++;
            break;
          }
        }
      }
    }
    if (swaps === 0) break;
  }
  return arr;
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

  // Trộn pool để chọn ngẫu nhiên thứ tự phân bổ
  const shuffledPool = shuffleArray(animalPool);

  // Tạo danh sách cặp (pairs) gồm totalPairs phần tử.
  // Mỗi phần tử trong pairs sau này sẽ được nhân đôi thành 1 cặp (2 ô).
  const pairs: number[] = [];
  for (let i = 0; i < totalPairs; i++) {
    pairs.push(shuffledPool[i % shuffledPool.length]);
  }

  // Nhân đôi mỗi phần tử để tạo thành các cặp hoàn chỉnh (mỗi con xuất hiện chẵn lần)
  const baseTiles = [...pairs, ...pairs];

  // Trộn ngẫu nhiên lần 1
  let flatTiles = shuffleArray(baseTiles);

  // Khử các ô giống nhau nằm cạnh nhau (de-clustering) để tăng độ khó và tính thử thách
  flatTiles = declusterTiles(flatTiles, rows, cols);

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