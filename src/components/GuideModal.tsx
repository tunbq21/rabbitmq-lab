import React, { useState } from 'react';
import { X, Download, BookOpen, FileText, Check, Sparkles } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GUIDE_MARKDOWN = `# HUỚNG DẪN SỬ DỤNG VÀ HỌC KIẾN TRÚC RABBITMQ VỚI RABBITLAB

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
- **Direct Exchange**: Định tuyến tin nhắn đến Queue có \`Routing Key\` **trùng khớp hoàn toàn**.
- **Fanout Exchange**: Phát tán (Broadcast) tin nhắn đến **tất cả** các Queue được nối với nó (bỏ qua Routing Key).
- **Topic Exchange**: Định tuyến bằng mẫu Wildcard:
  - \`*\` (dấu sao): Khớp đúng 1 từ (ví dụ: \`order.*\` khớp \`order.created\`, không khớp \`order.us.created\`).
  - \`#\` (dấu thăng): Khớp 0 hoặc nhiều từ (ví dụ: \`order.#\` khớp cả \`order.created\` và \`order.us.created\`).
- **Headers Exchange**: Định tuyến dựa trên các cặp Key-Value trong Header (\`x-match: all\` hoặc \`x-match: any\`).
- **Alternate Exchange**: Cấu hình Exchange dự phòng để tiếp nhận tin nhắn không định tuyến được (Unrouted Messages).

### 3. Queue (Hàng chờ tin nhắn)
- **Nhiệm vụ**: Lưu trữ tin nhắn cho đến khi Consumer tới lấy xử lý.
- **Thông số quan trọng**:
  - **Message TTL (Time-To-Live)**: Thời gian sống của tin nhắn trong Queue (tính bằng ms). Quá thời gian này tin nhắn sẽ bị hủy hoặc chuyển sang DLQ.
  - **Dead Letter Exchange (DLX)**: Exchange tiếp nhận các tin nhắn hết hạn hoặc bị Consumer từ chối (\`Nack\` với \`requeue=false\`).
  - **Max Length**: Giới hạn số lượng tin nhắn tối đa trong Queue.

### 4. Consumer (Nơi tiêu thụ & Xử lý)
- **Nhiệm vụ**: Lấy tin nhắn từ Queue và gửi phản hồi xác nhận.
- **Thông số quan trọng**:
  - **Prefetch Count**: Giới hạn số lượng tin nhắn tối đa Consumer được giữ ở trạng thái \`Unacked\` cùng một lúc. Giúp kiểm soát luồng (Backpressure) tránh quá tải worker.
  - **Auto Ack vs Manual Ack**: 
    - \`Auto Ack\`: Tự động xác nhận thành công ngay khi nhận.
    - \`Manual Ack\`: Consumer xử lý xong mới gửi ACK.
  - **Nack / Requeue**:
    - \`Requeue = true\`: Trả lại tin nhắn vào đầu Queue để thử lại sau.
    - \`Requeue = false\`: Chuyển tin nhắn sang Dead Letter Queue (nếu có DLX) hoặc loại bỏ.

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
2. Bấm nút **Publish Message** ở Publisher \`OrderService\`.
3. Quan sát chấm sáng tin nhắn di chuyển từ Publisher ➔ Exchange ➔ Queue ➔ Consumer.
4. Thử thay đổi Routing Key thành \`order.cancel\` để xem cách Topic Exchange phân phối tin nhắn!

*Chúc bạn có trải nghiệm học tập và thử nghiệm kiến trúc tuyệt vời với RabbitLab!*
`;

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([GUIDE_MARKDOWN], { type: 'text/markdown;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = 'HUONG_DAN_SU_DUNG_RABBITMQ.md';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(GUIDE_MARKDOWN);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="bg-[#0F172A] border border-slate-800 rounded-xl max-w-3xl w-full h-[85vh] flex flex-col shadow-2xl text-slate-200 relative overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Sổ tay & Hướng dẫn sử dụng RabbitLab
                <span className="text-[10px] bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded border border-orange-500/30">
                  FILE HUONG_DAN_SU_DUNG.md
                </span>
              </h2>
              <p className="text-xs text-slate-400">Đã tạo file HUONG_DAN_SU_DUNG.md trong mã nguồn. Bạn có thể xem hoặc tải về máy.</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <FileText className="w-3.5 h-3.5 text-slate-400" />}
              <span>{copied ? 'Đã sao chép' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-3 py-1.5 rounded text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white flex items-center gap-1.5 shadow-[0_0_12px_rgba(249,115,22,0.3)] transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Tải file .MD về máy</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Markdown Document Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-slate-300 leading-relaxed font-sans">
          {/* Header Card */}
          <div className="p-4 bg-orange-950/20 border border-orange-500/30 rounded-lg flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-orange-300">File Hướng Dẫn Chi Tiết Đã Được Khởi Tạo</h3>
              <p className="text-xs text-slate-400 mt-1">
                File <code className="bg-slate-900 px-1.5 py-0.5 rounded text-orange-400 font-mono">HUONG_DAN_SU_DUNG.md</code> nằm ở thư mục gốc của dự án. Bạn có thể đọc trực tiếp bên dưới hoặc nhấn nút <b>Tải file .MD về máy</b> để lưu trữ offline.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">1. GIỚI THIỆU TỔNG QUAN</h3>
            <p>
              <b>RabbitLab</b> là công cụ mô phỏng trực quan các luồng đi của tin nhắn trong RabbitMQ. Giúp bạn hiểu rõ cách hoạt động của <b>Publishers</b>, <b>Exchanges</b>, <b>Queues</b>, <b>Consumers</b>, cũng như cơ chế <b>ACK / NACK / DLQ</b>.
            </p>

            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2 pt-2">2. CÁC THÀNH PHẦN NÒNG CỐT</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-lg space-y-2">
                <h4 className="text-sm font-bold text-purple-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  1. Publisher (Nguồn phát)
                </h4>
                <p className="text-xs text-slate-300">
                  Gửi tin nhắn chứa nội dung (Payload), Routing Key và Header vào Exchange. Bạn có thể bắn thủ công hoặc bật <b>Auto Publish Rate</b>.
                </p>
              </div>

              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-lg space-y-2">
                <h4 className="text-sm font-bold text-yellow-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-yellow-400" />
                  2. Exchange (Trạm điều hướng)
                </h4>
                <p className="text-xs text-slate-300">
                  Phân phối tin nhắn dựa theo loại Exchange:
                </p>
                <ul className="text-xs text-slate-400 list-disc list-inside space-y-1">
                  <li><b>Direct</b>: Routing key khớp chính xác.</li>
                  <li><b>Fanout</b>: Broadcast đến tất cả các Queue.</li>
                  <li><b>Topic</b>: Khớp theo pattern mẫu (* và #).</li>
                  <li><b>Headers</b>: Định tuyến theo tham số Header.</li>
                </ul>
              </div>

              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-lg space-y-2">
                <h4 className="text-sm font-bold text-orange-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-400" />
                  3. Queue (Hàng chờ)
                </h4>
                <p className="text-xs text-slate-300">
                  Nơi chứa tin nhắn chờ xử lý. Hỗ trợ cấu hình <b>TTL (thời gian sống)</b> và <b>DLX (Dead Letter Exchange)</b> để chứa tin nhắn quá hạn hoặc bị từ chối.
                </p>
              </div>

              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-lg space-y-2">
                <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  4. Consumer (Nơi tiêu thụ)
                </h4>
                <p className="text-xs text-slate-300">
                  Xử lý tin nhắn. Hỗ trợ <b>Prefetch Limit</b> (kiểm soát tải) và cơ chế phản hồi <b>ACK / NACK / Requeue</b>.
                </p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2 pt-2">3. CÁC TÍNH NĂNG ĐẶC SẮC TRÊN BẢNG ĐIỀU KHIỂN</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-orange-400 font-bold">•</span>
                <span><b>Tutorial Mode</b>: Bấm nút trên thanh công cụ để mở 5 bài học thực hành tương tác từng bước.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-400 font-bold">•</span>
                <span><b>Load Preset Topology</b>: Nhanh chóng tải các kịch bản thực tế như E-Commerce Orders, Competing Consumers, Pub/Sub Fanout.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-400 font-bold">•</span>
                <span><b>Mô phỏng sự cố mạng (NET DOWN)</b>: Thử nghiệm kịch bản khi hạ tầng mạng bị đứt gãy để xem tính chịu lỗi của RabbitMQ.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#111827] flex items-center justify-between">
          <p className="text-xs text-slate-500 font-mono">File: /HUONG_DAN_SU_DUNG.md</p>
          <button
            onClick={handleDownload}
            className="px-4 py-2 rounded text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white flex items-center gap-1.5 shadow-[0_0_12px_rgba(249,115,22,0.3)] transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải về máy (.MD)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
