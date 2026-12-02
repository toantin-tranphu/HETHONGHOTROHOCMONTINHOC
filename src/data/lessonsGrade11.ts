import type { LessonDefinition } from "../types/curriculum";

export const GRADE_11_LESSONS: LessonDefinition[] = [
  {
    id: "grade11lesson1",
    grade: "11",
    order: 1,
    kicker: "Bài 1 · Tin học 11",
    title: "Bài 1: Hệ điều hành",
    subtitle: "Khối 11 · Chủ đề: Chức năng, lịch sử và hệ điều hành di động",
    summary: "5 nhóm chức năng chính của hệ điều hành, cơ chế Plug & Play, giao diện đồ họa và hệ điều hành di động.",
    essay: "Em hãy trình bày 5 nhóm chức năng chính của hệ điều hành máy tính nói chung.",
    isAssessment: false,
    questions: [
      { q: "Nhóm chức năng nào sau đây của hệ điều hành chịu trách nhiệm quản lý tệp và thư mục trên máy tính?", options: ["Quản lý thiết bị", "Quản lý việc lưu trữ dữ liệu", "Tổ chức thực hiện các chương trình", "Cung cấp môi trường giao tiếp với người sử dụng"], answer: 1, explain: "Hệ điều hành có chức năng quản lý việc lưu trữ dữ liệu, cụ thể là quản lý tệp và thư mục trên máy tính." },
      { q: "Tiêu chí quan trọng nhất trong quá trình hình thành và phát triển của hệ điều hành máy tính cá nhân là gì?", options: ["Tốc độ xử lý siêu tính toán", "Khả năng bảo mật tuyệt đối", "Sự thân thiện và dễ sử dụng", "Dung lượng lưu trữ không giới hạn"], answer: 2, explain: "Do máy tính cá nhân dành cho người dùng phổ thông nên sự thân thiện, dễ sử dụng là tiêu chí quan trọng nhất." },
      { q: "Cơ chế Plug & Play (cắm và chạy) trên hệ điều hành máy tính cá nhân mang lại khả năng nào sau đây?", options: ["Tự động nhận biết thiết bị ngoại vi khi khởi động máy tính", "Tự động tăng dung lượng bộ nhớ RAM của máy tính", "Tự động diệt tất cả các loại virus máy tính", "Tự động nâng cấp hệ điều hành lên phiên bản mới nhất"], answer: 0, explain: "Plug & Play giúp hệ điều hành nhận biết thiết bị ngoại vi và hỗ trợ cài đặt trình điều khiển tự động." },
      { q: "Hai hệ điều hành phổ biến nhất hiện nay trên các thiết bị di động là gì?", options: ["Windows và macOS", "iOS và Android", "Linux và Ubuntu", "DOS và MS-DOS"], answer: 1, explain: "Hai hệ điều hành phổ biến nhất trên thiết bị di động là iOS của Apple và Android của Google." },
      { q: "Loại thiết bị nào sau đây là thiết bị chuyên dụng và thường không cần sử dụng hệ điều hành?", options: ["Máy tính xách tay", "Điện thoại thông minh", "Máy tính bảng", "Lò vi sóng gia dụng"], answer: 3, explain: "Lò vi sóng là thiết bị chuyên dụng, chương trình điều khiển được cài sẵn nên thường không cần hệ điều hành." },
      { q: "Phát biểu nào giải thích đúng nhất về vai trò trung gian của hệ điều hành giữa phần cứng và phần mềm ứng dụng?", options: ["Hệ điều hành điều khiển trực tiếp người dùng mà không cần phần mềm ứng dụng", "Hệ điều hành cung cấp dịch vụ giúp phần mềm ứng dụng khai thác hiệu quả tài nguyên phần cứng", "Hệ điều hành thay thế hoàn toàn phần cứng", "Hệ điều hành chỉ lưu trữ tệp văn bản và hình ảnh"], answer: 1, explain: "Hệ điều hành là môi trường trung gian giúp phần mềm ứng dụng khai thác tài nguyên phần cứng hiệu quả." },
      { q: "Vì sao hệ điều hành thiết bị di động chú trọng tích hợp Wi-Fi, 4G, 5G và Bluetooth?", options: ["Vì thiết bị di động có bộ nhớ lớn hơn máy tính cá nhân", "Vì đáp ứng tính di động, giúp kết nối và trao đổi thông tin ở bất kỳ đâu", "Vì thiết bị di động không thể lưu trữ dữ liệu cục bộ", "Vì hệ điều hành di động không hỗ trợ giao diện đồ họa"], answer: 1, explain: "Tính di động cao đòi hỏi kết nối không dây để người dùng có thể truy cập mạng ở mọi vị trí." },
      { q: "Khi đang nghe nhạc thì có cuộc gọi đến, hệ điều hành tạm dừng nhạc và cấp loa, micro cho ứng dụng gọi. Đây là chức năng nào?", options: ["Quản lý định dạng đĩa và nén tệp", "Chuyển giao diện dòng lệnh sang đồ họa", "Điều phối tài nguyên phần cứng và quản lý việc thực thi phần mềm", "Kiểm tra lỗi vật lý trên ổ đĩa"], answer: 2, explain: "Hệ điều hành điều phối tài nguyên loa, micro và quản lý việc tạm dừng, chạy các tiến trình để tránh xung đột." }
    ],
    trueFalse: [
      { q: "Ban đầu, hệ điều hành máy tính cá nhân sử dụng giao diện dòng lệnh, đòi hỏi người dùng phải nhớ cú pháp.", answer: true, explain: "Các hệ điều hành ban đầu như DOS sử dụng giao diện dòng lệnh." },
      { q: "Sự ra đời của giao diện đồ họa giúp người dùng tương tác qua cửa sổ, biểu tượng và con trỏ chuột.", answer: true, explain: "Giao diện đồ họa giúp thao tác trực quan hơn." },
      { q: "Windows 95 là phiên bản đầu tiên hỗ trợ bộ xử lý 64 bit của Microsoft.", answer: false, explain: "Windows 95 nổi bật với Menu Start và Plug & Play; nhận định về 64 bit là sai." },
      { q: "LINUX là hệ điều hành thương mại đóng mã nguồn và yêu cầu chi phí bản quyền rất cao.", answer: false, explain: "Linux là hệ điều hành nguồn mở." },
      { q: "Giao diện hệ điều hành di động thân thiện nhờ nhận dạng hành vi người dùng qua các cảm biến.", answer: true, explain: "Màn hình cảm ứng và các cảm biến hỗ trợ thao tác vuốt, lắc và tương tác tự nhiên." },
      { q: "Thiết bị di động thường tích hợp nhiều tiện ích cá nhân như danh bạ, đặt lịch, chụp ảnh và quay phim.", answer: true, explain: "Các tiện ích cá nhân là đặc điểm phổ biến của thiết bị di động." },
      { q: "Hệ điều hành trên thiết bị di động không có chức năng quản lý CPU hay bộ nhớ.", answer: false, explain: "Hệ điều hành di động vẫn quản lý CPU, bộ nhớ, camera, loa và các phần cứng khác." },
      { q: "Android là hệ điều hành do Apple phát triển dành riêng cho iPhone và iPad.", answer: false, explain: "Android do Google phát triển; iOS mới là hệ điều hành của Apple." }
    ]
  },
  {
    id: "grade11lesson2",
    grade: "11",
    order: 2,
    kicker: "Bài 2 · Tin học 11",
    title: "Bài 2: Thực hành sử dụng hệ điều hành",
    subtitle: "Khối 11 · Chủ đề: Tiện ích hệ điều hành và thiết bị di động",
    summary: "Quản lý đĩa trên Windows (Check Disk, Optimize/Defragment, Disc Cleanup) và tiện ích di động (Danh bạ, Đồng hồ, Cài đặt).",
    essay: "Em hãy nêu khái niệm Tiện ích (Utility) của hệ điều hành. Kể tên 03 tiện ích có sẵn trên hệ điều hành Windows và 02 tiện ích cơ bản trên hệ điều hành di động (Android/iOS).",
    isAssessment: false,
    questions: [
      { q: "Màn hình nền cơ bản của hệ điều hành Windows gồm có các thành phần chính nào sau đây?", options: ["Cửa sổ ứng dụng, biểu tượng của các đối tượng, thanh công việc và thanh trạng thái.", "Cửa sổ ứng dụng, bảng chọn ngữ cảnh, thanh địa chỉ và vùng hiển thị dữ liệu.", "Màn hình điều khiển dòng lệnh, biểu tượng tệp tin, thanh cuộn ngang và thanh cuộn dọc.", "Thanh công việc, thanh công cụ tìm kiếm web, cửa sổ soạn thảo và menu hệ thống."], answer: 0, explain: "Màn hình nền Windows gồm biểu tượng các đối tượng, cửa sổ ứng dụng, thanh công việc và thanh trạng thái." },
      { q: "Trên đĩa cứng từ tính (HDD), dung lượng lưu trữ dữ liệu của mỗi cung (sector) là bao nhiêu?", options: ["256 byte", "512 byte", "1024 byte", "2048 byte"], answer: 1, explain: "Mỗi sector trên HDD lưu trữ 512 byte dữ liệu." },
      { q: "Trong Windows, để kiểm tra và khắc phục lỗi tệp tin hoặc lỗi ổ đĩa, người dùng chọn nút lệnh nào trong thẻ Tools của cửa sổ Properties ổ đĩa?", options: ["Optimize", "Check", "Defragment", "Disc Cleanup"], answer: 1, explain: "Nút Check dùng để kiểm tra và khắc phục lỗi đĩa; Optimize dùng để hợp mảnh." },
      { q: "Ứng dụng Đồng hồ trên thiết bị di động cung cấp bộ đếm thời gian có khả năng đo chính xác đến mức độ nào?", options: ["1/10 giây", "1% giây (1/100 giây)", "1/1000 giây", "1 giây"], answer: 1, explain: "Tiện ích Đồng hồ có thể đếm thời gian chính xác đến 1/100 giây." },
      { q: "Để xem danh sách các ứng dụng đã cài đặt và gỡ bỏ ứng dụng không cần thiết trên thiết bị di động, người dùng truy cập tiện ích nào?", options: ["Danh bạ (Contacts)", "Cài đặt (Settings)", "Đồng hồ (Clock)", "Tin nhắn (Messages)"], answer: 1, explain: "Vào Cài đặt (Settings) rồi chọn Quản lý ứng dụng để xem và gỡ ứng dụng." },
      { q: "Vì sao tiện ích hợp mảnh đĩa chỉ có ý nghĩa đối với HDD mà không cần thiết đối với SSD?", options: ["Vì SSD không bao giờ xảy ra lỗi dữ liệu.", "HDD dùng đầu từ cơ học nên hợp mảnh giúp giảm thời gian di chuyển, còn SSD không dùng đầu từ cơ học.", "Vì SSD tự động xóa tệp rác mỗi khi ghi dữ liệu mới.", "Vì HDD có tốc độ đọc/ghi nhanh hơn SSD."], answer: 1, explain: "HDD dùng đầu từ cơ học, còn SSD không có đầu từ nên không cần hợp mảnh." },
      { q: "Nguyên nhân chính dẫn đến hiện tượng tệp dữ liệu bị phân mảnh trên HDD là gì?", options: ["Do xóa các biểu tượng tắt trên màn hình nền.", "Do hệ điều hành tìm các vùng trống rải rác để ghi dữ liệu khi lưu tệp.", "Do không đặt mật khẩu bảo vệ ổ đĩa.", "Do máy tính bị ngắt nguồn đột ngột."], answer: 1, explain: "Hệ điều hành ghi tệp vào các vùng trống rải rác khiến tệp bị chia nhỏ." },
      { q: "Tệp trên HDD bị lưu rải rác khiến đầu đọc phải di chuyển liên tục. Nên dùng tiện ích nào để tối ưu tốc độ truy cập?", options: ["Kiểm tra lỗi đĩa (Check Disk)", "Hợp mảnh đĩa (Optimize/Defragment)", "Nén tệp tin (Zip)", "Bàn phím ảo (Onscreen Keyboard)"], answer: 1, explain: "Optimize/Defragment gom các liên cung của tệp lại gần nhau để tăng tốc truy cập HDD." }
    ],
    trueFalse: [
      { q: "Tiện ích Check Disk xử lý tệp mất liên kết và đánh dấu các cung bị hỏng để hệ điều hành không ghi dữ liệu vào đó.", answer: true, explain: "Check Disk xử lý dữ liệu mồ côi và đánh dấu bad sector." },
      { q: "Optimize (Defragment) sắp xếp các liên cung của một tệp nằm liền kề nhau nhằm giảm thời gian dịch chuyển đầu đọc HDD.", answer: true, explain: "Hợp mảnh làm các phần của tệp liền kề, giảm hành trình đầu đọc." },
      { q: "Nút lệnh kích hoạt Disc Cleanup được tích hợp trong thẻ Tools của cửa sổ Properties ổ đĩa.", answer: false, explain: "Disc Cleanup nằm ở thẻ General, không nằm ở thẻ Tools." },
      { q: "Tiện ích Optimize bắt buộc phải chạy định kỳ trên cả đĩa SSD để duy trì tốc độ máy tính.", answer: false, explain: "SSD không cần hợp mảnh vì không dùng đầu từ cơ học." },
      { q: "Tiện ích Danh bạ cho phép hiển thị, thêm, chia sẻ thông tin và gộp các số điện thoại thành từng nhóm.", answer: true, explain: "Danh bạ hỗ trợ hiển thị, thêm, sửa, xóa, chia sẻ và nhóm liên hệ." },
      { q: "Trong quản lý danh bạ di động, mỗi số điện thoại chỉ có thể thuộc duy nhất một nhóm.", answer: false, explain: "Một số điện thoại có thể thuộc nhiều nhóm danh bạ." },
      { q: "Ứng dụng Đồng hồ trên di động cho phép đặt lịch nhắc hẹn công việc lặp lại định kỳ.", answer: true, explain: "Đồng hồ hỗ trợ đặt lịch nhắc hẹn một lần hoặc lặp lại định kỳ." },
      { q: "Để gỡ bỏ ứng dụng không cần thiết trên điện thoại, bắt buộc phải truy cập Chợ ứng dụng.", answer: false, explain: "Có thể gỡ ứng dụng trực tiếp trong Cài đặt (Settings)." }
    ]
  },
  {
    id: "grade11lesson3",
    grade: "11",
    order: 3,
    kicker: "Bài 3 · Tin học 11",
    title: "Bài 3: Phần mềm nguồn mở và phần mềm chạy trên Internet",
    subtitle: "Khối 11 · Chủ đề: Mã nguồn, giấy phép và phần mềm trực tuyến",
    summary: "Phân biệt phần mềm thương mại, nguồn mở, giấy phép GNU GPL và lợi ích của phần mềm trực tuyến trên Internet.",
    essay: "Em hãy trình bày định nghĩa phần mềm chạy trên Internet (phần mềm trực tuyến) và nêu ít nhất 2 ví dụ về ứng dụng trực tuyến phổ biến hiện nay.",
    isAssessment: false,
    questions: [
      { q: "Chương trình được viết bằng ngôn ngữ lập trình bậc cao dưới dạng văn bản gần với ngôn ngữ tự nhiên được gọi là gì?", options: ["Mã máy", "Mã nguồn", "Mã nhị phân", "Mã dịch"], answer: 1, explain: "Văn bản chương trình viết bằng ngôn ngữ lập trình bậc cao được gọi là mã nguồn." },
      { q: "Hầu hết các phần mềm thương mại được bán dưới dạng nào để bảo vệ ý tưởng và chống sửa đổi?", options: ["Mã nguồn", "Mã máy", "Mã văn bản", "Mã mở"], answer: 1, explain: "Hầu hết phần mềm thương mại là phần mềm nguồn đóng, được chuyển giao dưới dạng mã máy." },
      { q: "Phần mềm nào là ví dụ về phần mềm thương mại?", options: ["Microsoft Word", "Linux", "GIMP", "OpenOffice"], answer: 0, explain: "Microsoft Word là ví dụ về phần mềm thương mại." },
      { q: "Loại giấy phép công cộng nào được áp dụng rộng rãi nhất đối với phần mềm nguồn mở?", options: ["GNU GPL", "Microsoft License", "Commercial License", "Copyright Law"], answer: 0, explain: "GNU GPL là giấy phép công cộng được áp dụng rộng rãi cho phần mềm nguồn mở." },
      { q: "Ưu điểm nổi bật của phần mềm chạy trên Internet là gì?", options: ["Người dùng phải tự bảo trì máy chủ", "Chỉ dùng trên một máy đã cài sẵn", "Có thể sử dụng ở bất cứ đâu có Internet với chi phí rẻ hoặc miễn phí", "Phải mua bản quyền đắt tiền trước khi truy cập"], answer: 2, explain: "Phần mềm trực tuyến có thể dùng ở bất cứ đâu, bất cứ khi nào có kết nối Internet." },
      { q: "Theo GNU GPL v3.0, phần mềm phát triển dựa trên phần mềm GPL phải tuân thủ điều kiện nào?", options: ["Chuyển thành phần mềm nguồn đóng", "Công bố mã nguồn phần sửa đổi và áp dụng GPL cho sản phẩm phái sinh", "Xóa thông báo bản quyền gốc", "Bắt buộc bảo hành cho người dùng"], answer: 1, explain: "GPL yêu cầu công bố mã nguồn phần sửa đổi và tiếp tục áp dụng GPL cho sản phẩm phái sinh." },
      { q: "Vì sao phần mềm nguồn mở không thể thay thế hoàn toàn phần mềm thương mại?", options: ["Bị pháp luật cấm sử dụng", "Luôn có chi phí rẻ hơn", "Nhu cầu riêng biệt cần phần mềm đặt hàng và phần mềm thương mại tạo nguồn thu cho tổ chức phát triển", "Không đáp ứng nhu cầu chung"], answer: 2, explain: "Nhu cầu riêng, phong phú và phức tạp thường cần phần mềm đặt hàng; phần mềm thương mại cũng tạo nguồn thu cho tổ chức phát triển." },
      { q: "Giải pháp phù hợp cho trường học cần phần mềm văn phòng tiết kiệm, hợp pháp và ổn định là gì?", options: ["Mua Microsoft Office cho mọi máy", "Dùng OpenOffice/LibreOffice hoặc Google Docs/Sheets", "Đặt hàng bộ phần mềm riêng", "Cài phần mềm crack"], answer: 1, explain: "OpenOffice, LibreOffice và Google Docs/Sheets đáp ứng nhu cầu chung với chi phí thấp hoặc miễn phí và hợp pháp." }
    ],
    trueFalse: [
      { q: "Phần mềm thương mại chủ yếu nhấn mạnh việc bán để lấy doanh thu và hầu hết được chuyển giao dưới dạng mã máy.", answer: true, explain: "Phần mềm thương mại thường được bán dưới dạng mã máy để bảo vệ ý tưởng." },
      { q: "Phần mềm tự do chỉ được cung cấp dưới dạng mã máy và bắt buộc người dùng phải trả phí.", answer: false, explain: "Phần mềm tự do có thể ở dạng mã máy hoặc mã nguồn và cho phép sử dụng tự do." },
      { q: "Giấy phép nguồn mở cung cấp quyền tự do sửa đổi và phân phối lại.", answer: true, explain: "Đây là những quyền vốn thường bị hạn chế bởi quy định bản quyền." },
      { q: "GNU GPL bắt buộc tác giả phải bảo hành và bồi thường nếu phần mềm phát sinh lỗi.", answer: false, explain: "GPL có điều khoản miễn trừ trách nhiệm bảo hành của tác giả." },
      { q: "Phần mềm rút tiền tại ATM thuộc loại phần mềm trực tuyến chạy trên Internet.", answer: false, explain: "Mạng ATM là mạng riêng của ngân hàng, không phải Internet công cộng." },
      { q: "Google Docs và Google Sheets có thể dùng qua trình duyệt mà không cần cài đặt vào máy tính.", answer: true, explain: "Đây là các ứng dụng trực tuyến sử dụng qua Internet." },
      { q: "Mọi chương trình Python nghiễm nhiên là phần mềm nguồn mở.", answer: false, explain: "Mã nguồn không đồng nghĩa với phần mềm nguồn mở; điều này phụ thuộc giấy phép." },
      { q: "Phần mềm đặt hàng được thiết kế theo yêu cầu riêng và thường có bảo hành theo hợp đồng.", answer: true, explain: "Phần mềm đặt hàng đáp ứng yêu cầu riêng và thường có cam kết bảo hành." }
    ]
  },
  {
    id: "grade11lesson4",
    grade: "11",
    order: 4,
    kicker: "Bài 4 · Tin học 11",
    title: "Bài 4: Bên trong máy tính",
    subtitle: "Khối 11 · Chủ đề: CPU, bộ nhớ và mạch logic",
    summary: "Cấu tạo CPU (ALU, CU, thanh ghi), phân biệt RAM/ROM/SSD, thông số GHz và mạch logic cộng nhị phân (AND, OR, NOT, XOR).",
    essay: "Em hãy nêu tên 4 thiết bị/linh kiện chính nằm bên trong thân máy tính và trình bày ngắn gọn chức năng của Bộ xử lý trung tâm (CPU).",
    isAssessment: false,
    questions: [
      { q: "Bộ phận nào trong CPU đảm nhận chức năng thực hiện tất cả các phép tính số học và logic?", options: ["Bộ điều khiển (CU)", "Bộ số học và logic (ALU)", "Thanh ghi (Register)", "Bộ nhớ đệm (Cache)"], answer: 1, explain: "ALU thực hiện các phép tính số học và logic." },
      { q: "Bộ nhớ nào có thể ghi và đọc dữ liệu tạm thời khi chương trình chạy nhưng mất dữ liệu khi tắt máy?", options: ["ROM", "RAM", "SSD", "Đĩa quang CD/DVD"], answer: 1, explain: "RAM là bộ nhớ khả biến, dữ liệu mất khi tắt máy." },
      { q: "Tốc độ xung nhịp của CPU thường được đo bằng đơn vị nào?", options: ["Gigabyte (GB)", "Gigahertz (GHz)", "Megabyte trên giây (MB/s)", "FLOPS"], answer: 1, explain: "GHz biểu thị số tỷ chu kỳ xung đồng hồ trong một giây." },
      { q: "Phép toán AND cho kết quả bằng 1 khi nào?", options: ["Cả x và y đều bằng 1", "Ít nhất một đại lượng bằng 1", "Cả hai bằng 0", "Hai đại lượng khác nhau"], answer: 0, explain: "AND chỉ bằng 1 khi cả hai đầu vào đều bằng 1." },
      { q: "Tất cả thiết bị số được chế tạo dựa trên nền tảng thành phần cơ bản nào?", options: ["Phần mềm ứng dụng", "Các mạch logic", "Dây cáp ngoại vi", "Cổng USB"], answer: 1, explain: "Các thiết bị số được xây dựng từ các mạch logic." },
      { q: "Phát biểu nào đúng về RAM và ROM?", options: ["RAM chỉ đọc, ROM mất dữ liệu", "RAM lưu tạm thời, ROM lưu lâu dài không mất khi tắt máy", "RAM lưu chương trình khởi động, ROM lưu dữ liệu ứng dụng", "RAM luôn nhỏ hơn và chậm hơn ROM"], answer: 1, explain: "RAM là bộ nhớ khả biến, ROM là bộ nhớ không khả biến." },
      { q: "Trong phép cộng hai bit x và y, số nhớ z và kết quả t được xác định bằng phép toán nào?", options: ["z=x∨y, t=x∧y", "z=x∧y, t=x⊕y", "z=x⊕y, t=x∧y", "z=bar{x}, t=x∨y"], answer: 1, explain: "Số nhớ z=x∧y và kết quả t=x⊕y." },
      { q: "Kết quả của 1010₂ + 0101₂ là gì?", options: ["1111₂, tương ứng 15", "1110₂, tương ứng 14", "1101₂, tương ứng 13", "10000₂, tương ứng 16"], answer: 0, explain: "1010₂ + 0101₂ = 1111₂ = 15." }
    ],
    trueFalse: [
      { q: "Tần số xung nhịp CPU càng cao và số lõi càng nhiều thì khả năng xử lý song song càng tăng.", answer: true, explain: "Xung nhịp và số lõi là các yếu tố ảnh hưởng đến hiệu năng xử lý." },
      { q: "Dung lượng RAM chỉ ảnh hưởng đến lưu trữ tệp lâu dài khi tắt máy.", answer: false, explain: "RAM là không gian làm việc của chương trình đang chạy và mất dữ liệu khi tắt máy." },
      { q: "SSD có thời gian truy cập trung bình nhanh hơn nhiều so với HDD và đĩa quang.", answer: true, explain: "SSD không có bộ phận cơ học nên truy cập nhanh hơn." },
      { q: "Giá tiền là thông số kỹ thuật chuẩn duy nhất để đánh giá chất lượng thiết bị nhớ.", answer: false, explain: "Giá tiền phụ thuộc thị trường và không phải thông số kỹ thuật." },
      { q: "XOR cho kết quả bằng 1 khi hai đại lượng đầu vào có giá trị giống nhau.", answer: false, explain: "XOR bằng 1 khi hai đầu vào khác nhau." },
      { q: "Mọi mạch logic phức tạp đều có thể xây dựng từ AND, OR và NOT.", answer: true, explain: "AND, OR và NOT là ba cổng logic cơ bản." },
      { q: "Phép cộng hai bit chỉ phát sinh số nhớ bằng 1 khi cả hai bit đều bằng 1.", answer: true, explain: "1+1=10₂ nên phát sinh số nhớ 1." },
      { q: "FLOPS là thông số phổ biến nhất để đo máy tính cá nhân dùng cho văn phòng.", answer: false, explain: "FLOPS chủ yếu dùng để đánh giá các hệ thống tính toán khoa học và siêu máy tính." }
    ]
  },
  {
    id: "grade11lesson5",
    grade: "11",
    order: 5,
    kicker: "Bài 5 · Tin học 11",
    title: "Bài 5: Kết nối máy tính với các thiết bị số",
    subtitle: "Khối 11 · Chủ đề: Thiết bị vào – ra, cổng kết nối và tham số kết nối",
    summary: "Thiết bị vào/ra, thông số màn hình & máy in (inch, Hz, dpi), chuẩn kết nối VGA, HDMI, USB và Bluetooth.",
    essay: "Em hãy nêu khái niệm tham số kết nối. Vì sao khi kết nối một thiết bị số với máy tính, người dùng cần phải thiết lập hoặc khai báo tham số kết nối?",
    isAssessment: false,
    questions: [
      { q: "Thiết bị nào sau đây là thiết bị ra của máy tính?", options: ["Màn hình", "Bàn phím", "Chuột", "Máy quét"], answer: 0, explain: "Màn hình là thiết bị ra; bàn phím, chuột và máy quét là các thiết bị vào." },
      { q: "Kích thước màn hình máy tính được đo bằng độ dài đường chéo theo đơn vị nào?", options: ["Centimet (cm)", "Pixel", "Inch", "Hertz (Hz)"], answer: 2, explain: "Kích thước màn hình được đo theo đường chéo, tính bằng inch." },
      { q: "Cổng nào truyền đồng thời âm thanh và hình ảnh chất lượng cao dưới dạng tín hiệu số?", options: ["VGA", "HDMI", "COM", "PS/2"], answer: 1, explain: "HDMI truyền tín hiệu số gồm cả âm thanh và hình ảnh." },
      { q: "Đơn vị dpi dùng để đo thông số nào của máy in?", options: ["Tốc độ in", "Khổ giấy in", "Độ phân giải", "Tần số quét"], answer: 2, explain: "Dpi là đơn vị đo độ phân giải, thể hiện số điểm trên mỗi inch." },
      { q: "Bluetooth giữa máy tính và thiết bị số thường hoạt động hiệu quả nhất trong phạm vi nào?", options: ["Khoảng cách gần dưới 10 m", "Từ 50 m đến 100 m", "Từ 100 m đến 500 m", "Không giới hạn khoảng cách"], answer: 0, explain: "Bluetooth là chuẩn kết nối không dây tầm gần, thường dưới 10 m." },
      { q: "Khác biệt chính giữa VGA và HDMI là gì?", options: ["VGA truyền tương tự, chỉ hình ảnh; HDMI truyền số, cả âm thanh và hình ảnh", "VGA truyền số cả âm thanh và hình ảnh; HDMI truyền tương tự", "VGA truyền tương tự cả âm thanh và hình ảnh; HDMI chỉ hình ảnh", "Cả hai đều truyền số nhưng VGA nhanh hơn HDMI"], answer: 0, explain: "VGA truyền hình ảnh tương tự, còn HDMI truyền số cả âm thanh và hình ảnh." },
      { q: "Khi kết nối điện thoại với máy tính qua USB để lấy ảnh, cần chọn chế độ Mass Storage hoặc Cho phép truy cập để làm gì?", options: ["Cài hệ điều hành mới", "Chỉ sạc pin nhanh", "Cho phép máy tính truy cập bộ nhớ điện thoại như thiết bị lưu trữ ngoài", "Biến điện thoại thành màn hình thứ hai"], answer: 2, explain: "Chế độ này thiết lập quyền để máy tính nhận và truy cập bộ nhớ điện thoại." },
      { q: "Loại máy in nào phù hợp nhất để in hóa đơn gồm 2 liên bằng giấy có lớp than?", options: ["Máy in phun", "Máy in kim", "Máy in laser", "Máy in nhiệt"], answer: 1, explain: "Máy in kim tạo lực cơ học lên giấy, phù hợp với hóa đơn nhiều liên." }
    ],
    trueFalse: [
      { q: "Màn hình cảm ứng và bộ nhớ ngoài kết nối qua USB đều có thể là thiết bị vừa vào vừa ra.", answer: true, explain: "Cả hai đều có khả năng trao đổi thông tin hai chiều." },
      { q: "Tần số quét đo bằng Hertz; chỉ số cao hơn thường giúp hình ảnh mượt hơn.", answer: true, explain: "Hz là số lần làm mới hình ảnh trong một giây." },
      { q: "Độ phân giải máy in được đo bằng PPM.", answer: false, explain: "PPM đo tốc độ in; độ phân giải được đo bằng dpi." },
      { q: "Có thể dùng các phím chức năng tăng giảm độ sáng màn hình trên máy tính xách tay.", answer: true, explain: "Các phím chức năng chuyên dụng có thể điều chỉnh độ sáng màn hình." },
      { q: "Bluetooth cho phép một máy tính kết nối đồng thời với 5 loa Bluetooth khác nhau trong mọi trường hợp.", answer: false, explain: "Theo nội dung bài học, kết nối Bluetooth thông thường là kết nối 1-1." },
      { q: "Khi ghép đôi Bluetooth lần đầu, hệ thống có thể yêu cầu mã xác thực.", answer: true, explain: "Mã xác thực giúp hoàn tất ghép đôi và tăng an toàn." },
      { q: "USB truyền dữ liệu tuần tự và có tính đa năng cao.", answer: true, explain: "USB là chuẩn truyền dữ liệu tuần tự đa năng." },
      { q: "Sau khi cho phép kết nối USB, có thể mở thư mục DCIM trong File Explorer để sao chép ảnh.", answer: true, explain: "Thư mục DCIM thường chứa ảnh chụp trên điện thoại." }
    ]
  },
  {
    id: "grade11lesson6",
    grade: "11",
    order: 6,
    kicker: "Bài 6 · Tin học 11",
    title: "Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet",
    subtitle: "Khối 11 · Chủ đề: Ổ đĩa trực tuyến và lưu trữ đám mây",
    summary: "Sử dụng Google Drive, các tính năng tải lên/tải xuống và phân quyền chia sẻ (Người xem, Người nhận xét, Người chỉnh sửa).",
    essay: "Em hãy nêu tên 3 tính năng cơ bản của dịch vụ lưu trữ và chia sẻ tệp tin trên Internet và kể tên 3 nhà cung cấp dịch vụ lưu trữ đám mây phổ biến.",
    isAssessment: false,
    questions: [
      { q: "Dịch vụ nào do Google cung cấp để lưu trữ và chia sẻ tệp tin trên Internet?", options: ["OneDrive", "Google Drive", "iCloud", "Dropbox"], answer: 1, explain: "Google Drive là dịch vụ lưu trữ và chia sẻ tệp tin do Google cung cấp." },
      { q: "Không gian lưu trữ trực tuyến được cấp khi đăng ký dịch vụ được gọi là gì?", options: ["Ổ đĩa trực tuyến", "Ổ đĩa quang", "Ổ cứng di động", "Thẻ nhớ ngoài"], answer: 0, explain: "Không gian lưu trữ trực tuyến được gọi là ổ đĩa trực tuyến." },
      { q: "Tính năng cơ bản nào thuộc dịch vụ lưu trữ và chia sẻ tệp tin trên Internet?", options: ["Tải tệp lên ổ đĩa trực tuyến", "Quét ảnh tự động từ giấy", "Lắp ráp linh kiện máy tính", "Sửa chữa phần cứng"], answer: 0, explain: "Tải tệp lên là một trong các tính năng cơ bản của ổ đĩa trực tuyến." },
      { q: "Quyền chia sẻ nào cho phép xem, nhận xét, chỉnh sửa, xóa, tạo mới và đổi tên tệp?", options: ["Người xem", "Người nhận xét", "Người chỉnh sửa", "Quyền giới hạn"], answer: 2, explain: "Quyền chỉnh sửa là quyền cao nhất và cho phép thực hiện mọi thao tác." },
      { q: "Nút lệnh nào trong Google Drive dùng để tải tệp lên hoặc tạo thư mục mới?", options: ["Ô tìm kiếm", "Nút + Mới", "Thùng rác", "Khu vực chi tiết"], answer: 1, explain: "Nút + Mới dùng để tạo thư mục, tệp hoặc tải dữ liệu lên." },
      { q: "Vì sao dịch vụ lưu trữ trực tuyến còn được gọi là lưu trữ đám mây?", options: ["Dữ liệu lưu trên mây thật", "Dữ liệu lưu trên Internet, được hình dung ẩn dụ là đám mây", "Chỉ hoạt động khi trời nhiều mây", "Phần cứng tự bốc hơi"], answer: 1, explain: "Đám mây là cách gọi ẩn dụ cho mạng Internet nơi dữ liệu được lưu trữ." },
      { q: "Ưu điểm của quản lý tệp văn phòng trên ổ đĩa trực tuyến là gì?", options: ["Mở và chỉnh sửa trực tiếp trên trình duyệt mà không cần tải về", "Tuyệt đối không ai được xem", "Không cần phần mềm hay trình duyệt", "Tự gửi thông tin qua bưu điện"], answer: 0, explain: "Người dùng có thể mở và chỉnh sửa trực tiếp tệp trên trình duyệt." },
      { q: "Để 4 thành viên cùng soạn thảo và chỉnh sửa một tệp, nên cấp quyền nào?", options: ["Người xem", "Người nhận xét", "Người chỉnh sửa", "Khóa tệp"], answer: 2, explain: "Quyền chỉnh sửa cho phép các thành viên cùng thay đổi nội dung tệp." }
    ],
    trueFalse: [
      { q: "Lưu trữ trực tuyến giúp truy cập dữ liệu từ nhiều thiết bị khi có Internet.", answer: true, explain: "Có thể truy cập dữ liệu linh hoạt từ nhiều thiết bị khi kết nối Internet." },
      { q: "Dữ liệu trên dịch vụ lưu trữ trực tuyến luôn an toàn tuyệt đối và không phụ thuộc nhà cung cấp.", answer: false, explain: "Tính bảo mật vẫn phụ thuộc một phần vào nhà cung cấp dịch vụ." },
      { q: "Có thể chia sẻ tệp cho nhiều người truy cập cùng lúc.", answer: true, explain: "Dịch vụ hỗ trợ chia sẻ và cộng tác với nhiều người dùng." },
      { q: "Có thể truy cập và chỉnh sửa dữ liệu bình thường khi máy tính hoàn toàn mất kết nối Internet.", answer: false, explain: "Thông thường phải có Internet mới sử dụng được ổ đĩa trực tuyến." },
      { q: "Quyền người xem chỉ cho phép đọc, không cho phép sửa hoặc xóa tệp.", answer: true, explain: "Người xem không có quyền thay đổi nội dung tệp." },
      { q: "Quyền người nhận xét cho phép xem tệp và gửi thêm ý kiến, ghi chú.", answer: true, explain: "Người nhận xét có thể xem và bổ sung nhận xét." },
      { q: "Sau khi chia sẻ, chủ sở hữu không thể thay đổi quyền hoặc hủy chia sẻ.", answer: false, explain: "Chủ sở hữu có thể thay đổi chế độ hoặc hủy chia sẻ." },
      { q: "Quyền người chỉnh sửa cho phép đổi tên, xóa hoặc tạo mới tệp trong thư mục dùng chung.", answer: true, explain: "Đây là quyền cao nhất, cho phép thực hiện các thao tác chỉnh sửa và quản lý." }
    ]
  },
  {
    id: "grade11lesson7",
    grade: "11",
    order: 7,
    kicker: "Bài 7 · Tin học 11",
    title: "Bài 7: Thực hành tìm kiếm thông tin trên Internet",
    subtitle: "Khối 11 · Chủ đề: Từ khóa, tìm kiếm bằng tiếng nói và cú pháp tìm kiếm nâng cao",
    summary: "Lựa chọn từ khóa hiệu quả, tìm kiếm bằng giọng nói, thu hẹp kết quả bằng dấu nháy kép và lọc theo filetype:pdf.",
    essay: "Em hãy nêu quy trình các bước thực hiện tìm kiếm thông tin bằng tiếng nói trên máy tính theo hướng dẫn của Bài 7.",
    isAssessment: false,
    questions: [
      { q: "Nếu kết quả tìm kiếm chưa được như ý muốn, người dùng cần làm gì tiếp theo?", options: ["Tắt trình duyệt và khởi động lại máy tính", "Quay lại bước nhập từ khóa với từ khóa khác", "Thay đổi thiết bị mạng", "Mở máy tính khác để tìm lại"], answer: 1, explain: "Cần quay lại bước nhập từ khóa với từ khóa khác để tìm kiếm hiệu quả hơn." },
      { q: "Thiết bị phần cứng nào bắt buộc khi tìm kiếm thông tin bằng tiếng nói trên máy tính?", options: ["Bàn phím cơ", "Micro kết nối với máy tính", "Màn hình cảm ứng", "Máy in màu"], answer: 1, explain: "Cần có micro để thu tiếng nói." },
      { q: "Sau khi đọc từ khóa bằng tiếng nói, cần kiểm tra điều gì trước khi xem kết quả?", options: ["Tắt biểu tượng micro", "Từ khóa tự động điền có khớp với giọng nói hay không", "Gõ lại toàn bộ từ khóa", "Đổi trình duyệt"], answer: 1, explain: "Cần kiểm tra từ khóa được tự động điền; nếu chưa đúng thì đọc lại." },
      { q: "Cụm từ nào giới hạn kết quả tìm kiếm theo tệp PDF?", options: ["filetype:pdf", "file:pdf", "format=pdf", "type_pdf"], answer: 0, explain: "filetype:pdf giới hạn kết quả theo định dạng PDF." },
      { q: "Cách thông dụng để thu hẹp phạm vi tìm kiếm và tăng độ chính xác là gì?", options: ["Đặt từ khóa trong dấu nháy kép", "Đặt trong ngoặc vuông", "Đặt trong ngoặc nhọn", "Đặt giữa hai dấu gạch ngang"], answer: 0, explain: "Dấu nháy kép yêu cầu tìm đúng cụm từ." },
      { q: "Ý nghĩa của việc đặt cụm từ khóa trong dấu nháy kép là gì?", options: ["Tìm chính xác cụm từ đó", "Dịch kết quả sang tiếng Việt", "Tự tải tệp về máy", "Đổi giao diện trang web"], answer: 0, explain: "Máy tìm kiếm ưu tiên các kết quả chứa chính xác cụm từ." },
      { q: "Câu lệnh tuyển sinh 2022 \"đại học Dược Hà Nội\" + filetype:pdf cho kết quả nào?", options: ["Tệp PDF chứa chính xác cụm từ và từ khóa tuyển sinh 2022", "Mọi trang web không phân biệt định dạng", "Tệp DOCX của mọi trường", "Hình ảnh và video"], answer: 0, explain: "Dấu nháy kép và filetype:pdf cùng giới hạn nội dung và định dạng kết quả." },
      { q: "Cú pháp tối ưu để tìm văn bản PDF về tuyển sinh 2023 của Đại học Bách khoa Hà Nội là gì?", options: ["tuyển sinh 2023 \"Đại học Bách khoa Hà Nội\" + filetype:pdf", "tuyển sinh 2023 Đại học Bách khoa Hà Nội file:pdf", "\"tuyển sinh 2023 Đại học Bách khoa Hà Nội\" type.pdf", "tuyển sinh 2023 + filetype=pdf \"Đại học Bách khoa Hà Nội\""], answer: 0, explain: "Cú pháp kết hợp từ khóa chung, cụm từ chính xác và filetype:pdf." }
    ],
    trueFalse: [
      { q: "Tìm kiếm bằng tiếng nói cần micro và máy tìm kiếm tự động điền văn bản từ giọng nói.", answer: true, explain: "Micro thu tiếng nói và máy tìm kiếm chuyển thành văn bản." },
      { q: "Có thể lọc kết quả theo hình ảnh, tin tức hoặc video trên giao diện máy tìm kiếm.", answer: true, explain: "Các tab phân loại giúp lọc dạng kết quả." },
      { q: "Cú pháp filetype:pdf dùng để tìm tệp trình chiếu PowerPoint.", answer: false, explain: "filetype:pdf dùng cho tệp PDF, không phải PowerPoint." },
      { q: "Dấu nháy kép giúp thu hẹp phạm vi và tăng độ chính xác tìm kiếm.", answer: true, explain: "Dấu nháy kép yêu cầu tìm đúng cụm từ." },
      { q: "Google, Bing và Cốc Cốc đều hỗ trợ nhập từ khóa bằng bàn phím.", answer: true, explain: "Cả ba máy tìm kiếm đều hỗ trợ tìm kiếm bằng văn bản." },
      { q: "Tất cả máy tìm kiếm hỗ trợ giọng nói tiếng Việt chính xác như nhau ở giao diện mặc định.", answer: false, explain: "Khả năng hỗ trợ tiếng Việt khác nhau giữa các máy tìm kiếm." },
      { q: "Các máy tìm kiếm phổ biến cho phép phân loại kết quả theo hình ảnh, video và tin tức.", answer: true, explain: "Đây là các dạng kết quả phổ biến trên giao diện tìm kiếm." },
      { q: "Cặp dấu nháy kép có thể dùng để thu hẹp tìm kiếm trên các máy tìm kiếm phổ biến.", answer: true, explain: "Cú pháp dấu nháy kép được hỗ trợ rộng rãi." }
    ]
  },
  {
    id: "grade11lesson8",
    grade: "11",
    order: 8,
    kicker: "Bài 8 · Tin học 11",
    title: "Bài 8: Thực hành nâng cao sử dụng thư điện tử và mạng xã hội",
    subtitle: "Khối 11 · Chủ đề: Gmail, Fanpage và an toàn thông tin trên mạng xã hội",
    summary: "Quản lý thư bằng Nhãn (Label), đánh dấu quan trọng (is:important), thiết lập Fanpage và kiểm soát quyền riêng tư trên Facebook.",
    essay: "Em hãy nêu khái niệm Fanpage trên Facebook và cho biết mục đích của việc tạo Fanpage đối với các tổ chức, doanh nghiệp hoặc tập thể lớp học.",
    isAssessment: false,
    questions: [
      { q: "Biểu tượng nào trong Gmail thể hiện một thư điện tử thuộc loại quan trọng?", options: ["Dấu sao màu vàng", "Dấu hình mũi tên màu vàng", "Dấu ghim hình chữ V", "Dấu chấm tròn màu đỏ"], answer: 1, explain: "Dấu quan trọng trong Gmail được thể hiện bằng biểu tượng mũi tên màu vàng." },
      { q: "Trong Gmail, cú pháp nào hiển thị các thư điện tử được đánh dấu quan trọng?", options: ["is:star", "is:unread", "is:important", "is:label"], answer: 2, explain: "Cú pháp is:important lọc ra các thư quan trọng." },
      { q: "Fanpage trên Facebook là gì?", options: ["Tài khoản cá nhân để nhắn tin riêng tư", "Nhóm kín dành cho gia đình", "Trang web giúp tổ chức, doanh nghiệp quảng bá hình ảnh, thương hiệu và sản phẩm", "Phần mềm lưu trữ đám mây"], answer: 2, explain: "Fanpage là trang trên Facebook phục vụ quảng bá hình ảnh, thương hiệu và sản phẩm." },
      { q: "Muốn bài viết chỉ hiển thị cho những người trong danh sách bạn bè, chọn tùy chọn nào?", options: ["Công khai", "Bạn bè", "Bạn bè cụ thể", "Chỉ mình tôi"], answer: 1, explain: "Tùy chọn Bạn bè giới hạn người xem trong danh sách bạn bè." },
      { q: "Tính năng nào kiểm soát bài viết người khác gắn thẻ trước khi xuất hiện trên trang cá nhân?", options: ["Xác thực hai yếu tố", "Xét duyệt bài viết có gắn thẻ", "Chặn tất cả tài khoản lạ", "Tắt chia sẻ vị trí"], answer: 1, explain: "Xét duyệt bài viết có gắn thẻ giúp kiểm soát nội dung trước khi hiển thị." },
      { q: "Điểm khác nhau đúng giữa Nhãn và Thư mục trong Gmail là gì?", options: ["Không thể tạo nhãn mới", "Xóa thư chỉ xóa khỏi nhãn", "Một thư có thể có nhiều nhãn, còn Gmail tạo sẵn các thư mục", "Nhãn chỉ đổi màu tiêu đề"], answer: 2, explain: "Một thư có thể đính kèm nhiều nhãn; Gmail sử dụng các thư mục có sẵn." },
      { q: "Gmail dựa vào dấu hiệu nào để tự động đánh dấu thư quan trọng?", options: ["Độ dài tiêu đề", "Người gửi, tần suất gửi, việc mở và trả lời thư, từ khóa thường đọc", "Số từ viết hoa", "Địa chỉ IP người gửi"], answer: 1, explain: "Gmail phân tích người gửi, tương tác và nội dung thư để xác định mức độ quan trọng." },
      { q: "Muốn phân loại thư theo nhiều mức độ ưu tiên mà không tạo quá nhiều nhãn, nên dùng cách nào?", options: ["Dấu sao với nhiều màu sắc", "Dấu quan trọng cho mọi thư", "Chuyển thư vào Thư nháp", "Đánh dấu mọi thư là Chưa đọc"], answer: 0, explain: "Dấu sao nhiều màu cho phép phân loại linh hoạt theo mức độ ưu tiên." }
    ],
    trueFalse: [
      { q: "Gmail cho phép tạo thêm thư mục mới ở danh sách bên trái.", answer: false, explain: "Gmail dùng Nhãn để phân loại linh hoạt thay vì cho người dùng tạo thư mục mới." },
      { q: "Xóa một thư sẽ xóa thư đó khỏi mọi nhãn đính kèm và khỏi Hộp thư đến.", answer: true, explain: "Thư bị xóa khỏi các nhãn và Hộp thư đến." },
      { q: "Cú pháp is:important lọc ra các thư được đánh dấu quan trọng.", answer: true, explain: "Đây là cú pháp tìm kiếm thư quan trọng trong Gmail." },
      { q: "Di chuyển con trỏ vào dấu quan trọng màu vàng có thể hiển thị lý do thư được đánh dấu.", answer: true, explain: "Gmail hiển thị lý do khi rê chuột vào dấu quan trọng." },
      { q: "Fanpage giúp tổ chức, doanh nghiệp hoặc tập thể lớp quảng bá hình ảnh và thông tin.", answer: true, explain: "Fanpage phục vụ quảng bá, đăng bài viết, ảnh, video và sự kiện." },
      { q: "Tùy chọn Bạn bè ngoại trừ cho phép tất cả mọi người ngoài danh sách bạn bè xem bài viết.", answer: false, explain: "Tùy chọn này cho phép bạn bè xem, trừ những người được chọn loại trừ." },
      { q: "Gắn thẻ người khác tạo liên kết tới trang cá nhân và có thể làm bài viết xuất hiện trên dòng thời gian của họ.", answer: true, explain: "Gắn thẻ liên kết tới trang cá nhân và có thể hiển thị bài viết trên dòng thời gian." },
      { q: "Xóa lịch sử xem video và lịch sử tìm kiếm trong Nhật ký hoạt động giúp ngăn quảng cáo mục tiêu dựa trên thói quen.", answer: true, explain: "Xóa lịch sử hoạt động giúp hạn chế dữ liệu được dùng để cá nhân hóa quảng cáo." }
    ]
  },
  {
    id: "grade11lesson9",
    grade: "11",
    order: 9,
    kicker: "Bài 9 · Tin học 11",
    title: "Bài 9: Giao tiếp an toàn trên Internet",
    subtitle: "Khối 11 · Chủ đề: Nhận diện lừa đảo và ứng xử an toàn trên mạng xã hội",
    summary: "Ba nguyên tắc phòng tránh lừa đảo trực tuyến và 4 quy tắc ứng xử chung theo Bộ quy tắc ứng xử trên mạng xã hội.",
    essay: "Em hãy nêu tên 4 quy tắc ứng xử chung trong môi trường số theo Bộ quy tắc ứng xử trên mạng xã hội.",
    isAssessment: false,
    questions: [
      { q: "Ba nguyên tắc định hướng chung giúp nhận biết và phòng tránh lừa đảo trên không gian số là gì?", options: ["Hãy chậm lại!; Kiểm tra ngay!; Dừng lại, không gửi!", "Cảnh giác ngay!; Khóa tài khoản!; Báo công an!", "Suy nghĩ kỹ!; Đổi mật khẩu!; Xóa tin nhắn!", "Không phung phí!; Đổi thiết bị!; Tắt mạng!"], answer: 0, explain: "Ba nguyên tắc là Hãy chậm lại!, Kiểm tra ngay! và Dừng lại, không gửi!." },
      { q: "Kẻ lừa đảo thường tạo ra tâm lý nào để vượt qua khả năng nhận định sáng suốt của nạn nhân?", options: ["Cảm giác cấp bách, vội vã", "Sự kiên nhẫn, thoải mái", "Sự thờ ơ, không quan tâm", "Sự hoài nghi kéo dài"], answer: 0, explain: "Kẻ lừa đảo thường tạo cảm giác cấp bách để nạn nhân hành động thiếu sáng suốt." },
      { q: "Bộ quy tắc ứng xử trên mạng xã hội quy định bốn quy tắc ứng xử chung nào?", options: ["Tôn trọng, tuân thủ pháp luật; Lành mạnh; An toàn, bảo mật thông tin; Trách nhiệm", "Tự do ngôn luận; Lành mạnh; Bảo mật tuyệt đối; Tự chịu trách nhiệm", "Tôn trọng pháp luật; Trung thực; An toàn thông tin; Tích cực tương tác", "Tuân thủ quy định; Văn minh; Bảo vệ tài khoản; Tuyên truyền rộng rãi"], answer: 0, explain: "Bốn quy tắc gồm Tôn trọng, tuân thủ pháp luật; Lành mạnh; An toàn, bảo mật thông tin; Trách nhiệm." },
      { q: "Việc nào nên làm khi tham gia mạng xã hội?", options: ["Chia sẻ thông tin chính thống, thông tin tích cực", "Chia sẻ mọi nguồn tin mà không kiểm chứng", "Công khai tất cả thông tin cá nhân và tài khoản ngân hàng", "Cho mượn giấy tờ cá nhân và thẻ ngân hàng"], answer: 0, explain: "Nên chia sẻ thông tin chính thống và tích cực." },
      { q: "Hành vi nào không nên làm khi tham gia mạng xã hội?", options: ["Tung tin giả, sai sự thật hoặc xúc phạm cá nhân, tổ chức", "Tuyên truyền và hướng dẫn sử dụng mạng an toàn", "Quảng bá hình ảnh tốt đẹp của con người Việt Nam", "Tìm hiểu điều khoản dịch vụ trước khi đăng ký tài khoản"], answer: 0, explain: "Tung tin giả hoặc xúc phạm người khác là hành vi không nên làm." },
      { q: "Vì sao thông tin đã đăng lên mạng xã hội không thể luôn thu hồi hoàn toàn?", options: ["Dữ liệu có thể đã được người khác lưu trữ, tải về hoặc lan truyền", "Nhà cung cấp không có tính năng gỡ bài", "Pháp luật cấm gỡ thông tin", "Thiết bị tự động khóa chỉnh sửa"], answer: 0, explain: "Dữ liệu đã phát tán có thể được lưu trữ, tải về và chia sẻ lại." },
      { q: "Khi người tự xưng là cán bộ nhà nước yêu cầu chuyển tiền gấp, cách kiểm tra đúng là gì?", options: ["Tự tra cứu số điện thoại hoặc website chính thức để xác minh", "Gọi lại số người gọi cung cấp", "Nhấp vào liên kết người gọi gửi", "Chuyển tiền nhỏ để kiểm tra"], answer: 0, explain: "Cần tự tìm thông tin chính thức, không dùng thông tin do người gọi đáng ngờ cung cấp." },
      { q: "Bạn nhận tin nhắn khẩn cấp xin tiền từ tài khoản của bạn thân. Cách xử lý an toàn nhất là gì?", options: ["Tạm dừng và gọi điện hoặc gặp trực tiếp để xác minh", "Chuyển tiền ngay vì là bạn thân", "Chỉ hỏi lại trên Facebook", "Chuyển trước một phần rồi kiểm tra sau"], answer: 0, explain: "Hãy chậm lại và xác minh qua kênh liên lạc trực tiếp trước khi chuyển tiền." }
    ],
    trueFalse: [
      { q: "Thông báo trúng thưởng nhưng yêu cầu nộp phí trước là một hình thức lừa đảo phổ biến.", answer: true, explain: "Lừa đảo trúng thưởng thường yêu cầu nạn nhân nộp phí trước." },
      { q: "Trong mọi vụ lừa đảo, kẻ xấu luôn dùng số điện thoại chính thức của cơ quan nhà nước.", answer: false, explain: "Kẻ lừa đảo thường dùng số rác hoặc thông tin không rõ nguồn gốc." },
      { q: "Khi bị lừa đảo hỗ trợ kỹ thuật, cập nhật phần mềm bảo mật và quét virus là việc nên làm đầu tiên.", answer: true, explain: "Đây là bước xử lý được khuyến nghị trong bài học." },
      { q: "Để xác minh cuộc gọi giả danh công an, nên dùng số liên lạc do người gọi cung cấp.", answer: false, explain: "Cần tự tra cứu thông tin liên hệ chính thức." },
      { q: "Không chia sẻ tin đồn thất thiệt là tôn trọng pháp luật và quy tắc lành mạnh.", answer: true, explain: "Không phát tán tin giả thể hiện trách nhiệm và ứng xử lành mạnh." },
      { q: "Có thể dùng từ ngữ thù hận, lăng mạ người đăng tin để bảo vệ bạn mình.", answer: false, explain: "Lăng mạ là hành vi không nên làm trên mạng xã hội." },
      { q: "Nhắc nhở văn minh và báo cáo nội dung xấu cho quản trị viên là cách ứng xử phù hợp.", answer: true, explain: "Đây là cách xử lý có trách nhiệm và lành mạnh." },
      { q: "Mạng xã hội là môi trường ảo nên người dùng có thể phát ngôn mà không chịu trách nhiệm pháp lý.", answer: false, explain: "Người dùng vẫn chịu trách nhiệm về hành vi trên mạng xã hội." }
    ]
  },
  {
    id: "grade11lesson10",
    grade: "11",
    order: 10,
    kicker: "Bài 10 · Tin học 11",
    title: "Bài 10: Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí",
    subtitle: "Khối 11 · Chủ đề: Cập nhật dữ liệu, truy xuất dữ liệu và khai thác thông tin",
    summary: "Phân biệt cập nhật dữ liệu, truy xuất dữ liệu, khai thác thông tin và thu thập dữ liệu tự động trong quản lí.",
    essay: "Em hãy nêu khái niệm Cập nhật dữ liệu, kể tên các công việc cụ thể và cho một ví dụ trong bài toán quản lí điểm học sinh.",
    isAssessment: false,
    questions: [
      { q: "Mục đích chính của hoạt động quản lí trong các tổ chức, cơ quan là gì?", options: ["Xử lý thông tin để đưa ra các quyết định.", "Tự động hóa hoàn toàn tất cả các công việc thủ công.", "Xóa bỏ tất cả các tệp hồ sơ lưu trữ trên giấy.", "Thay thế con người trong các hoạt động kinh doanh."], answer: 0, explain: "Mục đích chính của quản lí là xử lý thông tin để đưa ra các quyết định." },
      { q: "Công việc cập nhật dữ liệu bao gồm những thao tác cơ bản nào?", options: ["Thêm dữ liệu mới, chỉnh sửa dữ liệu và xóa dữ liệu đã có.", "Tìm kiếm dữ liệu, sắp xếp dữ liệu và lọc dữ liệu theo tiêu chí.", "Phân tích dữ liệu, thống kê dữ liệu và vẽ biểu đồ tổng hợp.", "Quét mã vạch sản phẩm, đọc chỉ số điện thoại tử và ghi nhận dữ liệu."], answer: 0, explain: "Cập nhật dữ liệu gồm thêm, chỉnh sửa và xóa dữ liệu đã có." },
      { q: "Thao tác nào sau đây thuộc về công việc truy xuất dữ liệu?", options: ["Chỉnh sửa tên một học sinh bị ghi sai trong danh sách lớp.", "Lập danh sách học sinh có điểm học kỳ từ cao xuống thấp.", "Tính tỉ lệ phần trăm học sinh đạt loại Khá và Giỏi môn Toán.", "Thêm một học sinh mới chuyển đến vào sổ điểm của lớp."], answer: 1, explain: "Tìm kiếm, sắp xếp hoặc lọc dữ liệu là truy xuất dữ liệu." },
      { q: "Quá trình phân tích, thống kê, tính toán từ dữ liệu đã lưu trữ để rút ra thông tin có ý nghĩa phục vụ quản lí được gọi là gì?", options: ["Cập nhật dữ liệu.", "Thu thập dữ liệu.", "Khai thác thông tin.", "Truy xuất dữ liệu."], answer: 2, explain: "Phân tích, thống kê và tính toán để có thông tin cần thiết là khai thác thông tin." },
      { q: "Thiết bị nào thường được áp dụng để thu thập dữ liệu tự động tại các quầy thanh toán trong siêu thị?", options: ["Công tơ điện tử.", "Đầu đọc mã vạch.", "Bàn phím máy tính.", "Máy in hóa đơn."], answer: 1, explain: "Đầu đọc mã vạch thu thập dữ liệu sản phẩm tự động tại quầy thanh toán." },
      { q: "Vì sao dữ liệu trong các bài toán quản lí cần được cập nhật thường xuyên, kịp thời và chính xác?", options: ["Để tiết kiệm tối đa dung lượng bộ nhớ.", "Để đảm bảo thông tin khai thác được đầy đủ, chính xác và hỗ trợ ra quyết định hiệu quả.", "Để loại bỏ nhu cầu dùng thiết bị thu thập dữ liệu tự động.", "Để giảm số lượng nhân viên quản lí."], answer: 1, explain: "Dữ liệu chính xác giúp khai thác thông tin đầy đủ và hỗ trợ quyết định hiệu quả." },
      { q: "Lợi ích lớn nhất của việc thu thập dữ liệu tự động trong hoạt động quản lí là gì?", options: ["Thay thế hoàn toàn con người trong quyết định.", "Giảm công sức thu thập thủ công và cung cấp dữ liệu lớn, liên tục.", "Không cần truy xuất hay lưu trữ dữ liệu.", "Dữ liệu không bao giờ cần chỉnh sửa hoặc xóa."], answer: 1, explain: "Thu thập tự động giảm công sức và cung cấp khối lượng dữ liệu lớn, liên tục." },
      { q: "Tại trạm bán xăng dầu, dữ liệu về lượng xăng bán ra được thu thập tự động bằng cách nào?", options: ["Nhân viên ghi chép vào sổ tay.", "Khách hàng tự nhập số lượng.", "Thiết bị đo lượng điện tử ở cột bơm ghi nhận và truyền về máy tính.", "Quản lí ước tính theo số xe."], answer: 2, explain: "Thiết bị đo lượng điện tử ở cột bơm ghi nhận và truyền dữ liệu về máy tính." }
    ],
    trueFalse: [
      { q: "Giáo viên chỉnh sửa điểm bị nhập nhầm là thao tác cập nhật dữ liệu.", answer: true, explain: "Chỉnh sửa dữ liệu là một thao tác cập nhật." },
      { q: "Lọc danh sách học sinh có điểm trung bình từ 8.0 trở lên là khai thác thông tin.", answer: false, explain: "Lọc dữ liệu theo tiêu chí là truy xuất dữ liệu." },
      { q: "Vẽ biểu đồ thể hiện tỉ lệ các loại học lực là khai thác thông tin.", answer: true, explain: "Tính toán, thống kê và biểu diễn kết quả là khai thác thông tin." },
      { q: "Xóa học sinh đã chuyển trường khỏi sổ điểm là truy xuất dữ liệu.", answer: false, explain: "Xóa dữ liệu là thao tác cập nhật dữ liệu." },
      { q: "Máy quét mã vạch giúp thu thập dữ liệu tự động và giảm nhập liệu thủ công.", answer: true, explain: "Đầu đọc mã vạch tự động ghi nhận thông tin sản phẩm." },
      { q: "Dữ liệu bán hàng có thể hỗ trợ lập báo cáo doanh thu và thống kê tồn kho.", answer: true, explain: "Dữ liệu được khai thác để tạo báo cáo và thống kê quản lí." },
      { q: "Mã vạch chỉ chứa tên sản phẩm và không thể liên kết với đơn giá hay tồn kho.", answer: false, explain: "Mã vạch là mã định danh để liên kết với cơ sở dữ liệu sản phẩm." },
      { q: "Thu thập dữ liệu tự động giúp phát hiện hàng sắp hết để quyết định nhập thêm.", answer: true, explain: "Thông tin tồn kho giúp quản lí ra quyết định kịp thời." }
    ]
  },
  {
    id: "grade11lesson11",
    grade: "11",
    order: 11,
    kicker: "Bài 11 · Tin học 11",
    title: "Bài 11: Cơ sở dữ liệu",
    subtitle: "Khối 11 · Chủ đề: Khái niệm, thuộc tính và tổ chức dữ liệu",
    summary: "Khái niệm CSDL và 6 thuộc tính cơ bản: cấu trúc, không dư thừa, độc lập, toàn vẹn, nhất quán, bảo mật và an toàn.",
    essay: "Em hãy trình bày khái niệm Cơ sở dữ liệu (CSDL) và kể tên 6 thuộc tính cơ bản của CSDL theo SGK Tin học 11.",
    isAssessment: false,
    questions: [
      { q: "Cơ sở dữ liệu (CSDL) là gì?", options: ["Tập hợp các dữ liệu có liên quan với nhau, được lưu trữ một cách có tổ chức trên hệ thống máy tính.", "Tập hợp các tệp văn bản độc lập được lưu trữ ngẫu nhiên trên hệ thống máy tính.", "Phần mềm ứng dụng dùng để khai thác và xử lý thông tin trên máy tính.", "Hệ thống máy tính được kết nối mạng để chia sẻ các tệp dữ liệu."], answer: 0, explain: "Theo SGK, CSDL là tập hợp các dữ liệu có liên quan với nhau, được lưu trữ một cách có tổ chức trên hệ thống máy tính." },
      { q: "Dữ liệu trong cơ sở dữ liệu được lưu trữ theo một cấu trúc xác định (dạng bảng gồm các hàng và các cột) thể hiện thuộc tính nào sau đây?", options: ["Tính toàn vẹn.", "Tính độc lập dữ liệu.", "Tính cấu trúc.", "Tính nhất quán."], answer: 2, explain: "Tính cấu trúc thể hiện dữ liệu được lưu trữ theo cấu trúc xác định, dạng bảng gồm các hàng và các cột." },
      { q: "Thuộc tính đòi hỏi các giá trị dữ liệu lưu trữ phải thỏa mãn những ràng buộc cụ thể tùy thuộc vào thực tế mà nó phản ánh là thuộc tính nào của cơ sở dữ liệu?", options: ["Tính không dư thừa.", "Tính toàn vẹn.", "Tính bảo mật.", "Tính độc lập."], answer: 1, explain: "Tính toàn vẹn đòi hỏi các giá trị dữ liệu lưu trữ phải thỏa mãn những ràng buộc cụ thể tùy thuộc vào thực tế mà nó phản ánh." },
      { q: "Thuộc tính nào của cơ sở dữ liệu đảm bảo dữ liệu trong các CSDL phải đúng đắn, không xảy ra mâu thuẫn hay lệch dữ liệu sau các thao tác cập nhật?", options: ["Tính nhất quán.", "Tính cấu trúc.", "Tính không dư thừa.", "Tính độc lập dữ liệu."], answer: 0, explain: "Tính nhất quán đảm bảo dữ liệu đúng đắn, không xảy ra mâu thuẫn hay lệch dữ liệu sau cập nhật." },
      { q: "Một cơ sở dữ liệu cơ bản cần đảm bảo bao nhiêu thuộc tính cốt lõi?", options: ["4 thuộc tính.", "5 thuộc tính.", "6 thuộc tính.", "7 thuộc tính."], answer: 2, explain: "CSDL có 6 thuộc tính cơ bản: tính cấu trúc, tính không dư thừa, tính độc lập, tính toàn vẹn, tính nhất quán, tính bảo mật và an toàn." },
      { q: "Khi lưu trữ bảng điểm môn học trên máy tính, tại sao không cần lưu trữ cột điểm trung bình môn học?", options: ["Vì cột điểm trung bình không thể thực hiện được thao tác nhập dữ liệu.", "Vì điểm trung bình là kết quả tính toán từ các dữ liệu điểm đã có, lưu trữ thêm sẽ gây dư thừa dữ liệu.", "Vì việc lưu trữ cột điểm trung bình làm vi phạm thuộc tính tính độc lập dữ liệu.", "Vì phần mềm quản lý điểm không cho phép hiển thị các số thập phân."], answer: 1, explain: "Điểm trung bình là kết quả tính toán từ dữ liệu điểm đã có, nên lưu thêm sẽ gây dư thừa dữ liệu." },
      { q: "Việc tổ chức dữ liệu độc lập với phần mềm ứng dụng nhằm mục đích chính nào sau đây?", options: ["Giúp phần mềm tự động sửa đổi dữ liệu khi người dùng nhập sai thông tin.", "Giúp khi thay đổi cách thức lưu trữ dữ liệu không bắt buộc phải sửa đổi các môđun phần mềm ứng dụng.", "Giúp tăng dung lượng bộ nhớ máy tính khi lưu trữ các tệp văn bản.", "Giúp ngăn chặn tất cả người dùng xem nội dung tệp dữ liệu."], answer: 1, explain: "Tổ chức dữ liệu độc lập giúp thay đổi cách lưu trữ mà không bắt buộc phải sửa đổi các môđun phần mềm ứng dụng." },
      { q: "Trong CSDL bảng điểm của nhà trường, học sinh Nguyễn Kỳ Duyên có điểm cuối kỳ môn Toán là 9 ở bảng điểm môn Toán, nhưng ở bảng điểm lớp học lại bị ghi thành 8. Sự cố này là biểu hiện vi phạm thuộc tính nào của cơ sở dữ liệu?", options: ["Tính toàn vẹn.", "Tính cấu trúc.", "Tính nhất quán.", "Tính bảo mật."], answer: 2, explain: "Cùng một dữ liệu có hai giá trị mâu thuẫn nhau ở các bảng khác nhau, nên vi phạm tính nhất quán." }
    ],
    trueFalse: [
      { q: "Việc lưu trữ dữ liệu phục vụ các bài toán quản lý chỉ đơn thuần là chuyển toàn bộ các ghi chép trên giấy thành các tệp văn bản (.txt) trên máy tính.", answer: false, explain: "Lưu trữ dữ liệu phải được tổ chức khoa học, không chỉ chuyển ghi chép giấy thành tệp văn bản." },
      { q: "Lưu trữ lặp lại cùng một dữ liệu trên nhiều tệp khác nhau có thể dẫn đến hiện tượng không nhất quán dữ liệu khi cập nhật.", answer: true, explain: "Dữ liệu lặp lại có thể gây dư thừa và dẫn đến mâu thuẫn, không nhất quán khi cập nhật." },
      { q: "Khi phần mềm phụ thuộc vào dữ liệu, nếu thay đổi ký tự ngăn cách trong tệp văn bản từ dấu phẩy (,) sang dấu chấm phẩy (;) thì phần mềm vẫn tự đọc đúng mà không cần sửa mã lệnh.", answer: false, explain: "Thay đổi ký tự ngăn cách có thể khiến phần mềm không đọc đúng và phải sửa lại mã lệnh." },
      { q: "Dữ liệu cần được tổ chức lưu trữ độc lập với phần mềm để dễ dàng chia sẻ, dễ bảo trì và hạn chế tối đa việc lặp lại gây dư thừa dữ liệu.", answer: true, explain: "Tổ chức dữ liệu độc lập hỗ trợ chia sẻ, bảo trì và hạn chế dữ liệu dư thừa." },
      { q: "Các trường thông tin cần quản lý đối với mỗi cuốn sách có thể bao gồm: Mã sách, Tên sách, Tên tác giả, Nhà xuất bản, Năm xuất bản.", answer: true, explain: "Đây là các trường thông tin cơ bản phù hợp để quản lý sách trong thư viện." },
      { q: "Cột ‘Số ngày quá hạn mượn sách’ bắt buộc phải được lưu cố định thành một trường dữ liệu trong CSDL để đảm bảo không dư thừa dữ liệu.", answer: false, explain: "Số ngày quá hạn có thể tính từ ngày mượn và ngày trả hoặc ngày hiện tại, không cần lưu cố định." },
      { q: "Quy định ‘Mỗi độc giả chỉ được mượn tối đa 6 cuốn sách trong một lần mượn’ là một dạng ràng buộc dữ liệu thể hiện Tính toàn vẹn của CSDL.", answer: true, explain: "Giới hạn số sách được mượn là ràng buộc thực tế nhằm đảm bảo tính toàn vẹn." },
      { q: "Việc phân quyền chỉ cho phép thủ thư cập nhật, sửa đổi danh mục sách, còn học sinh chỉ được xem thông tin sách là thể hiện của Tính bảo mật và an toàn dữ liệu.", answer: true, explain: "Phân quyền truy cập giúp bảo vệ dữ liệu khỏi sửa đổi trái phép, thể hiện tính bảo mật và an toàn." }
    ]
  },
  {
    id: "grade11lesson12",
    grade: "11",
    order: 12,
    kicker: "Bài 12 · Tin học 11",
    title: "Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu",
    subtitle: "Khối 11 · Chủ đề: Hệ QTCSDL, hệ CSDL tập trung và phân tán",
    summary: "Chức năng hệ QTCSDL, API, 3 thành phần hệ CSDL, mô hình CSDL tập trung và phân tán (cục bộ/toàn cục).",
    essay: "Câu 1 (Nhận biết): Em hãy nêu định nghĩa Hệ cơ sở dữ liệu và liệt kê 3 thành phần cấu thành nên một Hệ cơ sở dữ liệu hoàn chỉnh.\n\nCâu 2 (Thông hiểu): Em hãy phân biệt sự khác nhau giữa Ứng dụng cục bộ và Ứng dụng toàn cục trong một Hệ cơ sở dữ liệu phân tán.\n\nCâu 3 (Vận dụng): Một công ty siêu thị có nhiều chi nhánh tại các quận/huyện trong thành phố. Dựa trên ưu điểm của CSDL phân tán, em hãy giải thích 2 lý do vì sao lựa chọn mô hình CSDL phân tán phù hợp và có lợi cho công ty.",
    isAssessment: false,
    questions: [
      { q: "Phần mềm cung cấp phương thức để lưu trữ, cập nhật và truy xuất dữ liệu của cơ sở dữ liệu, bảo mật và an toàn cơ sở dữ liệu được gọi là", options: ["Cơ sở dữ liệu", "Hệ quản trị cơ sở dữ liệu", "Phần mềm ứng dụng cơ sở dữ liệu", "Hệ thống mạng máy tính"], answer: 1, explain: "Hệ quản trị cơ sở dữ liệu cung cấp các phương thức lưu trữ, cập nhật, truy xuất, bảo mật và an toàn cơ sở dữ liệu." },
      { q: "Thao tác nào sau đây thuộc nhóm chức năng định nghĩa dữ liệu của hệ quản trị cơ sở dữ liệu?", options: ["Tìm kiếm và lọc dữ liệu", "Khai báo cơ sở dữ liệu và cài đặt các ràng buộc toàn vẹn dữ liệu", "Sao lưu dự phòng và khôi phục dữ liệu", "Nhập dữ liệu mới vào bảng"], answer: 1, explain: "Khai báo CSDL và cài đặt ràng buộc toàn vẹn thuộc nhóm chức năng định nghĩa dữ liệu." },
      { q: "Phần mềm được xây dựng tương tác với hệ quản trị cơ sở dữ liệu nhằm hỗ trợ người dùng khai thác thông tin từ cơ sở dữ liệu theo các yêu cầu xác định được gọi là", options: ["Giao diện lập trình ứng dụng", "Phần mềm ứng dụng cơ sở dữ liệu", "Ràng buộc toàn vẹn dữ liệu", "Hệ quản trị cơ sở dữ liệu"], answer: 1, explain: "Đó là phần mềm ứng dụng cơ sở dữ liệu." },
      { q: "Một hệ thống gồm ba thành phần: Cơ sở dữ liệu, Hệ quản trị cơ sở dữ liệu và các Phần mềm ứng dụng cơ sở dữ liệu được gọi là", options: ["Cơ sở dữ liệu tập trung", "Giao diện lập trình ứng dụng", "Hệ cơ sở dữ liệu", "Cơ sở dữ liệu phân tán"], answer: 2, explain: "Hệ cơ sở dữ liệu gồm CSDL, hệ QTCSDL và phần mềm ứng dụng CSDL." },
      { q: "Hệ cơ sở dữ liệu mà cơ sở dữ liệu được lưu trữ tập trung trên một máy tính được gọi là", options: ["Hệ cơ sở dữ liệu phân tán", "Hệ cơ sở dữ liệu tập trung", "Hệ cơ sở dữ liệu toàn cục", "Cơ sở dữ liệu cục bộ"], answer: 1, explain: "CSDL lưu trữ tập trung trên một máy tính là hệ CSDL tập trung." },
      { q: "Phát biểu nào sau đây phân biệt chính xác nhất giữa Hệ quản trị cơ sở dữ liệu và Hệ cơ sở dữ liệu?", options: ["Hệ quản trị cơ sở dữ liệu bao hàm cả cơ sở dữ liệu và các phần mềm ứng dụng, còn Hệ cơ sở dữ liệu chỉ là một phần mềm hỗ trợ.", "Hệ quản trị cơ sở dữ liệu là phần mềm chuyên dụng hỗ trợ quản trị dữ liệu, còn Hệ cơ sở dữ liệu là một hệ thống gồm ba thành phần: CSDL, Hệ QTCSDL và phần mềm ứng dụng CSDL.", "Hệ quản trị cơ sở dữ liệu chỉ hoạt động trên một máy tính đơn lẻ, còn Hệ cơ sở dữ liệu bắt buộc phải hoạt động trên mạng máy tính.", "Hệ quản trị cơ sở dữ liệu do người dùng cuối tự viết, còn Hệ cơ sở dữ liệu do nhà sản xuất phần mềm cung cấp sẵn."], answer: 1, explain: "Hệ QTCSDL là phần mềm chuyên dụng; hệ CSDL gồm CSDL, hệ QTCSDL và phần mềm ứng dụng CSDL." },
      { q: "So với hệ cơ sở dữ liệu tập trung, một trong những ưu điểm nổi bật của hệ cơ sở dữ liệu phân tán là", options: ["Kiến trúc đơn giản, chi phí thiết kế và triển khai thấp.", "Dễ dàng đảm bảo tính nhất quán và bảo mật dữ liệu tuyệt đối.", "Tính sẵn sàng cao, độ tin cậy được nâng cao và dễ dàng mở rộng bằng cách bổ sung thêm trạm dữ liệu.", "Không yêu cầu sử dụng mạng máy tính để kết nối các máy trạm."], answer: 2, explain: "CSDL phân tán có tính sẵn sàng cao, độ tin cậy được nâng cao và dễ mở rộng." },
      { q: "Trong hệ thống quản lý thư viện trường học, quy định Ngày kết thúc của thẻ phải sau Ngày bắt đầu cấp thẻ thuộc chức năng nào?", options: ["Cập nhật dữ liệu trong nhóm thao tác dữ liệu.", "Phân quyền truy cập trong nhóm bảo mật CSDL.", "Cài đặt các ràng buộc toàn vẹn dữ liệu trong nhóm định nghĩa dữ liệu.", "Cung cấp thư viện hàm trong nhóm giao diện lập trình ứng dụng."], answer: 2, explain: "Thiết lập điều kiện này là cài đặt ràng buộc toàn vẹn dữ liệu trong nhóm định nghĩa dữ liệu." }
    ],
    trueFalse: [
      { q: "Hệ quản trị cơ sở dữ liệu cung cấp phương thức để lưu trữ, cập nhật và truy xuất dữ liệu của cơ sở dữ liệu.", answer: true, explain: "Đúng: Đây là chức năng cơ bản của hệ quản trị cơ sở dữ liệu." },
      { q: "Nhóm chức năng cập nhật dữ liệu bao gồm các thao tác thêm, xóa và sửa dữ liệu trong cơ sở dữ liệu.", answer: true, explain: "Đúng: Cập nhật dữ liệu gồm thêm, xóa và sửa dữ liệu." },
      { q: "Giao diện lập trình ứng dụng (API) là phần mềm giao diện trực quan dành cho người dùng cuối nhập dữ liệu trực tiếp.", answer: false, explain: "Sai: API là giao diện lập trình, cung cấp thư viện hàm cho nhà phát triển kết nối ứng dụng với CSDL." },
      { q: "Một hệ quản trị cơ sở dữ liệu chỉ có thể quản trị duy nhất một cơ sở dữ liệu trong suốt quá trình hoạt động.", answer: false, explain: "Sai: Một hệ QTCSDL có thể quản trị nhiều cơ sở dữ liệu khác nhau." },
      { q: "Hệ cơ sở dữ liệu phân tán cho phép người dùng truy cập dữ liệu được lưu trữ ở nhiều máy tính khác nhau trên mạng máy tính.", answer: true, explain: "Đúng: Dữ liệu của hệ CSDL phân tán được lưu trữ tại nhiều trạm trên mạng." },
      { q: "Ứng dụng toàn cục trong hệ cơ sở dữ liệu phân tán là ứng dụng chạy tại một trạm và chỉ sử dụng dữ liệu cục bộ của duy nhất trạm đó.", answer: false, explain: "Sai: Đây là ứng dụng cục bộ; ứng dụng toàn cục sử dụng dữ liệu của ít nhất hai trạm." },
      { q: "Mô hình máy chủ tệp (File Server), trong đó toàn bộ CSDL đặt tại máy chủ tập trung và truyền qua mạng về RAM máy trạm để xử lý, là một hệ cơ sở dữ liệu phân tán.", answer: false, explain: "Sai: Đây là CSDL tập trung xử lý phân tán, không phải CSDL phân tán." },
      { q: "Một trong những nhược điểm của hệ cơ sở dữ liệu phân tán là việc đảm bảo tính nhất quán của dữ liệu khó khăn hơn so với hệ cơ sở dữ liệu tập trung.", answer: true, explain: "Đúng: Đảm bảo tính nhất quán trong CSDL phân tán khó hơn hệ tập trung." }
    ]
  },
  {
    id: "grade11lesson13",
    grade: "11",
    order: 13,
    kicker: "Bài 13 · Tin học 11",
    title: "Bài 13: Cơ sở dữ liệu quan hệ",
    subtitle: "Khối 11 · Chủ đề: Mô hình quan hệ, khóa chính, khóa ngoài và thiết kế CSDL",
    summary: "Bảng, bản ghi, trường, khóa chính (Primary Key), khóa ngoài (Foreign Key) và liên kết bảng hạn chế dư thừa.",
    essay: "Câu 1 (Nhận biết): Trình bày khái niệm mô hình CSDL quan hệ và phân biệt bản ghi (record) với trường (field) trong một bảng dữ liệu quan hệ.\n\nCâu 2 (Thông hiểu): Giải thích vì sao không gộp tất cả thông tin vào một bảng duy nhất mà tách thành nhiều bảng liên kết qua khóa ngoài. Nêu mục đích của việc quy định kiểu dữ liệu cho từng trường.\n\nCâu 3 (Vận dụng): Với bài toán quản lý kỳ thi tốt nghiệp THPT gồm học sinh (SBD, họ tên, phòng thi), môn thi (mã môn, tên môn) và điểm thi, hãy đề xuất 3 bảng DSHS, DSMT, Diem; xác định khóa chính và khóa ngoài.",
    isAssessment: false,
    questions: [
      { q: "Mô hình cơ sở dữ liệu quan hệ do Edgar Frank Codd đề xuất tổ chức và lưu trữ dữ liệu dưới dạng nào sau đây?", options: ["Các tệp tin văn bản riêng lẻ không có mối liên kết.", "Các sơ đồ phân cấp dạng cây phụ thuộc lẫn nhau.", "Các bảng dữ liệu có quan hệ với nhau.", "Các tập hợp dữ liệu ngẫu nhiên không có cấu trúc."], answer: 2, explain: "CSDL quan hệ lưu trữ dữ liệu dưới dạng các bảng có quan hệ với nhau." },
      { q: "Trong cấu trúc của một bảng thuộc CSDL quan hệ, mỗi hàng đại diện cho khái niệm nào?", options: ["Một thuộc tính của đối tượng được quản lý.", "Một bản ghi (record) chứa thông tin của một đối tượng cụ thể.", "Một khóa ngoài liên kết giữa hai bảng.", "Một kiểu dữ liệu của trường."], answer: 1, explain: "Mỗi hàng là một bản ghi, chứa thông tin về một đối tượng cụ thể." },
      { q: "Trong CSDL quan hệ, mỗi cột của bảng được gọi là gì và thể hiện nội dung gì?", options: ["Bản ghi, thể hiện một đối tượng cụ thể.", "Khóa chính, dùng để phân biệt các dòng.", "Trường (field), thể hiện thuộc tính của đối tượng được quản lý.", "Khóa ngoài, dùng để nối hai bảng."], answer: 2, explain: "Mỗi cột là một trường, thể hiện một thuộc tính của đối tượng." },
      { q: "Khóa chính của một bảng trong CSDL quan hệ là gì?", options: ["Một trường bất kỳ chứa dữ liệu dạng xâu ký tự.", "Một khóa được chọn trong số các khóa của bảng, dùng để xác định duy nhất một bản ghi.", "Trường được dùng để liên kết với tất cả các bảng khác trong CSDL.", "Nhóm gồm toàn bộ tất cả các trường có trong bảng."], answer: 1, explain: "Khóa chính xác định duy nhất mỗi bản ghi trong bảng." },
      { q: "Trường hay nhóm trường ở bảng A được gọi là khóa ngoài của bảng A khi thỏa mãn điều kiện nào?", options: ["Nó là khóa chính của chính bảng A.", "Giá trị của nó tại các bản ghi trong bảng A không bao giờ trùng nhau.", "Nó làm thành khóa chính ở một bảng B khác (hai bảng A và B có quan hệ với nhau).", "Nó là trường có kiểu dữ liệu số nguyên trong bảng A."], answer: 2, explain: "Khóa ngoài tham chiếu đến khóa chính của một bảng khác có quan hệ." },
      { q: "Trong một bảng dữ liệu có nhiều khóa, người ta thường ưu tiên chọn khóa nào làm khóa chính và vì sao?", options: ["Chọn khóa chứa nhiều trường nhất để đảm bảo không bị trùng lặp.", "Chọn khóa gồm ít trường nhất vì khóa chính có vai trò quan trọng trong việc tìm kiếm, sắp xếp và truy xuất dữ liệu.", "Chọn khóa có kiểu dữ liệu ngày/tháng để dễ quản lý thời gian.", "Chọn ngẫu nhiên một trường bất kỳ làm khóa chính không cần điều kiện."], answer: 1, explain: "Khóa gồm ít trường nhất giúp tối ưu tìm kiếm, truy xuất và sắp xếp dữ liệu." },
      { q: "Việc xác định kiểu dữ liệu và phạm vi lưu trữ cho từng trường nhằm mục đích chính nào?", options: ["Để làm cho bảng dữ liệu có nhiều cột hơn.", "Hạn chế lãng phí dung lượng lưu trữ và kiểm soát tính đúng đắn về logic của dữ liệu khi nhập vào.", "Tự động chuyển đổi các bảng thành mô hình phân cấp.", "Cho phép nhập ký tự chữ vào các trường có kiểu số nguyên."], answer: 1, explain: "Kiểu dữ liệu giúp tiết kiệm dung lượng và kiểm soát tính đúng đắn của dữ liệu." },
      { q: "Trong CSDL Học tập, trường nào nên là khóa chính của Hocsinh và có vai trò khóa ngoài trong Diem?", options: ["Số CCCD làm khóa chính Hocsinh; trong Diem là khóa ngoài.", "Số thẻ học sinh làm khóa chính Hocsinh; trong Diem là khóa ngoài.", "Họ tên làm khóa chính Hocsinh; trong Diem là khóa chính.", "Ngày sinh làm khóa chính Hocsinh; trong Diem không có liên kết."], answer: 1, explain: "Số thẻ học sinh là khóa chính của Hocsinh và khóa ngoài trong Diem." }
    ],
    trueFalse: [
      { q: "Mô hình CSDL quan hệ tổ chức dữ liệu thành các bảng gồm các hàng và các cột.", answer: true, explain: "Dữ liệu quan hệ được tổ chức thành các bảng gồm hàng và cột." },
      { q: "Mỗi cột trong bảng được gọi là một bản ghi (record), chứa toàn bộ thông tin về một đối tượng.", answer: false, explain: "Cột là trường; hàng mới là bản ghi." },
      { q: "CSDL quan hệ là CSDL lưu trữ dữ liệu dưới dạng các bảng có quan hệ với nhau.", answer: true, explain: "Đây là định nghĩa của CSDL quan hệ." },
      { q: "Mỗi trường trong bảng biểu diễn một thuộc tính của đối tượng được quản lý.", answer: true, explain: "Trường thể hiện một thuộc tính của đối tượng." },
      { q: "Trường Aid trong bảng Bản nhạc là khóa ngoài liên kết với bảng Nhạc sĩ.", answer: true, explain: "Aid tham chiếu đến khóa chính Aid của bảng Nhạc sĩ." },
      { q: "Trường Mid làm khóa chính của Bản nhạc và làm khóa ngoài trong Bản thu âm.", answer: true, explain: "Mid định danh Bản nhạc và liên kết với Bản thu âm." },
      { q: "Nên gom tất cả dữ liệu vào một bảng duy nhất để tránh phải liên kết dữ liệu giữa các bảng.", answer: false, explain: "Gom một bảng gây lặp, dư thừa và mất tính nhất quán khi cập nhật." },
      { q: "Tổ chức CSDL thành nhiều bảng liên kết giúp hạn chế dư thừa và đảm bảo tính nhất quán khi cập nhật.", answer: true, explain: "Đây là ưu điểm của việc phân tách và liên kết các bảng." }
    ]
  },
  {
    id: "grade11lesson14",
    grade: "11",
    order: 14,
    kicker: "Bài 14 · Tin học 11",
    title: "Bài 14: SQL – Ngôn ngữ truy vấn có cấu trúc",
    subtitle: "Khối 11 · Chủ đề: Cơ sở dữ liệu và ngôn ngữ SQL",
    summary: "Các nhóm lệnh DDL, DML, DCL; kiểu dữ liệu CHAR/VARCHAR; tạo bảng, cập nhật và liên kết truy vấn INNER JOIN.",
    essay: "Câu 1 (Nhận biết): Trình bày 3 nhóm câu lệnh chính của ngôn ngữ SQL (DDL, DML, DCL). Với mỗi nhóm lệnh, hãy nêu tên tiếng Anh đầy đủ, tên tiếng Việt tương ứng và kể tên ít nhất 2 câu lệnh tiêu biểu thuộc nhóm đó.\n\nCâu 2 (Thông hiểu): Phân tích sự khác nhau bản chất giữa hai kiểu dữ liệu xâu ký tự CHAR(n) và VARCHAR(n) trong SQL. Cho ví dụ cụ thể trường hợp nào trong thực tế nên sử dụng CHAR(n) và trường hợp nào nên sử dụng VARCHAR(n) để tối ưu hóa không gian lưu trữ dữ liệu.\n\nCâu 3 (Vận dụng): Cho cơ sở dữ liệu quản lý thư viện gồm hai bảng docgia và muonsach, hãy viết câu lệnh tạo bảng docgia, bổ sung khóa ngoài idDocGia cho bảng muonsach và truy xuất tenDocGia cùng tenSach bằng cách liên kết hai bảng.",
    isAssessment: false,
    questions: [
      { q: "Tên tiếng Anh đầy đủ của ngôn ngữ SQL là gì?", options: ["Structured Query Language.", "Simple Query Language.", "Sequential Query Language.", "System Query Language."], answer: 0, explain: "SQL là viết tắt của Structured Query Language (Ngôn ngữ truy vấn có cấu trúc)." },
      { q: "Trong ngôn ngữ SQL, nhóm lệnh DDL (Data Definition Language) được sử dụng để thực hiện chức năng nào?", options: ["Cập nhật, thêm mới và xóa dữ liệu trong các bảng.", "Định nghĩa cấu trúc của CSDL và các bảng.", "Truy xuất và lọc tìm kiếm dữ liệu theo điều kiện.", "Kiểm soát và phân quyền truy cập cho người dùng."], answer: 1, explain: "DDL là ngôn ngữ định nghĩa dữ liệu, dùng để tạo và thay đổi cấu trúc CSDL, bảng." },
      { q: "Kiểu dữ liệu nào dùng để lưu trữ xâu ký tự có độ dài cố định là n ký tự?", options: ["VARCHAR(n).", "CHAR(n).", "BOOLEAN.", "TEXT(n)."], answer: 1, explain: "CHAR(n) lưu xâu ký tự có độ dài cố định n ký tự." },
      { q: "Câu lệnh nào được sử dụng để truy xuất và lấy dữ liệu từ một hoặc nhiều bảng?", options: ["UPDATE.", "INSERT INTO.", "SELECT.", "CREATE TABLE."], answer: 2, explain: "SELECT dùng để truy xuất dữ liệu." },
      { q: "Để cấp quyền truy cập dữ liệu trên các bảng cho tài khoản người dùng, SQL sử dụng câu lệnh nào?", options: ["REVOKE.", "GRANT.", "ALLOW.", "DENY."], answer: 1, explain: "GRANT dùng để cấp quyền; REVOKE dùng để thu hồi quyền." },
      { q: "Điểm khác biệt căn bản giữa truy xuất dữ liệu bằng lập trình thủ tục và bằng SQL là gì?", options: ["Lập trình thủ tục chỉ cần chỉ ra dữ liệu cần lấy, còn SQL phải lập trình chi tiết thuật toán.", "Lập trình thủ tục xử lý dữ liệu nhanh hơn SQL trên mọi hệ quản trị CSDL.", "Lập trình thủ tục phải can thiệp trực tiếp vào cấu trúc tệp dữ liệu, trong khi SQL chỉ cần khai báo dữ liệu cần lấy.", "SQL chỉ làm việc với tệp văn bản đơn giản, còn lập trình thủ tục làm việc trực tiếp với hệ quản trị CSDL quan hệ."], answer: 2, explain: "SQL là ngôn ngữ khai báo, chỉ cần nêu dữ liệu cần lấy; lập trình thủ tục phải mô tả cách xử lý." },
      { q: "Cho câu lệnh UPDATE casi SET tenCaSi = 'Thu Hà' WHERE idCaSi = 3;. Kết quả là gì?", options: ["Thêm ca sĩ mới có idCaSi = 3.", "Thay đổi tên ca sĩ thành 'Thu Hà' đối với bản ghi có idCaSi = 3.", "Xóa ca sĩ có idCaSi = 3.", "Hiển thị thông tin tên ca sĩ có idCaSi = 3."], answer: 1, explain: "UPDATE thay đổi tenCaSi thành 'Thu Hà' cho bản ghi thỏa điều kiện." },
      { q: "Câu lệnh nào lấy tenBanNhac và tenNhacSi bằng cách liên kết hai bảng bannhac và nhacsi?", options: ["SELECT tenBanNhac, tenNhacSi FROM bannhac INNER JOIN nhacsi ON bannhac.idNhacSi = nhacsi.idNhacSi;", "SELECT tenBanNhac, tenNhacSi FROM bannhac WHERE bannhac.idNhacSi = nhacsi.idNhacSi;", "SELECT * FROM bannhac, nhacsi WHERE idBanNhac = idNhacSi;", "SELECT tenBanNhac, tenNhacSi FROM nhacsi INNER JOIN bannhac ON idBanNhac = idNhacSi;"], answer: 0, explain: "INNER JOIN liên kết hai bảng theo khóa idNhacSi." }
    ],
    trueFalse: [
      { q: "CREATE DATABASE music; được dùng để khởi tạo một cơ sở dữ liệu mới có tên music.", answer: true, explain: "CREATE DATABASE tạo một CSDL mới." },
      { q: "VARCHAR(n) là kiểu xâu ký tự có độ dài cố định luôn bằng n ký tự.", answer: false, explain: "VARCHAR(n) có độ dài thay đổi, tối đa n ký tự; CHAR(n) mới cố định." },
      { q: "Trong CREATE TABLE, mỗi trường dữ liệu phải đi kèm tên trường và kiểu dữ liệu tương ứng.", answer: true, explain: "Mỗi thuộc tính trong khai báo bảng gồm tên trường và kiểu dữ liệu." },
      { q: "ALTER TABLE chỉ được dùng để xóa hoàn toàn một bảng.", answer: false, explain: "ALTER TABLE thay đổi cấu trúc bảng; DROP TABLE mới xóa bảng." },
      { q: "INSERT INTO casi VALUES (5, 'Hà Anh'); chèn bản ghi mới vào bảng casi.", answer: true, explain: "INSERT INTO VALUES chèn bản ghi theo thứ tự các thuộc tính." },
      { q: "DELETE FROM casi; nếu không có WHERE sẽ xóa toàn bộ dòng dữ liệu trong bảng casi.", answer: true, explain: "DELETE không có WHERE áp dụng cho tất cả các dòng." },
      { q: "GRANT SELECT ON music.* TO 'user1'; cấp toàn bộ quyền thêm, xóa và sửa trên CSDL music.", answer: false, explain: "GRANT SELECT chỉ cấp quyền xem/truy xuất dữ liệu." },
      { q: "REVOKE SELECT ON music.casi FROM 'user1'; thu hồi quyền truy xuất dữ liệu trên bảng casi.", answer: true, explain: "REVOKE SELECT thu hồi quyền SELECT đã cấp." }
    ]
  },
  {
    id: "grade11lesson15",
    grade: "11",
    order: 15,
    kicker: "Bài 15 · Tin học 11",
    title: "Bài 15: Bảo mật và an toàn hệ cơ sở dữ liệu",
    subtitle: "Khối 11 · Chủ đề: Chính sách bảo mật, phân quyền truy cập và bảo đảm an toàn dữ liệu",
    summary: "Chính sách bảo mật CSDL toàn diện, phân quyền truy cập, nhật ký hệ thống (log file), bộ lưu điện (UPS) và sao lưu dữ liệu.",
    essay:
      "Câu 1 (Mức độ: Nhận biết): Em hãy trình bày 04 nội dung chính cần có trong một chính sách bảo mật cơ sở dữ liệu toàn diện được nêu trong Sách giáo khoa Tin học 11.\n\n" +
      "Câu 2 (Mức độ: Thông hiểu): Tại sao trong công tác bảo vệ cơ sở dữ liệu, tổ chức cần phải phân biệt rõ giữa 'Bảo mật hệ CSDL' và 'Bảo đảm an toàn dữ liệu'? Hãy phân tích hậu quả có thể xảy ra nếu một hệ thống chỉ làm tốt công tác bảo mật mà bỏ qua công tác bảo đảm an toàn dữ liệu.\n\n" +
      "Câu 3 (Mức độ: Vận dụng): Giả sử em được giao nhiệm vụ thiết lập mô hình phân quyền truy cập CSDL 'Quản lý thư viện trường học' gồm 3 bảng: SACH (thông tin sách), DOCGIA (thông tin mượn sách), và MUON_TRA (nhật ký mượn/trả sách). Hệ thống phục vụ 3 nhóm đối tượng: (1) Học sinh toàn trường; (2) Giáo viên thủ thư; (3) Cán bộ quản trị IT. Hãy xây dựng mô hình phân quyền tài khoản (tên tài khoản đại diện, quyền hạn cụ thể trên các bảng) cho 3 nhóm đối tượng trên sao cho bảo mật và hợp lý nhất.",
    essayAnswerGuide:
      "Câu 1 Tự luận (Mức độ Nhận biết - 1,0 điểm):\n" +
      "Học sinh nêu đủ 4 nội dung chính của chính sách bảo mật CSDL toàn diện theo SGK Tin học 11 trang 75 (mỗi ý 0,25 điểm):\n" +
      "1. Quy định liên quan đến ý thức và trách nhiệm của người dùng đối với tài khoản của mình và dữ liệu trong CSDL.\n" +
      "2. Quy định về tổ chức đảm bảo an ninh mạng cùng với hệ thống phần cứng và phần mềm cụ thể.\n" +
      "3. Danh sách các nhóm người dùng và danh sách tài khoản truy xuất CSDL với quyền hạn tương ứng.\n" +
      "4. Biện pháp giám sát trạng thái hoạt động của hệ thống, người dùng (quy định làm biên bản lưu trữ log file và kế hoạch xử lý tình huống).\n\n" +
      "Câu 2 Tự luận (Mức độ Thông hiểu - 1,0 điểm):\n" +
      "• Phân biệt bản chất (0,5 điểm): Bảo mật CSDL nhằm chống lại sự thâm nhập, lấy cắp hoặc rò rỉ dữ liệu trái phép từ con người hoặc phần độc hại (bằng cách phân quyền, bảo vệ tài khoản, an ninh mạng). Bảo đảm an toàn dữ liệu nhằm phòng chống và khắc phục mất mát, sai lệch dữ liệu do sự cố kĩ thuật (nguồn điện, hỏng đĩa cứng).\n" +
      "• Phân tích hậu quả (0,5 điểm): Nếu hệ thống chỉ làm tốt công tác bảo mật (tường lửa mạnh, phân quyền chặt) mà bỏ qua bảo đảm an toàn dữ liệu (không có bộ lưu điện, không sao lưu định kỳ), khi xảy ra chập điện hoặc hỏng ổ đĩa cứng, toàn bộ CSDL vẫn bị phá hủy hoặc mất sạch hoàn toàn mà không thể khôi phục được.\n\n" +
      "Câu 3 Tự luận (Mức độ Vận dụng - 1,0 điểm):\n" +
      "Học sinh xây dựng mô hình phân quyền hợp lý chuẩn theo nguyên tắc SGK (trang 73-74 & SGV trang 88):\n" +
      "1. Nhóm Học sinh (Tài khoản guest / hocsinh - 0,3 điểm): Được cấp quyền SELECT (xem, tìm kiếm) trên bảng SACH và bảng DOCGIA (xem thông tin sách/cá nhân). Không có quyền thêm, sửa, xóa bất kỳ dữ liệu nào.\n" +
      "2. Nhóm Giáo viên thủ thư (Tài khoản moderator / thuthu - 0,4 điểm): Được cấp quyền SELECT trên cả 3 bảng; cấp thêm quyền INSERT, UPDATE, DELETE trên bảng MUON_TRA và cập nhật trạng thái sách trong bảng SACH. Không được đổi cấu trúc bảng hoặc xóa CSDL.\n" +
      "3. Nhóm Quản trị viên IT (Tài khoản admin - 0,3 điểm): Có toàn quyền quản trị (tạo lập, chỉnh sửa cấu trúc bảng, thêm/sửa/xóa dữ liệu và cấp quyền tài khoản) đối với CSDL Thư viện.",
    isAssessment: false,
    questions: [
      {
        q: "Chính sách bảo mật hệ cơ sở dữ liệu toàn diện bao gồm nội dung nào sau đây?",
        options: [
          "Danh sách các nhóm người dùng và tài khoản truy xuất CSDL với quyền hạn tương ứng.",
          "Thay thế định kỳ tất cả các thiết bị máy tính trong hệ thống sau mỗi sáu tháng.",
          "Tự động xóa toàn bộ dữ liệu lịch sử truy cập của người dùng sau mỗi ngày làm việc.",
          "Cung cấp mật khẩu quản trị hệ thống cho tất cả người dùng trong mạng nội bộ."
        ],
        answer: 0,
        explain: "Đáp án A. Theo SGK Tin học 11 (trang 75) & SGV (trang 86), chính sách bảo mật CSDL toàn diện gồm 4 nội dung cốt lõi: Quy định ý thức trách nhiệm người dùng; Quy định an ninh mạng cùng phần cứng/phần mềm; Danh sách nhóm người dùng và tài khoản với quyền tương ứng; Biện pháp giám sát hệ thống (lưu log file). Phương án B, C, D đều là thông tin sai thực tế."
      },
      {
        q: "Trong công tác bảo mật hệ cơ sở dữ liệu, biên bản lưu trữ hoạt động của hệ thống (log file) có chức năng chính nào sau đây?",
        options: [
          "Tăng tốc độ xử lý các câu truy vấn dữ liệu của hệ quản trị cơ sở dữ liệu.",
          "Ghi lại các hoạt động truy xuất của người dùng để kiểm tra và phân tích khi cần thiết.",
          "Tự động sửa chữa các lỗi cú pháp trong câu lệnh SQL của người dùng.",
          "Nén dữ liệu trong cơ sở dữ liệu để tiết kiệm dung lượng lưu trữ đĩa cứng."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 11 (trang 74), biên bản lưu trữ hoạt động hệ thống (log file) có chức năng ghi lại các truy xuất của người dùng để cơ quan quản trị có thể kiểm tra, phân tích và phát hiện các hành vi bất thường."
      },
      {
        q: "Trong hệ thống phân quyền của website âm nhạc (Sách giáo khoa Tin học 11), tài khoản thuộc nhóm người dùng không cần đăng nhập (tài khoản guest) có quyền hạn nào sau đây?",
        options: [
          "Chỉ được quyền tìm kiếm và xem dữ liệu đã có trong cơ sở dữ liệu.",
          "Được quyền thêm dữ liệu mới nhưng không được sửa hoặc xóa dữ liệu.",
          "Được quyền xóa và sửa dữ liệu trong các bảng nhưng không được đổi cấu trúc bảng.",
          "Có toàn quyền quản trị và thay đổi cấu trúc của các bảng trong cơ sở dữ liệu."
        ],
        answer: 0,
        explain: "Đáp án A. Theo SGK Tin học 11 (trang 73-74) & SGV (trang 86), người dùng nhóm 1 (không đăng nhập, dùng tài khoản guest) chỉ được cấp quyền SELECT - tìm kiếm và xem dữ liệu đã có."
      },
      {
        q: "Theo Sách giáo khoa Tin học 11, bảo đảm an toàn dữ liệu là công việc nào sau đây?",
        options: [
          "Ngăn chặn tuyệt đối mọi người dùng truy cập vào mạng Internet của cơ quan.",
          "Đảm bảo dữ liệu trong CSDL không bị sai lệch, mất mát khi gặp sự cố phần cứng, phần mềm.",
          "Mã hóa toàn bộ dữ liệu để người quản trị hệ thống cũng không thể đọc được nội dung.",
          "Phân quyền truy cập để tất cả người dùng đều có quyền chỉnh sửa cấu trúc bảng."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 11 (trang 75), bảo đảm an toàn dữ liệu được định nghĩa chính xác là việc đảm bảo để dữ liệu trong CSDL không bị sai lệch, mất mát khi hệ thống phần cứng, phần mềm gặp sự cố rủi ro."
      },
      {
        q: "Để khắc phục sự cố hệ thống cấp điện bị ngừng đột ngột đối với máy tính chứa CSDL, giải pháp kĩ thuật được Sách giáo khoa khuyến nghị là gì?",
        options: [
          "Quản lý thời gian sử dụng thiết bị lưu trữ và thay thế trước khi bị hỏng.",
          "Thường xuyên kiểm tra hệ thống cấp điện trong những giờ cao điểm.",
          "Sử dụng bộ lưu điện để duy trì nguồn điện ngay khi mất điện đột ngột.",
          "Thực hiện thao tác mã hóa toàn bộ dữ liệu trước khi ngắt nguồn điện."
        ],
        answer: 2,
        explain: "Đáp án C. Theo SGK Tin học 11 (trang 75), sự cố nguồn điện bị ngừng đột ngột được giải quyết bằng kĩ thuật sử dụng bộ lưu điện (UPS) để cấp điện ngay cho hệ thống máy tính."
      },
      {
        q: "Phát biểu nào sau đây phân biệt chính xác giữa bảo mật hệ cơ sở dữ liệu và bảo đảm an toàn dữ liệu?",
        options: [
          "Bảo mật nhằm phòng chống thâm nhập và rò rỉ dữ liệu trái phép; bảo đảm an toàn nhằm phòng chống sai lệch, mất mát dữ liệu do sự cố kĩ thuật.",
          "Bảo mật chỉ sử dụng giải pháp phần mềm; bảo đảm an toàn dữ liệu chỉ sử dụng giải pháp phần cứng.",
          "Bảo mật áp dụng cho người dùng bên ngoài; bảo đảm an toàn dữ liệu áp dụng cho người quản trị hệ thống.",
          "Bảo mật tập trung vào việc sao lưu dữ liệu; bảo đảm an toàn tập trung vào việc phân quyền tài khoản."
        ],
        answer: 0,
        explain: "Đáp án A. Bảo mật tập trung vào chống thâm nhập, lấy cắp dữ liệu trái phép (kiểm soát quyền truy cập). Bảo đảm an toàn tập trung vào chống mất mát, sai lệch do hỏng hóc thiết bị, nguồn điện (SGK trang 73, 75)."
      },
      {
        q: "Tại sao hiệu quả của giải pháp bảo mật hệ CSDL bằng hình thức phân quyền truy cập lại phụ thuộc trực tiếp vào ý thức trách nhiệm của người dùng?",
        options: [
          "Vì hệ quản trị cơ sở dữ liệu không thể tự động phát hiện các thao tác nhập sai dữ liệu của người dùng.",
          "Vì nếu người dùng để lộ tài khoản và mật khẩu, kẻ xấu có thể mạo danh để truy cập và phá hoại CSDL.",
          "Vì phân quyền truy cập chỉ có tác dụng khi hệ thống máy tính được kết nối trực tiếp với bộ lưu điện.",
          "Vì người dùng thông thường có khả năng tự thay đổi cấu trúc bảng của hệ quản trị cơ sở dữ liệu."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 11 (trang 74) & SGV (trang 88), nếu người dùng không giữ gìn tài khoản, mật khẩu mà để lộ ra ngoài thì hình thức phân quyền bị hạn chế/vô tác dụng, kẻ xấu có thể mạo danh đăng nhập."
      },
      {
        q: "Một trung tâm ngoại ngữ xây dựng CSDL quản lý điểm mượn gồm 4 bảng: diemnghe, diemnoi, diemdoc, diemviet. Theo nguyên tắc phân quyền tối ưu (Bài tập Vận dụng SGK), giáo viên dạy môn Luyện Nghe cần được cấp nhóm quyền nào?",
        options: [
          "Toàn quyền thay đổi cấu trúc và dữ liệu trên cả 4 bảng điểm trong cơ sở dữ liệu.",
          "Quyền xem tất cả các bảng điểm và quyền thêm, sửa, xóa dữ liệu trên bảng diemnghe.",
          "Chỉ có quyền xem duy nhất bảng diemnghe và không được xem các bảng điểm khác.",
          "Quyền thêm, sửa, xóa dữ liệu trên cả 4 bảng điểm nhưng không được quyền xem."
        ],
        answer: 1,
        explain: "Đáp án B. Theo Bài tập Vận dụng SGK (trang 76) & SGV (trang 88), giáo viên dạy môn nào (ví dụ môn Nghe) thì cần xem tất cả các bảng điểm nhưng chỉ có quyền cập nhật (insert, update, delete) trên đúng bảng điểm môn mình dạy (diemnghe)."
      }
    ],
    trueFalse: [
      {
        context: "Cho các phát biểu sau về bảo mật hệ cơ sở dữ liệu và các biện pháp phân quyền truy cập:",
        q: "Công tác bảo mật hệ CSDL bao gồm việc quy định ý thức, trách nhiệm của người dùng đối với tài khoản và dữ liệu.",
        answer: true,
        explain: "a) ĐÚNG: Nêu đúng nội dung 1 của chính sách bảo mật (SGK trang 75)."
      },
      {
        context: "Cho các phát biểu sau về bảo mật hệ cơ sở dữ liệu và các biện pháp phân quyền truy cập:",
        q: "Tài khoản admin trong hệ thống CSDL website âm nhạc có toàn quyền đối với tất cả các bảng và các CSDL khác trong cùng hệ QTCSDL.",
        answer: false,
        explain: "b) SAI: Người dùng có quyền cao nhất ở nhóm 4 (admin) cũng không thể can thiệp vào các CSDL khác không thuộc phạm vi mình quản trị trong cùng hệ QTCSDL (SGK trang 74, SGV trang 87)."
      },
      {
        context: "Cho các phát biểu sau về bảo mật hệ cơ sở dữ liệu và các biện pháp phân quyền truy cập:",
        q: "Biện pháp làm biên bản lưu trữ (log file) giúp ghi lại trạng thái hoạt động của hệ thống và các truy xuất của người dùng.",
        answer: true,
        explain: "c) ĐÚNG: Nêu đúng chức năng của biên bản lưu trữ log file (SGK trang 74)."
      },
      {
        context: "Cho các phát biểu sau về bảo mật hệ cơ sở dữ liệu và các biện pháp phân quyền truy cập:",
        q: "Người dùng thuộc nhóm không cần đăng nhập (nhóm guest) được cấp quyền thêm mới và chỉnh sửa dữ liệu trong các bảng.",
        answer: false,
        explain: "d) SAI: Nhóm guest chỉ có quyền xem (SELECT), không có quyền thêm mới hoặc sửa dữ liệu (SGK trang 73)."
      },
      {
        context: "Một trường THPT triển khai hệ thống CSDL quản lý học sinh và điểm số. Xét tính đúng/sai của các giải pháp bảo đảm an toàn dữ liệu sau:",
        q: "Khi hệ thống điện bị quá tải do nhu cầu tăng đột biến, giải pháp khắc phục triệt để là trang bị ngay bộ lưu điện UPS.",
        answer: false,
        explain: "a) SAI: Nguồn điện quá tải do nhu cầu tăng đột biến -> Giải pháp là thường xuyên kiểm tra hệ thống cấp điện đặc biệt lúc cao điểm. Sử dụng bộ lưu điện UPS là giải pháp cho sự cố điện ngừng đột ngột (SGK trang 75)."
      },
      {
        context: "Một trường THPT triển khai hệ thống CSDL quản lý học sinh và điểm số. Xét tính đúng/sai của các giải pháp bảo đảm an toàn dữ liệu sau:",
        q: "Để phòng chống mất mát dữ liệu do thiết bị lưu trữ bị hỏng hóc bất ngờ bởi các nguyên nhân ngoài tuổi thọ, giải pháp bắt buộc là thực hiện sao lưu dữ liệu định kỳ.",
        answer: true,
        explain: "b) ĐÚNG: Nêu đúng giải pháp phòng chống sự cố thiết bị lưu trữ hư hỏng do các lý do khác (SGK trang 75-76)."
      },
      {
        context: "Một trường THPT triển khai hệ thống CSDL quản lý học sinh và điểm số. Xét tính đúng/sai của các giải pháp bảo đảm an toàn dữ liệu sau:",
        q: "Quản lý thời gian sử dụng thiết bị lưu trữ và chủ động thay thế trước khi thiết bị quá tuổi thọ giúp hạn chế sự cố hư hỏng đĩa cứng.",
        answer: true,
        explain: "c) ĐÚNG: Nêu đúng giải pháp cho sự cố thiết bị lưu trữ bị hư hỏng vì quá tuổi thọ (SGK trang 75)."
      },
      {
        context: "Một trường THPT triển khai hệ thống CSDL quản lý học sinh và điểm số. Xét tính đúng/sai của các giải pháp bảo đảm an toàn dữ liệu sau:",
        q: "Khi CSDL bị mất mát do sự cố phần cứng, hệ QTCSDL có thể phục hồi dữ liệu về trạng thái ban đầu mà không cần dựa vào bất kỳ bản sao lưu nào.",
        answer: false,
        explain: "d) SAI: Các hệ QTCSDL phục hồi dữ liệu TỪ BẢN SAO LƯU GẦN NHẤT chứ không thể tự phục hồi nếu không có bản sao lưu (SGK trang 76)."
      }
    ]
  },
  {
    id: "grade11lesson16",
    grade: "11",
    order: 16,
    kicker: "Bài 16 · Tin học 11",
    title: "Bài 16: Công việc quản trị cơ sở dữ liệu",
    subtitle: "Khối 11 · Chủ đề: Nhiệm vụ quản trị CSDL, phân định trách nhiệm và định hướng nghề nghiệp DBA",
    summary: "Mục đích quản trị CSDL, 4 nhóm nhiệm vụ quản trị CSDL, phân định trách nhiệm dữ liệu, ngôn ngữ SQL và định hướng nghề nghiệp DBA.",
    essay:
      "Câu 11 (Mức độ: Nhận biết): Trình bày 4 nhóm nhiệm vụ chính của nhà quản trị cơ sở dữ liệu được quy định trong chương trình môn Tin học.\n\n" +
      "Câu 12 (Mức độ: Thông hiểu): Phân tích sự khác nhau về trách nhiệm chính trong quản trị dữ liệu giữa 3 nhóm đối tượng: Người làm phần mềm, Người sử dụng phần mềm và Người quản trị cơ sở dữ liệu. Giải thích tại sao lại có sự phân công trách nhiệm này.\n\n" +
      "Câu 13 (Mức độ: Vận dụng): Giả sử em là nhà quản trị cơ sở dữ liệu của một ngân hàng thương mại. Khi hệ thống máy chủ lưu trữ chính bị hỏng ổ cứng đột ngột vào cuối ngày làm việc, em cần áp dụng những kiến thức và nhiệm vụ nào đã học để giải quyết sự cố, khôi phục dữ liệu an toàn cho ngân hàng?",
    essayAnswerGuide:
      "Câu 11 (Tự luận - 1.0 điểm):\n" +
      "Trình bày đủ 4 nhóm nhiệm vụ chính của Nhà quản trị CSDL (mỗi ý 0.25 điểm):\n" +
      "1. Cài đặt và cập nhật các hệ QTCSDL.\n" +
      "2. Tạo lập và điều chỉnh CSDL.\n" +
      "3. Đảm bảo tài nguyên cho các hoạt động CSDL.\n" +
      "4. Đảm bảo an toàn, bảo mật cho dữ liệu.\n\n" +
      "Câu 12 (Tự luận - 1.0 điểm):\n" +
      "1. Phân định trách nhiệm (0.75 điểm):\n" +
      "- Người làm phần mềm: Chịu trách nhiệm chính về Thiết kế dữ liệu (0.25đ).\n" +
      "- Người sử dụng phần mềm: Chịu trách nhiệm chính về Cập nhật dữ liệu hàng ngày (0.25đ).\n" +
      "- Người quản trị CSDL: Chịu trách nhiệm chính về Sao lưu dữ liệu và bảo đảm tính sẵn sàng, an toàn của CSDL (0.25đ).\n" +
      "2. Giải thích (0.25 điểm):\n" +
      "Sự phân công này nhằm phân định rõ chức năng, chuyên môn hóa công việc, giúp hệ thống vận hành chuyên nghiệp, hạn chế rủi ro và tăng cường bảo mật dữ liệu.\n\n" +
      "Câu 13 (Tự luận - 1.0 điểm):\n" +
      "1. Nhiệm vụ Đảm bảo an toàn, bảo mật (0.5 điểm):\n" +
      "Sử dụng bản sao lưu dữ liệu dự phòng (backup) được thực hiện định kỳ trước đó để tiến hành khôi phục (restore) lại toàn bộ CSDL giao dịch của ngân hàng.\n" +
      "2. Nhiệm vụ Đảm bảo tài nguyên & Cài đặt (0.5 điểm):\n" +
      "Thay thế ổ cứng mới bị hỏng hoặc kích hoạt máy chủ dự phòng, kiểm tra cấu hình tài nguyên phần cứng, băng thông mạng để đảm bảo toàn bộ hệ thống ngân hàng hoạt động thông suốt trở lại.",
    isAssessment: false,
    questions: [
      {
        q: "Mục đích chính của công việc quản trị cơ sở dữ liệu là gì?",
        options: [
          "Thiết kế giao diện đồ họa cho các phần mềm ứng dụng.",
          "Đảm bảo cho việc sử dụng cơ sở dữ liệu thông suốt, an toàn và có hiệu quả cao.",
          "Trực tiếp nhập và chỉnh sửa dữ liệu phát sinh hàng ngày của tổ chức.",
          "Lập trình và bán các phần mềm thương mại ra thị trường."
        ],
        answer: 1,
        explain: "Đáp án B. SGK trang 77 chỉ rõ: Quản trị CSDL có mục đích đảm bảo cho các hoạt động liên quan đến CSDL thông suốt, an toàn và có hiệu quả cao, luôn ở trạng thái sẵn sàng khi cần."
      },
      {
        q: "Công việc nào sau đây thuộc nhiệm vụ cài đặt và cập nhật các hệ quản trị cơ sở dữ liệu của người quản trị cơ sở dữ liệu?",
        options: [
          "Phân quyền truy cập cho từng nhóm người sử dụng trong tổ chức.",
          "Bổ sung tính năng, vá lỗi và nâng cấp các phiên bản hệ quản trị cơ sở dữ liệu.",
          "Trang bị máy tính có cấu hình mạnh và mở rộng băng thông mạng.",
          "Nhập dữ liệu hồ sơ nhân viên mới vào hệ thống quản lý."
        ],
        answer: 1,
        explain: "Đáp án B. SGK trang 77-78 nêu rõ: Cài đặt và cập nhật các hệ QTCSDL bao gồm cài đặt phần mềm hệ QTCSDL, sửa lỗi, nâng cấp phiên bản mới, vá lỗi và chuyển đổi CSDL."
      },
      {
        q: "Theo phân định trách nhiệm trong công tác dữ liệu của một tổ chức, nhóm đối tượng nào chịu trách nhiệm chính đối với công việc sao lưu dữ liệu?",
        options: [
          "Người làm phần mềm.",
          "Người sử dụng phần mềm.",
          "Người quản trị cơ sở dữ liệu.",
          "Người bán phần mềm."
        ],
        answer: 2,
        explain: "Đáp án C. SGK trang 78 và SGV trang 90 phân định: Người làm phần mềm chịu trách nhiệm chính về Thiết kế dữ liệu; Người sử dụng phần mềm chịu trách nhiệm chính về Cập nhật dữ liệu; Người quản trị CSDL chịu trách nhiệm chính về Sao lưu dữ liệu."
      },
      {
        q: "Để quản trị cơ sở dữ liệu và thực hiện các truy vấn trên hầu hết các hệ quản trị cơ sở dữ liệu hiện đại, người quản trị cơ sở dữ liệu cần sử dụng thành thạo ngôn ngữ nào sau đây?",
        options: [
          "Ngôn ngữ SQL.",
          "Ngôn ngữ HTML.",
          "Ngôn ngữ Python.",
          "Ngôn ngữ Pascal."
        ],
        answer: 0,
        explain: "Đáp án A. SGK trang 79 nhấn mạnh: Điều quan trọng nhất để quản trị CSDL là phải thành thạo ngôn ngữ truy vấn SQL - ngôn ngữ có thể làm việc với hầu hết tất cả các hệ QTCSDL hiện đại."
      },
      {
        q: "Yếu tố nào sau đây là phẩm chất cá nhân quan trọng giúp nhà quản trị cơ sở dữ liệu dễ dàng phát hiện và xử lý kịp thời các sự cố kỹ thuật?",
        options: [
          "Tính cẩn thận, tỉ mỉ và kiên trì.",
          "Khả năng thiết kế đồ họa truyền thông.",
          "Tốc độ gõ bàn phím nhanh chóng.",
          "Tinh thần mạo hiểm trong công việc."
        ],
        answer: 0,
        explain: "Đáp án A. SGK trang 79 ghi rõ: Cẩn thận, tỉ mỉ, kiên trì cùng với khả năng phân tích giúp nhà quản trị CSDL phát hiện và xử lý sự cố tốt hơn."
      },
      {
        q: "Tại sao công việc quản trị cơ sở dữ liệu được gọi là một \"hoạt động hỗ trợ\"?",
        options: [
          "Vì công việc này không cần đến trình độ chuyên môn tin học cao.",
          "Vì công việc này chỉ được thực hiện khi tổ chức nâng cấp phần mềm mới.",
          "Vì công việc này hỗ trợ cho hoạt động cơ bản là khai thác cơ sở dữ liệu diễn ra thông suốt và an toàn.",
          "Vì người làm quản trị cơ sở dữ liệu luôn phải làm việc dưới quyền của người lập trình ứng dụng."
        ],
        answer: 2,
        explain: "Đáp án C. SGK trang 77 giải thích khái niệm Quản trị: Quản trị là hoạt động hỗ trợ song song với một hoạt động cơ bản. Khi khai thác CSDL là hoạt động cơ bản thì quản trị CSDL là các hoạt động hỗ trợ nhằm đảm bảo cho việc khai thác diễn ra thông suốt, an toàn."
      },
      {
        q: "Nguyên nhân chính dẫn đến nhu cầu nhân lực quản trị cơ sở dữ liệu gia tăng mạnh mẽ trong giai đoạn hiện nay là gì?",
        options: [
          "Do chi phí mua sắm thiết bị máy tính cá nhân ngày càng giảm sâu.",
          "Do quá trình chuyển đổi số và sự phát triển của các hệ thống thông tin quy mô lớn, phức tạp.",
          "Do việc bảo mật dữ liệu hiện nay đã được tự động hóa hoàn toàn bởi trí tuệ nhân tạo.",
          "Do các môn học về cơ sở dữ liệu bị cắt giảm trong chương trình đại học."
        ],
        answer: 1,
        explain: "Đáp án B. SGK trang 80 và SGV trang 91-92 nhấn mạnh: Nhu cầu nhân lực quản trị CSDL tăng mạnh do sự phát triển của cuộc Cách mạng công nghiệp 4.0, quá trình chuyển đổi số và các hệ thống CSDL lớn, phức tạp trong các ngân hàng, sàn thương mại điện tử, mạng xã hội..."
      },
      {
        q: "Khi sử dụng máy tìm kiếm Google để tìm kiếm thông tin tuyển dụng nhà quản trị cơ sở dữ liệu, cách sử dụng từ khóa nào sau đây giúp mở rộng phạm vi tìm kiếm hiệu quả nhất theo hướng dẫn của sách giáo khoa?",
        options: [
          "Đặt cụm từ khóa trong cặp dấu nháy kép: \"tuyển dụng quản trị cơ sở dữ liệu\".",
          "Gõ cụm từ khóa tuyển dụng quản trị cơ sở dữ liệu không sử dụng cặp dấu nháy kép.",
          "Chỉ gõ duy nhất một từ đơn: \"quản trị\".",
          "Tìm kiếm bằng một câu văn dài đầy đủ các thành phần ngữ pháp."
        ],
        answer: 1,
        explain: "Đáp án B. SGK trang 80 và SGV trang 91 lưu ý: Khi dùng máy tìm kiếm Google, không đặt cụm từ khóa trong cặp dấu nháy kép để không bị hiểu nhầm là tìm kiếm chính xác nguyên văn, qua đó mở rộng phạm vi kết quả tìm kiếm thông tin hướng nghiệp."
      }
    ],
    trueFalse: [
      {
        context: "Trong một cơ quan nhà nước đã tin học hóa, nhà quản trị cơ sở dữ liệu được giao thực hiện các công việc kỹ thuật hàng ngày. Mỗi phát biểu sau đây về nhiệm vụ chuyên môn của nhà quản trị cơ sở dữ liệu là Đúng hay Sai?",
        q: "Nhập và cập nhật thông tin hồ sơ của các cán bộ mới tuyển dụng vào cơ sở dữ liệu là nhiệm vụ chính của nhà quản trị cơ sở dữ liệu.",
        answer: false,
        explain: "A Sai vì việc nhập và cập nhật dữ liệu hồ sơ hàng ngày thuộc trách nhiệm chính của Người sử dụng phần mềm (SGK trang 78)."
      },
      {
        context: "Trong một cơ quan nhà nước đã tin học hóa, nhà quản trị cơ sở dữ liệu được giao thực hiện các công việc kỹ thuật hàng ngày. Mỗi phát biểu sau đây về nhiệm vụ chuyên môn của nhà quản trị cơ sở dữ liệu là Đúng hay Sai?",
        q: "Định kỳ thực hiện việc sao lưu dữ liệu dự phòng (backup) để khôi phục hệ thống khi gặp sự cố phần cứng thuộc nhiệm vụ đảm bảo an toàn, bảo mật.",
        answer: true,
        explain: "B Đúng vì tạo bản sao lưu dữ liệu dự phòng (backup) giúp khôi phục khi hỏng thiết bị, thuộc nhiệm vụ đảm bảo an toàn, bảo mật (SGK trang 78)."
      },
      {
        context: "Trong một cơ quan nhà nước đã tin học hóa, nhà quản trị cơ sở dữ liệu được giao thực hiện các công việc kỹ thuật hàng ngày. Mỗi phát biểu sau đây về nhiệm vụ chuyên môn của nhà quản trị cơ sở dữ liệu là Đúng hay Sai?",
        q: "Theo dõi mức độ tăng trưởng dữ liệu để lập kế hoạch mở rộng dung lượng ổ đĩa lưu trữ và nâng cấp máy chủ thuộc nhiệm vụ đảm bảo tài nguyên.",
        answer: true,
        explain: "C Đúng vì lập kế hoạch và nâng cấp ổ đĩa, máy chủ thuộc nhiệm vụ đảm bảo tài nguyên cho CSDL (SGK trang 78)."
      },
      {
        context: "Trong một cơ quan nhà nước đã tin học hóa, nhà quản trị cơ sở dữ liệu được giao thực hiện các công việc kỹ thuật hàng ngày. Mỗi phát biểu sau đây về nhiệm vụ chuyên môn của nhà quản trị cơ sở dữ liệu là Đúng hay Sai?",
        q: "Việc nâng cấp phiên bản hệ quản trị cơ sở dữ liệu mới để vá các lỗ hổng bảo mật thuộc nhiệm vụ cài đặt và cập nhật hệ quản trị cơ sở dữ liệu.",
        answer: true,
        explain: "D Đúng vì vá lỗi và nâng cấp phiên bản hệ QTCSDL thuộc nhiệm vụ cài đặt và cập nhật hệ QTCSDL (SGK trang 77)."
      },
      {
        context: "Xét các phát biểu về con đường phát triển nghề nghiệp, năng lực và phẩm chất cần thiết của một nhà quản trị cơ sở dữ liệu (DBA). Mỗi phát biểu sau đây là Đúng hay Sai?",
        q: "Ngữ pháp và cú pháp ngôn ngữ SQL chỉ cần thiết đối với người lập trình phần mềm, nhà quản trị cơ sở dữ liệu không cần thành thạo SQL.",
        answer: false,
        explain: "A Sai vì nhà quản trị CSDL bắt buộc phải thành thạo ngôn ngữ truy vấn SQL (SGK trang 79)."
      },
      {
        context: "Xét các phát biểu về con đường phát triển nghề nghiệp, năng lực và phẩm chất cần thiết của một nhà quản trị cơ sở dữ liệu (DBA). Mỗi phát biểu sau đây là Đúng hay Sai?",
        q: "Cẩn thận và tỉ mỉ là các phẩm chất quan trọng giúp nhà quản trị cơ sở dữ liệu hạn chế sai sót và xử lý hiệu quả các tình huống sự cố dữ liệu.",
        answer: true,
        explain: "B Đúng vì cẩn thận, tỉ mỉ giúp phát hiện và xử lý sự cố tốt hơn (SGK trang 79)."
      },
      {
        context: "Xét các phát biểu về con đường phát triển nghề nghiệp, năng lực và phẩm chất cần thiết của một nhà quản trị cơ sở dữ liệu (DBA). Mỗi phát biểu sau đây là Đúng hay Sai?",
        q: "Để trở thành một nhà quản trị cơ sở dữ liệu giỏi, con đường tốt nhất là được đào tạo bài bản tại các trường đại học chuyên ngành và rèn luyện qua thực tế công việc.",
        answer: true,
        explain: "C Đúng vì muốn thành DBA giỏi cần được đào tạo bài bản ở đại học chuyên ngành và rèn luyện qua thực tế công việc (SGK trang 79)."
      },
      {
        context: "Xét các phát biểu về con đường phát triển nghề nghiệp, năng lực và phẩm chất cần thiết của một nhà quản trị cơ sở dữ liệu (DBA). Mỗi phát biểu sau đây là Đúng hay Sai?",
        q: "Việc phân quyền truy cập chi tiết cho từng tài khoản người dùng chỉ là công việc của bộ phận bảo vệ cơ quan chứ không liên quan đến nhà quản trị cơ sở dữ liệu.",
        answer: false,
        explain: "D Sai vì phân quyền truy cập chi tiết cho từng tài khoản người dùng là công việc bảo mật của nhà quản trị CSDL (SGK trang 78)."
      }
    ]
  },
  {
    id: "grade11assessment1",
    grade: "11",
    order: 101,
    kicker: "Đánh giá thường xuyên · Cột 1",
    title: "Bài kiểm tra đánh giá thường xuyên cột 1 - Tin học 11",
    subtitle: "Khối 11 · 8 câu trắc nghiệm + 8 nhận định đúng/sai · Tổng điểm 10",
    summary: "Đề kiểm tra tổng hợp kiến thức từ Bài 1 đến Bài 4 (có mật khẩu mở đề từ giáo viên).",
    essay: "",
    isAssessment: true,
    assessmentPassword: "1412",
    questions: [],
    trueFalse: []
  },
  {
    id: "grade11assessment2",
    grade: "11",
    order: 102,
    kicker: "Đánh giá thường xuyên · Cột 2",
    title: "Bài kiểm tra đánh giá thường xuyên cột 2 - Tin học 11",
    subtitle: "Khối 11 · 8 câu trắc nghiệm + 8 nhận định đúng/sai · Tổng điểm 10",
    summary: "Đề kiểm tra tổng hợp kiến thức Bài 3 và Bài 4 (có mật khẩu mở đề từ giáo viên).",
    essay: "",
    isAssessment: true,
    assessmentPassword: "66638",
    questions: [],
    trueFalse: []
  },
  {
    id: "grade11assessment3",
    grade: "11",
    order: 103,
    kicker: "Đánh giá thường xuyên · Cột 3",
    title: "Bài kiểm tra đánh giá thường xuyên cột 3 - Tin học 11",
    subtitle: "Khối 11 · 8 câu trắc nghiệm + 8 nhận định đúng/sai · Tổng điểm 10",
    summary: "Đề kiểm tra tổng hợp kiến thức Bài 5 và Bài 6 (có mật khẩu mở đề từ giáo viên).",
    essay: "",
    isAssessment: true,
    assessmentPassword: "68686868",
    questions: [],
    trueFalse: []
  }
];
