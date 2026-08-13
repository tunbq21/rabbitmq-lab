import React, { useState } from 'react';
import { X, Download, BookOpen, FileText, Check, Sparkles } from 'lucide-react';
import { useLang } from '../lib/i18n';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GUIDE_MARKDOWN = `# HUỚNG DẪN SỬ DỤNG VÀ HỌC KIẾN TRÚC RABBITMQ VỚI RABBITLAB\r\n\r\nChào mừng bạn đến với **RabbitLab** — Công cụ mô phỏng trực quan và thực hành kiến trúc Message Queue RabbitMQ theo thời gian thực!\r\n\r\n---\r\n\r\n## 📖 1. GIỚI THIỆU TỔNG QUAN\r\n\r\nRabbitLab giúp bạn trực quan hóa toàn bộ luồng di chuyển của tin nhắn (**Messages**) trong hệ thống RabbitMQ, từ lúc tin nhắn được xuất bản (**Publisher**), điều hướng qua **Exchange**, đưa vào hàng chờ **Queue**, cho đến khi **Consumer** nhận và xử lý.\r\n\r\n---\r\n\r\n## 🧩 2. CÁC THÀNH PHẦN CHÍNH TRONG CÁC KHỐI\r\n\r\n### 1. Publisher (Nguồn phát)\r\n- **Nhiệm vụ**: Tạo và gửi tin nhắn chứa nội dung (Payload), Routing Key và Header vào một Exchange.\r\n- **Tính năng trong Simulator**:\r\n  - **Manual Publish**: Bấm nút gửi tin nhắn thủ công.\r\n  - **Auto Publish Rate**: Tự động phát tin liên tục (1 - 10 msg/giây).\r\n  - **Persistent / Non-Persistent**: Lựa chọn lưu trữ tin nhắn bền vững.\r\n\r\n### 2. Exchange (Trạm điều hướng tin nhắn)\r\nExchange quyết định tin nhắn sẽ đi về đâu dựa trên Binding (liên kết) và Routing Key:\r\n- **Direct Exchange**: Định tuyến tin nhắn đến Queue có \`Routing Key\` **trùng khớp hoàn toàn**.\r\n- **Fanout Exchange**: Phát tán (Broadcast) tin nhắn đến **tất cả** các Queue được nối với nó (bỏ qua Routing Key).\r\n- **Topic Exchange**: Định tuyến bằng mẫu Wildcard:\r\n  - \`*\` (dấu sao): Khớp đúng 1 từ (ví dụ: \`order.*\` khớp \`order.created\`, không khớp \`order.us.created\`).\r\n  - \`#\` (dấu thăng): Khớp 0 hoặc nhiều từ (ví dụ: \`order.#\` khớp cả \`order.created\` và \`order.us.created\`).\r\n- **Headers Exchange**: Định tuyến dựa trên các cặp Key-Value trong Header (\`x-match: all\` hoặc \`x-match: any\`).\r\n- **Alternate Exchange**: Cấu hình Exchange dự phòng để tiếp nhận tin nhắn không định tuyến được (Unrouted Messages).\r\n\r\n### 3. Queue (Hàng chờ tin nhắn)\r\n- **Nhiệm vụ**: Lưu trữ tin nhắn cho đến khi Consumer tới lấy xử lý.\r\n- **Thông số quan trọng**:\r\n  - **Message TTL (Time-To-Live)**: Thời gian sống của tin nhắn trong Queue (tính bằng ms). Quá thời gian này tin nhắn sẽ bị hủy hoặc chuyển sang DLQ.\r\n  - **Dead Letter Exchange (DLX)**: Exchange tiếp nhận các tin nhắn hết hạn hoặc bị Consumer từ chối (\`Nack\` với \`requeue=false\`).\r\n  - **Max Length**: Giới hạn số lượng tin nhắn tối đa trong Queue.\r\n\r\n### 4. Consumer (Nơi tiêu thụ & Xử lý)\r\n- **Nhiệm vụ**: Lấy tin nhắn từ Queue và gửi phản hồi xác nhận.\r\n- **Thông số quan trọng**:\r\n  - **Prefetch Count**: Giới hạn số lượng tin nhắn tối đa Consumer được giữ ở trạng thái \`Unacked\` cùng một lúc. Giúp kiểm soát luồng (Backpressure) tránh quá tải worker.\r\n  - **Auto Ack vs Manual Ack**: \r\n    - \`Auto Ack\`: Tự động xác nhận thành công ngay khi nhận.\r\n    - \`Manual Ack\`: Consumer xử lý xong mới gửi ACK.\r\n  - **Nack / Requeue**:\r\n    - \`Requeue = true\`: Trả lại tin nhắn vào đầu Queue để thử lại sau.\r\n    - \`Requeue = false\`: Chuyển tin nhắn sang Dead Letter Queue (nếu có DLX) hoặc loại bỏ.\r\n\r\n---\r\n\r\n## ⚡ 3. CÁC TÍNH NĂNG VÀ THAO TÁC TRÊN GIAO DIỆN\r\n\r\n1. **Chế độ học tương tác (Tutorial Mode)**:\r\n   - Bấm nút **"Tutorial Mode"** trên thanh công cụ để mở bài học từng bước.\r\n   - Bạn sẽ được hướng dẫn qua 5 bài học thực hành kinh điển: Direct Routing, Topic Wildcard, Competing Consumers, ACK/NACK Handling, và Dead Letter Queue.\r\n\r\n2. **Kịch bản mẫu (Load Preset)**:\r\n   - Sử dụng menu xổ xuống trên thanh Header để tải sẵn các kiến trúc hoàn chỉnh:\r\n     - *E-Commerce Orders (Topic + DLQ)*\r\n     - *Competing Consumers (Work Queue)*\r\n     - *Publish / Subscribe (Fanout Exchange)*\r\n\r\n3. **Mô phỏng sự cố mạng (NET DOWN)**:\r\n   - Nút **NET OK / NET DOWN** cho phép bạn ngắt kết nối mạng giả lập để kiểm tra cách tin nhắn đồn ứ tại Queue khi Consumer bị mất kết nối.\r\n\r\n4. **Tùy chỉnh tốc độ mô phỏng (0.5x - 4x)**:\r\n   - Tăng/giảm tốc độ chuyển động của tin nhắn để dễ dàng quan sát luồng dữ liệu.\r\n\r\n5. **Bảng chi tiết Node (Inspector) & Bảng log sự kiện (Event Log)**:\r\n   - Bấm vào bất kỳ phần tử nào trên sơ đồ để chỉnh sửa thông số thực tế.\r\n   - Theo dõi luồng sự kiện được ghi lại ở bảng nhật ký phía góc dưới bên phải.\r\n\r\n---\r\n\r\n## 🛠️ 4. BẮT ĐẦU THỰC HÀNH NGAY\r\n\r\n1. Chọn **Preset: E-Commerce Orders** từ thanh Header.\r\n2. Bấm nút **Publish Message** ở Publisher \`OrderService\`.\r\n3. Quan sát chấm sáng tin nhắn di chuyển từ Publisher ➔ Exchange ➔ Queue ➔ Consumer.\r\n4. Thử thay đổi Routing Key thành \`order.cancel\` để xem cách Topic Exchange phân phối tin nhắn!\r\n\r\n*Chúc bạn có trải nghiệm học tập và thử nghiệm kiến trúc tuyệt vời với RabbitLab!*\r\n`;

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const { t } = useLang();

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
                {t('guide.title')}
                <span className="text-[10px] bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded border border-orange-500/30">
                  {t('guide.badge')}
                </span>
              </h2>
              <p className="text-xs text-slate-400">{t('guide.subtitle')}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <FileText className="w-3.5 h-3.5 text-slate-400" />}
              <span>{copied ? t('guide.copied') : t('guide.copy')}</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-3 py-1.5 rounded text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white flex items-center gap-1.5 shadow-[0_0_12px_rgba(249,115,22,0.3)] transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t('guide.download')}</span>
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
          {/* Info Card */}
          <div className="p-4 bg-orange-950/20 border border-orange-500/30 rounded-lg flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-orange-300">{t('guide.infoBoxTitle')}</h3>
              <p className="text-xs text-slate-400 mt-1">
                {t('guide.infoBoxBody')}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2">
              {t('guide.section1Title')}
            </h3>
            <p>{t('guide.section1Body')}</p>

            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2 pt-2">
              {t('guide.section2Title')}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-lg space-y-2">
                <h4 className="text-sm font-bold text-purple-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  {t('guide.card1Title')}
                </h4>
                <p className="text-xs text-slate-300">{t('guide.card1Body')}</p>
              </div>

              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-lg space-y-2">
                <h4 className="text-sm font-bold text-yellow-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-yellow-400" />
                  {t('guide.card2Title')}
                </h4>
                <p className="text-xs text-slate-300">{t('guide.card2Body')}</p>
                <ul className="text-xs text-slate-400 list-disc list-inside space-y-1">
                  <li><b>Direct</b>: {t('guide.card2Li1')}</li>
                  <li><b>Fanout</b>: {t('guide.card2Li2')}</li>
                  <li><b>Topic</b>: {t('guide.card2Li3')}</li>
                  <li><b>Headers</b>: {t('guide.card2Li4')}</li>
                </ul>
              </div>

              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-lg space-y-2">
                <h4 className="text-sm font-bold text-orange-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-400" />
                  {t('guide.card3Title')}
                </h4>
                <p className="text-xs text-slate-300">{t('guide.card3Body')}</p>
              </div>

              <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-lg space-y-2">
                <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {t('guide.card4Title')}
                </h4>
                <p className="text-xs text-slate-300">{t('guide.card4Body')}</p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-2 pt-2">
              {t('guide.section3Title')}
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-orange-400 font-bold">•</span>
                <span><b>{t('guide.feature1')}</b>: {t('guide.feature1Detail')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-400 font-bold">•</span>
                <span><b>{t('guide.feature2')}</b>: {t('guide.feature2Detail')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-400 font-bold">•</span>
                <span><b>{t('guide.feature3')}</b>: {t('guide.feature3Detail')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#111827] flex items-center justify-between">
          <p className="text-xs text-slate-500 font-mono">{t('guide.footerPath')}</p>
          <button
            onClick={handleDownload}
            className="px-4 py-2 rounded text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white flex items-center gap-1.5 shadow-[0_0_12px_rgba(249,115,22,0.3)] transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t('guide.download')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
