// Các kiểu di chuyển / thay đổi board theo từng level (1-9)
export type MovementType =
  | "STATIC" // Board đứng yên
  | "LEFT" // Tile dồn sang trái
  | "RIGHT" // Tile dồn sang phải
  | "UP" // Tile dồn lên trên
  | "DOWN" // Tile dồn xuống dưới
  | "VERTICAL_SPLIT" // Tách theo chiều dọc
  | "HORIZONTAL_SPLIT" // Tách theo chiều ngang
  | "COLLAPSE_CENTER" // Dồn về trung tâm
  | "RANDOM"; // Xáo trộn ngẫu nhiên 

// Cấu hình cho từng level trong game
export interface LevelConfig {

  // Số level
  level: number;

  // Số hàng của board
  rows: number;

  // Số cột của board
  cols: number;

  //So luong animal
  animalCount: number;

  // Kiểu di chuyển của level
  movement: MovementType;

  // Thời gian chơi (giây)
  time: number;

  // Số lượt gợi ý
  hint: number;

}