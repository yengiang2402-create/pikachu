# GAME PIKACHU (ONET CONNECT)

## 1. Giới thiệu dự án

Đây là dự án xây dựng game **Pikachu (Onet Connect)** bằng **Next.js + TypeScript + TailwindCSS**, lấy cảm hứng từ game Pikachu cổ điển nhưng được mở rộng với hệ thống nhiều level, cơ chế dịch chuyển bàn chơi và độ khó tăng dần.

Người chơi cần ghép **2 ô chứa cùng một con vật** sao cho đường nối hợp lệ và không đi xuyên qua các ô khác.

### Luật nối

Hai ô chỉ được ghép nếu có thể nối bằng:

- Đường thẳng (**0 góc rẽ**)
- Đường có **1 góc rẽ**
- Đường có **tối đa 2 góc rẽ**

Game được xây dựng theo kiến trúc **module hóa**, tách riêng logic game khỏi UI để dễ bảo trì, kiểm thử và mở rộng.

---

## 2. Công nghệ sử dụng

- **Next.js**
- **React**
- **TypeScript**
- **TailwindCSS**

---

## 3. Cấu trúc thư mục

```txt
project-root/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   └── favicon.ico
│
├── modules/
│   │
│   ├── board/
│   │   ├── board.model.ts
│   │   ├── board.service.ts
│   │   └── generateBoard.ts
│   │
│   ├── movement/
│   │   ├── moveLeft.ts
│   │   ├── moveRight.ts
│   │   ├── moveUp.ts
│   │   ├── moveDown.ts
│   │   ├── verticalSplit.ts
│   │   ├── horizontalSplit.ts
│   │   ├── collapseCenter.ts
│   │   ├── randomBehavior.ts
│   │   └── movement.service.ts
│   │
│   ├── pathfinding/
│   │   ├── checkLine.ts
│   │   ├── checkOneCorner.ts
│   │   ├── checkTwoCorner.ts
│   │   └── pathfinding.service.ts
│   │
│   ├── validator/
│   │   └── validator.service.ts
│   │
│   ├── selection/
│   │   └── selection.service.ts
│   │
│   ├── score/
│   │   └── score.service.ts
│   │
│   ├── level/
│   │   ├── level.config.ts
│   │   └── level.service.ts
│   │
│   ├── hint/
│   │   ├── findHint.ts
│   │   └── hint.service.ts
│   │
│   ├── shuffle/
│   │   ├── fisherYates.ts
│   │   └── shuffle.service.ts
│   │
│   ├── timer/
│   │   └── timer.service.ts
│   │
│   └── game/
│       ├── game.state.ts
│       ├── game.controller.ts
│       └── game.service.ts
│
├── components/
│   │
│   ├── board/
│   │   ├── GameBoard.tsx
│   │   └── Tile.tsx
│   │
│   └── hud/
│       ├── HUD.tsx
│       ├── TimerBar.tsx
│       ├── HintButton.tsx
│       └── ShuffleButton.tsx
│
├── types/
│   ├── Tile.ts
│   ├── Position.ts
│   └── Level.ts
│
├── constants/
│   ├── animals.ts
│   └── config.ts
│
├── utils/
│
└── assets/
```

---

## 4. Hệ thống level

Game gồm **9 level**, mỗi level sẽ có:

- Kích thước board khác nhau
- Thời gian khác nhau
- Movement khác nhau
- Số lượt shuffle tăng dần
- Hint cố định

| Level | Board | Movement         | Time | Hint | Shuffle |
| ----- | ----: | ---------------- | ---: | ---: | ------: |
| 1     |   8×6 | Static           | 180s |    3 |       5 |
| 2     |   8×6 | Left             | 170s |    3 |       6 |
| 3     |  10×7 | Right            | 165s |    3 |       7 |
| 4     |  10×7 | Up               | 155s |    3 |       8 |
| 5     |  12×8 | Down             | 145s |    3 |       9 |
| 6     |  12×8 | Vertical Split   | 140s |    3 |      10 |
| 7     |  14×9 | Horizontal Split | 130s |    3 |      11 |
| 8     |  14×9 | Collapse Center  | 120s |    3 |      12 |
| 9     | 16×10 | Random Mode      | 120s |    3 |      13 |

### Giải thích movement

- **Static**: board không thay đổi.
- **Left**: tile dồn sang trái.
- **Right**: tile dồn sang phải.
- **Up**: tile dồn lên trên.
- **Down**: tile dồn xuống dưới.
- **Vertical Split**: board tách theo chiều dọc.
- **Horizontal Split**: board tách theo chiều ngang.
- **Collapse Center**: tile gom vào trung tâm.
- **Random Mode**: movement ngẫu nhiên sau mỗi lượt ghép.

---

## 5. Các module chính

### Board Module

Quản lý bàn chơi.

Chức năng:

- Sinh board
- Cập nhật board
- Xóa tile
- Kiểm tra trạng thái board

---

### Selection Module

Quản lý chọn tile.

Chức năng:

- Chọn tile thứ nhất
- Chọn tile thứ hai
- Bỏ chọn
- Giới hạn tối đa 2 tile

---

### Pathfinding Module (Core)

Module quan trọng nhất của game.

Chức năng:

- Kiểm tra hai tile có nối được không
- Trả về đường nối hợp lệ

---

### Validator Module

Kiểm tra luật game.

Chức năng:

- Hai tile cùng loại
- Không phải cùng vị trí
- Chưa bị xóa
- Có thể nối được

---

### Movement Module

Xử lý dịch chuyển board sau khi ghép thành công.

Bao gồm:

- Left
- Right
- Up
- Down
- Vertical Split
- Horizontal Split
- Collapse Center
- Random Mode

---

### Shuffle Module

Đảo lại vị trí tile.

Yêu cầu:

- Shuffle ngẫu nhiên
- Vẫn đảm bảo còn nước đi hợp lệ

---

### Hint Module

Tìm cặp tile hợp lệ để gợi ý.

Giới hạn:

```txt
3 lần / level
```

---

### Score Module

Quản lý điểm số.

Công thức:

```txt
Score += Level × 10
```

---

### Level Module

Quản lý:

- Level hiện tại
- Time
- Hint
- Shuffle
- Board size
- Movement type

---

### Game Module

Module trung tâm điều phối toàn bộ game.

Luồng xử lý:

```txt
Click Tile
↓
Selection
↓
Validator
↓
Pathfinding
↓
Remove Tile
↓
Movement
↓
Score
↓
Check Win/Lose
↓
Update UI
```

---

## 6. Thuật toán sử dụng

### 6.1 Biểu diễn bàn chơi

Board được biểu diễn bằng:

```txt
Ma trận 2 chiều (2D Array)
```

Kiểu dữ liệu:

```ts
Tile[][]
```

---

### 6.2 Thuật toán Pathfinding

Sử dụng **thuật toán Pikachu cổ điển**.

Hỗ trợ:

- **0 góc rẽ**
- **1 góc rẽ**
- **2 góc rẽ**

Các bước kiểm tra:

```txt
Đường thẳng
↓
Một góc rẽ
↓
Hai góc rẽ
```

Các hàm chính:

```txt
checkLine()
checkOneCorner()
checkTwoCorner()
```

Thuật toán được chọn vì:

- Dễ debug
- Phù hợp game Pikachu truyền thống
- Hiệu năng tốt với board lớn
- Dễ mở rộng

---

### 6.3 Thuật toán Hint

Sử dụng:

```txt
Brute Force Search
```

Nguyên lý:

```txt
Duyệt tile A
↓
Duyệt tile B
↓
Kiểm tra cùng loại
↓
Kiểm tra nối được
↓
Trả về cặp hợp lệ đầu tiên
```

---

### 6.4 Thuật toán Shuffle

Sử dụng:

```txt
Fisher-Yates Shuffle
```

để đảm bảo hoán vị ngẫu nhiên hiệu quả.

---

## 7. Thứ tự phát triển dự án

Dự án sẽ được xây dựng theo hướng **bottom-up development**, tức là xử lý phần logic nền tảng trước, UI làm sau cùng để tránh lỗi kiến trúc và hạn chế phải sửa nhiều lần.

### Phase 1 — Foundation

#### 1. Types

Mục tiêu:

Định nghĩa kiểu dữ liệu dùng chung cho toàn bộ game.

File:

```txt
types/
├── Tile.ts
├── Position.ts
└── Level.ts
```

Chức năng:

- Định nghĩa cấu trúc Tile
- Định nghĩa Position
- Định nghĩa LevelConfig
- Định nghĩa MovementType

---

#### 2. Level Module

Mục tiêu:

Xây dựng cấu hình cho toàn bộ 9 level.

File:

```txt
modules/level/
├── level.config.ts
└── level.service.ts
```

Chức năng:

- Lưu cấu hình level
- Lấy thông tin level hiện tại
- Trả về:
  - Board size
  - Time
  - Hint
  - Shuffle
  - Movement type

---

### Phase 2 — Board Engine

#### 3. Board Module

Mục tiêu:

Sinh board hoàn chỉnh theo level.

File:

```txt
modules/board/
├── board.model.ts
├── board.service.ts
└── generateBoard.ts
```

Chức năng:

- Sinh board
- Tạo cặp animal
- Shuffle board
- Chuyển về ma trận 2 chiều

Kết quả:

```ts
Tile[][]
```

---

#### 4. Selection Module

Mục tiêu:

Quản lý việc chọn tile.

File:

```txt
modules/selection/
└── selection.service.ts
```

Chức năng:

- Chọn tile thứ nhất
- Chọn tile thứ hai
- Bỏ chọn
- Giới hạn tối đa 2 tile

---

### Phase 3 — Core Engine

#### 5. Pathfinding Module (Core)

Mục tiêu:

Kiểm tra đường nối giữa hai tile.

File:

```txt
modules/pathfinding/
├── checkLine.ts
├── checkOneCorner.ts
├── checkTwoCorner.ts
└── pathfinding.service.ts
```

Chức năng:

- Kiểm tra nối thẳng
- Kiểm tra 1 góc rẽ
- Kiểm tra 2 góc rẽ

Kết quả trả về:

```ts
{
  canConnect: boolean,
  path: Position[]
}
```

---

#### 6. Validator Module

Mục tiêu:

Kiểm tra luật game.

File:

```txt
modules/validator/
└── validator.service.ts
```

Chức năng:

- Hai tile cùng loại
- Không phải cùng vị trí
- Tile chưa bị xóa
- Có thể nối được

---

### Phase 4 — Dynamic Board

#### 7. Movement Module

Mục tiêu:

Dịch chuyển board sau khi ghép thành công.

File:

```txt
modules/movement/
├── moveLeft.ts
├── moveRight.ts
├── moveUp.ts
├── moveDown.ts
├── verticalSplit.ts
├── horizontalSplit.ts
├── collapseCenter.ts
├── randomBehavior.ts
└── movement.service.ts
```

Chức năng:

- Left
- Right
- Up
- Down
- Split
- Collapse Center
- Random Mode

---

#### 8. Score Module

Mục tiêu:

Tính điểm.

File:

```txt
modules/score/
└── score.service.ts
```

Công thức:

```txt
Score += Level × 10
```

---

#### 9. Hint Module

Mục tiêu:

Tìm nước đi hợp lệ.

File:

```txt
modules/hint/
├── findHint.ts
└── hint.service.ts
```

Thuật toán:

```txt
Brute Force Search
+
Pathfinding
```

---

#### 10. Shuffle Module

Mục tiêu:

Đảo vị trí tile.

File:

```txt
modules/shuffle/
├── fisherYates.ts
└── shuffle.service.ts
```

Yêu cầu:

- Shuffle ngẫu nhiên
- Luôn còn nước đi hợp lệ

---

#### 11. Timer Module

Mục tiêu:

Quản lý thời gian level.

File:

```txt
modules/timer/
└── timer.service.ts
```

Chức năng:

- Đếm ngược thời gian
- Kiểm tra game over

---

### Phase 5 — Game Controller

#### 12. Game Module

Mục tiêu:

Điều phối toàn bộ game.

File:

```txt
modules/game/
├── game.state.ts
├── game.controller.ts
└── game.service.ts
```

Luồng xử lý:

```txt
Click Tile
↓
Selection
↓
Validator
↓
Pathfinding
↓
Remove Tile
↓
Movement
↓
Score
↓
Check Win/Lose
↓
Update State
↓
Render UI
```

---

### Phase 6 — UI

#### 13. Components

Mục tiêu:

Hiển thị game.

File:

```txt
components/
├── board/
│   ├── GameBoard.tsx
│   └── Tile.tsx
│
└── hud/
    ├── HUD.tsx
    ├── TimerBar.tsx
    ├── HintButton.tsx
    └── ShuffleButton.tsx
```

Nguyên tắc:

```txt
UI chỉ render state
Không chứa game logic
```

---

## 8. Quy tắc phát triển

Trong quá trình xây dựng:

```txt
Logic trước
UI sau
```

Thứ tự bắt buộc:

```txt
Types
↓
Level
↓
Board
↓
Selection
↓
Pathfinding
↓
Validator
↓
Movement
↓
Score
↓
Hint
↓
Shuffle
↓
Timer
↓
Game Controller
↓
UI
```

Không bỏ qua thứ tự này để tránh lỗi dependency giữa các module.


| Level | Board | Tổng ô | Pair | Animal dùng |
| ----- | ----- | ------ | ---- | ----------- |
| 1     | 8×6   | 48     | 24   | 12 loại     |
| 2     | 8×6   | 48     | 24   | 14 loại     |
| 3     | 10×7  | 70     | 35   | 16 loại     |
| 4     | 10×7  | 70     | 35   | 18 loại     |
| 5     | 12×8  | 96     | 48   | 22 loại     |
| 6     | 12×8  | 96     | 48   | 24 loại     |
| 7     | 14×9  | 126    | 63   | 28 loại     |
| 8     | 14×9  | 126    | 63   | 32 loại     |
| 9     | 16×10 | 160    | 80   | 36 loại     |
