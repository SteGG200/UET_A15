export interface Exercise {
  id: string;
  lessonNumber: number;
  exerciseNumber: number;
  title: string;
  goal: string;
  process: string[];
  pdfDownload: string;
  solutionDownload: string;
}

export const exercises: Exercise[] = [
  {
    id: "ex1-les1",
    lessonNumber: 1,
    exerciseNumber: 1,
    title: "Thao tác cơ bản với tệp tin và thư mục",
    goal: "Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa tệp tin và thư mục một cách thành thạo trên hệ điều hành Windows.",
    process: [
      "Mở File Explorer",
      "Truy cập ổ đĩa/thư mục",
      "Tạo thư mục mới (ThucHanh_hotensinhvien)",
      "Vào thư mục vừa tạo",
      "Tạo tệp tin văn bản (GhiChu.txt)",
      "Đổi tên tệp tin (GhiChuQuanTrong.txt)",
      "Tạo thư mục con (TaiLieu)",
      "Sao chép tệp tin (Copy & Paste) vào thư mục TaiLieu",
      "Di chuyển tệp tin (Cut & Paste) DiChuyen.txt vào thư mục TaiLieu",
      "Xóa tệp tin (GhiChuQuanTrong.txt) vào Thùng rác",
      "Xóa vĩnh viễn tệp (DiChuyen.txt)",
      "Khôi phục tệp từ Thùng rác"
    ],
    pdfDownload: "/exercises/Ex1_Les1.pdf",
    solutionDownload: "/exercises/Ex1_Les1_Sol.pdf"
  },
  {
    id: "ex2-les2",
    lessonNumber: 2,
    exerciseNumber: 2,
    title: "Tìm kiếm và đánh giá thông tin học thuật",
    goal: "Phát triển kỹ năng tìm kiếm và đánh giá thông tin học thuật từ các nguồn đáng tin cậy.",
    process: [
      "Chọn một chủ đề liên quan đến ngành học",
      "Thực hiện tìm kiếm thông tin từ các cơ sở dữ liệu học thuật, tạp chí, sách, nguồn mở",
      "Thu thập ít nhất 10 tài liệu tham khảo (gồm ít nhất 5 bài báo khoa học)",
      "Đánh giá độ tin cậy của mỗi nguồn thông tin dựa trên các tiêu chí (tác giả, cơ quan xuất bản, phương pháp, trích dẫn, tính cập nhật)",
      "Tạo bảng tổng hợp các nguồn thông tin với đánh giá và xếp hạng độ tin cậy"
    ],
    pdfDownload: "/exercises/Ex2_Les2.pdf",
    solutionDownload: "/exercises/Ex2_Les2_Sol.pdf"
  },
  {
    id: "ex2-les3",
    lessonNumber: 3,
    exerciseNumber: 2,
    title: "Viết Prompt hiệu quả cho các tác vụ học tập",
    goal: "Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của các mô hình ngôn ngữ lớn trong học tập.",
    process: [
      "Chọn 3 tác vụ học tập phổ biến (tóm tắt, giải thích khái niệm, tạo câu hỏi)",
      "Viết 3 phiên bản prompt khác nhau cho mỗi tác vụ (cơ bản, cải tiến, nâng cao)",
      "Thử nghiệm các prompt với một công cụ AI và so sánh kết quả",
      "Phân tích lý do tại sao một số prompt hiệu quả hơn",
      "Tổng hợp các nguyên tắc và mẹo viết prompt hiệu quả"
    ],
    pdfDownload: "/exercises/Ex2_Les3.pdf",
    solutionDownload: "/exercises/Ex2_Les3_Sol.pdf"
  },
  {
    id: "ex3-les4",
    lessonNumber: 4,
    exerciseNumber: 3,
    title: "Sử dụng công cụ hợp tác trực tuyến",
    goal: "Thành thạo các công cụ hợp tác trực tuyến và thể hiện năng lực quản lý, điều phối cá nhân trong dự án nhóm.",
    process: [
      "Làm việc cùng nhóm để thực hiện một dự án nhỏ",
      "Cá nhân tham gia thiết lập/sử dụng ít nhất 3 công cụ hợp tác trực tuyến",
      "Tự quản lý danh sách nhiệm vụ được giao",
      "Lịch sử chỉnh sửa, đóng góp nội dung trực tiếp trên tài liệu cộng tác",
      "Tương tác, thảo luận chủ động với các thành viên khác",
      "Tổ chức và lưu trữ các tệp tin cá nhân phụ trách",
      "Nhật ký minh chứng (chụp màn hình thể hiện vai trò cá nhân)"
    ],
    pdfDownload: "/exercises/Ex3_Les4.pdf",
    solutionDownload: "/exercises/Ex3_Les4_Sol.pdf"
  },
  {
    id: "ex2-les5",
    lessonNumber: 5,
    exerciseNumber: 2,
    title: "Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung",
    goal: "Thành thạo việc sử dụng các công cụ AI tạo sinh để hỗ trợ quá trình sáng tạo nội dung số.",
    process: [
      "Chọn một dự án sáng tạo nội dung",
      "Sử dụng ít nhất 3 công cụ AI tạo sinh khác nhau",
      "Ghi lại chi tiết quá trình sử dụng AI (prompt, kết quả, chỉnh sửa, so sánh)",
      "Hoàn thiện dự án bằng cách kết hợp đầu ra của AI với đóng góp sáng tạo cá nhân",
      "Viết phân tích về vai trò của AI trong quá trình sáng tạo (điểm tốt, hạn chế, thay đổi quy trình, đạo đức)"
    ],
    pdfDownload: "/exercises/Ex2_Les5.pdf",
    solutionDownload: "/exercises/Ex2_Les5_Sol.pdf"
  },
  {
    id: "ex4-les6",
    lessonNumber: 6,
    exerciseNumber: 4,
    title: "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    goal: "Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học tập và nghiên cứu.",
    process: [
      "Nghiên cứu chính sách của trường đại học về việc sử dụng AI",
      "Chọn một nhiệm vụ học tập và thực hiện với sự hỗ trợ của AI (ghi lại prompt, kết quả, cách chỉnh sửa, trích dẫn)",
      "Phân tích các vấn đề đạo đức liên quan đến việc sử dụng AI trong học thuật",
      "Xây dựng bộ nguyên tắc cá nhân (5-7 nguyên tắc) về cách sử dụng AI có trách nhiệm",
      "Tạo một infographic minh họa 'Sử dụng AI có trách nhiệm trong học thuật'"
    ],
    pdfDownload: "/exercises/Ex4_Les6.pdf",
    solutionDownload: "/exercises/Ex4_Les6_Sol.pdf"
  }
];
