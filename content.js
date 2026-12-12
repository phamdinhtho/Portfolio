// TOÀN BỘ NỘI DUNG CỦA TRANG NẰM Ở FILE NÀY.
// Chữ cần hai ngôn ngữ thì viết { vi: "...", en: "..." }; chữ giống nhau thì viết "..." là đủ.

const CONTENT = {
  name: "Phạm Đình Thơ",
  role: { vi: "Lập trình viên phần mềm", en: "Software developer" },
  tagline: {
    vi: "Mình xây API và hệ thống dữ liệu cho ngành bảo hiểm, chủ yếu bằng Node.js, TypeScript và PostgreSQL.",
    en: "I build APIs and data systems for the insurance industry, mostly with Node.js, TypeScript and PostgreSQL.",
  },

  // Sản phẩm đầu tiên có biển hiệu đỏ ở căn nhà có người ngồi code.
  // web, phone: ảnh chụp màn hình máy tính (16:9) và điện thoại
  products: [
    {
      id: "so-cham-cong",
      sign: { vi: "SỔ CHẤM CÔNG", en: "SỔ CHẤM CÔNG" },
      color: "#46d39a",
      web: { vi: "assets/so-cham-cong-web-vi.webp", en: "assets/so-cham-cong-web-en.webp" },
      phone: { vi: "assets/so-cham-cong-phone-vi.webp", en: "assets/so-cham-cong-phone-en.webp" },
      title: "Sổ Chấm Công",
      role: {
        vi: "Mình tự làm toàn bộ, từ API, bản web đến ứng dụng Android.",
        en: "Built entirely by me, from the API to the web and Android apps.",
      },
      text: {
        vi: "Ứng dụng chấm công cho cá nhân và cho cả đội. Người dùng tự khai loại công, hệ số và đơn giá; ứng dụng tính tổng công, thu nhập và thực nhận theo đúng kỳ lương.",
        en: "A timekeeping app for individuals and whole teams. Users set their own work types, multipliers and rates; the app works out total workdays, income and take-home pay for each pay period.",
      },
      points: {
        vi: [
          "Chủ đội chấm công thay cho từng người, xem bảng công cả kỳ và in phiếu công để hai bên ký.",
          "Bản Android chấm được khi mất mạng, có mạng thì đồng bộ lại.",
          "Xuất phiếu công PDF và bảng công CSV; có nhật ký ghi lại ai sửa gì, vì sao.",
        ],
        en: [
          "Owners log work for each team member, see the full period in one table and print timesheets for both sides to sign.",
          "The Android app works offline and syncs once the connection is back.",
          "Exports PDF timesheets and CSV tables, with an activity log of who changed what and why.",
        ],
      },
      tech: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Flutter"],
      links: [
        { label: { vi: "Mở bản web", en: "Open the web app" }, url: "https://so-cham-cong-web.vercel.app" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.sochamcong.so_cham_cong_app" },
      ],
    },
  ],

  // Mỗi nơi làm việc là một căn nhà có biển hiệu đỏ trên phố ở đầu trang (tối đa 4 căn).
  // sign:  chữ ngắn trên biển hiệu
  // art:   hình minh họa có sẵn: "data" | "policy" | "field" | "code"
  // image: muốn dùng ảnh thật thì ghi đường dẫn, ví dụ "assets/firis.png"
  // time, role: để "" nếu không muốn hiện
  work: [
    {
      id: "firis",
      sign: "FIRIS",
      color: "#8fd6c4",
      art: "data",
      image: "",
      place: "FIRIS",
      about: { vi: "Tư vấn định phí bảo hiểm và khoa học dữ liệu", en: "Insurance pricing and data science consultancy" },
      role: "",
      time: { vi: "3/2025 – hiện tại", en: "Mar 2025 – present" },
      points: {
        vi: [
          "Xây dựng và tối ưu hệ thống backend cho phân tích rủi ro và định phí bảo hiểm.",
          "Thiết kế, duy trì kho dữ liệu tích hợp nhiều nguồn; triển khai pipeline ETL và lưu trữ trên S3.",
          "Phát triển RESTful API cho các dashboard phân tích và hệ thống định phí nội bộ.",
          "Làm dashboard gọn nhẹ bằng React và Ant Design để trực quan hóa dữ liệu và báo cáo nội bộ.",
        ],
        en: [
          "Build and optimise backend systems for insurance risk analysis and pricing.",
          "Design and maintain a data warehouse fed by multiple sources, with ETL pipelines and storage on S3.",
          "Develop RESTful APIs for analytics dashboards and internal pricing systems.",
          "Build lightweight React and Ant Design dashboards for data visualisation and internal reports.",
        ],
      },
      tech: ["Node.js", "TypeScript", "Sequelize", "PostgreSQL", "DuckDB", "Amazon S3", "React", "Ant Design"],
    },
    {
      id: "mobisure",
      sign: "MOBISURE",
      color: "#ff9a7d",
      art: "policy",
      image: "",
      place: "Mobisure",
      about: { vi: "Công ty môi giới bảo hiểm", en: "Insurance brokerage" },
      role: "",
      time: { vi: "1/2023 – 3/2025", en: "Jan 2023 – Mar 2025" },
      points: {
        vi: [
          "Phát triển và bảo trì các tính năng backend có khả năng mở rộng.",
          "Thiết kế lược đồ cơ sở dữ liệu tối ưu và quản lý luồng dữ liệu.",
          "Tích hợp giao diện React, Next.js với API backend.",
          "Gỡ lỗi và tối ưu để hệ thống nhanh và ổn định hơn.",
        ],
        en: [
          "Developed and maintained scalable backend features.",
          "Designed efficient database schemas and managed data flows.",
          "Integrated React and Next.js front ends with backend APIs.",
          "Improved system performance and stability through debugging and tuning.",
        ],
      },
      tech: ["TypeScript", "JavaScript", "Express.js", "Sequelize", "PostgreSQL", "Next.js", "React", "GitLab"],
    },
    {
      id: "abic",
      sign: "ABIC",
      color: "#a5cdf2",
      art: "field",
      image: "",
      place: "ABIC",
      about: { vi: "Tổng công ty Cổ phần Bảo hiểm Ngân hàng Nông nghiệp", en: "Agriculture Bank Insurance Joint Stock Corporation" },
      role: "",
      time: "", // CV chưa ghi thời gian
      points: {
        vi: [
          "Triển khai và nâng cấp các dịch vụ backend cho hoạt động kinh doanh cốt lõi.",
          "Mô hình hóa và hoàn thiện cấu trúc cơ sở dữ liệu, giữ tính nhất quán và khả năng mở rộng.",
          "Phối hợp với đội frontend để bàn giao tính năng xuyên suốt hệ thống.",
          "Giám sát, xử lý sự cố, review code và góp phần cải thiện tiêu chuẩn phát triển.",
        ],
        en: [
          "Delivered and upgraded backend services for core business operations.",
          "Modelled and refined the database structure for consistency and scalability.",
          "Worked with the front-end team to ship features end to end.",
          "Monitored and troubleshot systems, reviewed code and helped improve development standards.",
        ],
      },
      tech: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Sequelize", "React", "Next.js", "GitLab"],
    },
    {
      id: "tma",
      sign: "TMA",
      color: "#fff0cf",
      art: "code",
      image: "",
      place: "TMA Solutions",
      about: "",
      role: { vi: "Lập trình viên backend", en: "Backend developer" },
      time: { vi: "6/2022 – 12/2022", en: "Jun 2022 – Dec 2022" },
      points: {
        vi: [
          "Tham gia phát triển backend và các buổi thảo luận của nhóm.",
          "Xây dựng và bảo trì API, đảm bảo tích hợp hệ thống hiệu quả.",
          "Hỗ trợ thao tác với cơ sở dữ liệu và tối ưu hiệu năng.",
          "Phối hợp gỡ lỗi, nâng cao độ ổn định của hệ thống.",
        ],
        en: [
          "Took part in backend development and team discussions.",
          "Built and maintained APIs for reliable system integration.",
          "Supported database operations and performance tuning.",
          "Helped debug issues and improve system stability.",
        ],
      },
      tech: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA", "MySQL", "GitLab"],
    },
  ],

  about: {
    vi: [
      "Mình là lập trình viên web thiên về backend, thành thạo Node.js và thiết kế cơ sở dữ liệu.",
      "Mình cũng làm giao diện bằng React và Next.js cho các công cụ nội bộ và dashboard, nên phối hợp dễ dàng giữa hai phía. Mình chú trọng chi tiết và luôn sẵn sàng học công nghệ mới.",
    ],
    en: [
      "I am a backend-leaning web developer, proficient in Node.js and database design.",
      "I also build React and Next.js interfaces for internal tools and dashboards, so I can work comfortably across both sides. I pay attention to detail and am always ready to learn new technology.",
    ],
  },

  skills: [
    { name: "Backend", items: ["Node.js (Express.js)", "TypeScript", "Java", "Spring Boot", "C#"] },
    { name: { vi: "Frontend (cơ bản)", en: "Frontend (basic)" }, items: ["React", "Next.js", "Ant Design", "HTML", "CSS"] },
    { name: { vi: "Cơ sở dữ liệu", en: "Databases" }, items: ["PostgreSQL", "MySQL"] },
    {
      name: { vi: "Ngoại ngữ", en: "Languages" },
      items: [
        { vi: "Tiếng Việt (bản ngữ)", en: "Vietnamese (native)" },
        { vi: "Tiếng Anh (trung cấp)", en: "English (intermediate)" },
      ],
    },
  ],

  education: [
    {
      time: "2019 – 2023",
      title: { vi: "Cử nhân Kỹ thuật Phần mềm", en: "Bachelor of Software Engineering" },
      place: { vi: "Trường Đại học Quy Nhơn", en: "Quy Nhon University" },
    },
  ],

  contact: {
    text: {
      vi: "Muốn trao đổi công việc, bạn gửi email cho mình. Mình ở Quy Nhơn, Gia Lai.",
      en: "To talk about work, send me an email. I am based in Quy Nhon, Gia Lai, Vietnam.",
    },
    email: "phamdinhtho.0105@gmail.com",
    links: [{ label: "GitHub", url: "https://github.com/phamdinhtho" }],
  },

  // Chữ trên menu, nút và tiêu đề
  ui: {
    skip: { vi: "Tới phần sản phẩm", en: "Skip to products" },
    navProducts: { vi: "Sản phẩm", en: "Products" },
    navWork: { vi: "Kinh nghiệm", en: "Experience" },
    navAbout: { vi: "Giới thiệu", en: "About" },
    navEducation: { vi: "Học vấn", en: "Education" },
    navContact: { vi: "Liên hệ", en: "Contact" },
    ctaContact: { vi: "Liên hệ", en: "Get in touch" },
    ctaProducts: { vi: "Xem sản phẩm", en: "See my product" },
    productsTitle: { vi: "Sản phẩm", en: "Products" },
    shotWeb: { vi: "màn hình máy tính", en: "desktop screen" },
    shotPhone: { vi: "màn hình điện thoại", en: "phone screen" },
    workTitle: { vi: "Kinh nghiệm làm việc", en: "Work experience" },
    workHint: {
      vi: "Mỗi nơi ở đây đều có một biển hiệu đỏ trên phố.",
      en: "Each of these has a red shop sign on the street.",
    },
    aboutTitle: { vi: "Giới thiệu", en: "About" },
    educationTitle: { vi: "Học vấn", en: "Education" },
    contactTitle: { vi: "Liên hệ", en: "Contact" },
    streetAlt: {
      vi: "Tranh minh họa dãy phố nhà ống, mỗi biển hiệu đỏ là một sản phẩm hoặc nơi làm việc",
      en: "Illustration of a street of Vietnamese tube houses, each red shop sign a product or workplace",
    },
  },
};
