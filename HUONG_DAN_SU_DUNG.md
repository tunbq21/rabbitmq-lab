# HUỚNG DẪN SỬ DỤNG VÀ HỌC KIẾN TRÚC RABBITMQ VỚI RABBITLAB

Chào mừng bạn đến với **RabbitLab** — Công cụ mô phỏng trực quan và thực hành kiến trúc Message Queue RabbitMQ theo thời gian thực!

---

## 📖 1. GIỚI THIỆU TỔNG QUAN

RabbitLab giúp bạn trực quan hóa toàn bộ luồng di chuyển của tin nhắn (**Messages**) trong hệ thống RabbitMQ, từ lúc tin nhắn được xuất bản (**Publisher**), điều hướng qua **Exchange**, đưa vào hàng chờ **Queue**, cho đến khi **Consumer** nhận và xử lý.

---

## 🧩 2. CÁC THÀNH PHẦN CHÍNH TRONG CÁC KHỐI

### 1. Publisher (Nguồn phát)
- **Nhiệm vụ**: Tạo và gửi tin nhắn chứa nội dung (Payload), Routing Key và Header vào một Exchange.
- **Tính năng trong Simulator**:
  - **Manual Publish**: Bấm nút gửi tin nhắn thủ công.
  - **Auto Publish Rate**: Tự động phát tin liên tục (1 - 10 msg/giây).
  - **Persistent / Non-Persistent**: Lựa chọn lưu trữ tin nhắn bền vững.

### 2. Exchange (Trạm điều hướng tin nhắn)
Exchange quyết định tin nhắn sẽ đi về đâu dựa trên Binding (liên kết) và Routing Key:
- **Direct Exchange**: Định tuyến tin nhắn đến Queue có `Routing Key` **trùng khớp hoàn toàn**.
- **Fanout Exchange**: Phát tán (Broadcast) tin nhắn đến **tất cả** các Queue được nối với nó (bỏ qua Routing Key).
- **Topic Exchange**: Định tuyến bằng mẫu Wildcard:
  - `*` (dấu sao): Khớp đúng 1 từ (ví dụ: `order.*` khớp `order.created`, không khớp `order.us.created`).
  - `#` (dấu thăng): Khớp 0 hoặc nhiều từ (ví dụ: `order.#` khớp cả `order.created` và `order.us.created`).
- **Headers Exchange**: Định tuyến dựa trên các cặp Key-Value trong Header (`x-match: all` hoặc `x-match: any`).
- **Alternate Exchange**: Cấu hình Exchange dự phòng để tiếp nhận tin nhắn không định tuyến được (Unrouted Messages).

### 3. Queue (Hàng chờ tin nhắn)
- **Nhiệm vụ**: Lưu trữ tin nhắn cho đến khi Consumer tới lấy xử lý.
- **Thông số quan trọng**:
  - **Message TTL (Time-To-Live)**: Thời gian sống của tin nhắn trong Queue (tính bằng ms). Quá thời gian này tin nhắn sẽ bị hủy hoặc chuyển sang DLQ.
  - **Dead Letter Exchange (DLX)**: Exchange tiếp nhận các tin nhắn hết hạn hoặc bị Consumer từ chối (`Nack` với `requeue=false`).
  - **Max Length**: Giới hạn số lượng tin nhắn tối đa trong Queue.

### 4. Consumer (Nơi tiêu thụ & Xử lý)
- **Nhiệm vụ**: Lấy tin nhắn từ Queue và gửi phản hồi xác nhận.
- **Thông số quan trọng**:
  - **Prefetch Count**: Giới hạn số lượng tin nhắn tối đa Consumer được giữ ở trạng thái `Unacked` cùng một lúc. Giúp kiểm soát luồng (Backpressure) tránh quá tải worker.
  - **Auto Ack vs Manual Ack**: 
    - `Auto Ack`: Tự động xác nhận thành công ngay khi nhận.
    - `Manual Ack`: Consumer xử lý xong mới gửi ACK.
  - **Nack / Requeue**:
    - `Requeue = true`: Trả lại tin nhắn vào đầu Queue để thử lại sau.
    - `Requeue = false`: Chuyển tin nhắn sang Dead Letter Queue (nếu có DLX) hoặc loại bỏ.

---

## ⚡ 3. CÁC TÍNH NĂNG VÀ THAO TÁC TRÊN GIAO DIỆN

1. **Chế độ học tương tác (Tutorial Mode)**:
   - Bấm nút **"Tutorial Mode"** trên thanh công cụ để mở bài học từng bước.
   - Bạn sẽ được hướng dẫn qua 5 bài học thực hành kinh điển: Direct Routing, Topic Wildcard, Competing Consumers, ACK/NACK Handling, và Dead Letter Queue.

2. **Kịch bản mẫu (Load Preset)**:
   - Sử dụng menu xổ xuống trên thanh Header để tải sẵn các kiến trúc hoàn chỉnh:
     - *E-Commerce Orders (Topic + DLQ)*
     - *Competing Consumers (Work Queue)*
     - *Publish / Subscribe (Fanout Exchange)*

3. **Mô phỏng sự cố mạng (NET DOWN)**:
   - Nút **NET OK / NET DOWN** cho phép bạn ngắt kết nối mạng giả lập để kiểm tra cách tin nhắn đồn ứ tại Queue khi Consumer bị mất kết nối.

4. **Tùy chỉnh tốc độ mô phỏng (0.5x - 4x)**:
   - Tăng/giảm tốc độ chuyển động của tin nhắn để dễ dàng quan sát luồng dữ liệu.

5. **Bảng chi tiết Node (Inspector) & Bảng log sự kiện (Event Log)**:
   - Bấm vào bất kỳ phần tử nào trên sơ đồ để chỉnh sửa thông số thực tế.
   - Theo dõi luồng sự kiện được ghi lại ở bảng nhật ký phía góc dưới bên phải.

---

## 🛠️ 4. BẮT ĐẦU THỰC HÀNH NGAY

1. Chọn **Preset: E-Commerce Orders** từ thanh Header.
2. Bấm nút **Publish Message** ở Publisher `OrderService`.
3. Quan sát chấm sáng tin nhắn di chuyển từ Publisher ➔ Exchange ➔ Queue ➔ Consumer.
4. Thử thay đổi Routing Key thành `order.cancel` để xem cách Topic Exchange phân phối tin nhắn!

*Chúc bạn có trải nghiệm học tập và thử nghiệm kiến trúc tuyệt vời với RabbitLab!*
