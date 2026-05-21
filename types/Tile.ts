import { Position } from "./Position";

// Interface định nghĩa cấu trúc của một Tile trong game Pikachu
// Mỗi ô trên bàn chơi sẽ là một Tile object
export interface Tile {

  // ID duy nhất của tile
  // phân biệt từng tile với nhau
  id: number;

  // ID của con vật / icon
  // Hai tile có cùng animalId thì mới có thể ghép cặp
  animalId: number;

  // Vị trí của tile trên board
  position: Position;

  // Trạng thái chọn của tile
  // true  -> tile đang được player click chọn, false -> chưa được chọn
  isSelected: boolean;

  // Trạng thái tile đã bị xóa khỏi bàn chơi chưa
  // true  -> tile đã match thành công và biến mất, false -> vẫn còn trên board
 
  isRemoved: boolean;
}