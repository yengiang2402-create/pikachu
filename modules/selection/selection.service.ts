import { Tile } from "@/types/Tile";

// Service quản lý chọn tile
class SelectionService {

  // Ô được chọn đầu tiên (A)
  private firstTile: Tile | null = null;

  // Xử lý chọn tile
  selectTile(tile: Tile) {

    // Click lại A -> bỏ chọn
    if (this.firstTile?.id === tile.id) {

      this.clear();

      return {
        action: "UNSELECT",
      };
    }

    // Chưa có A -> chọn A
    if (!this.firstTile) {
      this.firstTile = tile;

      return {
        action: "FIRST_SELECTED",
        tile,
      };
    }

    // Đã có A -> chọn B
    const firstTile =
      this.firstTile;

    return {
      action: "READY_COMPARE",

      // Ô A
      firstTile,

      // Ô B
      secondTile: tile,
    };
  }

  // Reset lựa chọn
  clear(): void {
    this.firstTile = null;
  }

  // Lấy ô A hiện tại
  getFirstTile() {
    return this.firstTile;
  }
}

// Export object dùng chung
export const selectionService =
  new SelectionService();