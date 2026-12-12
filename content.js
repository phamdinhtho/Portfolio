// TOÀN BỘ NỘI DUNG CỦA TRANG NẰM Ở FILE NÀY.
// Chữ cần hai ngôn ngữ thì viết { vi: "...", en: "..." }; chữ giống nhau thì viết "..." là đủ.
// Thay xong nội dung thật, đổi isSample thành false để ẩn dòng "nội dung mẫu".

const CONTENT = {
  isSample: true,

  name: { vi: "Phạm Đình Thọ", en: "Phạm Đình Thọ" },
  role: { vi: "Lập trình viên web", en: "Web developer" },
  tagline: {
    vi: "Mình làm phần mềm cho cửa hàng, phòng khám và những đội nhỏ cần công cụ dễ dùng.",
    en: "I build software for shops, clinics and small teams that need tools people can just use.",
  },

  // Mỗi dự án là một căn nhà trên phố ở đầu trang. Trang vẽ tối đa 4 biển hiệu.
  // sign:  chữ ngắn trên biển hiệu
  // art:   hình minh họa có sẵn: "orders" | "booking" | "map" | "code"
  // image: muốn dùng ảnh chụp thật thì ghi đường dẫn, ví dụ "assets/du-an-1.png"
  // links: để trống [] nếu chưa có liên kết
  projects: [
    {
      id: "so-ban-hang",
      sign: { vi: "SỔ BÁN HÀNG", en: "SHOP LEDGER" },
      color: "#8fd6c4",
      art: "orders",
      image: "",
      title: { vi: "Sổ bán hàng", en: "Shop ledger" },
      text: {
        vi: "Ứng dụng web ghi đơn, theo dõi tồn kho và công nợ cho cửa hàng nhỏ. Vẫn ghi được đơn khi mất mạng và tự đồng bộ khi có lại.",
        en: "A web app for small shops to record orders, stock and customer debt. It keeps taking orders offline and syncs once the connection is back.",
      },
      tech: ["React", "Node.js", "PostgreSQL"],
      links: [],
    },
    {
      id: "dat-lich-kham",
      sign: { vi: "ĐẶT LỊCH KHÁM", en: "CLINIC BOOKING" },
      color: "#ff9a7d",
      art: "booking",
      image: "",
      title: { vi: "Đặt lịch khám", en: "Clinic booking" },
      text: {
        vi: "Bệnh nhân chọn bác sĩ và giờ trống trên điện thoại. Lễ tân thấy lịch cập nhật ngay và gửi tin nhắc trước giờ hẹn.",
        en: "Patients pick a doctor and an open slot on their phone. The front desk sees the schedule update right away and sends reminders.",
      },
      tech: ["Next.js", "NestJS", "Redis"],
      links: [],
    },
    {
      id: "ban-do-quan-quen",
      sign: { vi: "QUÁN QUEN", en: "LOCAL EATS" },
      color: "#a5cdf2",
      art: "map",
      image: "",
      title: { vi: "Bản đồ quán quen", en: "Local eats map" },
      text: {
        vi: "Bản đồ để nhóm bạn cùng ghim quán ăn, ghi món nên gọi và lọc theo khoảng cách hoặc giờ mở cửa.",
        en: "A shared map where friends pin places to eat, note what to order, and filter by distance or opening hours.",
      },
      tech: ["Vue", "MapLibre", "Firebase"],
      links: [],
    },
    {
      id: "doc-so-tien",
      sign: { vi: "ĐỌC SỐ TIỀN", en: "VND WORDS" },
      color: "#fff0cf",
      art: "code",
      image: "",
      title: { vi: "Đọc số tiền", en: "VND in words" },
      text: {
        vi: "Thư viện nhỏ chuyển số tiền thành chữ tiếng Việt để in hóa đơn, xử lý đúng các trường hợp lẻ, mốt, lăm.",
        en: "A small library that writes Vietnamese đồng amounts out in words for invoices, including the irregular number forms.",
      },
      tech: ["TypeScript", "Vitest"],
      links: [],
    },
  ],

  about: {
    vi: [
      "Mình thích bắt đầu từ việc ngồi xem người ta làm việc, rồi mới viết dòng code đầu tiên.",
      "Phần lớn thời gian mình làm giao diện web và API phía sau. Mình quan tâm đến tốc độ tải trang, chữ dễ đọc và code mà người khác mở ra vẫn hiểu.",
    ],
    en: [
      "I like to watch how people actually work before I write the first line of code.",
      "Most of my time goes into web interfaces and the APIs behind them. I care about fast pages, readable text and code the next person can follow.",
    ],
  },

  skills: [
    { name: { vi: "Giao diện", en: "Front end" }, items: ["TypeScript", "React", "Next.js", "Vue", "CSS"] },
    { name: { vi: "Máy chủ", en: "Back end" }, items: ["Node.js", "NestJS", "PostgreSQL", "Redis"] },
    { name: { vi: "Công cụ", en: "Tooling" }, items: ["Git", "Docker", "GitHub Actions", "Figma"] },
  ],

  jobs: [
    {
      time: { vi: "2024 đến nay", en: "2024 to now" },
      title: { vi: "Lập trình viên full-stack", en: "Full-stack developer" },
      place: { vi: "Công ty mẫu A", en: "Sample company A" },
      text: {
        vi: "Phát triển hệ thống đặt lịch và trang quản trị, từ thiết kế dữ liệu đến giao diện.",
        en: "Building a booking system and its admin site, from data model to interface.",
      },
    },
    {
      time: "2022 – 2024",
      title: { vi: "Lập trình viên front-end", en: "Front-end developer" },
      place: { vi: "Công ty mẫu B", en: "Sample company B" },
      text: {
        vi: "Làm trang bán hàng và bộ thành phần giao diện dùng chung cho nhiều sản phẩm.",
        en: "Worked on an online store and a component library shared across products.",
      },
    },
    {
      time: "2018 – 2022",
      title: { vi: "Sinh viên Công nghệ thông tin", en: "Information Technology student" },
      place: { vi: "Trường đại học mẫu", en: "Sample university" },
      text: {
        vi: "Đồ án tốt nghiệp về ứng dụng web chạy được khi mất mạng.",
        en: "Final project on web apps that keep working offline.",
      },
    },
  ],

  contact: {
    text: {
      vi: "Bạn có dự án hoặc vị trí phù hợp? Gửi email cho mình.",
      en: "Have a project or a role in mind? Send me an email.",
    },
    email: "email@example.com",
    links: [
      { label: "GitHub", url: "https://github.com/" },
      { label: "LinkedIn", url: "https://www.linkedin.com/" },
    ],
  },

  // Chữ trên menu, nút và tiêu đề
  ui: {
    skip: { vi: "Tới phần dự án", en: "Skip to projects" },
    navProjects: { vi: "Dự án", en: "Projects" },
    navAbout: { vi: "Giới thiệu", en: "About" },
    navWork: { vi: "Kinh nghiệm", en: "Experience" },
    navContact: { vi: "Liên hệ", en: "Contact" },
    ctaContact: { vi: "Liên hệ", en: "Get in touch" },
    ctaProjects: { vi: "Xem dự án", en: "See projects" },
    projectsTitle: { vi: "Dự án", en: "Projects" },
    projectsHint: {
      vi: "Mỗi biển hiệu đỏ trên phố là một dự án ở đây.",
      en: "Each red shop sign on the street is one of these projects.",
    },
    aboutTitle: { vi: "Giới thiệu", en: "About" },
    workTitle: { vi: "Kinh nghiệm", en: "Experience" },
    contactTitle: { vi: "Liên hệ", en: "Contact" },
    sample: {
      vi: "Ngoài tên và nghề nghiệp, mọi thông tin trên trang này đang là nội dung mẫu.",
      en: "Apart from the name and job title, everything on this page is sample content.",
    },
    streetAlt: {
      vi: "Tranh minh họa dãy phố nhà ống, mỗi biển hiệu đỏ là một dự án",
      en: "Illustration of a street of Vietnamese tube houses, each red shop sign a project",
    },
  },
};
