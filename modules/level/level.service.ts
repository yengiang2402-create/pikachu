import { LevelConfig } from "@/types/Level";
import { LEVELS } from "./level.config";

class LevelService {

  // Lấy cấu hình của level theo số level, lay level va tra ve cau hinh
  getLevelConfig(
    level: number
  ): LevelConfig {

    // Tìm level tương ứng trong danh sách
    const config = LEVELS.find(
      (item) => item.level === level
    );

    // Nếu không tìm thấy level
    if (!config) {

      // Báo lỗi
      throw new Error(
        `Level ${level} does not exist`
      );
    }

    // Trả về config level
    return config;
  }

  // Lấy số lượng level tối đa
  getMaxLevel(): number {

    // Vì LEVELS là array,
    // length chính là tổng số level
    return LEVELS.length;
  }

  // Kiểm tra có phải level cuối không
  isLastLevel(
    level: number
  ): boolean {

    // True nếu level hiện tại bằng level lớn nhất
    return level ===
      this.getMaxLevel();
  }

  // Lấy level tiếp theo
  getNextLevel(
    currentLevel: number
  ): number {

    // Nếu đang ở level cuối
    if (
      this.isLastLevel(
        currentLevel
      )
    ) {

      // Giữ nguyên level
      return currentLevel;
    }

    // Sang level kế tiếp
    return currentLevel + 1;
  }
}

// Export singleton instance
// Dùng chung trong toàn project
export const levelService =
  new LevelService();