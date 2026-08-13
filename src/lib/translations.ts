// Toàn bộ chuỗi văn bản song ngữ của ứng dụng RabbitLab
// Thêm key mới vào cả 2 object en và vi

export type Lang = 'en' | 'vi';

export type TranslationKey =
  // Header
  | 'header.guide'
  | 'header.loadPreset'
  | 'header.netOk'
  | 'header.netDown'
  | 'header.netOkTitle'
  | 'header.netDownTitle'
  | 'header.running'
  | 'header.paused'
  | 'header.tutorial'
  | 'header.publishRate'
  | 'header.consumeRate'
  | 'header.totalReady'
  | 'header.unacked'
  // Sidebar
  | 'sidebar.palette'
  | 'sidebar.vhosts'
  | 'sidebar.addVHost'
  | 'sidebar.proTip'
  | 'sidebar.proTipText'
  // Guide Modal
  | 'guide.title'
  | 'guide.subtitle'
  | 'guide.badge'
  | 'guide.copy'
  | 'guide.copied'
  | 'guide.download'
  | 'guide.footerPath'
  | 'guide.section1Title'
  | 'guide.section1Body'
  | 'guide.section2Title'
  | 'guide.card1Title'
  | 'guide.card1Body'
  | 'guide.card2Title'
  | 'guide.card2Body'
  | 'guide.card2Li1'
  | 'guide.card2Li2'
  | 'guide.card2Li3'
  | 'guide.card2Li4'
  | 'guide.card3Title'
  | 'guide.card3Body'
  | 'guide.card4Title'
  | 'guide.card4Body'
  | 'guide.section3Title'
  | 'guide.feature1'
  | 'guide.feature1Detail'
  | 'guide.feature2'
  | 'guide.feature2Detail'
  | 'guide.feature3'
  | 'guide.feature3Detail'
  | 'guide.infoBoxTitle'
  | 'guide.infoBoxBody'
  // Tutorial Modal
  | 'tutorial.header'
  | 'tutorial.concept'
  | 'tutorial.tryIt'
  | 'tutorial.goal'
  | 'tutorial.loadTopology'
  | 'tutorial.prev'
  | 'tutorial.next'
  | 'tutorial.complete';

export const translations: Record<Lang, Record<TranslationKey, string>> = {
  en: {
    // --- Header ---
    'header.guide': 'User Guide',
    'header.loadPreset': 'Load Preset Topology...',
    'header.netOk': 'NET OK',
    'header.netDown': 'NET DOWN',
    'header.netOkTitle': 'Simulate Network Interruption',
    'header.netDownTitle': 'Restore Network',
    'header.running': 'RUNNING',
    'header.paused': 'PAUSED',
    'header.tutorial': 'Tutorial Mode',
    'header.publishRate': 'Publish Rate',
    'header.consumeRate': 'Consume Rate',
    'header.totalReady': 'Total Ready',
    'header.unacked': 'Unacked',

    // --- Sidebar ---
    'sidebar.palette': 'Architecture Palette',
    'sidebar.vhosts': 'Virtual Hosts',
    'sidebar.addVHost': 'Add vHost',
    'sidebar.proTip': 'Pro Tip',
    'sidebar.proTipText':
      'Connect Exchange to Queue by dragging edge handles. Topic patterns like order.* match 1 word, while order.# matches any depth.',

    // --- Guide Modal ---
    'guide.title': 'RabbitLab User Guide & Handbook',
    'guide.subtitle': 'Read it inline or download the file to keep offline.',
    'guide.badge': 'FILE HUONG_DAN_SU_DUNG.md',
    'guide.copy': 'Copy Text',
    'guide.copied': 'Copied!',
    'guide.download': 'Download .MD',
    'guide.footerPath': 'File: /HUONG_DAN_SU_DUNG.md',
    'guide.infoBoxTitle': 'Guide File Has Been Initialized',
    'guide.infoBoxBody':
      'The HUONG_DAN_SU_DUNG.md file is located at the project root. You can read it inline below or click Download .MD to save it offline.',
    'guide.section1Title': '1. OVERVIEW',
    'guide.section1Body':
      'RabbitLab is a visual simulator for RabbitMQ message flows. It helps you understand how Publishers, Exchanges, Queues, and Consumers work together, including ACK / NACK / DLQ mechanics.',
    'guide.section2Title': '2. CORE COMPONENTS',
    'guide.card1Title': '1. Publisher (Message Source)',
    'guide.card1Body':
      'Sends messages containing a Payload, Routing Key, and Headers to an Exchange. You can publish manually or enable Auto Publish Rate.',
    'guide.card2Title': '2. Exchange (Routing Hub)',
    'guide.card2Body': 'Routes messages to queues based on its type:',
    'guide.card2Li1': 'Direct: Exact routing key match.',
    'guide.card2Li2': 'Fanout: Broadcasts to all bound queues.',
    'guide.card2Li3': 'Topic: Wildcard pattern matching (* and #).',
    'guide.card2Li4': 'Headers: Routes by message header key-values.',
    'guide.card3Title': '3. Queue (Message Buffer)',
    'guide.card3Body':
      'Holds messages until a consumer picks them up. Supports TTL (time-to-live) and DLX (Dead Letter Exchange) for expired or rejected messages.',
    'guide.card4Title': '4. Consumer (Worker)',
    'guide.card4Body':
      'Processes messages. Supports Prefetch Limit (backpressure control) and ACK / NACK / Requeue acknowledgment mechanics.',
    'guide.section3Title': '3. KEY CONTROL PANEL FEATURES',
    'guide.feature1': 'Tutorial Mode',
    'guide.feature1Detail':
      'Click the button in the toolbar to launch 5 interactive, step-by-step hands-on lessons.',
    'guide.feature2': 'Load Preset Topology',
    'guide.feature2Detail':
      'Quickly load real-world scenarios like E-Commerce Orders, Competing Consumers, or Pub/Sub Fanout.',
    'guide.feature3': 'Network Failure Simulation (NET DOWN)',
    'guide.feature3Detail':
      "Test what happens when network infrastructure fails and observe RabbitMQ's fault tolerance.",

    // --- Tutorial Modal ---
    'tutorial.header': 'RabbitLab Guided Tutorial',
    'tutorial.concept': 'Concept',
    'tutorial.tryIt': 'Try it in the Simulator:',
    'tutorial.goal': 'Goal',
    'tutorial.loadTopology': 'Load Interactive Topology for Step',
    'tutorial.prev': 'Prev',
    'tutorial.next': 'Next Step',
    'tutorial.complete': 'Complete',
  },

  vi: {
    // --- Header ---
    'header.guide': 'Hướng dẫn',
    'header.loadPreset': 'Tải kịch bản mẫu...',
    'header.netOk': 'NET OK',
    'header.netDown': 'NET DOWN',
    'header.netOkTitle': 'Mô phỏng sự cố mạng',
    'header.netDownTitle': 'Khôi phục kết nối mạng',
    'header.running': 'ĐANG CHẠY',
    'header.paused': 'TẠM DỪNG',
    'header.tutorial': 'Chế độ học',
    'header.publishRate': 'Tốc độ phát',
    'header.consumeRate': 'Tốc độ tiêu thụ',
    'header.totalReady': 'Chờ xử lý',
    'header.unacked': 'Chưa xác nhận',

    // --- Sidebar ---
    'sidebar.palette': 'Thư viện thành phần',
    'sidebar.vhosts': 'Virtual Hosts',
    'sidebar.addVHost': 'Thêm vHost',
    'sidebar.proTip': 'Mẹo hay',
    'sidebar.proTipText':
      'Kéo từ điểm nối của Exchange sang Queue để tạo liên kết. Pattern order.* khớp 1 từ, còn order.# khớp nhiều cấp.',

    // --- Guide Modal ---
    'guide.title': 'Sổ tay & Hướng dẫn sử dụng RabbitLab',
    'guide.subtitle': 'Đọc trực tiếp bên dưới hoặc tải file về máy để dùng offline.',
    'guide.badge': 'FILE HUONG_DAN_SU_DUNG.md',
    'guide.copy': 'Sao chép',
    'guide.copied': 'Đã sao chép',
    'guide.download': 'Tải file .MD về máy',
    'guide.footerPath': 'File: /HUONG_DAN_SU_DUNG.md',
    'guide.infoBoxTitle': 'File Hướng Dẫn Chi Tiết Đã Được Khởi Tạo',
    'guide.infoBoxBody':
      'File HUONG_DAN_SU_DUNG.md nằm ở thư mục gốc của dự án. Bạn có thể đọc trực tiếp bên dưới hoặc nhấn nút Tải file .MD về máy để lưu trữ offline.',
    'guide.section1Title': '1. GIỚI THIỆU TỔNG QUAN',
    'guide.section1Body':
      'RabbitLab là công cụ mô phỏng trực quan các luồng đi của tin nhắn trong RabbitMQ. Giúp bạn hiểu rõ cách hoạt động của Publishers, Exchanges, Queues, Consumers, cũng như cơ chế ACK / NACK / DLQ.',
    'guide.section2Title': '2. CÁC THÀNH PHẦN NÒNG CỐT',
    'guide.card1Title': '1. Publisher (Nguồn phát)',
    'guide.card1Body':
      'Gửi tin nhắn chứa nội dung (Payload), Routing Key và Header vào Exchange. Bạn có thể bắn thủ công hoặc bật Auto Publish Rate.',
    'guide.card2Title': '2. Exchange (Trạm điều hướng)',
    'guide.card2Body': 'Phân phối tin nhắn dựa theo loại Exchange:',
    'guide.card2Li1': 'Direct: Routing key khớp chính xác.',
    'guide.card2Li2': 'Fanout: Broadcast đến tất cả các Queue.',
    'guide.card2Li3': 'Topic: Khớp theo pattern mẫu (* và #).',
    'guide.card2Li4': 'Headers: Định tuyến theo tham số Header.',
    'guide.card3Title': '3. Queue (Hàng chờ)',
    'guide.card3Body':
      'Nơi chứa tin nhắn chờ xử lý. Hỗ trợ cấu hình TTL (thời gian sống) và DLX (Dead Letter Exchange) để chứa tin nhắn quá hạn hoặc bị từ chối.',
    'guide.card4Title': '4. Consumer (Nơi tiêu thụ)',
    'guide.card4Body':
      'Xử lý tin nhắn. Hỗ trợ Prefetch Limit (kiểm soát tải) và cơ chế phản hồi ACK / NACK / Requeue.',
    'guide.section3Title': '3. CÁC TÍNH NĂNG ĐẶC SẮC TRÊN BẢNG ĐIỀU KHIỂN',
    'guide.feature1': 'Tutorial Mode',
    'guide.feature1Detail':
      'Bấm nút trên thanh công cụ để mở 5 bài học thực hành tương tác từng bước.',
    'guide.feature2': 'Load Preset Topology',
    'guide.feature2Detail':
      'Nhanh chóng tải các kịch bản thực tế như E-Commerce Orders, Competing Consumers, Pub/Sub Fanout.',
    'guide.feature3': 'Mô phỏng sự cố mạng (NET DOWN)',
    'guide.feature3Detail':
      'Thử nghiệm kịch bản khi hạ tầng mạng bị đứt gãy để xem tính chịu lỗi của RabbitMQ.',

    // --- Tutorial Modal ---
    'tutorial.header': 'Hướng dẫn từng bước RabbitLab',
    'tutorial.concept': 'Khái niệm',
    'tutorial.tryIt': 'Thực hành trong Simulator:',
    'tutorial.goal': 'Mục tiêu',
    'tutorial.loadTopology': 'Tải sơ đồ cho Bước',
    'tutorial.prev': 'Quay lại',
    'tutorial.next': 'Bước tiếp theo',
    'tutorial.complete': 'Hoàn thành',
  },
};
