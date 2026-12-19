# Echoes at 17:42 / Dư Âm Lúc 17:42

[English](#english) · [Tiếng Việt](#tiếng-việt)

---

## English

**Echoes at 17:42** is a bilingual (**English / Vietnamese**) romance and pure psychological horror visual novel inspired by *Doki Doki Literature Club* and *Riddle Joker*. It runs directly in any modern web browser with **zero dependencies** and **no build step**.

### How to Play
1. **Play Offline:** Double-click `index.html` to open it in Chrome, Edge, or Firefox.
2. **Run with a Local Server (optional):**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\start-server.ps1
   ```
   Then open `http://localhost:8742/`.

### Features
- **Full Bilingual Support (`EN | VI`):** Switch between English and Vietnamese anytime on the Title Screen or inside Settings. Updates all UI labels, dialogue, choices, endings, speaker tags, locations, and even the chalkboard text inside the clubroom scene.
- **Classic Visual Novel Layout:** Bright, sunlit anime-style school backgrounds with character expressions and poses standing cleanly above a rounded bottom dialogue box and inline quick menu.
- **Pure Psychological Horror (No Jump Scares):** Focuses on subtle emotional isolation, quiet control, and growing tension rather than sudden flashes, loud noises, or supernatural clichés.
- **Save / Load & Progress Tracking:** 1 auto-save slot + 6 manual save slots persisted in `localStorage`, plus a dialogue history log and endings gallery.
- **3 Endings:**
  - *True Ending:* **The Open Door**
  - *Psychological Ending:* **Just the Two of Us**
  - *Uncanny Ending:* **Message at 17:45**

### Controls
- **Click / Space / Enter:** Reveal line or advance dialogue
- **1–4:** Choose a dialogue branch
- **H:** Hide / show the dialogue UI
- **L:** Open the dialogue history log

---

## Tiếng Việt

**Dư Âm Lúc 17:42** là tựa game **Visual Novel tình cảm học đường pha kinh dị tâm lý** (song ngữ **Tiếng Việt / English**), lấy cảm hứng từ *Doki Doki Literature Club* và *Riddle Joker*. Game chạy trực tiếp trên trình duyệt web, **không cần cài đặt thư viện hay công cụ build**.

### Cách chơi
1. **Chơi ngoại tuyến:** Nhấp đúp trực tiếp vào tệp `index.html` để mở bằng Chrome, Edge hoặc Firefox.
2. **Chạy qua server cục bộ (tùy chọn):**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\start-server.ps1
   ```
   Sau đó truy cập `http://localhost:8742/`.

### Tính năng
- **Song ngữ đầy đủ (`VI | EN`):** Chuyển đổi giữa Tiếng Việt và English bất kỳ lúc nào trên màn hình chính hoặc trong mục Cài đặt. Tự động cập nhật toàn bộ giao diện, hội thoại, lựa chọn, kết thúc, tên nhân vật, địa điểm và cả chữ trên bảng phấn trong lớp.
- **Bố cục chuẩn Visual Novel:** Phông nền phòng học / hành lang / cổng trường sáng sủa, nhân vật Thùy Linh có nhiều biểu cảm và tư thế đứng phía trên hộp thoại đáy màn hình cùng thanh thao tác gọn gàng.
- **Kinh dị tâm lý thuần túy (không hù dọa):** Tập trung vào sự kiểm soát ngầm, cô lập tâm lý và căng thẳng cảm xúc thay vì chớp màn hình hay jump scare.
- **Lưu / Tải & Bộ sưu tập:** 1 ô tự động lưu + 6 ô lưu thủ công qua `localStorage`, kèm Nhật ký hội thoại và Bộ sưu tập kết thúc.
- **3 Kết thúc:**
  - *True Ending:* **Cánh Cửa Hé Mở**
  - *Psychological Ending:* **Chỉ Còn Hai Đứa**
  - *Uncanny Ending:* **Tin Nhắn Lúc 17:45**

### Điều khiển
- **Nhấp chuột / Space / Enter:** Hiện nhanh dòng chữ / chuyển thoại tiếp theo
- **1–4:** Chọn nhánh hội thoại
- **H:** Ẩn / hiện khung thoại
- **L:** Mở Nhật ký hội thoại

---

## Project Structure / Cấu trúc dự án
- `index.html` — Main layout, screens, and modals
- `styles/main.css` — Pastel visual novel UI, responsive layout, and subtle mood shifts
- `src/art.js` — Layered SVG school backgrounds and animated character sprites
- `src/audio.js` — Procedural Web Audio API soundtrack and SFX
- `src/effects.js` — Soft Canvas particle effects (petals, sunlight dust motes)
- `src/story.js` — Branching narrative logic & Vietnamese script
- `src/i18n.js` — Full English localization & UI dictionary
- `src/engine.js` — Dialogue state machine, save/load, backlog, and endings gallery
- `start-server.ps1` — Optional local PowerShell HTTP server
