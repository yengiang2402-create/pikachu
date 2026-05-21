import { Board } from "./board.model";
import { generateBoard } from "./generateBoard";
import { levelService } from "@/modules/level/level.service";

// Service quản lý board
class BoardService {

  // Tạo board theo level
  createBoard(level: number): Board {

    // Lấy config level
    const config =
      levelService.getLevelConfig(level);

    // Sinh board từ config
    return generateBoard(
      config.rows,
      config.cols,
      config.animalCount
    );
  }

  // Lấy kích thước board
  getBoardSize(level: number) {

    // Lấy config level
    const config =
      levelService.getLevelConfig(level);

    // Trả về rows + cols
    return {
      rows: config.rows,
      cols: config.cols,
    };
  }
}

// Export object dùng chung
export const boardService =
  new BoardService();