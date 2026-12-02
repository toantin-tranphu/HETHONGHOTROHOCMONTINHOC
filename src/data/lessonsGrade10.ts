import type { LessonDefinition } from "../types/curriculum";

export const GRADE_10_LESSONS: LessonDefinition[] = [
  {
    id: "grade10lesson1",
    grade: "10",
    order: 1,
    kicker: "Bài 1 · Tin học 10",
    title: "Bài 1: Thông tin và xử lí thông tin",
    subtitle: "Khối 10 · Chủ đề: Máy tính và xã hội tri thức",
    summary: "Khái niệm thông tin, dữ liệu, đơn vị đo thông tin (bit, byte, KB, MB, GB, TB) và ưu điểm của thiết bị số.",
    essay: "Em hãy nêu khái niệm thiết bị số và trình bày 3 ưu điểm của việc lưu trữ, xử lý và truyền thông tin bằng thiết bị số.",
    isAssessment: false,
    questions: [
      { q: "Theo ngành Tin học, phát biểu nào sau đây là đúng về khái niệm thông tin?", options: ["Thông tin là tất cả những gì mang lại cho con người hiểu biết", "Thông tin là các dãy bit gồm hai ký hiệu 0 và 1", "Thông tin là tập hợp các văn bản và hình ảnh chưa xử lý", "Thông tin là các tín hiệu điện từ lưu trữ trong bộ nhớ máy tính"], answer: 0, explain: "Thông tin là tất cả những gì mang lại cho con người hiểu biết." },
      { q: "Đơn vị dữ liệu nhỏ nhất mà máy tính có thể truy cập và xử lý theo nhóm quy ước là gì?", options: ["Byte", "Bit", "Kilobyte", "Megabyte"], answer: 1, explain: "Bit là đơn vị nhỏ nhất để biểu diễn và lưu trữ thông tin trong máy tính." },
      { q: "Quá trình xử lý thông tin của máy tính diễn ra theo đúng trình tự nào?", options: ["Tiếp nhận dữ liệu → Xử lý dữ liệu → Đưa ra kết quả", "Xử lý dữ liệu → Tiếp nhận dữ liệu → Đưa ra kết quả", "Đưa ra kết quả → Tiếp nhận dữ liệu → Xử lý dữ liệu", "Tiếp nhận dữ liệu → Đưa ra kết quả → Xử lý dữ liệu"], answer: 0, explain: "Quá trình gồm tiếp nhận dữ liệu, xử lý dữ liệu và đưa ra kết quả." },
      { q: "1 Megabyte (MB) bằng bao nhiêu Kilobyte (KB)?", options: ["1000 KB", "1024 KB", "2048 KB", "8000 KB"], answer: 1, explain: "Các đơn vị đo dữ liệu liền kề hơn kém nhau 1024 lần." },
      { q: "Thiết bị nào sau đây thuộc loại thiết bị số?", options: ["Đồng hồ cơ", "Thẻ nhớ", "Quạt điện cơ", "Đĩa hát nhựa"], answer: 1, explain: "Thẻ nhớ làm việc với dữ liệu số nên là thiết bị số." },
      { q: "Phát biểu nào thể hiện đúng mối quan hệ giữa thông tin và dữ liệu?", options: ["Thông tin và dữ liệu hoàn toàn đồng nhất", "Dữ liệu là ý nghĩa của thông tin trong mọi hoàn cảnh", "Thông tin là ý nghĩa của dữ liệu, còn dữ liệu là các yếu tố thể hiện thông tin", "Dữ liệu có tính toàn vẹn độc lập và không phụ thuộc ngữ cảnh"], answer: 2, explain: "Thông tin là ý nghĩa của dữ liệu, còn dữ liệu là các yếu tố thể hiện thông tin." },
      { q: "Tại sao lưu trữ dữ liệu trên thiết bị số có ưu điểm hơn lưu trữ truyền thống trên giấy?", options: ["Dung lượng lớn, chi phí thấp và tìm kiếm dễ dàng", "Thiết bị số không bao giờ hỏng hoặc mất dữ liệu", "Thiết bị số tự động tạo thông tin không cần dữ liệu đầu vào", "Dữ liệu chỉ có thể thể hiện dưới dạng văn bản"], answer: 0, explain: "Thiết bị số lưu trữ được lượng thông tin lớn, chi phí thấp và hỗ trợ tìm kiếm nhanh." },
      { q: "Một tệp video bài giảng có dung lượng 512 MB. Thẻ nhớ còn trống 2 GB chứa tối đa bao nhiêu tệp như vậy?", options: ["2 tệp", "4 tệp", "8 tệp", "10 tệp"], answer: 1, explain: "2 GB = 2048 MB; 2048 / 512 = 4 tệp." }
    ],
    trueFalse: [
      { q: "Cùng một thông tin có thể được thể hiện bằng nhiều loại dữ liệu khác nhau.", answer: true, explain: "Một thông tin có thể thể hiện dưới dạng văn bản, hình ảnh hoặc video." },
      { q: "Cùng một bộ dữ liệu, các cách xử lý khác nhau luôn luôn chỉ cho ra một thông tin duy nhất.", answer: false, explain: "Cách xử lý khác nhau có thể đem lại những thông tin khác nhau." },
      { q: "Dữ liệu không đầy đủ có thể làm cho thông tin bị sai lệch hoặc không xác định được.", answer: true, explain: "Dữ liệu không đầy đủ có thể làm thông tin sai lệch." },
      { q: "Trong máy tính, việc xử lý thông tin thực chất chính là xử lý dữ liệu.", answer: true, explain: "Thông tin đưa vào máy tính dưới dạng dãy bit được gọi là dữ liệu." },
      { q: "Một Byte là một đơn vị dữ liệu gồm dãy 8 bit liên tiếp.", answer: true, explain: "Byte là một dãy gồm 8 bit." },
      { q: "Lượng dữ liệu 2048 Byte tương đương chính xác với 2 KB.", answer: true, explain: "2048 Byte / 1024 = 2 KB." },
      { q: "Các đơn vị đo dữ liệu liền kề nhau hơn kém nhau 1000 lần.", answer: false, explain: "Các đơn vị liền kề thường hơn kém nhau 1024 lần." },
      { q: "Một đĩa cứng dung lượng 2 TB có thể chứa khối lượng thông tin ngang một thư viện sách của trường đại học.", answer: true, explain: "Dung lượng 2 TB có thể chứa khối lượng thông tin rất lớn, tương đương một thư viện sách." }
    ]
  },
  {
    id: "grade10lesson2",
    grade: "10",
    order: 2,
    kicker: "Bài 2 · Tin học 10",
    title: "Bài 2: Vai trò của thiết bị thông minh và Tin học đối với xã hội",
    subtitle: "Khối 10 · Chủ đề: Thiết bị thông minh, IoT và xã hội số",
    summary: "Đặc điểm thiết bị thông minh, Internet vạn vật (IoT) và các đóng góp lịch sử của Tin học trong xã hội hiện đại.",
    essay: "Em hãy nêu khái niệm thiết bị thông minh và kể tên 3 thiết bị thông minh thông dụng thường gặp trong đời sống hằng ngày.",
    isAssessment: false,
    questions: [
      { q: "Theo Sách giáo khoa Tin học 10, thiết bị thông minh được hiểu là các thiết bị điện tử có đặc điểm nào sau đây?", options: ["Có thể hoạt động một cách tự chủ trong một mức độ nhất định nhờ các phần mềm điều khiển được cài đặt sẵn.", "Chỉ hoạt động rập khuôn theo sự điều khiển thủ công trực tiếp từ con người tại mọi thời điểm.", "Không có khả năng kết nối mạng không dây hay trao đổi dữ liệu với các thiết bị khác.", "Là các máy tính để bàn truyền thống không được cài đặt hệ điều hành và không kết nối Internet."], answer: 0, explain: "Thiết bị thông minh có thể hoạt động tự chủ ở mức độ nhất định nhờ phần mềm điều khiển cài đặt sẵn." },
      { q: "Trong cuộc cách mạng công nghiệp lần thứ tư (4.0), thiết bị thông minh đóng vai trò chủ chốt trong hệ thống nào sau đây?", options: ["Hệ thống cơ khí hóa chạy bằng sức cơ bắp.", "Hệ thống Internet vạn vật (IoT).", "Hệ thống in ấn xếp chữ kim loại truyền thống.", "Hệ thống bưu chính gửi thư tay bằng giấy."], answer: 1, explain: "Thiết bị thông minh đóng vai trò chủ chốt trong các hệ thống Internet vạn vật (IoT)." },
      { q: "Việc sử dụng máy tính để quản lý các quy trình nghiệp vụ giúp xử lý công việc nhanh chóng, chính xác, hiệu quả và tiết kiệm chi phí thuộc lĩnh vực đóng góp nào của Tin học đối với xã hội?", options: ["Tự động hóa.", "Quản lý.", "Giải quyết các bài toán khoa học kỹ thuật.", "Giao tiếp cộng đồng."], answer: 1, explain: "Đây là đóng góp của Tin học trong lĩnh vực quản lý." },
      { q: "Mốc lịch sử năm 1964 đánh dấu sự ra đời của hệ điều hành OS/360 trên dòng máy tính IBM/360. Hệ điều hành này có đặc điểm nổi bật nào?", options: ["Là hệ điều hành đầu tiên đưa ra hầu hết các nguyên lý của hệ điều hành hiện đại.", "Là ngôn ngữ lập trình bậc cao đầu tiên được công bố chính thức.", "Là hệ quản trị cơ sở dữ liệu quan hệ đầu tiên dùng cho máy tính cá nhân.", "Là mạng máy tính diện rộng đầu tiên trên thế giới do Bộ Quốc phòng Mỹ thiết lập."], answer: 0, explain: "OS/360 là hệ điều hành đầu tiên đưa ra hầu hết các nguyên lý của hệ điều hành hiện đại." },
      { q: "Sự kiện phát minh ra World Wide Web (WWW) vào năm nào đã tạo ra phương tiện truy cập Internet dễ dàng và nhất quán trên toàn cầu?", options: ["Năm 1957.", "Năm 1969.", "Năm 1983.", "Năm 1992."], answer: 3, explain: "World Wide Web được phát minh vào năm 1992, tạo phương tiện truy cập Internet dễ dàng và nhất quán." },
      { q: "Giải thích nào sau đây là đúng nhất về lý do đồng hồ lịch vạn niên và máy ảnh số thông thường không phải là thiết bị thông minh?", options: ["Vì đồng hồ lịch vạn niên không có khả năng kết nối, còn máy ảnh số thông thường không hoạt động tự chủ.", "Vì cả hai thiết bị đều là thiết bị cơ học không sử dụng điện năng.", "Vì các thiết bị này có kích thước quá nhỏ gọn không chứa được phần cứng máy tính.", "Vì các thiết bị này chỉ làm việc khi được nối trực tiếp với đường cáp quang Internet."], answer: 0, explain: "Đồng hồ lịch vạn niên không có khả năng kết nối, còn máy ảnh số thông thường không hoạt động tự chủ." },
      { q: "Khái niệm Internet vạn vật (IoT) được định nghĩa đúng nhất là gì?", options: ["Việc kết nối các máy tính để bàn trong một phòng học bằng mạng nội bộ LAN.", "Việc liên kết các thiết bị thông minh với nhau nhằm thu thập, trao đổi và xử lý dữ liệu tự động, tức thời trên diện rộng.", "Việc người dùng nhập dữ liệu bằng bàn phím vào các tệp bảng tính Excel.", "Việc truyền các văn bản in trên giấy qua đường bưu điện giữa các quốc gia."], answer: 1, explain: "IoT là việc liên kết các thiết bị thông minh để thu thập, trao đổi và xử lý dữ liệu tự động, tức thời trên diện rộng." },
      { q: "Trong hệ thống giám sát giao thông thông minh, camera nhận dạng biển số và truyền dữ liệu về trung tâm. Ứng dụng này thể hiện rõ nhất lợi ích nào?", options: ["Thay thế hoàn toàn người dân trong việc sở hữu phương tiện giao thông cá nhân.", "Tự động hóa quy trình giám sát, xử lý dữ liệu tức thời và nâng cao hiệu quả quản lý an toàn giao thông.", "Giảm dung lượng bộ nhớ lưu trữ của các hệ thống máy chủ quản lý nhà nước.", "Loại bỏ hoàn toàn nhu cầu sử dụng sóng truyền thông không dây và kết nối Internet."], answer: 1, explain: "Camera thông minh tự động hóa giám sát, xử lý dữ liệu tức thời và nâng cao hiệu quả quản lý an toàn giao thông." }
    ],
    trueFalse: [
      { q: "Thiết bị thông minh là thiết bị điện tử có thể hoạt động tự chủ, tự thích ứng với hoàn cảnh và kết nối với thiết bị khác để trao đổi dữ liệu.", answer: true, explain: "Đây là đặc điểm của thiết bị thông minh." },
      { q: "Máy tính để bàn thông thường không có sẵn kết nối mạng vẫn được xem là thiết bị thông minh.", answer: false, explain: "Máy tính để bàn không có sẵn kết nối mạng không được xem là thiết bị thông minh." },
      { q: "Tính tự chủ của thiết bị thông minh thể hiện ở khả năng tự phối hợp và tự thích ứng với hoàn cảnh làm việc.", answer: true, explain: "Tự chủ khác với tự động rập khuôn ở khả năng thích ứng với hoàn cảnh." },
      { q: "Điện thoại thông minh và máy tính bảng là những ví dụ điển hình về thiết bị thông minh.", answer: true, explain: "Đây là những thiết bị thông minh thường gặp." },
      { q: "Trong hệ thống thu phí tự động không dừng, thẻ RFID giúp xe qua trạm mà không cần dừng lại trả tiền mặt.", answer: true, explain: "Thẻ RFID giao tiếp qua sóng radio để nhận diện xe và thu phí tự động." },
      { q: "Nhà thông minh cho phép kết nối cảm biến và đồ gia dụng để giám sát, điều khiển từ xa qua Internet.", answer: true, explain: "Smart Home kết nối và điều khiển thiết bị qua Internet." },
      { q: "Ứng dụng phần mềm tin học văn phòng làm giảm chất lượng và hiệu quả hoạt động hành chính.", answer: false, explain: "Tin học văn phòng góp phần tăng chất lượng và hiệu quả hoạt động hành chính." },
      { q: "Xe tự hành là thành tựu của CMCN 4.0, hỗ trợ giảm ùn tắc, ô nhiễm và chi phí vận tải.", answer: true, explain: "Xe tự hành giúp tối ưu hóa hành trình và giảm các chi phí xã hội liên quan." }
    ]
  },
  {
    id: "grade10lesson7",
    grade: "10",
    order: 7,
    kicker: "Bài 7 · Tin học 10",
    title: "Bài 7: Thực hành sử dụng thiết bị số thông dụng",
    subtitle: "Khối 10 · Chủ đề: Trợ thủ số cá nhân và thiết bị di động",
    summary: "Cấu tạo, nút điều khiển, hệ điều hành di động (iOS, Android), quản lý tệp và kết nối không dây trên PDA.",
    essay: "Em hãy nêu khái niệm Trợ thủ số cá nhân (PDA), chỉ ra 3 đặc điểm quan trọng của PDA và kể tên 3 thiết bị PDA phổ biến trong thực tế.",
    isAssessment: false,
    questions: [
      { q: "Cụm từ tiếng Anh PDA là viết tắt của thuật ngữ nào?", options: ["Personal Digital Assistant", "Personal Data Assistant", "Portable Digital Assistant", "Public Digital Assistant"], answer: 0, explain: "PDA là viết tắt của Personal Digital Assistant (Trợ thủ số cá nhân)." },
      { q: "Phần lớn các thiết bị số cá nhân di động và máy tính bảng hiện nay sử dụng hai hệ điều hành phổ biến nào?", options: ["Windows và macOS", "Android và Windows Phone", "iOS và Android", "iOS và Linux"], answer: 2, explain: "Hai hệ điều hành phổ biến là iOS của Apple và Android của Google." },
      { q: "Trên điện thoại thông minh, nút khóa vật lý ở bên thân máy có chức năng trực tiếp nào?", options: ["Điều chỉnh âm lượng", "Bật máy hoặc tắt màn hình", "Mở ứng dụng Quản lý tệp", "Khởi động lại Android"], answer: 1, explain: "Nút khóa dùng để bật máy hoặc tắt màn hình." },
      { q: "Nhóm chức năng nào thuộc về các chức năng thiết yếu của điện thoại thông minh?", options: ["Chụp ảnh, nghe nhạc, trình duyệt web", "Gọi điện, nhắn tin, quản lý danh bạ", "Học trực tuyến, lưu trữ Google Drive", "Xem phim, lịch, báo thức"], answer: 1, explain: "Gọi điện, nhắn tin và quản lý danh bạ là các chức năng thiết yếu." },
      { q: "Ảnh chụp bằng điện thoại thông minh mặc định được lưu trong thư mục nào?", options: ["Document", "Download", "Camera trong DCIM", "Screenshots trong Documents"], answer: 2, explain: "Ảnh chụp thường được lưu trong thư mục Camera thuộc DCIM." },
      { q: "Kết nối nào không phải là kết nối không dây phổ biến trên PDA hiện nay?", options: ["Wifi", "Bluetooth", "Sóng vô tuyến 3G/4G/5G", "Hồng ngoại"], answer: 3, explain: "Wifi, Bluetooth và sóng vô tuyến là các kết nối phổ biến; hồng ngoại không còn phổ biến." },
      { q: "Trên Android, nút ảo Overview (Tổng quan) có chức năng gì?", options: ["Trở về màn hình chính", "Quay lại màn hình trước đó", "Hiển thị danh sách ứng dụng đang chạy", "Mở cài đặt hệ thống"], answer: 2, explain: "Overview hiển thị danh sách các ứng dụng đang chạy." },
      { q: "Muốn sao chép ảnh từ điện thoại sang máy tính qua kết nối có dây, cần sử dụng gì?", options: ["Thẻ nhớ SD", "Cáp kết nối USB", "Cáp mạng LAN", "Tai nghe Bluetooth"], answer: 1, explain: "Cáp USB kết nối cổng sạc điện thoại với cổng USB của máy tính." }
    ],
    trueFalse: [
      { q: "Thanh trạng thái ở đầu màn hình hiển thị thông tin kết nối, thời gian và phần trăm pin.", answer: true, explain: "Thanh trạng thái hiển thị các thông tin cơ bản như kết nối, thời gian và pin." },
      { q: "Thanh truy cập nhanh chỉ xuất hiện duy nhất tại trang đầu tiên của màn hình chính.", answer: false, explain: "Thanh truy cập nhanh thường được lặp lại ở cuối các trang màn hình chính." },
      { q: "Hệ thống tệp trên điện thoại thông minh được tổ chức theo cấu trúc phân cấp tương tự máy tính.", answer: true, explain: "Tệp và thư mục trên điện thoại được tổ chức theo cấu trúc phân cấp." },
      { q: "Chạm và giữ một tệp sẽ lập tức xóa tệp mà không cần xác nhận.", answer: false, explain: "Chạm và giữ mở bảng lệnh như sao chép, di chuyển, chia sẻ hoặc xóa." },
      { q: "PDA là thiết bị số tích hợp nhiều chức năng, nhỏ gọn và có khả năng kết nối mạng.", answer: true, explain: "Đây là các đặc điểm quan trọng của Trợ thủ số cá nhân." },
      { q: "Người dùng chỉ có thể sử dụng ứng dụng do nhà sản xuất cài sẵn.", answer: false, explain: "Người dùng có thể cài thêm ứng dụng từ Play Store hoặc App Store." },
      { q: "Có thể sử dụng dịch vụ lưu trữ đám mây như Google Drive và OneDrive trên điện thoại thông minh.", answer: true, explain: "Điện thoại thông minh hỗ trợ đăng ký và sử dụng các dịch vụ lưu trữ đám mây." },
      { q: "Nút Home trên Android hiển thị tất cả các ứng dụng đang chạy ẩn.", answer: false, explain: "Home đưa về màn hình chính; Overview mới hiển thị các ứng dụng đang chạy." }
    ]
  },
  {
    id: "grade10lesson8",
    grade: "10",
    order: 8,
    kicker: "Bài 8 · Tin học 10",
    title: "Bài 8: Mạng máy tính, IoT và điện toán đám mây",
    subtitle: "Khối 10 · Chủ đề: LAN, Internet, IoT và Cloud Computing",
    summary: "Phân biệt LAN và Internet, vai trò của Switch/Router, kiến trúc IoT và các mô hình dịch vụ đám mây (SaaS, IaaS).",
    essay: "Em hãy nêu định nghĩa dịch vụ điện toán đám mây và kể tên 3 loại hình dịch vụ điện toán đám mây cơ bản.",
    isAssessment: false,
    questions: [
      { q: "Mạng máy tính có phạm vi địa lý nhỏ như trong một gia đình, trường học hay cơ quan được gọi là gì?", options: ["Mạng cục bộ (LAN).", "Mạng diện rộng (WAN).", "Mạng toàn cầu (Internet).", "Mạng vạn vật (IoT)."], answer: 0, explain: "Mạng LAN có phạm vi địa lý nhỏ như gia đình, trường học hoặc cơ quan." },
      { q: "Trong mô hình mạng cục bộ (LAN), thiết bị nào có chức năng chuyển tiếp dữ liệu trong nội bộ mạng LAN?", options: ["Bộ định tuyến (Router).", "Bộ chuyển mạch (Switch).", "Máy chủ (Server).", "Máy in mạng (Network Printer)."], answer: 1, explain: "Switch chuyển tiếp dữ liệu đến đúng thiết bị trong mạng LAN." },
      { q: "Việc phân phối các tài nguyên công nghệ thông tin theo nhu cầu qua Internet với chính sách thanh toán theo mức sử dụng hoặc miễn phí được gọi là gì?", options: ["Kết nối vạn vật (IoT).", "Điện toán đám mây (Cloud Computing).", "Mạng diện rộng (WAN).", "Dịch vụ báo điện tử."], answer: 1, explain: "Đó là dịch vụ điện toán đám mây." },
      { q: "Dịch vụ cung cấp quyền sử dụng các phần mềm ứng dụng chạy trên hạ tầng đám mây như Google Docs, Zoom được viết tắt là gì?", options: ["IaaS.", "PaaS.", "SaaS.", "IoT."], answer: 2, explain: "SaaS là Software as a Service, tức phần mềm như một dịch vụ." },
      { q: "Internet of Things (IoT) được định nghĩa là khái niệm nào sau đây?", options: ["Mạng cục bộ kết nối các máy tính cá nhân trong một tòa nhà.", "Việc liên kết các thiết bị thông minh để tự động thu thập, trao đổi và xử lý dữ liệu.", "Dịch vụ cho thuê hạ tầng máy chủ ảo và thiết bị lưu trữ qua Internet.", "Nền tảng học trực tuyến cung cấp kho tri thức khổng lồ cho người dùng."], answer: 1, explain: "IoT liên kết các thiết bị thông minh để tự động thu thập, trao đổi và xử lý dữ liệu." },
      { q: "Khi máy tính trong mạng LAN gửi dữ liệu đến máy tính nằm ngoài LAN, Router sẽ xử lý gói dữ liệu như thế nào?", options: ["Hủy bỏ gói dữ liệu.", "Chuyển tiếp gói dữ liệu qua cổng Internet để đi ra ngoài mạng LAN.", "Gửi ngược gói dữ liệu về Switch.", "Lưu trữ và chờ người dùng điều khiển."], answer: 1, explain: "Router chuyển tiếp gói dữ liệu qua cổng Internet để ra ngoài mạng LAN." },
      { q: "Vì sao dịch vụ báo điện tử không phải là dịch vụ điện toán đám mây?", options: ["Vì báo điện tử không dùng Internet.", "Vì báo điện tử chỉ cung cấp trang web thông thường, không phải dịch vụ thuê hay chia sẻ tài nguyên phần mềm/phần cứng.", "Vì báo điện tử bắt buộc trả phí hằng tháng.", "Vì báo điện tử chỉ hoạt động trên WAN."], answer: 1, explain: "Đọc báo điện tử là sử dụng trang web, không phải thuê bao hoặc chia sẻ tài nguyên CNTT." },
      { q: "Lợi ích trực tiếp nhất của thu phí đường bộ không dừng ETC dùng thẻ RFID đối với tài xế là gì?", options: ["Xe đi liên tục qua trạm không cần dừng trả tiền mặt, giảm thời gian chờ.", "Tự động thay đổi biển số xe.", "Tự động định tuyến đường ngắn nhất.", "Xe vận hành tự động không cần người lái."], answer: 0, explain: "RFID giúp nhận diện và thu phí tự động, giảm thời gian chờ tại trạm." }
    ],
    trueFalse: [
      { q: "Mạng LAN có phạm vi địa lý nhỏ, còn Internet có quy mô toàn cầu.", answer: true, explain: "Đây là khác biệt về phạm vi địa lý giữa LAN và Internet." },
      { q: "Mạng LAN có chủ sở hữu xác định, còn Internet không thuộc sở hữu riêng của một cá nhân hay tổ chức.", answer: true, explain: "LAN thường thuộc một gia đình, cơ quan hoặc tổ chức; Internet không có chủ sở hữu duy nhất." },
      { q: "Các máy tính trong LAN bắt buộc phải kết nối trực tiếp với nhau thông qua Router.", answer: false, explain: "Thiết bị trong LAN có thể kết nối qua Switch, Hub hoặc Wi-Fi; Router dùng khi kết nối ra ngoài." },
      { q: "Internet là mạng diện rộng kết nối các LAN, WAN và máy tính thông qua các nhà cung cấp ISP.", answer: true, explain: "Internet liên kết nhiều mạng thông qua các nhà cung cấp dịch vụ Internet." },
      { q: "Trong mạng IoT, thiết bị thông minh bắt buộc chỉ được kết nối duy nhất qua Internet.", answer: false, explain: "Thiết bị IoT còn có thể kết nối qua LAN, Bluetooth, sóng radio hoặc hồng ngoại." },
      { q: "Lưu trữ hình ảnh trên Google Drive hoặc Dropbox là ví dụ về dịch vụ IaaS.", answer: true, explain: "Các dịch vụ này cung cấp không gian lưu trữ theo nhu cầu, thuộc nhóm hạ tầng như một dịch vụ." },
      { q: "Điện toán đám mây giúp tiết kiệm chi phí vì không phải tự mua sắm và vận hành toàn bộ phần cứng, phần mềm.", answer: true, explain: "Người dùng sử dụng tài nguyên theo nhu cầu thay vì tự đầu tư toàn bộ hạ tầng." },
      { q: "Công tơ điện tử tự động gửi chỉ số điện về trung tâm dữ liệu qua Internet là một ứng dụng IoT.", answer: true, explain: "Công tơ kết nối và tự động trao đổi dữ liệu, là một ứng dụng IoT." }
    ]
  },
  {
    id: "grade10lesson9",
    grade: "10",
    order: 9,
    kicker: "Bài 9 · Tin học 10",
    title: "Bài 9: An toàn trên không gian mạng",
    subtitle: "Khối 10 · Chủ đề: Nguy cơ, phần mềm độc hại và bảo vệ thông tin",
    summary: "Phòng tránh bắt nạt trên mạng, nhận diện Malware (Virus, Worm, Trojan, Keylogger) và sử dụng Windows Defender.",
    essay: "Em hãy nêu định nghĩa phần mềm độc hại (Malware) và kể tên 3 loại phần mềm độc hại chính được giới thiệu trong Bài 9.",
    isAssessment: false,
    questions: [
      { q: "Hành vi nào sau đây là một nguy cơ mất an toàn chính khi tham gia không gian mạng?", options: ["Cập nhật hệ điều hành thường xuyên", "Đăng tải, phát tán tin giả và thông tin phản văn hóa", "Quét virus định kỳ", "Lưu trữ dữ liệu trên dịch vụ đám mây uy tín"], answer: 1, explain: "Tin giả và thông tin phản văn hóa là một nguy cơ mất an toàn trên không gian mạng." },
      { q: "Phần mềm độc hại (Malware) được định nghĩa là gì?", options: ["Phần mềm tối ưu hóa máy tính", "Ứng dụng miễn phí trên Internet", "Phần mềm được viết ra với ý đồ xấu, gây hại cho người dùng", "Chương trình bị lỗi kỹ thuật"], answer: 2, explain: "Malware là phần mềm được viết ra với ý đồ xấu, gây hại cho người dùng." },
      { q: "Loại phần mềm độc hại nào chỉ là đoạn mã và phải gắn với phần mềm khác mới phát tác?", options: ["Worm", "Virus máy tính", "Trojan", "Rootkit"], answer: 1, explain: "Virus không phải chương trình hoàn chỉnh và cần gắn với phần mềm khác để lây lan." },
      { q: "Phần mềm gián điệp nào ghi lại hoạt động của bàn phím và chuột?", options: ["Keylogger", "Backdoor", "Rootkit", "Worm"], answer: 0, explain: "Keylogger ngầm ghi hoạt động bàn phím và chuột." },
      { q: "Windows Defender Quick scan thực hiện chức năng nào?", options: ["Quét tất cả ổ đĩa", "Quét các tệp chương trình ở thư mục có nguy cơ cao", "Chỉ quét thư mục do người dùng chọn", "Quét mã độc ngoại tuyến"], answer: 1, explain: "Quick scan quét các thư mục và tệp chương trình nơi virus thường lây nhiễm." },
      { q: "Vì sao cần cẩn trọng khi truy cập Internet qua Wi-Fi công cộng?", options: ["Luôn có tốc độ chậm", "Hầu hết không mã hóa thông tin khi truyền", "Tự động xóa tài khoản", "Không cho truy cập mạng xã hội"], answer: 1, explain: "Hầu hết trạm Wi-Fi công cộng không mã hóa thông tin khi truyền." },
      { q: "Điểm khác nhau căn bản giữa Worm và Virus là gì?", options: ["Worm không lây qua mạng", "Worm là chương trình hoàn chỉnh tự lây, Virus phải gắn vào phần mềm khác", "Worm chỉ trộm thông tin", "Virus chỉ hoạt động khi được cho phép"], answer: 1, explain: "Worm là chương trình hoàn chỉnh có thể tự lây; Virus là mã độc cần phần mềm chủ." },
      { q: "Nhận email lạ có liên kết nhận thưởng, người dùng nên làm gì?", options: ["Nhấp vào liên kết", "Chia sẻ cho bạn bè", "Không mở liên kết và xóa email", "Tải tệp đính kèm rồi mở"], answer: 2, explain: "Không mở liên kết khi chưa biết rõ độ an toàn và nên xóa email đáng ngờ." }
    ],
    trueFalse: [
      { q: "Bắt nạt trên mạng có thể xảy ra dai dẳng, bất cứ lúc nào và kẻ bắt nạt có thể ẩn danh.", answer: true, explain: "Đây là đặc điểm của bắt nạt trên không gian mạng." },
      { q: "Khi bị bắt nạt trên mạng, nạn nhân nên tranh luận gay gắt và xỉ vả lại kẻ bắt nạt.", answer: false, explain: "Không nên trả lời hay tranh luận; cần lưu bằng chứng và tìm người hỗ trợ." },
      { q: "Lưu giữ tin nhắn, hình ảnh và bài viết là biện pháp cần thiết khi bị bắt nạt trên mạng.", answer: true, explain: "Bằng chứng giúp gia đình, nhà trường hoặc cơ quan chức năng xử lý sự việc." },
      { q: "Khi sự việc nghiêm trọng, nạn nhân cần báo cơ quan công an kèm bằng chứng.", answer: true, explain: "Đây là biện pháp được khuyến cáo khi sự việc trở nên nghiêm trọng." },
      { q: "Windows Defender được tích hợp trong Windows 10 và tự động cập nhật mẫu virus qua Windows Update.", answer: true, explain: "Defender chạy ngầm và được cập nhật qua Windows Update." },
      { q: "Muốn quét một thư mục cụ thể, trong Scan options cần chọn Full scan.", answer: false, explain: "Quét thư mục cụ thể dùng Custom scan; Full scan quét toàn bộ ổ đĩa." },
      { q: "Có thể nháy chuột phải vào thư mục và chọn Scan with Microsoft Defender để quét nhanh.", answer: true, explain: "Windows hỗ trợ quét thư mục từ menu chuột phải." },
      { q: "Nên cài đặt nhiều phần mềm diệt virus khác nhau cùng lúc để tăng an toàn.", answer: false, explain: "Cài nhiều phần mềm có thể gây xung đột; không được khuyến cáo trong phòng thực hành." }
    ]
  },
  {
    id: "grade10lesson10",
    grade: "10",
    order: 10,
    kicker: "Bài 10 · Tin học 10",
    title: "Bài 10: Thực hành khai thác tài nguyên trên Internet",
    subtitle: "Khối 10 · Chủ đề: Google Translate và kho học liệu mở",
    summary: "Khai thác Google Translate (dịch văn bản, tệp, phát âm) và tìm kiếm học liệu số trên kho học liệu mở igiaoduc.vn.",
    essay: "Em hãy trình bày khái niệm Ngôn ngữ nguồn và Ngôn ngữ đích trong Google Translate, đồng thời xác định vị trí của hai khung ngôn ngữ trên giao diện.",
    isAssessment: false,
    questions: [
      { q: "Địa chỉ trang web chính thức của phần mềm dịch đa ngữ Google Translate là gì?", options: ["https://translate.google.com/", "https://translate.google.vn/", "https://google.translate.com/", "https://dictionary.google.com/"], answer: 0, explain: "Địa chỉ được giới thiệu là https://translate.google.com/." },
      { q: "Trong giao diện Google Translate, khung bên phải màn hình dùng để làm gì?", options: ["Nhập văn bản bằng micro", "Chứa kết quả dịch của ngôn ngữ đích", "Tải tệp tài liệu lên để dịch", "Hiển thị toàn bộ ngôn ngữ hỗ trợ"], answer: 1, explain: "Khung bên phải chứa kết quả dịch của ngôn ngữ đích." },
      { q: "Địa chỉ kho học liệu mở trực tuyến của Bộ Giáo dục và Đào tạo là gì?", options: ["https://hoc10.vn/", "https://sachsoft.vn/", "https://igiaoduc.vn/", "https://taphuan.nxbgd.vn/"], answer: 2, explain: "Kho học liệu mở được giới thiệu tại https://igiaoduc.vn/." },
      { q: "Danh mục thư mục cấp một trên igiaoduc.vn gồm những mục nào?", options: ["Bài giảng điện tử, Sách bài tập và Dư địa chí", "Học liệu số, Sách giáo khoa và Dư địa chí", "Học liệu số, Sách tham khảo và Đề thi trực tuyến", "Sách giáo khoa, Sách giáo viên và Video bài giảng"], answer: 1, explain: "Ba mục là Học liệu số, Sách giáo khoa và Dư địa chí." },
      { q: "Để nghe máy tính phát âm đoạn văn bản đã dịch, người dùng nháy vào biểu tượng nào?", options: ["Micro", "Loa", "Mũi tên hai chiều", "Trang tài liệu"], answer: 1, explain: "Biểu tượng loa phát âm bản dịch." },
      { q: "Nút mũi tên hai chiều trên Google Translate có chức năng gì?", options: ["Xóa văn bản nguồn", "Sao chép kết quả dịch", "Đảo vai trò ngôn ngữ nguồn và ngôn ngữ đích", "Chuyển sang nhập giọng nói"], answer: 2, explain: "Nút này tráo đổi ngôn ngữ nguồn và ngôn ngữ đích." },
      { q: "Google Translate hỗ trợ tải lên những định dạng tệp nào để dịch?", options: ["Word, Excel, PowerPoint và PDF", "JPG, MP3, MP4 và Word", "Python, PNG, Excel và PDF", "ZIP, Word, WAV và PowerPoint"], answer: 0, explain: "Các định dạng được nêu là Word, Excel, PowerPoint và PDF." },
      { q: "Sau lần nháy loa đầu tiên đọc ở tốc độ bình thường, làm thế nào để nghe chậm hơn?", options: ["Giữ Shift và nháy loa", "Nháy loa lần thứ hai", "Nháy đúp liên tiếp", "Nháy phải và chọn đọc chậm"], answer: 1, explain: "Nháy loa lần thứ hai để nghe với tốc độ chậm hơn." }
    ],
    trueFalse: [
      { q: "Ngôn ngữ nguồn là ngôn ngữ đầu vào cần dịch và nằm ở khung bên trái.", answer: true, explain: "Ngôn ngữ nguồn là đầu vào, hiển thị ở khung bên trái." },
      { q: "Nhập văn bản bằng giọng nói yêu cầu máy tính có micro.", answer: true, explain: "Micro cần thu âm giọng nói đầu vào." },
      { q: "Bản dịch tự động luôn hoàn toàn chính xác nên không cần kiểm tra lại.", answer: false, explain: "Bản dịch có thể chưa trau chuốt hoặc còn nhầm lẫn." },
      { q: "Có thể sao chép kết quả dịch bằng Ctrl+C rồi dán vào Word bằng Ctrl+V.", answer: true, explain: "Đây là quy trình lấy kết quả dịch sang tệp Word." },
      { q: "Khái niệm học liệu mở được dùng rộng rãi từ năm 2002 khi MIT đưa nội dung giảng dạy lên Internet.", answer: true, explain: "MIT công bố nội dung giảng dạy miễn phí trên Internet năm 2002." },
      { q: "Cây thư mục đa cấp của igiaoduc.vn nằm ở bên phải màn hình.", answer: false, explain: "Cây thư mục nằm ở bên trái màn hình." },
      { q: "Thư mục cấp ba của Học liệu số và Sách giáo khoa được phân theo các môn học.", answer: true, explain: "Các thư mục cấp ba được triển khai chi tiết theo môn học." },
      { q: "Để xem bài giảng, nháy ảnh học liệu, mở mô tả rồi chọn Học trực tuyến.", answer: true, explain: "Đó là quy trình khai thác bài giảng điện tử." }
    ]
  },
  {
    id: "grade10lesson11",
    grade: "10",
    order: 11,
    kicker: "Bài 11 · Tin học 10",
    title: "Bài 11: Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền",
    subtitle: "Khối 10 · Chủ đề: Ứng xử số và quyền tác giả",
    summary: "Quy định pháp luật về ứng xử trên môi trường số, quyền nhân thân và quyền tài sản trong bảo hộ bản quyền sản phẩm số.",
    essay: "Trình bày khái niệm Quyền tác giả và kể tên 02 nhóm quyền cấu thành Quyền tác giả theo quy định của Luật Sở hữu trí tuệ Việt Nam.",
    isAssessment: false,
    questions: [
      { q: "Theo Sách giáo khoa Tin học 10, hành vi nào sau đây là hành vi vi phạm pháp luật khi giao tiếp trên môi trường số?", options: ["Công bố thông tin cá nhân hay tổ chức mà không được phép gây ảnh hưởng đến uy tín và danh dự.", "Tranh luận ôn hòa và tôn trọng ý kiến của người đối thoại trên các diễn đàn mạng xã hội.", "Cài đặt mật khẩu cá nhân có độ bảo mật cao để bảo vệ tài khoản người dùng.", "Đăng tải bài viết khuyến khích chia sẻ các tấm gương người tốt việc tốt trong xã hội."], answer: 0, explain: "Công bố thông tin cá nhân hay tổ chức khi chưa được phép và gây ảnh hưởng đến uy tín, danh dự là hành vi vi phạm pháp luật." },
      { q: "Theo Luật Công nghệ thông tin, hành vi nào bị nghiêm cấm khi cung cấp, trao đổi, truyền đưa thông tin số?", options: ["Khuyến khích người dùng đăng ký tài khoản mạng xã hội bằng tên thật.", "Xuyên tạc, vu khống, xúc phạm uy tín của tổ chức, danh dự, nhân phẩm của công dân.", "Mua quyền sử dụng phần mềm máy tính theo đúng số lượng máy tính được cấp phép.", "Kiểm tra độ chính xác và tính hợp pháp của tin tức trước khi chia sẻ lên mạng."], answer: 1, explain: "Xuyên tạc, vu khống và xúc phạm uy tín, danh dự, nhân phẩm là hành vi bị nghiêm cấm." },
      { q: "Quyền tác giả đối với tác phẩm do tổ chức, cá nhân sáng tạo ra hoặc sở hữu bao gồm những quyền nào?", options: ["Quyền sở hữu công nghiệp và quyền sở hữu tài sản.", "Quyền nhân thân và quyền tài sản.", "Quyền công bố tác phẩm và quyền sở hữu trí tuệ.", "Quyền tác giả và quyền cấp phép kinh doanh."], answer: 1, explain: "Quyền tác giả bao gồm quyền nhân thân và quyền tài sản." },
      { q: "Quyền nào thuộc nhóm quyền nhân thân của tác giả?", options: ["Cho thuê bản gốc hoặc bản sao chương trình máy tính.", "Đặt tên cho tác phẩm và đứng tên thật hoặc bút danh trên tác phẩm.", "Truyền đạt tác phẩm đến công chúng qua mạng máy tính.", "Làm tác phẩm phái sinh từ tác phẩm gốc."], answer: 1, explain: "Đặt tên và đứng tên trên tác phẩm là quyền nhân thân; các lựa chọn còn lại thuộc quyền tài sản." },
      { q: "Đặc tính nào của sản phẩm số khiến vi phạm bản quyền dễ diễn ra và gây thiệt hại lớn?", options: ["Khó sao chép và chi phí tạo ra bản sao rất đắt đỏ.", "Chỉ cài đặt được trên một máy tính duy nhất và không thể chia sẻ.", "Dễ sao chép với chi phí rất thấp và dễ phát tán trên quy mô lớn.", "Không thể lưu trữ hoặc phát tán trên Internet."], answer: 2, explain: "Sản phẩm số dễ sao chép với chi phí thấp và dễ phát tán trên quy mô lớn." },
      { q: "Sự khác biệt căn bản giữa mua bản quyền phần mềm và mua quyền sử dụng phần mềm là gì?", options: ["Mua bản quyền không được kinh doanh tác phẩm, mua quyền sử dụng được sở hữu toàn bộ tác phẩm.", "Mua bản quyền có quyền thực hiện các hoạt động kinh doanh tác phẩm, mua quyền sử dụng chỉ được dùng theo điều khoản cấp phép.", "Mua bản quyền chỉ được cài đặt trên một máy tính, mua quyền sử dụng được cài đặt trên tất cả máy tính.", "Mua bản quyền là hành vi vi phạm pháp luật, mua quyền sử dụng là hành vi tuân thủ đạo đức."], answer: 1, explain: "Mua bản quyền cho phép thực hiện hoạt động kinh doanh theo quy định; mua quyền sử dụng chỉ cho phép dùng trong giới hạn cấp phép." },
      { q: "Tại sao chia sẻ lại một tin giả trên mạng xã hội vẫn có thể là hành vi vi phạm pháp luật?", options: ["Vì việc chia sẻ thông tin là hành vi xâm phạm mã nguồn phần mềm.", "Vì chia sẻ lại tin giả là tiếp tay cho hành vi tung tin giả gây hoang mang dư luận.", "Vì pháp luật nghiêm cấm tất cả hoạt động chia sẻ thông tin cá nhân.", "Vì người chia sẻ lại tin giả luôn là người trực tiếp bịa đặt thông tin."], answer: 1, explain: "Chia sẻ lại tin giả là tiếp tay cho hành vi tung tin giả." },
      { q: "Lan mua phần mềm có bản quyền cho một máy rồi cài thêm cho máy của bạn. Hành vi này được đánh giá thế nào?", options: ["Lan không vi phạm vì đã mua đĩa bằng tiền cá nhân.", "Lan vi phạm bản quyền vì quyền sử dụng tính theo số máy được cấp phép.", "Lan chỉ vi phạm chuẩn mực đạo đức bạn bè.", "Lan không vi phạm vì chỉ cài đặt giúp bạn."], answer: 1, explain: "Quyền sử dụng phần mềm tính theo số máy được cấp phép cài đặt." }
    ],
    trueFalse: [
      { q: "Không trực tiếp sáng tác tin giả nhưng chia sẻ lại tin giả gây hoang mang dư luận vẫn có thể bị xử lý.", answer: true, explain: "Chia sẻ lại tin giả là tiếp tay cho hành vi tung tin giả." },
      { q: "Người dùng có quyền đăng tải và chia sẻ mọi thông tin lên mạng xã hội miễn là thông tin đó không phải tin bịa đặt.", answer: false, explain: "Thông tin bí mật, xúc phạm danh dự hoặc xâm phạm quyền riêng tư vẫn có thể bị cấm." },
      { q: "Công bố thông tin cá nhân của người khác khi chưa được sự đồng ý của họ là hành vi vi phạm pháp luật.", answer: true, explain: "Công bố thông tin cá nhân chưa được cho phép có thể xâm phạm quyền riêng tư và danh dự." },
      { q: "Đưa tin không vi phạm pháp luật vẫn cần cân nhắc hậu quả dưới góc độ đạo đức và chuẩn mực xã hội.", answer: true, explain: "Người dùng cần có trách nhiệm với tác động xã hội của thông tin." },
      { q: "Bẻ khóa phần mềm đồ họa để sử dụng cá nhân là hành vi vi phạm bản quyền.", answer: true, explain: "Bẻ khóa phần mềm xâm phạm quyền tài sản và quyền tác giả." },
      { q: "Sao chép mã nguồn phần mềm của người khác để làm sản phẩm riêng mà không được cho phép là chiếm đoạt mã phần mềm.", answer: true, explain: "Sao chép và sử dụng mã nguồn không được phép là hành vi xâm phạm quyền tác giả." },
      { q: "Mượn tài khoản học trực tuyến của bạn để cùng truy cập theo sự đồng ý của bạn là hành vi phá khóa phần mềm.", answer: false, explain: "Mượn tài khoản theo sự đồng ý không phải là hành vi phá khóa phần mềm." },
      { q: "Tự ý chỉnh sửa, chuyển thể và phân phối phần mềm của tác giả khác khi chưa được cho phép là vi phạm quyền tác giả.", answer: true, explain: "Chỉnh sửa, làm tác phẩm phái sinh và phân phối khi chưa được phép là vi phạm quyền tác giả." }
    ]
  },
  {
    id: "grade10lesson12",
    grade: "10",
    order: 12,
    kicker: "Bài 12 · Tin học 10",
    title: "Bài 12: Phần mềm thiết kế đồ họa",
    subtitle: "Khối 10 · Chủ đề: Thiết kế đồ họa điểm ảnh, đồ họa vectơ và Inkscape",
    summary: "Phân biệt đồ họa bitmap và đồ họa vectơ, làm quen giao diện Inkscape, lớp đối tượng và chọn màu tô/viền.",
    essay: "Em hãy trình bày khái niệm thiết kế đồ họa và nêu sự khác nhau cơ bản giữa đồ họa điểm ảnh (bitmap) và đồ họa vectơ (vector) về định nghĩa toán học và tính chất khi phóng to hình ảnh.",
    isAssessment: false,
    questions: [
      { q: "Thiết kế đồ họa (graphic design) được định nghĩa là gì?", options: ["Quá trình thiết kế các thông điệp truyền thông bằng hình ảnh, chữ viết kết hợp với ý tưởng để truyền tải thông tin đến người xem.", "Quá trình tự động hóa việc lập trình xử lý các tệp ảnh chụp trên máy tính bằng các thuật toán đồ họa nâng cao.", "Quá trình chuyển đổi toàn bộ hình ảnh điểm ảnh thành đồ họa vectơ nhằm phục vụ cho mục đích in ấn khổ lớn.", "Quá trình tạo ra các bản vẽ kỹ thuật ba chiều bằng phần mềm mã nguồn mở để phục vụ sản xuất công nghiệp."], answer: 0, explain: "Thiết kế đồ họa là quá trình thiết kế thông điệp truyền thông bằng hình ảnh, chữ viết và ý tưởng." },
      { q: "Trong đồ họa điểm ảnh (bitmap), hình ảnh được tạo thành từ yếu tố nào?", options: ["Các phương trình toán học xác định đường nét.", "Các tập hợp điểm ảnh (pixel), trong đó mỗi điểm ảnh có màu sắc riêng.", "Các đối tượng hình khối được lưu trữ dưới dạng thuật toán.", "Các đường giới hạn vectơ không bị ảnh hưởng khi co giãn."], answer: 1, explain: "Ảnh bitmap được tạo thành từ các điểm ảnh, mỗi điểm ảnh có màu riêng." },
      { q: "Phần mềm Inkscape lưu sản phẩm đồ họa vectơ dưới dạng tệp có phần mở rộng mặc định nào?", options: [".png", ".jpg", ".svg", ".bmp"], answer: 2, explain: "Inkscape lưu sản phẩm đồ họa vectơ với phần mở rộng .svg." },
      { q: "Trong Inkscape, để chọn màu viền (Stroke Color) từ Bảng màu, cần thao tác nào?", options: ["Nhấn Ctrl khi chọn màu.", "Nhấn Alt khi chọn màu.", "Nhấn Shift khi chọn màu.", "Nháy đúp chuột vào màu."], answer: 2, explain: "Giữ phím Shift khi chọn màu trên Bảng màu để chọn màu viền." },
      { q: "Thứ tự xuất hiện mặc định của các đối tượng trong Inkscape được quy định thế nào?", options: ["Đối tượng vẽ trước ở lớp trên.", "Đối tượng vẽ trước ở lớp dưới, đối tượng vẽ sau ở lớp trên.", "Tất cả cùng một lớp.", "Thứ tự được sắp xếp ngẫu nhiên."], answer: 1, explain: "Đối tượng vẽ sau nằm trên đối tượng vẽ trước." },
      { q: "Khi phóng to hình ảnh đồ họa vectơ, chất lượng hình ảnh thay đổi thế nào?", options: ["Bị nhòe và xuất hiện ô vuông pixel.", "Vẫn giữ nguyên độ sắc nét, không bị vỡ hình.", "Bị biến dạng màu sắc.", "Dung lượng tự động tăng theo kích thước."], answer: 1, explain: "Đồ họa vectơ dựa trên phương trình toán học nên có thể co giãn mà không giảm độ nét." },
      { q: "Vì sao đồ họa vectơ thường được ưu tiên khi thiết kế logo hoặc biển quảng cáo?", options: ["Có màu sắc chân thực hơn ảnh chụp.", "Có thể co giãn và in ở nhiều kích thước mà vẫn sắc nét.", "Chỉnh sửa được ánh sáng của máy in.", "Luôn có dung lượng nhỏ nhất."], answer: 1, explain: "Đồ họa vectơ giữ độ sắc nét khi phóng to, phù hợp với logo và biển quảng cáo." },
      { q: "Trong Inkscape, hình chữ nhật đỏ che khuất ngôi sao vàng. Thao tác nào giúp ngôi sao nổi lên?", options: ["Chọn hình chữ nhật và đưa đối tượng xuống lớp dưới.", "Giữ Shift và chọn màu đỏ.", "Xóa hình chữ nhật.", "Lưu rồi mở lại tệp."], answer: 0, explain: "Đưa hình chữ nhật xuống lớp dưới để ngôi sao ở lớp trên hiển thị." }
    ],
    trueFalse: [
      { q: "Adobe Photoshop và GIMP chuyên dùng để tạo và chỉnh sửa đồ họa vectơ.", answer: false, explain: "Photoshop và GIMP chủ yếu xử lý ảnh bitmap; Inkscape chuyên về đồ họa vectơ." },
      { q: "Inkscape là phần mềm mã nguồn mở miễn phí để tạo và chỉnh sửa đồ họa vectơ.", answer: true, explain: "Inkscape là phần mềm mã nguồn mở, miễn phí và chuyên về đồ họa vectơ." },
      { q: "Phần hình vẽ nằm trong khu vực Trang in của Inkscape là phần được in ra.", answer: true, explain: "Trang in xác định vùng nội dung được in ra sản phẩm." },
      { q: "Người dùng chỉ có thể vẽ bên trong khu vực Trang in.", answer: false, explain: "Có thể vẽ trên toàn bộ Vùng làm việc." },
      { q: "Có thể tạo tệp mới bằng File/New hoặc tổ hợp phím Ctrl + N.", answer: true, explain: "Đây là hai cách tạo tệp hình vẽ mới trong Inkscape." },
      { q: "Nháy chuột lần thứ nhất bằng công cụ Select sẽ hiển thị ngay chế độ xoay đối tượng.", answer: false, explain: "Lần nháy thứ nhất hiển thị tay cầm phóng to/thu nhỏ; lần thứ hai mới là xoay." },
      { q: "Nháy chọn màu trên Bảng màu sau khi chọn đối tượng sẽ chọn màu tô.", answer: true, explain: "Nháy chuột trái vào màu sẽ chọn Fill Color." },
      { q: "Muốn chọn màu viền, phải giữ phím Shift khi chọn màu trên Bảng màu.", answer: true, explain: "Shift kết hợp nháy màu dùng để chọn Stroke Color." }
    ]
  },
  {
    id: "grade10lesson13",
    grade: "10",
    order: 13,
    kicker: "Bài 13 · Tin học 10",
    title: "Bài 13: Bổ sung các đối tượng đồ họa",
    subtitle: "Khối 10 · Chủ đề: Thuộc tính hình, màu sắc và phép ghép Path trong Inkscape",
    summary: "Điều chỉnh thuộc tính Rx/Ry, Corners, Opacity, Fill and Stroke và sử dụng 6 phép ghép đối tượng Path.",
    essay: "Em hãy nêu tên tiếng Anh, tên tiếng Việt và tổ hợp phím tắt tương ứng của 6 phép ghép đối tượng đồ họa trong bảng chọn Path của phần mềm Inkscape.",
    isAssessment: false,
    questions: [
      { q: "Trong phần mềm Inkscape, thuộc tính Rx, Ry của hình vuông hoặc hình chữ nhật có ý nghĩa gì?", options: ["Chiều rộng và chiều dài của hình khối.", "Bán kính của góc bo tại các đỉnh.", "Góc của điểm đầu và điểm cuối khi vẽ.", "Số đỉnh của đa giác hoặc số cánh ngôi sao."], answer: 1, explain: "Rx, Ry là bán kính của góc bo; bằng 0 nếu góc vuông." },
      { q: "Trên thanh điều khiển thuộc tính của công cụ vẽ hình đa giác và hình sao, tham số Corners dùng để xác định thông số nào?", options: ["Độ cong tại các đỉnh của hình.", "Tỉ lệ bán kính từ tâm đến góc trong.", "Số đỉnh của đa giác hoặc số cánh của hình sao.", "Tham số làm biến dạng méo hình ngẫu nhiên."], answer: 2, explain: "Corners xác định số đỉnh của đa giác hoặc số cánh của hình sao." },
      { q: "Phép ghép nào trong bảng chọn Path cho kết quả là tất cả các phần thuộc một trong các hình đơn?", options: ["Union (Ctrl + +).", "Difference (Ctrl + -).", "Intersection (Ctrl + *).", "Exclusion (Ctrl + ^)."], answer: 0, explain: "Union là phép hợp, giữ tất cả các phần thuộc một trong các hình." },
      { q: "Tổ hợp phím tắt nào thực hiện phép hiệu (Difference) giữa hai đối tượng?", options: ["Ctrl + +.", "Ctrl + -.", "Ctrl + *.", "Ctrl + /."], answer: 1, explain: "Difference dùng tổ hợp phím Ctrl + -." },
      { q: "Giá trị nào thể hiện độ trong suốt của màu khi tô lên đối tượng?", options: ["Opacity.", "Stroke style.", "Spoke ratio.", "Randomized."], answer: 0, explain: "Opacity thể hiện độ trong suốt của màu." },
      { q: "Phép cắt (Cut Path, Ctrl + Alt + /) khác Phép chia (Division, Ctrl + /) ở điểm nào?", options: ["Phép cắt tạo các đối tượng mới là các đường nét không có màu tô.", "Phép cắt luôn hòa tan hai đối tượng thành một hình khối.", "Phép cắt giữ nguyên mảng màu tô của cả hai đối tượng.", "Phép cắt chỉ thực hiện khi hai hình không chồng lên nhau."], answer: 0, explain: "Cut Path tạo các đường nét mới không có màu tô; Division tạo các mảng hình vẫn giữ màu tô." },
      { q: "Muốn các đỉnh ngôi sao 5 cánh trở nên bo cong, cần thay đổi tham số nào?", options: ["Corners.", "Rounded.", "Spoke ratio.", "Randomized."], answer: 1, explain: "Rounded điều chỉnh độ cong tại các đỉnh ngôi sao." },
      { q: "Muốn tạo đám mây từ nhiều hình tròn chồm lên nhau, cần dùng lệnh nào?", options: ["Path -> Difference.", "Path -> Intersection.", "Path -> Union.", "Path -> Cut Path."], answer: 2, explain: "Union gộp các hình tròn thành một hình đám mây." }
    ],
    trueFalse: [
      { q: "Màu tô (Fill) và màu vẽ (Stroke paint) của một đối tượng được thiết lập hoàn toàn độc lập.", answer: true, explain: "Fill và Stroke paint là hai thuộc tính riêng của đối tượng." },
      { q: "Có thể sao chép màu tại một vị trí trong vùng làm việc bằng công cụ ống hút màu.", answer: true, explain: "Công cụ ống hút màu cho phép lấy màu từ vùng làm việc." },
      { q: "Trang Stroke paint dùng để đặt kiểu nét đứt và thay đổi độ dày nét.", answer: false, explain: "Các thiết lập này thuộc trang Stroke style." },
      { q: "Khi tô màu chuyển sắc, công cụ bút phía dưới hộp thoại Fill and Stroke cho phép thay đổi thông số màu chuyển.", answer: true, explain: "Công cụ này hỗ trợ chỉnh các thông số của gradient." },
      { q: "Phép hiệu đối xứng Exclusion giữ lại phần giao nhau và loại bỏ các phần riêng.", answer: false, explain: "Exclusion giữ các phần riêng và loại bỏ phần giao nhau." },
      { q: "Phép giao Intersection trả về phần hình thuộc về cả hai đối tượng được chọn.", answer: true, explain: "Intersection giữ lại phần giao nhau của hai đối tượng." },
      { q: "Phần thân cây có thể tạo từ hình chữ nhật và hai hình tròn bằng hai lần phép Difference.", answer: true, explain: "Có thể dùng Difference lần lượt để tạo phần thân cây." },
      { q: "Phép chia Division chia hình ở lớp dưới thành các phần dựa theo đường nét của hình ở lớp trên.", answer: true, explain: "Division dùng hình lớp trên để chia hình lớp dưới thành các mảng." }
    ]
  },
  {
    id: "grade10lesson14",
    grade: "10",
    order: 14,
    kicker: "Bài 14 · Tin học 10",
    title: "Bài 14: Làm việc với đối tượng đường và văn bản",
    subtitle: "Khối 10 · Chủ đề: Đối tượng đường, điểm neo và văn bản trong Inkscape",
    summary: "Đoạn cong Bezier, công cụ Pen, điểm neo trơn/góc và đặt văn bản uốn theo đường cong (Put on Path).",
    essay: "Em hãy trình bày 4 bước cơ bản để vẽ một đối tượng đường bằng công cụ Pen trong phần mềm đồ họa Inkscape.",
    isAssessment: false,
    questions: [
      { q: "Mỗi đoạn cong Bezier tự do được biểu diễn bởi bao nhiêu điểm?", options: ["Hai điểm mút và một điểm điều khiển", "Hai điểm mút và hai điểm điều khiển", "Một điểm mút và hai điểm điều khiển", "Hai điểm mút và ba điểm điều khiển"], answer: 1, explain: "Mỗi đoạn cong có hai điểm mút và hai điểm điều khiển." },
      { q: "Để vẽ đối tượng dạng đường trong Inkscape, ta sử dụng công cụ nào?", options: ["Text", "Pen", "Rectangle", "Select"], answer: 1, explain: "Công cụ Pen (Shift + F6) dùng để vẽ đường." },
      { q: "Điểm neo trơn được thể hiện bằng biểu tượng nào?", options: ["Hình thoi", "Hình tam giác", "Hình vuông hoặc hình tròn", "Hình ngôi sao"], answer: 2, explain: "Điểm neo trơn thường được thể hiện bởi hình vuông hoặc hình tròn." },
      { q: "Lệnh nào đặt văn bản uốn theo một đường cong đã có?", options: ["Text / Remove from Path", "Text / Put on Path", "Text / Remove Manual Kerns", "Path / Object to Path"], answer: 1, explain: "Chọn văn bản và đường rồi dùng Text / Put on Path." },
      { q: "Lệnh nào loại bỏ các tùy chỉnh định dạng thủ công của văn bản?", options: ["Text / Put on Path", "Text / Remove from Path", "Text / Remove Manual Kerns", "Path / Object to Path"], answer: 2, explain: "Text / Remove Manual Kerns loại bỏ các tùy chỉnh thủ công." },
      { q: "Đặc điểm đúng của điểm neo trơn là gì?", options: ["Chỉ có một đường chỉ hướng", "Hai đường chỉ hướng cùng phương", "Không có đường chỉ hướng", "Tạo góc đứt gãy nhọn"], answer: 1, explain: "Hai đường chỉ hướng cùng phương giúp đường cong liền mạch." },
      { q: "Muốn chuyển hình chữ nhật thành đối tượng đường để chỉnh từng điểm neo, dùng lệnh nào?", options: ["Path / Object to Path", "Text / Put on Path", "Path / Union", "Text / Remove Manual Kerns"], answer: 0, explain: "Object to Path chuyển hình khối thành đường có các điểm neo." },
      { q: "Muốn ẩn đường cong cơ sở sau khi đặt chữ lên đường, thao tác nào đúng?", options: ["Xóa đường cong", "Remove from Path", "Đặt màu Stroke của đường thành không màu", "Remove Manual Kerns"], answer: 2, explain: "Bỏ màu Stroke của đường vẫn giữ nguyên dáng uốn của chữ." }
    ],
    trueFalse: [
      { q: "Hình khối định nghĩa sẵn có thể chỉnh độc lập từng cạnh mà không cần chuyển thành đường.", answer: false, explain: "Cần dùng Path / Object to Path trước." },
      { q: "Điểm neo trơn có hai đường chỉ hướng cùng phương.", answer: true, explain: "Đây là đặc điểm giúp tạo đường cong mượt." },
      { q: "Độ cong thay đổi khi thay đổi phương, chiều hoặc độ lớn của đường chỉ hướng.", answer: true, explain: "Đường cong liên quan sẽ thay đổi theo tay điều khiển." },
      { q: "Biểu tượng Tách điểm dùng để gộp hai điểm neo thành một.", answer: false, explain: "Muốn gộp điểm phải dùng biểu tượng Gộp điểm." },
      { q: "Có thể bôi đen từng cụm ký tự để tùy chỉnh thuộc tính riêng.", answer: true, explain: "Inkscape cho phép định dạng riêng từng cụm ký tự." },
      { q: "Văn bản sau khi dùng Put on Path không thể chỉnh sửa nội dung.", answer: false, explain: "Văn bản vẫn giữ tính chất văn bản và có thể chỉnh sửa." },
      { q: "Remove from Path đưa văn bản trở lại dạng đường thẳng.", answer: true, explain: "Lệnh này tách văn bản khỏi đường cơ sở." },
      { q: "Thanh công cụ Text cho phép chỉnh khoảng cách từ, ký tự và dịch chuyển ký tự.", answer: true, explain: "Các tùy chỉnh này có trên thanh điều khiển thuộc tính của Text." }
    ]
  },
  {
    id: "grade10lesson15",
    grade: "10",
    order: 15,
    kicker: "Bài 15 · Tin học 10",
    title: "Bài 15: Hoàn thiện hình ảnh đồ họa",
    subtitle: "Khối 10 · Chủ đề: Hoàn thiện, nhóm, tô màu và xuất hình ảnh trong Inkscape",
    summary: "Nhóm và tách nhóm (Group/Ungroup), nhân bản (Duplicate), tô chuyển sắc và xuất tệp PNG hoàn chỉnh.",
    essay: "Em hãy nêu tên lệnh, phím tắt và quy trình 3 bước cơ bản để xuất sản phẩm hoàn thiện trong Inkscape ra tệp PNG.",
    isAssessment: false,
    questions: [
      { q: "Để xuất sản phẩm hoàn thiện trong Inkscape ra tệp đồ họa điểm ảnh PNG, người dùng chọn lệnh nào?", options: ["File / Save As", "File / Export PNG Image", "Edit / Duplicate", "Path / Union"], answer: 1, explain: "Lệnh File / Export PNG Image dùng để xuất sản phẩm thành tệp PNG." },
      { q: "Trong cửa sổ Export PNG Image, tùy chọn nào xuất toàn bộ trang giấy in được đóng khung?", options: ["Selection", "Drawing", "Page", "Custom"], answer: 2, explain: "Page xuất toàn bộ trang giấy in." },
      { q: "Tổ hợp phím nào dùng để gộp nhiều đối tượng thành một nhóm Group?", options: ["Ctrl + D", "Ctrl + G", "Shift + Ctrl + G", "Shift + Ctrl + F"], answer: 1, explain: "Ctrl + G là phím tắt của lệnh Group." },
      { q: "Hộp thoại nào điều chỉnh Width và Dashes cho đường viền?", options: ["Fill and Stroke", "Align and Distribute", "Document Properties", "Export PNG Image"], answer: 0, explain: "Fill and Stroke, thẻ Stroke style, có Width và Dashes." },
      { q: "Thao tác nào loại bỏ đường viền của đối tượng?", options: ["Ctrl và nháy màu", "Alt và nháy màu", "Shift và nháy ô X trên Palette", "Space và nháy ô X"], answer: 2, explain: "Giữ Shift và nháy ô X để bỏ màu viền." },
      { q: "Phát biểu nào phân biệt đúng Page và Selection?", options: ["Page xuất vùng làm việc vô tận", "Page xuất đối tượng chọn", "Page xuất trang in, Selection xuất đối tượng đang chọn", "Page xuất vector, Selection xuất bitmap"], answer: 2, explain: "Page xuất trang in; Selection chỉ xuất vùng đối tượng được chọn." },
      { q: "Muốn tô màu riêng từng lá cờ trong một nhóm, cần làm gì trước?", options: ["Union", "Ungroup", "Difference", "Duplicate"], answer: 1, explain: "Cần dùng Ungroup (Shift + Ctrl + G) để chỉnh từng đối tượng." },
      { q: "Để tạo bóng hội thoại gồm elip và tam giác liền khối cùng màu, nên làm gì?", options: ["Chồng lên nhau rồi Difference", "Chồng lên nhau rồi Group", "Chồng lên nhau rồi Union", "Đặt riêng rồi Duplicate"], answer: 2, explain: "Union hợp elip và tam giác thành một hình liền khối." }
    ],
    trueFalse: [
      { q: "Để cắt rìa hình chữ nhật tạo dải răng cưa, xếp dây tam giác đã Union lên trên rồi dùng Difference.", answer: true, explain: "Difference cắt phần giao nhau khỏi hình nền." },
      { q: "Group biến các lá cờ thành một đường dẫn duy nhất và không thể Ungroup.", answer: false, explain: "Group chỉ nhóm tạm thời và có thể Ungroup." },
      { q: "Chọn Export As là đã hoàn tất xuất PNG mà không cần bấm Export.", answer: false, explain: "Cần bấm Export để thực sự tạo tệp PNG." },
      { q: "Mỗi cụm văn bản nên là một đối tượng độc lập để dễ định dạng và bố cục.", answer: true, explain: "Các đối tượng văn bản độc lập giúp chỉnh sửa linh hoạt." },
      { q: "Linear Gradient trong Fill có thể tạo hiệu ứng độ cong cho gáy sách.", answer: true, explain: "Màu chuyển sắc giúp tạo cảm giác nổi bật và cong cho gáy sách." },
      { q: "Có thể dùng Pen vẽ vách ngăn rồi chọn nét đứt tại Dashes trong Stroke style.", answer: true, explain: "Stroke style thiết lập Width và Dashes cho đường vẽ." },
      { q: "Duplicate tự động đặt bản sao cách đối tượng gốc 5 cm.", answer: false, explain: "Duplicate tạo bản sao chồng đúng vị trí đối tượng gốc." },
      { q: "Chế độ Selection xuất toàn bộ trang in gồm cả khoảng trắng bao quanh.", answer: false, explain: "Selection chỉ xuất vùng chứa các đối tượng đang chọn." }
    ]
  },
  {
    id: "grade10lesson16",
    grade: "10",
    order: 16,
    kicker: "Bài 16 · Tin học 10",
    title: "Bài 16: Ngôn ngữ lập trình bậc cao Python",
    subtitle: "Khối 10 · Chủ đề 5: Giải quyết vấn đề với sự trợ giúp của máy tính",
    summary: "Ngôn ngữ lập trình bậc cao, môi trường IDLE (chế độ gõ lệnh trực tiếp và soạn thảo chương trình), lệnh print() và các phép toán số học trong Python.",
    essay:
      "Câu 1 (Nhận biết): Em hãy nêu khái niệm ngôn ngữ lập trình bậc cao. Vì sao chương trình viết bằng ngôn ngữ lập trình bậc cao phải sử dụng chương trình dịch trước khi máy tính có thể thực thi?\n\n" +
      "Câu 2 (Thông hiểu): Trình bày sự khác nhau cơ bản giữa \"Chế độ gõ lệnh trực tiếp\" và \"Chế độ soạn thảo chương trình\" trong môi trường lập trình Python (về mục đích sử dụng, màn hình làm việc/dấu nhắc và cách thức thực thi lệnh).\n\n" +
      "Câu 3 (Vận dụng): Viết các câu lệnh Python tương ứng để thực hiện các yêu cầu sau:\n" +
      "a) In ra màn hình dòng chữ: Chào mừng bạn đến với Ngôn ngữ lập trình Python!\n" +
      "b) Tính và in ra màn hình kết quả của biểu thức toán học A = 2¹⁰ - 100 x 3 + (155 chia lấy phần dư cho 7).",
    essayAnswerGuide:
      "• Câu 1 (1,0 điểm):\n" +
      "+ Khái niệm NNLT bậc cao: Ngôn ngữ lập trình bậc cao là ngôn ngữ có các câu lệnh được viết gần với ngôn ngữ tự nhiên (tiếng Anh), giúp người lập trình dễ đọc, dễ hiểu, dễ viết và dễ bảo trì chương trình. (0,5 điểm)\n" +
      "+ Vì sao cần chương trình dịch: Máy tính chỉ có thể hiểu và trực tiếp thực thi ngôn ngữ máy (mã nhị phân 0 và 1). Do đó, chương trình viết bằng ngôn ngữ bậc cao bắt buộc phải thông qua chương trình dịch để chuyển đổi thành ngôn ngữ máy trước khi máy tính thực thi. (0,5 điểm)\n\n" +
      "• Câu 2 (1,0 điểm):\n" +
      "+ Mục đích sử dụng: Chế độ gõ lệnh trực tiếp dùng để tính toán và kiểm tra nhanh các lệnh đơn lẻ. Chế độ soạn thảo dùng để viết các chương trình hoàn chỉnh gồm nhiều dòng lệnh. (0,33 điểm)\n" +
      "+ Màn hình & Dấu nhắc: Chế độ trực tiếp có dấu nhắc chính >>> ở đầu dòng. Chế độ soạn thảo là cửa sổ văn bản không có dấu nhắc >>>. (0,33 điểm)\n" +
      "+ Cách thức thực thi: Chế độ trực tiếp thực thi câu lệnh ngay lập tức khi nhấn phím Enter. Chế độ soạn thảo gõ nhiều dòng lệnh, cần lưu lại thành tệp (.py) rồi nhấn F5 (hoặc chọn Run -> Run Module) để chạy toàn bộ chương trình. (0,34 điểm)\n\n" +
      "• Câu 3 (1,0 điểm):\n" +
      "+ Ý a (0,5 điểm): Câu lệnh in dòng chữ:\n" +
      "print(\"Chào mừng bạn đến với Ngôn ngữ lập trình Python!\")\n" +
      "+ Ý b (0,5 điểm): Câu lệnh tính biểu thức A = 2¹⁰ - 100 x 3 + (155 % 7):\n" +
      "print(2**10 - 100 * 3 + 155 % 7)\n" +
      "(Giải thích thêm: 2**10 = 1024; 100 * 3 = 300; 155 % 7 = 1. Kết quả in ra màn hình là 725).",
    isAssessment: false,
    questions: [
      {
        q: "Phát biểu nào sau đây là đúng khi nói về ngôn ngữ lập trình bậc cao?",
        options: [
          "Là ngôn ngữ mà máy tính có thể trực tiếp hiểu và thực hiện được ngay không cần dịch.",
          "Là ngôn ngữ có các câu lệnh được viết gần với ngôn ngữ tự nhiên, giúp người lập trình dễ đọc, dễ hiểu.",
          "Là ngôn ngữ chỉ sử dụng các dãy mã nhị phân gồm 0 và 1 để viết chương trình.",
          "Là ngôn ngữ chỉ dùng các từ viết tắt tiếng Anh (hợp ngữ) để thực hiện tính toán."
        ],
        answer: 1,
        explain: "Đáp án B: Theo SGK Tin học 10 tr. 86: Ngôn ngữ lập trình bậc cao có các câu lệnh được viết gần với ngôn ngữ tự nhiên giúp người lập trình dễ đọc, dễ hiểu. Máy tính không thể trực tiếp hiểu ngôn ngữ bậc cao mà phải thông qua chương trình dịch."
      },
      {
        q: "Tác giả sáng tạo ra ngôn ngữ lập trình Python là ai và ra mắt lần đầu vào năm nào?",
        options: [
          "Dennis Ritchie, ra mắt năm 1972.",
          "James Gosling, ra mắt năm 1995.",
          "Guido van Rossum, ra mắt năm 1991.",
          "Bjarne Stroustrup, ra mắt năm 1983."
        ],
        answer: 2,
        explain: "Đáp án C: Theo SGK Tin học 10 tr. 87: Python được tạo ra bởi Guido van Rossum (người Hà Lan) và ra mắt lần đầu tiên vào năm 1991."
      },
      {
        q: "Trong môi trường IDLE của Python, dấu nhắc chính ở chế độ gõ lệnh trực tiếp có dạng kí hiệu nào?",
        options: [">>>", "<<<", "...", "--->"],
        answer: 0,
        explain: "Đáp án A: Theo SGK Tin học 10 tr. 87: Dấu nhắc chính trong màn hình tương tác lệnh trực tiếp của Python có dạng >>>."
      },
      {
        q: "Để mở cửa sổ soạn thảo chương trình mới trong môi trường Python IDLE, người dùng thực hiện thao tác nào sau đây?",
        options: [
          "Chọn File -> Save As.",
          "Chọn File -> New File.",
          "Chọn Edit -> Cut.",
          "Chọn Run -> Run Module."
        ],
        answer: 1,
        explain: "Đáp án B: Theo SGK Tin học 10 tr. 88: Để mở cửa sổ soạn thảo chương trình mới, từ cửa sổ làm việc IDLE chọn File -> New File."
      },
      {
        q: "Tệp chương trình Python khi lưu lại mặc định có phần mở rộng (đuôi tệp) là gì?",
        options: [".doc", ".pas", ".cpp", ".py"],
        answer: 3,
        explain: "Đáp án D: Theo SGK Tin học 10 tr. 88: Tệp chương trình Python lưu trên đĩa mặc định có đuôi mở rộng là .py."
      },
      {
        q: "Trong môi trường Python, câu lệnh print(12 + 8, \"Kết quả\") khi thực thi sẽ xuất ra màn hình kết quả nào dưới đây?",
        options: ["12 + 8 Kết quả", "20Kết quả", "20 Kết quả", "12 + 8Kết quả"],
        answer: 2,
        explain: "Đáp án C: Theo SGK Tin học 10 tr. 89: Lệnh print(12 + 8, \"Kết quả\") sẽ tự động tính biểu thức 12 + 8 = 20, sau đó in giá trị 20 và chuỗi \"Kết quả\", phân cách mặc định bởi 1 dấu cách => \"20 Kết quả\"."
      },
      {
        q: "Phép toán chia / trong Python có đặc điểm nào sau đây về kiểu dữ liệu của kết quả trả về?",
        options: [
          "Luôn trả về kết quả là một số nguyên.",
          "Luôn trả về kết quả là một số thực.",
          "Trả về số nguyên nếu phép chia chia hết, trả về số thực nếu phép chia có dư.",
          "Luôn trả về xâu ký tự biểu diễn kết quả phép chia."
        ],
        answer: 1,
        explain: "Đáp án B: Theo SGK Tin học 10 tr. 88 và SGV tr. 91: Trong Python, phép toán chia / luôn trả về kết quả là kiểu số thực (float), ví dụ 10/2 trả về 5.0."
      },
      {
        q: "Để tính biểu thức toán học P = 5³ + [17 / 4] (trong đó [17 / 4] là phần nguyên của phép chia 17 cho 4) và in kết quả ra màn hình trong Python, câu lệnh nào sau đây là đúng?",
        options: [
          "print(5^3 + 17/4)",
          "print(5**3 + 17//4)",
          "print(5*3 + 17%4)",
          "print(5**3 + 17%4)"
        ],
        answer: 1,
        explain: "Đáp án B: Theo SGK Tin học 10 tr. 88: Trong Python, phép tính lũy thừa 5³ biểu diễn là 5**3, phép chia lấy phần nguyên [17 / 4] biểu diễn là 17//4. Do đó câu lệnh đúng là print(5**3 + 17//4)."
      }
    ],
    trueFalse: [
      {
        context: "Khi tìm hiểu về các chế độ làm việc và kí hiệu quy ước trong môi trường lập trình Python IDLE, các phát biểu sau đây đúng hay sai?",
        q: "Chế độ gõ lệnh trực tiếp cho phép người dùng gõ từng câu lệnh sau dấu nhắc >>> và nhận ngay kết quả sau khi nhấn Enter.",
        answer: true,
        explain: "Đúng: Chế độ trực tiếp nhận lệnh sau dấu nhắc >>> và thực thi ngay khi nhấn Enter (SGK tr. 87)."
      },
      {
        context: "Khi tìm hiểu về các chế độ làm việc và kí hiệu quy ước trong môi trường lập trình Python IDLE, các phát biểu sau đây đúng hay sai?",
        q: "Dấu nhắc >>> trong cửa sổ tương tác của Python chính là con trỏ soạn thảo của màn hình viết chương trình.",
        answer: false,
        explain: "Sai: SGV tr. 90 lưu ý giáo viên cần nhấn mạnh: Dấu nhắc >>> không phải là con trỏ soạn thảo chương trình."
      },
      {
        context: "Khi tìm hiểu về các chế độ làm việc và kí hiệu quy ước trong môi trường lập trình Python IDLE, các phát biểu sau đây đúng hay sai?",
        q: "Để lưu tệp chương trình trong cửa sổ soạn thảo, người dùng có thể sử dụng tổ hợp phím tắt Ctrl + S.",
        answer: true,
        explain: "Đúng: Tổ hợp phím Ctrl + S dùng để lưu tệp trong cửa sổ soạn thảo (SGK tr. 88)."
      },
      {
        context: "Khi tìm hiểu về các chế độ làm việc và kí hiệu quy ước trong môi trường lập trình Python IDLE, các phát biểu sau đây đúng hay sai?",
        q: "Kí hiệu # được dùng để đánh dấu bắt đầu của dòng chú thích, Python sẽ bỏ qua và không thực thi nội dung sau kí hiệu này trên dòng đó.",
        answer: true,
        explain: "Đúng: Kí hiệu # bắt đầu dòng chú thích, Python bỏ qua không thực hiện nội dung sau dấu # (SGK tr. 89)."
      },
      {
        context: "Cho các câu lệnh và biểu thức được thực hiện trong môi trường Python. Hãy xác định tính Đúng/Sai của các phát biểu sau:",
        q: "Lệnh print(\"Tin học\", 10) sẽ in ra màn hình chuỗi Tin học10 (các giá trị dính liền nhau, không có dấu cách ở giữa).",
        answer: false,
        explain: "Sai: Lệnh print(\"Tin học\", 10) in các giá trị phân cách nhau bởi 1 dấu cách mặc định, kết quả ra 'Tin học 10' (SGK tr. 89)."
      },
      {
        context: "Cho các câu lệnh và biểu thức được thực hiện trong môi trường Python. Hãy xác định tính Đúng/Sai của các phát biểu sau:",
        q: "Kết quả của phép toán 19 // 5 trong Python trả về giá trị số nguyên là 3.",
        answer: true,
        explain: "Đúng: Phép chia lấy phần nguyên 19 // 5 bằng 3 (SGK tr. 88)."
      },
      {
        context: "Cho các câu lệnh và biểu thức được thực hiện trong môi trường Python. Hãy xác định tính Đúng/Sai của các phát biểu sau:",
        q: "Lệnh print(10/2) sẽ xuất ra màn hình giá trị là 5 (kiểu số nguyên).",
        answer: false,
        explain: "Sai: Phép chia / trong Python luôn trả về số thực (float), nên 10/2 ra 5.0 chứ không phải 5 kiểu số nguyên (SGV tr. 91)."
      },
      {
        context: "Cho các câu lệnh và biểu thức được thực hiện trong môi trường Python. Hãy xác định tính Đúng/Sai của các phát biểu sau:",
        q: "Để thực thi một chương trình được viết trong cửa sổ soạn thảo Python, người dùng nhấn phím F5 hoặc chọn menu Run -> Run Module.",
        answer: true,
        explain: "Đúng: Phím F5 hoặc menu Run -> Run Module dùng để thực thi tệp chương trình trong cửa sổ soạn thảo (SGK tr. 88)."
      }
    ]
  },
  {
    id: "grade10lesson17",
    grade: "10",
    order: 17,
    kicker: "Bài 17 · Tin học 10",
    title: "Bài 17: Biến và lệnh gán",
    subtitle: "Khối 10 · Chủ đề: Biến, lệnh gán, từ khóa, quy tắc đặt tên biến và các phép toán Python",
    summary: "Khái niệm biến, cú pháp lệnh gán và gán đồng thời, từ khóa và quy tắc đặt tên biến, các phép toán số học (/, //, %, **) và xử lý xâu trong Python.",
    essay:
      "Câu 11 (Nhận biết): Em hãy nêu 3 quy tắc quan trọng khi đặt tên biến trong ngôn ngữ lập trình Python. Trong các tên biến sau, tên nào KHÔNG HỢP LỆ và giải thích rõ lý do: tin_hoc, 2024_tin, True?\n\n" +
      "Câu 12 (Thông hiểu): Trình bày sự khác nhau về bản chất và kiểu dữ liệu kết quả giữa phép chia thông thường / và phép chia lấy phần nguyên // trong Python. Cho ví dụ minh họa kết quả của hai phép chia này với hai số nguyên cụ thể a = 14 và b = 4.\n\n" +
      "Câu 13 (Vận dụng): Viết đoạn chương trình Python thực hiện các việc sau:\n" +
      "- Khai báo/gán giá trị bán kính R = 6 của một hình tròn và hằng số pi = 3.14.\n" +
      "- Sử dụng lệnh gán và phép toán thích hợp để tính chu vi C và diện tích S của hình tròn đó.\n" +
      "- In kết quả chu vi C và diện tích S ra màn hình.",
    essayAnswerGuide:
      "• Câu 11 (Tự luận - Nhận biết):\n" +
      "1. Quy tắc đặt tên biến: (1) Chỉ gồm chữ cái tiếng Anh, chữ số 0-9 và gạch dưới `_`; (2) Không bắt đầu bằng chữ số; (3) Không trùng từ khóa của Python.\n" +
      "2. Nhận diện tên không hợp lệ:\n" +
      "- `2024_tin`: KHÔNG HỢP LỆ vì bắt đầu bằng chữ số (số 2).\n" +
      "- `True`: KHÔNG HỢP LỆ vì trùng với từ khóa `True` trong Python.\n" +
      "- `tin_hoc`: HỢP LỆ.\n\n" +
      "• Câu 12 (Tự luận - Thông hiểu):\n" +
      "- Phép chia `/`: Thực hiện phép chia số học thông thường, kết quả trả về LUÔN LÀ KIỂU SỐ THỰC (float), kể cả khi chia hết.\n" +
      "- Phép chia `//`: Thực hiện phép chia lấy phần nguyên (bỏ phần thập phân), kết quả trả về là KIỂU SỐ NGUYÊN (int) khi cả hai toán tử là số nguyên.\n" +
      "Ví dụ với `a = 14` và `b = 4`:\n" +
      "- `a / b` cho kết quả `3.5` (số thực).\n" +
      "- `a // b` cho kết quả `3` (số nguyên).\n\n" +
      "• Câu 13 (Tự luận - Vận dụng):\n" +
      "Mã nguồn Python chuẩn:\n" +
      "R = 6\n" +
      "pi = 3.14\n" +
      "C = 2 * pi * R\n" +
      "S = pi * R**2\n" +
      "print('Chu vi hình tròn C =', C)\n" +
      "print('Diện tích hình tròn S =', S)\n" +
      "Kết quả khi chạy chương trình:\n" +
      "- Chu vi C = 37.68\n" +
      "- Diện tích S = 113.04",
    isAssessment: false,
    questions: [
      {
        q: "Khái niệm nào sau đây mô tả đúng nhất về biến trong ngôn ngữ lập trình Python?",
        options: [
          "Biến là đại lượng có giá trị cố định và không thể thay đổi trong suốt quá trình thực hiện chương trình.",
          "Biến là tên của một vùng nhớ dùng để lưu trữ dữ liệu và giá trị của biến có thể thay đổi khi chạy chương trình.",
          "Biến là các từ khóa đặc biệt được ngôn ngữ lập trình quy định sẵn để thực hiện các lệnh điều khiển.",
          "Biến là biểu thức toán học chứa các phép toán số học dùng để tính toán giá trị của dữ liệu."
        ],
        answer: 1,
        explain: "Đáp án B: Theo SGK Tin học 10 Bài 17 trang 91, 'Biến là tên của một vùng nhớ dùng để lưu trữ dữ liệu và giá trị của biến có thể thay đổi trong quá trình thực hiện chương trình'."
      },
      {
        q: "Trong Python, cú pháp của lệnh gán đơn giản là gì?",
        options: [
          "<giá trị> = <biến>",
          "<biến> := <giá trị>",
          "<biến> = <giá trị>",
          "<biến> == <giá trị>"
        ],
        answer: 2,
        explain: "Đáp án C: Theo SGK trang 92 và SGV trang 94, cú pháp lệnh gán đơn giản trong Python là `<biến> = <giá trị>` hoặc `<biến> = <biểu thức>`. Dấu `=` là toán tử gán."
      },
      {
        q: "Ký hiệu nào sau đây được dùng để thực hiện phép toán chia lấy phần dư trong Python?",
        options: ["/", "//", "%", "**"],
        answer: 2,
        explain: "Đáp án C: Theo SGK trang 93-94, toán tử `%` thực hiện phép chia lấy phần dư. Phép `/` thực hiện chia số thực, `//` chia lấy phần nguyên, và `**` thực hiện phép lũy thừa."
      },
      {
        q: "Quy tắc nào sau đây là BẮT BUỘC khi đặt tên biến trong Python?",
        options: [
          "Tên biến phải bắt đầu bằng một chữ số từ 0 đến 9.",
          "Tên biến không được chứa ký tự gạch dưới _.",
          "Tên biến không được trùng với các từ khóa của ngôn ngữ Python.",
          "Tên biến không phân biệt chữ hoa và chữ thường."
        ],
        answer: 2,
        explain: "Đáp án C: Theo SGK trang 92 và 95, quy tắc bắt buộc khi đặt tên biến là không được trùng với các từ khóa của ngôn ngữ lập trình. Các phương án A, B, D sai vì tên biến không được bắt đầu bằng chữ số và có phân biệt chữ hoa/thường."
      },
      {
        q: "Phép toán lặp xâu ký tự s * n trong Python yêu cầu thừa số n phải thuộc kiểu dữ liệu nào?",
        options: [
          "Số thực",
          "Số nguyên",
          "Xâu ký tự",
          "Kiểu logic (Boolean)"
        ],
        answer: 1,
        explain: "Đáp án B: Theo SGK trang 94, phép lặp xâu `s * n` tạo ra xâu mới lặp lại `n` lần xâu `s`, trong đó thừa số `n` bắt buộc phải là một số nguyên."
      },
      {
        q: "Trong các tên biến sau đây, tên biến nào là HỢP LỆ trong Python?",
        options: ["10_hocsinh", "diem trungbinh", "_chieu_cao", "if"],
        answer: 2,
        explain: "Đáp án C: Tên biến `_chieu_cao` hợp lệ vì bắt đầu bằng dấu gạch dưới `_`. `10_hocsinh` sai vì bắt đầu bằng chữ số; `diem trungbinh` sai vì chứa khoảng trắng; `if` sai vì trùng từ khóa (SGK trang 92, 95)."
      },
      {
        q: "Cho đoạn mã lệnh Python sau:\nx = 17\ny = x // 5\nz = x % 5\nSau khi thực thi đoạn lệnh trên, giá trị của các biến y và z lần lượt là bao nhiêu?",
        options: [
          "y = 3.4 và z = 2",
          "y = 3 và z = 2",
          "y = 2 và z = 3",
          "y = 3 và z = 3.4"
        ],
        answer: 1,
        explain: "Đáp án B: Ta có `17 // 5 = 3` (phép chia lấy thương nguyên) nên `y = 3`. Phép `17 % 5 = 2` (phép chia lấy phần dư) nên `z = 2` (SGK trang 93-94)."
      },
      {
        q: "Cho đoạn mã lệnh Python thực hiện lệnh gán đồng thời như sau:\na = 5\nb = 10\na, b = b, a + b\nSau khi thực hiện đoạn lệnh trên, giá trị của biến a và b lần lượt bằng bao nhiêu?",
        options: [
          "a = 10 và b = 15",
          "a = 5 và b = 10",
          "a = 10 và b = 5",
          "a = 15 và b = 10"
        ],
        answer: 0,
        explain: "Đáp án A: Với lệnh gán đồng thời `a, b = b, a + b`, Python sẽ tính giá trị của biểu thức vế phải trước: `b = 10` và `a + b = 5 + 10 = 15`. Sau đó gán đồng thời cho `a` và `b`. Do đó `a = 10` và `b = 15` (SGK trang 92)."
      }
    ],
    trueFalse: [
      {
        context: "Xét các quy định về từ khóa và đặt tên biến trong ngôn ngữ lập trình Python. Các phát biểu sau đây đúng hay sai?",
        q: "Tên biến có thể gồm các chữ cái tiếng Anh, các chữ số từ 0 đến 9 và ký tự gạch dưới _.",
        answer: true,
        explain: "Ý a) ĐÚNG: Tên biến gồm chữ cái, chữ số và gạch dưới (SGK T.92)."
      },
      {
        context: "Xét các quy định về từ khóa và đặt tên biến trong ngôn ngữ lập trình Python. Các phát biểu sau đây đúng hay sai?",
        q: "Ngôn ngữ Python không phân biệt chữ hoa và chữ thường khi đặt tên biến, ví dụ abc và ABC là cùng một biến.",
        answer: false,
        explain: "Ý b) SAI: Python CÓ phân biệt chữ hoa và chữ thường (SGK T.92)."
      },
      {
        context: "Xét các quy định về từ khóa và đặt tên biến trong ngôn ngữ lập trình Python. Các phát biểu sau đây đúng hay sai?",
        q: "Từ khóa là các từ được ngôn ngữ lập trình sử dụng cho mục đích riêng, người lập trình không được đặt tên biến trùng từ khóa.",
        answer: true,
        explain: "Ý c) ĐÚNG: Không được đặt tên biến trùng từ khóa (SGK T.95)."
      },
      {
        context: "Xét các quy định về từ khóa và đặt tên biến trong ngôn ngữ lập trình Python. Các phát biểu sau đây đúng hay sai?",
        q: "Trong Python, tất cả các từ khóa đều được viết toàn bộ bằng chữ cái thường.",
        answer: false,
        explain: "Ý d) SAI: Hầu hết từ khóa viết thường, nhưng có 3 từ khóa viết hoa chữ cái đầu là True, False, None (SGV T.94)."
      },
      {
        context: "Cho đoạn chương trình Python thực hiện tính toán số học và xử lý xâu như sau. Các nhận định sau đây về đoạn chương trình trên đúng hay sai?",
        code:
          "a = 15\n" +
          "b = 4\n" +
          "c = a / b\n" +
          "s = \"Tin\" + \"10\"",
        q: "Biến c sẽ nhận giá trị là 3.75 và có kiểu dữ liệu là số thực.",
        answer: true,
        explain: "Ý a) ĐÚNG: Phép chia `/` luôn cho kết quả là số thực `15 / 4 = 3.75` (SGK T.94)."
      },
      {
        context: "Cho đoạn chương trình Python thực hiện tính toán số học và xử lý xâu như sau. Các nhận định sau đây về đoạn chương trình trên đúng hay sai?",
        code:
          "a = 15\n" +
          "b = 4\n" +
          "c = a / b\n" +
          "s = \"Tin\" + \"10\"",
        q: "Phép toán \"Tin\" + \"10\" là phép cộng số học cho kết quả xâu s là \"Tin10\".",
        answer: false,
        explain: "Ý b) SAI: Phép `+` trên hai xâu là phép nối xâu ký tự, không phải phép cộng số học (SGK T.94)."
      },
      {
        context: "Cho đoạn chương trình Python thực hiện tính toán số học và xử lý xâu như sau. Các nhận định sau đây về đoạn chương trình trên đúng hay sai?",
        code:
          "a = 15\n" +
          "b = 4\n" +
          "c = a / b\n" +
          "s = \"Tin\" + \"10\"",
        q: "Nếu thay lệnh c = a / b bằng c = a // b thì giá trị của c bằng 3.",
        answer: true,
        explain: "Ý c) ĐÚNG: `15 // 4 = 3` (chia lấy thương nguyên) (SGK T.93)."
      },
      {
        context: "Cho đoạn chương trình Python thực hiện tính toán số học và xử lý xâu như sau. Các nhận định sau đây về đoạn chương trình trên đúng hay sai?",
        code:
          "a = 15\n" +
          "b = 4\n" +
          "c = a / b\n" +
          "s = \"Tin\" + \"10\"",
        q: "Biểu thức a ** 2 // b sẽ cho kết quả bằng 56.",
        answer: true,
        explain: "Ý d) ĐÚNG: Lũy thừa thực hiện trước: `15 ** 2 = 225`. Sau đó `225 // 4 = 56` (SGK T.94)."
      }
    ]
  },
  {
    id: "grade10lesson18",
    grade: "10",
    order: 18,
    kicker: "Bài 18 · Tin học 10",
    title: "Bài 18: Các lệnh vào ra đơn giản",
    subtitle: "Khối 10 · Chủ đề 5: Lệnh input(), print(), type() và chuyển đổi kiểu dữ liệu trong Python",
    summary: "Lệnh vào input(), lệnh ra print(), nhận biết kiểu dữ liệu với type(), các kiểu dữ liệu cơ bản (int, float, str, bool) và chuyển đổi kiểu dữ liệu.",
    essay:
      "Câu 1 (Mức độ: Nhận biết - 1,0 điểm): Hãy trình bày cú pháp và chức năng của lệnh input() và lệnh print() trong ngôn ngữ lập trình Python. Dữ liệu thu nhận trực tiếp từ lệnh input() mặc định thuộc kiểu dữ liệu nào?\n\n" +
      "Câu 2 (Mức độ: Thông hiểu - 1,0 điểm): Giải thích tại sao khi muốn nhập một số nguyên hoặc số thực từ bàn phím để tính toán, chúng ta không thể sử dụng đơn thuần lệnh x = input(\"Nhập x: \") mà phải viết x = int(input(\"Nhập x: \")) hoặc x = float(input(\"Nhập x: \"))? Cho ví dụ minh họa về lỗi xảy ra nếu không thực hiện chuyển kiểu.\n\n" +
      "Câu 3 (Mức độ: Vận dụng - 1,0 điểm): Viết chương trình Python nhập từ bàn phím chiều dài a và chiều rộng b của một hình chữ nhật (với a, b là các số thực dương). Tính và in ra màn hình chu vi và diện tích của hình chữ nhật đó kèm theo dòng thông báo rõ ràng.",
    essayAnswerGuide:
      "• Câu 1 (1,0 đ):\n" +
      "- Lệnh print(): Cú pháp print(giá_trị_1, giá_trị_2, ...). Chức năng: Đưa dữ liệu ra thiết bị ra chuẩn (màn hình), cho phép in nhiều giá trị khác kiểu và in biểu thức (0,35đ).\n" +
      "- Lệnh input(): Cú pháp <biến> = input(<Dòng thông báo>). Chức năng: Nhập dữ liệu từ bàn phím (0,35đ).\n" +
      "- Bản chất dữ liệu: Dữ liệu thu nhận từ lệnh input() luôn là xâu ký tự (kiểu str) (0,30đ).\n\n" +
      "• Câu 2 (1,0 đ):\n" +
      "- Giải thích: Vì kết quả của lệnh input() luôn là xâu ký tự (str). Nếu không dùng int() hoặc float() để chuyển đổi kiểu dữ liệu thì biến sẽ lưu trữ xâu ký tự, dẫn đến các phép toán số học (+, *) bị hiểu nhầm thành phép xử lý xâu hoặc gây ra lỗi (0,5đ).\n" +
      "- Ví dụ: Nếu nhập a = 5, b = 3 qua input(), lệnh print(a + b) sẽ ghép xâu cho kết quả '53'. Khi dùng a = int(input()) và b = int(input()), lệnh print(a + b) mới thực hiện phép cộng số học cho kết quả là 8 (0,5đ).\n\n" +
      "• Câu 3 (1,0 đ):\n" +
      "- Đoạn mã nguồn Python hoàn chỉnh:\n" +
      "a = float(input(\"Nhập chiều dài: \"))\n" +
      "b = float(input(\"Nhập chiều rộng: \")) (0,4đ)\n" +
      "cv = (a + b) * 2\n" +
      "dt = a * b (0,3đ)\n" +
      "print(\"Chu vi hình chữ nhật là:\", cv)\n" +
      "print(\"Diện tích hình chữ nhật là:\", dt) (0,3đ)",
    isAssessment: false,
    questions: [
      {
        q: "Lệnh print() trong ngôn ngữ lập trình Python có chức năng nào sau đây?",
        options: [
          "Nhập dữ liệu từ bàn phím vào chương trình.",
          "Chuyển đổi dữ liệu sang kiểu số nguyên.",
          "Đưa dữ liệu ra thiết bị vào chuẩn.",
          "Đưa dữ liệu ra thiết bị ra chuẩn, thường là màn hình."
        ],
        answer: 3,
        explain: "Đáp án D: Theo SGK Tin học 10 tr.97 và SGV tr.96, lệnh print() có chức năng đưa dữ liệu ra thiết bị ra chuẩn, thường là màn hình."
      },
      {
        q: "Kết quả của lệnh nhập dữ liệu input() trong Python luôn trả về dữ liệu thuộc kiểu nào?",
        options: [
          "Kiểu số nguyên (int).",
          "Kiểu xâu ký tự (str).",
          "Kiểu số thực (float).",
          "Kiểu lôgic (bool)."
        ],
        answer: 1,
        explain: "Đáp án B: SGK Tin học 10 tr.97 khẳng định: Lệnh input() nhập dữ liệu từ bàn phím và 'cho kết quả là một xâu kí tự' (kiểu str)."
      },
      {
        q: "Trong Python, câu lệnh nào sau đây được sử dụng để nhận biết kiểu dữ liệu của biến hoặc giá trị?",
        options: ["input()", "print()", "type()", "str()"],
        answer: 2,
        explain: "Đáp án C: SGK Tin học 10 tr.98 nêu rõ: 'Lệnh type() dùng để nhận biết kiểu dữ liệu của biến trong Python'."
      },
      {
        q: "Kiểu dữ liệu lôgic trong Python chỉ nhận hai giá trị True hoặc False có tên kiểu là gì?",
        options: ["bool", "boolean", "logic", "str"],
        answer: 0,
        explain: "Đáp án A: SGK Tin học 10 tr.98 quy định tên kiểu dữ liệu lôgic trong Python là 'bool', nhận hai giá trị True hoặc False."
      },
      {
        q: "Để nhập dữ liệu từ bàn phím và chuyển ngay sang kiểu số nguyên cho biến n, cú pháp nào sau đây là đúng?",
        options: [
          "n = input(int(\"Nhập n: \"))",
          "n = int(input(\"Nhập n: \"))",
          "n = float(input(\"Nhập n: \"))",
          "n = int(\"Nhập n: \")"
        ],
        answer: 1,
        explain: "Đáp án B: SGK Tin học 10 tr.100 hướng dẫn cú pháp nhập số nguyên: <biến> = int(input(<Dòng thông báo>))."
      },
      {
        q: "Cho lệnh Python sau: int(\"10.35\"). Phát biểu nào sau đây phản ánh đúng kết quả thực thi lệnh trên?",
        options: [
          "Trả về số nguyên 10.",
          "Trả về số nguyên 10.35.",
          "Trả về xâu ký tự \"10.35\".",
          "Chương trình báo lỗi ValueError vì lệnh int() không chuyển đổi được xâu chứa số thực."
        ],
        answer: 3,
        explain: "Đáp án D: SGK Tin học 10 tr.99 nhấn mạnh: Lệnh int() chỉ chuyển đổi được xâu chứa số nguyên trực tiếp (như int(\"123\")), không chuyển đổi được xâu chứa số thực (như int(\"10.35\")) và sẽ báo lỗi ValueError."
      },
      {
        q: "Học sinh viết đoạn lệnh Python để tính tổng hai số a và b như sau:\na = input(\"Nhập a: \")\nb = input(\"Nhập b: \")\nprint(a + b)\nNếu người dùng nhập lần lượt a = 12 và b = 35, kết quả hiển thị ra màn hình sẽ là:",
        options: ["47", "1235", "'47'", "Báo lỗi cú pháp."],
        answer: 1,
        explain: "Đáp án B: Do input() trả về dữ liệu kiểu xâu '12' và '35', toán tử + thực hiện phép nối hai xâu thành '1235'. Khi in ra màn hình sẽ hiển thị 1235."
      },
      {
        q: "Để viết chương trình nhập số nguyên x từ bàn phím, sau đó tính và in ra giá trị của biểu thức f(x) = x^10 + x^5 + 1, đoạn mã nguồn nào sau đây là đúng chuẩn?",
        options: [
          "x = input(\"Nhập x = \")\nf = x^10 + x^5 + 1\nprint(\"Giá trị hàm f = \", f)",
          "x = int(input(\"Nhập x = \"))\nf = x**10 + x**5 + 1\nprint(\"Giá trị hàm f = \", f)",
          "x = float(input(\"Nhập x = \"))\nf = x*10 + x*5 + 1\nprint(\"Giá trị hàm f = \", f)",
          "x = int(input(\"Nhập x = \"))\nf = x10 + x5 + 1\nprint(\"Giá trị hàm f = \", f)"
        ],
        answer: 1,
        explain: "Đáp án B: Trong Python, toán tử lũy thừa là **. Để tính x^10 + x^5 + 1 ta viết x**10 + x**5 + 1. Nhập số nguyên dùng int(input()). (SGK tr.100, PDF Bài tập tr.3)."
      }
    ],
    trueFalse: [
      {
        context: "Trong ngôn ngữ lập trình Python, cho các phát biểu sau về các câu lệnh vào ra đơn giản và kiểu dữ liệu:",
        q: "Lệnh print() có thể in ra màn hình đồng thời nhiều dữ liệu thuộc các kiểu dữ liệu khác nhau.",
        answer: true,
        explain: "a) Đúng (SGK tr.97)."
      },
      {
        context: "Trong ngôn ngữ lập trình Python, cho các phát biểu sau về các câu lệnh vào ra đơn giản và kiểu dữ liệu:",
        q: "Kết quả trả về của câu lệnh type(10 > 3) là <class 'int'>.",
        answer: false,
        explain: "b) Sai vì 10 > 3 là phép so sánh trả về kiểu bool, nên type(10 > 3) cho <class 'bool'>."
      },
      {
        context: "Trong ngôn ngữ lập trình Python, cho các phát biểu sau về các câu lệnh vào ra đơn giản và kiểu dữ liệu:",
        q: "Khi sử dụng lệnh input(\"Nhập họ tên: \"), dòng thông báo \"Nhập họ tên: \" sẽ hiển thị ra màn hình để hướng dẫn người dùng.",
        answer: true,
        explain: "c) Đúng (SGK tr.97)."
      },
      {
        context: "Trong ngôn ngữ lập trình Python, cho các phát biểu sau về các câu lệnh vào ra đơn giản và kiểu dữ liệu:",
        q: "Một số kiểu dữ liệu cơ bản trong Python bao gồm: int (số nguyên), float (số thực), str (xâu ký tự) và bool (lôgic).",
        answer: true,
        explain: "d) Đúng (SGK tr.98)."
      },
      {
        context: "Cho đoạn mã lệnh Python xử lý dữ liệu nhập từ bàn phím và chuyển đổi kiểu dữ liệu như sau. Xét tính Đúng/Sai của các khẳng định sau:",
        code:
          "x = int(\"150\")\n" +
          "y = float(\"12.56\")\n" +
          "z = str(12 + 34)",
        q: "Biến x nhận giá trị là số nguyên 150 và thuộc kiểu dữ liệu int.",
        answer: true,
        explain: "a) Đúng."
      },
      {
        context: "Cho đoạn mã lệnh Python xử lý dữ liệu nhập từ bàn phím và chuyển đổi kiểu dữ liệu như sau. Xét tính Đúng/Sai của các khẳng định sau:",
        code:
          "x = int(\"150\")\n" +
          "y = float(\"12.56\")\n" +
          "z = str(12 + 34)",
        q: "Biến y nhận giá trị là số thực 12.56 và thuộc kiểu dữ liệu float.",
        answer: true,
        explain: "b) Đúng."
      },
      {
        context: "Cho đoạn mã lệnh Python xử lý dữ liệu nhập từ bàn phím và chuyển đổi kiểu dữ liệu như sau. Xét tính Đúng/Sai của các khẳng định sau:",
        code:
          "x = int(\"150\")\n" +
          "y = float(\"12.56\")\n" +
          "z = str(12 + 34)",
        q: "Biến z nhận giá trị là xâu ký tự '46' và thuộc kiểu dữ liệu str.",
        answer: true,
        explain: "c) Đúng (str(12+34) tính 12+34=46 rồi đổi sang xâu '46')."
      },
      {
        context: "Cho đoạn mã lệnh Python xử lý dữ liệu nhập từ bàn phím và chuyển đổi kiểu dữ liệu như sau. Xét tính Đúng/Sai của các khẳng định sau:",
        code:
          "x = int(\"150\")\n" +
          "y = float(\"12.56\")\n" +
          "z = str(12 + 34)",
        q: "Nếu thay lệnh x = int(\"150\") bằng x = int(\"12+45\") thì lệnh vẫn thực hiện bình thường và gán x = 57.",
        answer: false,
        explain: "d) Sai vì int(\"12+45\") bị lỗi ValueError do int() không tính biểu thức dạng xâu (SGK tr.99)."
      }
    ]
  },
  {
    id: "grade10lesson19",
    grade: "10",
    order: 19,
    kicker: "Bài 19 · Tin học 10",
    title: "Bài 19: Câu lệnh điều kiện if",
    subtitle: "Khối 10 · Chủ đề 5: Biểu thức lôgic, kiểu bool, câu lệnh if và bài toán rẽ nhánh",
    summary: "Biểu thức lôgic, kiểu dữ liệu bool, các phép so sánh/lôgic (and, or, not), câu lệnh if dạng thiếu/đủ, cú pháp lùi lề và bài toán rẽ nhánh.",
    essay:
      "Câu 1 (Mức độ: Nhận biết - 1,0 điểm): Em hãy trình bày cú pháp của câu lệnh điều kiện if dạng thiếu và dạng đủ trong ngôn ngữ lập trình Python. Nêu 2 quy tắc bắt buộc về mặt cú pháp khi viết khối lệnh rẽ nhánh trong Python.\n\n" +
      "Câu 2 (Mức độ: Thông hiểu - 1,0 điểm): Cho đoạn chương trình Python sau:\n" +
      "x = int(input(\"Nhập x: \"))\n" +
      "y = int(input(\"Nhập y: \"))\n" +
      "if x > y:\n" +
      "    z = x - y\n" +
      "else:\n" +
      "    z = y - x\n" +
      "print(z)\n" +
      "Em hãy giải thích cơ chế hoạt động của đoạn chương trình trên khi thực hiện với hai trường hợp dữ liệu vào:\n" +
      "• Trường hợp 1: Người dùng nhập x = 15, y = 8.\n" +
      "• Trường hợp 2: Người dùng nhập x = 6, y = 10.\n" +
      "Cho biết đoạn chương trình trên thực hiện công việc gì trong toán học?\n\n" +
      "Câu 3 (Mức độ: Vận dụng - 1,0 điểm): Siêu thị bán cam có chính sách khuyến mại như sau: Nếu khối lượng cam mua dưới 5 kg thì giá bán là 12 000 đồng/kg; nếu khối lượng mua từ 5 kg trở lên thì giá bán giảm còn 10 000 đồng/kg. Em hãy viết chương trình Python nhập vào số lượng cam mua (tính theo kg, có thể là số thực) và tính tổng số tiền phải trả, sau đó in kết quả ra màn hình.",
    essayAnswerGuide:
      "Câu 1 (1,0 điểm):\n" +
      "• Cú pháp dạng thiếu:\n" +
      "if <điều kiện>:\n" +
      "    <khối lệnh> (0,25đ)\n" +
      "• Cú pháp dạng đủ:\n" +
      "if <điều kiện>:\n" +
      "    <khối lệnh 1>\n" +
      "else:\n" +
      "    <khối lệnh 2> (0,25đ)\n" +
      "• 2 Quy tắc cú pháp bắt buộc (0,5đ):\n" +
      "  1. Sau <điều kiện> và sau từ khóa else bắt buộc phải có dấu hai chấm \":\".\n" +
      "  2. Khối lệnh rẽ nhánh phải được viết lùi vào (thụt lề mặc định 1 tab hoặc 4 dấu cách) và thẳng hàng nhau.\n\n" +
      "Câu 2 (1,0 điểm):\n" +
      "• Trường hợp 1 (x = 15, y = 8): Điều kiện x > y (15 > 8) là True. Chương trình thực hiện z = 15 - 8 = 7 và in ra: 7. (0,35đ)\n" +
      "• Trường hợp 2 (x = 6, y = 10): Điều kiện x > y (6 > 10) là False. Chương trình chuyển sang khối else thực hiện z = 10 - 6 = 4 và in ra: 4. (0,35đ)\n" +
      "• Ý nghĩa toán học: Đoạn chương trình tính và in ra giá trị tuyệt đối của hiệu hai số |x - y|. (0,30đ)\n\n" +
      "Câu 3 (1,0 điểm):\n" +
      "Đoạn mã chương trình Python hoàn chỉnh (1,0đ):\n" +
      "c = float(input(\"Nhập khối lượng cam đã mua (kg): \"))\n" +
      "if c < 5:\n" +
      "    t = c * 12000\n" +
      "else:\n" +
      "    t = c * 10000\n" +
      "print(\"Số tiền phải trả là:\", t, \"đồng\")\n" +
      "• Nhập đúng kiểu dữ liệu float cho khối lượng c: (0,25đ)\n" +
      "• Viết đúng cấu trúc rẽ nhánh if c < 5: và else:: (0,50đ)\n" +
      "• Tính đúng công thức tiền t và in kết quả chuẩn: (0,25đ)",
    isAssessment: false,
    questions: [
      {
        q: "Biểu thức lôgic là biểu thức như thế nào trong ngôn ngữ lập trình Python?.",
        options: [
          "Biểu thức chỉ nhận giá trị là các số nguyên hoặc số thực.",
          "Biểu thức chỉ nhận một trong hai giá trị True (đúng) hoặc False (sai).",
          "Biểu thức trả về một xâu ký tự mô tả kết quả tính toán.",
          "Biểu thức thực hiện các phép toán đại số cơ bản như cộng, trừ, nhân, chia."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 10 tr.101 & PDF Bài 19 p.2: Biểu thức lôgic là biểu thức chỉ nhận giá trị True (đúng) hoặc False (sai)."
      },
      {
        q: "Giá trị của các biểu thức lôgic trong Python thuộc kiểu dữ liệu nào?.",
        options: ["Kiểu int.", "Kiểu float.", "Kiểu str.", "Kiểu bool."],
        answer: 3,
        explain: "Đáp án D. Theo SGK Tin học 10 tr.102: Giá trị của các biểu thức lôgic thuộc kiểu dữ liệu bool (kiểu lôgic)."
      },
      {
        q: "Trong ngôn ngữ Python, phép toán so sánh \"bằng nhau\" được biểu diễn bằng ký hiệu nào?.",
        options: ["=.", "==.", ":=.", "!=."],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 10 tr.101 (Bảng các phép so sánh): Phép toán so sánh bằng nhau trong Python được viết là ==. Ký hiệu = là phép gán."
      },
      {
        q: "Trong câu lệnh điều kiện dạng thiếu if <điều kiện>:, ngay sau <điều kiện> bắt buộc phải có ký tự nào?.",
        options: [
          "Dấu chấm phẩy (;).",
          "Dấu hai chấm (:).",
          "Dấu phẩy (,).",
          "Dấu chấm (.)."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 10 tr.102 & SGV tr.99: Ngay sau <điều kiện> trong câu lệnh if bắt buộc phải có dấu hai chấm \":\"."
      },
      {
        q: "Theo quy tắc cú pháp của Python, các khối lệnh rẽ nhánh nằm sau dấu hai chấm \":\" của câu lệnh if cần được viết như thế nào?.",
        options: [
          "Viết thẳng lề trái cùng hàng với từ khóa if.",
          "Lùi vào và thẳng hàng với nhau, mặc định là 1 tab hoặc 4 dấu cách.",
          "Đặt hoàn toàn trong cặp dấu ngoặc nhọn { }.",
          "Đặt hoàn toàn trong cặp dấu ngoặc đơn ( )."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 10 tr.102-103: Khối lệnh trong Python sau dấu hai chấm \":\" đều cần viết lùi vào và thẳng hàng, mặc định 1 tab hoặc 4 dấu cách."
      },
      {
        q: "Cho đoạn lệnh Python:\nx = 10\ny = 5\nb = x < 11 and y > 5\nGiá trị của biến lôgic b thu được là gì?.",
        options: ["True.", "False.", "None.", "Error."],
        answer: 1,
        explain: "Đáp án B. Với x = 10, y = 5: Ta có x < 11 (10 < 11) -> True; y > 5 (5 > 5) -> False. Theo bảng phép toán and: True and False cho kết quả False."
      },
      {
        q: "Cho đoạn chương trình Python sau:\nk = 4\nif k % 2 == 0:\n    print(\"Số chẵn\")\nelse:\n    print(\"Số lẻ\")\nKết quả in ra màn hình khi chạy đoạn chương trình trên là gì?.",
        options: [
          "Số lẻ.",
          "Số chẵn.",
          "Bạn nhập sai rồi.",
          "Chương trình báo lỗi cú pháp."
        ],
        answer: 1,
        explain: "Đáp án B. Biến k = 4. Phép toán k % 2 trả về 4 % 2 = 0, do đó biểu thức k % 2 == 0 nhận giá trị True. Khối lệnh sau if được thực thi và in ra \"Số chẵn\"."
      },
      {
        q: "Để biểu diễn điều kiện \"Số nguyên x nằm trong khoảng từ 0 đến 10\" (tức 0 < x < 10) dưới dạng biểu thức lôgic chuẩn trong Python, cách viết nào sau đây là đúng?.",
        options: [
          "0 < x < 10.",
          "x > 0 and x < 10.",
          "x > 0 or x < 10.",
          "x >= 0 and x <= 10."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 10 tr.104 (Luyện tập 1a): Để biểu diễn số x nằm trong khoảng (0; 10), ta phải viết x > 0 and x < 10."
      }
    ],
    trueFalse: [
      {
        context: "Cho các phát biểu về biểu thức lôgic, kiểu dữ liệu lôgic và các phép toán lôgic trong ngôn ngữ lập trình Python.",
        q: "Biểu thức lôgic đơn giản nhất là các biểu thức so sánh số hoặc xâu ký tự.",
        answer: true,
        explain: "a) Đúng."
      },
      {
        context: "Cho các phát biểu về biểu thức lôgic, kiểu dữ liệu lôgic và các phép toán lôgic trong ngôn ngữ lập trình Python.",
        q: "Phép toán lôgic and chỉ trả về giá trị True khi cả hai biểu thức thành phần đều nhận giá trị True.",
        answer: true,
        explain: "b) Đúng."
      },
      {
        context: "Cho các phát biểu về biểu thức lôgic, kiểu dữ liệu lôgic và các phép toán lôgic trong ngôn ngữ lập trình Python.",
        q: "Phép toán lôgic not nhận giá trị True khi biểu thức được phủ định có giá trị True.",
        answer: false,
        explain: "c) Sai vì phép toán not là phép phủ định: not True -> False, not False -> True. Phát biểu c ghi 'not nhận giá trị True khi biểu thức có giá trị True' là sai."
      },
      {
        context: "Cho các phát biểu về biểu thức lôgic, kiểu dữ liệu lôgic và các phép toán lôgic trong ngôn ngữ lập trình Python.",
        q: "Trong Python, phép so sánh \"khác nhau\" giữa hai giá trị được viết là !=.",
        answer: true,
        explain: "d) Đúng."
      },
      {
        context: "Cho đoạn chương trình Python dùng để kiểm tra một số nguyên a nhập từ bàn phím. Xét tính Đúng/Sai của các phát biểu sau về đoạn chương trình trên.",
        code:
          "a = int(input(\"Nhập số nguyên a: \"))\n" +
          "if a > 0:\n" +
          "    print(\"Số dương\")\n" +
          "else:\n" +
          "    if a < 0:\n" +
          "        print(\"Số âm\")\n" +
          "    else:\n" +
          "        print(\"Số bằng 0\")",
        q: "Đoạn chương trình trên sử dụng cấu trúc rẽ nhánh if...else lồng nhau để phân loại 3 trường hợp của số a.",
        answer: true,
        explain: "a) Đúng."
      },
      {
        context: "Cho đoạn chương trình Python dùng để kiểm tra một số nguyên a nhập từ bàn phím. Xét tính Đúng/Sai của các phát biểu sau về đoạn chương trình trên.",
        code:
          "a = int(input(\"Nhập số nguyên a: \"))\n" +
          "if a > 0:\n" +
          "    print(\"Số dương\")\n" +
          "else:\n" +
          "    if a < 0:\n" +
          "        print(\"Số âm\")\n" +
          "    else:\n" +
          "        print(\"Số bằng 0\")",
        q: "Nếu người dùng nhập a = 0, chương trình sẽ in ra màn hình dòng chữ \"Số dương\".",
        answer: false,
        explain: "b) Sai vì khi a = 0, điều kiện a > 0 là False -> nhảy sang else -> điều kiện a < 0 là False -> nhảy sang else của khối lồng -> in ra 'Số bằng 0'."
      },
      {
        context: "Cho đoạn chương trình Python dùng để kiểm tra một số nguyên a nhập từ bàn phím. Xét tính Đúng/Sai của các phát biểu sau về đoạn chương trình trên.",
        code:
          "a = int(input(\"Nhập số nguyên a: \"))\n" +
          "if a > 0:\n" +
          "    print(\"Số dương\")\n" +
          "else:\n" +
          "    if a < 0:\n" +
          "        print(\"Số âm\")\n" +
          "    else:\n" +
          "        print(\"Số bằng 0\")",
        q: "Từ khóa if và else ở cùng cấp độ rẽ nhánh phải được viết thẳng lề trái với nhau.",
        answer: true,
        explain: "c) Đúng."
      },
      {
        context: "Cho đoạn chương trình Python dùng để kiểm tra một số nguyên a nhập từ bàn phím. Xét tính Đúng/Sai của các phát biểu sau về đoạn chương trình trên.",
        code:
          "a = int(input(\"Nhập số nguyên a: \"))\n" +
          "if a > 0:\n" +
          "    print(\"Số dương\")\n" +
          "else:\n" +
          "    if a < 0:\n" +
          "        print(\"Số âm\")\n" +
          "    else:\n" +
          "        print(\"Số bằng 0\")",
        q: "Nếu viết dòng lệnh print(\"Số âm\") thẳng lề trái với từ khóa if a < 0:, Python sẽ báo lỗi thụt lề (IndentationError).",
        answer: true,
        explain: "d) Đúng."
      }
    ]
  },
  {
    id: "grade10lesson20",
    grade: "10",
    order: 20,
    kicker: "Bài 20 · Tin học 10",
    title: "Bài 20: Câu lệnh lặp for",
    subtitle: "Khối 10 · Chủ đề 5: Vòng lặp với số lần biết trước for, hàm range() và bài toán lặp",
    summary: "Cú pháp câu lệnh lặp for, hàm range(n) và range(start, stop), quy tắc thụt lề khối lệnh lặp và các bài toán lặp cơ bản.",
    essay:
      "Câu 1 (Mức độ: Nhận biết): Em hãy nêu cú pháp chuẩn của câu lệnh lặp for với hàm range() trong Python (dạng 1 tham số) và giải thích rõ ý nghĩa của biến lặp, vùng giá trị do range(n) tạo ra cũng như quy định về khối lệnh lặp.\n\n" +
      "Câu 2 (Mức độ: Thông hiểu): Cho hai câu lệnh range() sau trong Python:\n" +
      "1) range(1, 51)\n" +
      "2) range(0, 15)\n" +
      "Hãy xác định vùng giá trị (dãy các số nguyên) cụ thể được tạo ra bởi mỗi câu lệnh trên và tính số lượng phần tử có trong từng vùng giá trị đó.\n\n" +
      "Câu 3 (Mức độ: Vận dụng): Viết đoạn chương trình Python nhập từ bàn phím một số tự nhiên n và sử dụng vòng lặp for để tính và in ra màn hình kết quả tích:\n" +
      "P = 1 × 2 × 3 × ... × n\n" +
      "(Giả thiết n >= 1).",
    essayAnswerGuide:
      "Câu 1 (1,0 điểm):\n" +
      "• Cú pháp chuẩn (0,25đ):\n" +
      "for <biến lặp> in range(n):\n" +
      "    <khối lệnh lặp>\n" +
      "• Ý nghĩa biến lặp & range(n) (0,5đ): Ở mỗi vòng lặp, biến lặp tự động nhận lần lượt các giá trị nguyên trong vùng giá trị do range(n) tạo ra. Hàm range(n) trả về vùng giá trị gồm n số nguyên từ 0 đến n - 1.\n" +
      "• Quy định khối lệnh (0,25đ): Khối lệnh lặp phải thụt lề lùi vào (1 tab hoặc 4 dấu cách) so với dòng lệnh for và có dấu hai chấm (:) ở cuối dòng for.\n\n" +
      "Câu 2 (1,0 điểm):\n" +
      "• Ý 1 - range(1, 51) (0,5đ): Vùng giá trị gồm các số nguyên liên tiếp từ 1 đến 50 (1, 2, 3, ..., 50). Số lượng phần tử là 50.\n" +
      "• Ý 2 - range(0, 15) (0,5đ): Vùng giá trị gồm các số nguyên liên tiếp từ 0 đến 14 (0, 1, 2, ..., 14). Số lượng phần tử là 15.\n\n" +
      "Câu 3 (1,0 điểm):\n" +
      "• Đoạn chương trình Python (0,75đ):\n" +
      "n = int(input('Nhập số tự nhiên n: '))\n" +
      "P = 1\n" +
      "for k in range(1, n + 1):\n" +
      "    P = P * k\n" +
      "print(P)\n" +
      "• Giải thích thuật toán (0,25đ): Khởi tạo P = 1. Vòng lặp for k in range(1, n + 1) cho k chạy từ 1 đến n. Tại mỗi bước nhân dồn P = P * k để thu được tích P = 1 × 2 × ... × n.",
    isAssessment: false,
    questions: [
      {
        q: "Cú pháp chuẩn của câu lệnh lặp với số lần biết trước for trong ngôn ngữ lập trình Python là gì?.",
        options: [
          "for <biến lặp> in range(n)",
          "for <biến lặp> in range(n): <khối lệnh lặp>",
          "for <biến lặp> in range(n) <khối lệnh lặp>",
          "for <biến lặp>: range(n) <khối lệnh lặp>"
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 10 trang 105, cú pháp chuẩn của câu lệnh lặp for với số lần biết trước trong Python là: for <biến lặp> in range(n): <khối lệnh lặp>. Cần lưu ý dấu hai chấm (:) ở cuối dòng lệnh for và khối lệnh lặp phải thụt lề."
      },
      {
        q: "Trong Python, câu lệnh range(n) trả lại vùng giá trị gồm các số nguyên như thế nào?.",
        options: [
          "Gồm n số nguyên từ 1 đến n.",
          "Gồm n số nguyên từ 0 đến n.",
          "Gồm n số nguyên từ 0 đến n - 1.",
          "Gồm n số nguyên từ 1 đến n - 1."
        ],
        answer: 2,
        explain: "Đáp án C. Theo SGK Tin học 10 trang 105, hàm range(n) trả lại một vùng giá trị gồm n số nguyên bắt đầu từ 0 đến n - 1."
      },
      {
        q: "Cú pháp của lệnh range(start, stop) trả lại vùng giá trị gồm các số nguyên liên tiếp trong khoảng nào?.",
        options: [
          "Từ start đến stop.",
          "Từ start đến stop - 1.",
          "Từ start + 1 đến stop.",
          "Từ start + 1 đến stop - 1."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 10 trang 106, cú pháp range(start, stop) trả lại vùng giá trị gồm các số nguyên liên tiếp từ start đến stop - 1."
      },
      {
        q: "Trong câu lệnh lặp for của Python, quy định bắt buộc đối với khối lệnh lặp nằm sau dấu hai chấm (:) là gì?.",
        options: [
          "Phải được đặt trong cặp ngoặc nhọn {}.",
          "Phải được viết thụt lề (1 tab hoặc 4 dấu cách).",
          "Phải được đặt trong cặp ngoặc đơn ().",
          "Phải viết cùng hàng trên một dòng duy nhất với lệnh for."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK Tin học 10 trang 105 và SGV trang 101, khối lệnh lặp nằm sau lệnh for bắt buộc phải thụt lề lùi vào (1 tab hoặc 4 dấu cách) để Python nhận diện khối lệnh thuộc vòng lặp."
      },
      {
        q: "Trường hợp gọi lệnh range(start, stop) có hai tham số nhưng start >= stop thì kết quả vùng giá trị trả về là gì?.",
        options: [
          "Trả về vùng giá trị gồm duy nhất 1 số start.",
          "Trả về vùng giá trị gồm các số âm.",
          "Trả về vùng rỗng.",
          "Chương trình báo lỗi cú pháp."
        ],
        answer: 2,
        explain: "Đáp án C. Theo SGK Tin học 10 trang 106 và SGV trang 102, trường hợp gọi lệnh dạng range(start, stop) mà start >= stop (ví dụ range(100, 1)) thì kết quả trả về là một vùng rỗng."
      },
      {
        q: "Để biểu diễn dãy các số nguyên liên tiếp 5, 6, 7, 8, 9, 10 bằng câu lệnh range(), cách viết nào sau đây là đúng?.",
        options: [
          "range(5, 10)",
          "range(5, 11)",
          "range(6, 10)",
          "range(6, 11)"
        ],
        answer: 1,
        explain: "Đáp án B. Dãy các số nguyên 5, 6, 7, 8, 9, 10 bắt đầu từ start = 5 và kết thúc ở 10. Do cận trên của range(start, stop) lấy đến stop - 1 nên stop phải là 10 + 1 = 11. Vậy cú pháp đúng là range(5, 11)."
      },
      {
        q: "Cho đoạn chương trình Python sau:\nfor k in range(3, 10):\n    print(k, end = \" \")\nKết quả in ra màn hình của đoạn chương trình trên là gì?.",
        options: [
          "3 4 5 6 7 8 9 10",
          "3 4 5 6 7 8 9",
          "4 5 6 7 8 9 10",
          "0 1 2 3 4 5 6 7 8 9"
        ],
        answer: 1,
        explain: "Đáp án B. Lệnh range(3, 10) tạo ra vùng giá trị gồm các số nguyên từ 3 đến 9 (3, 4, 5, 6, 7, 8, 9). Lệnh print(k, end = ' ') in các số trên cùng một hàng ngang cách nhau bởi dấu cách."
      },
      {
        q: "Cho đoạn chương trình Python dùng để tính tổng các số tự nhiên chẵn nhỏ hơn n = 10 như sau:\nn = 10\nS = 0\nfor k in range(n):\n    if k % 2 == 0:\n        S = S + k\nprint(S)\nSau khi thực hiện xong đoạn chương trình trên, giá trị của biến S in ra màn hình là bao nhiêu?.",
        options: ["30.", "25.", "20.", "12."],
        answer: 2,
        explain: "Đáp án C. Biến n = 10 nên range(n) tạo các giá trị k từ 0 đến 9. Điều kiện k % 2 == 0 lọc các số chẵn: 0, 2, 4, 6, 8. Biến S tích lũy tổng: S = 0 + 2 + 4 + 6 + 8 = 20 (Ví dụ 1, SGK trang 106)."
      }
    ],
    trueFalse: [
      {
        context: "Xét các phát biểu sau đây về cú pháp và ý nghĩa của câu lệnh lặp for và hàm range() trong ngôn ngữ lập trình Python:",
        q: "Câu lệnh for trong Python được sử dụng để thực hiện cấu trúc lặp với số lần lặp biết trước.",
        answer: true,
        explain: "a) Đúng: Lệnh for được dùng cho cấu trúc lặp với số lần lặp biết trước."
      },
      {
        context: "Xét các phát biểu sau đây về cú pháp và ý nghĩa của câu lệnh lặp for và hàm range() trong ngôn ngữ lập trình Python:",
        q: "Trong câu lệnh for i in range(n):, biến lặp i sẽ nhận lần lượt các giá trị thực trong vùng giá trị của range(n).",
        answer: false,
        explain: "b) Sai: Biến lặp i nhận các giá trị số nguyên trong vùng range(n), không phải số thực."
      },
      {
        context: "Xét các phát biểu sau đây về cú pháp và ý nghĩa của câu lệnh lặp for và hàm range() trong ngôn ngữ lập trình Python:",
        q: "Hàm range(10) trả lại vùng giá trị gồm 10 số nguyên bắt đầu từ 0 đến 9.",
        answer: true,
        explain: "c) Đúng: range(10) gồm 10 số nguyên từ 0 đến 9."
      },
      {
        context: "Xét các phát biểu sau đây về cú pháp và ý nghĩa của câu lệnh lặp for và hàm range() trong ngôn ngữ lập trình Python:",
        q: "Cuối dòng lệnh chứa từ khóa for bắt buộc phải có dấu hai chấm (:).",
        answer: true,
        explain: "d) Đúng: Cuối dòng chứa lệnh for bắt buộc phải có dấu hai chấm (:)."
      },
      {
        context: "Cho đoạn chương trình Python thực hiện đếm số ước số thực sự của số tự nhiên n = 20 (ước số thực sự của n là số tự nhiên k < n và là ước của n). Xét tính đúng/sai của các khẳng định sau về đoạn chương trình trên:",
        code:
          "n = 20\n" +
          "count = 0\n" +
          "for k in range(1, n):\n" +
          "    if n % k == 0:\n" +
          "        count = count + 1\n" +
          "print(count)",
        q: "Lệnh range(1, n) tạo vùng giá trị cho biến k kiểm tra lần lượt từ 1 đến 19.",
        answer: true,
        explain: "a) Đúng: range(1, n) với n = 20 tạo vùng giá trị từ 1 đến 19."
      },
      {
        context: "Cho đoạn chương trình Python thực hiện đếm số ước số thực sự của số tự nhiên n = 20 (ước số thực sự của n là số tự nhiên k < n và là ước của n). Xét tính đúng/sai của các khẳng định sau về đoạn chương trình trên:",
        code:
          "n = 20\n" +
          "count = 0\n" +
          "for k in range(1, n):\n" +
          "    if n % k == 0:\n" +
          "        count = count + 1\n" +
          "print(count)",
        q: "Biến count dùng để lưu trữ tích các ước số thực sự của n.",
        answer: false,
        explain: "b) Sai: Biến count dùng để đếm số lượng các ước số thực sự, không phải lưu tích."
      },
      {
        context: "Cho đoạn chương trình Python thực hiện đếm số ước số thực sự của số tự nhiên n = 20 (ước số thực sự của n là số tự nhiên k < n và là ước của n). Xét tính đúng/sai của các khẳng định sau về đoạn chương trình trên:",
        code:
          "n = 20\n" +
          "count = 0\n" +
          "for k in range(1, n):\n" +
          "    if n % k == 0:\n" +
          "        count = count + 1\n" +
          "print(count)",
        q: "Khái niệm ước số thực sự của n được kiểm tra bằng điều kiện n % k == 0 với k chạy từ 1 đến n - 1.",
        answer: true,
        explain: "c) Đúng: Ước thực sự k < n và n chia hết cho k (n % k == 0)."
      },
      {
        context: "Cho đoạn chương trình Python thực hiện đếm số ước số thực sự của số tự nhiên n = 20 (ước số thực sự của n là số tự nhiên k < n và là ước của n). Xét tính đúng/sai của các khẳng định sau về đoạn chương trình trên:",
        code:
          "n = 20\n" +
          "count = 0\n" +
          "for k in range(1, n):\n" +
          "    if n % k == 0:\n" +
          "        count = count + 1\n" +
          "print(count)",
        q: "Kết quả in ra màn hình sau khi chạy đoạn chương trình trên là 5.",
        answer: true,
        explain: "d) Đúng: Các ước số thực sự của 20 trong khoảng 1..19 là 1, 2, 4, 5, 10. Có đúng 5 ước nên count = 5 (Nhiệm vụ 2, SGK trang 107)."
      }
    ]
  },
  {
    id: "grade10assessment1",
    grade: "10",
    order: 101,
    kicker: "Đánh giá thường xuyên · Cột 1",
    title: "Bài kiểm tra đánh giá thường xuyên cột 1 - Tin học 10",
    subtitle: "Khối 10 · 8 câu trắc nghiệm + 8 nhận định đúng/sai · Tổng điểm 10",
    summary: "Đề kiểm tra tổng hợp kiến thức Bài 1 và Bài 2 (có mật khẩu mở đề từ giáo viên).",
    essay: "",
    isAssessment: true,
    assessmentPassword: "1357",
    questions: [],
    trueFalse: []
  },
  {
    id: "grade10assessment2",
    grade: "10",
    order: 102,
    kicker: "Đánh giá thường xuyên · Cột 2",
    title: "Bài kiểm tra đánh giá thường xuyên cột 2 - Tin học 10",
    subtitle: "Khối 10 · 8 câu trắc nghiệm + 8 nhận định đúng/sai · Tổng điểm 10",
    summary: "Đề kiểm tra tổng hợp kiến thức Bài 7 và Bài 8 (có mật khẩu mở đề từ giáo viên).",
    essay: "",
    isAssessment: true,
    assessmentPassword: "23471",
    questions: [],
    trueFalse: []
  },
  {
    id: "grade10assessment3",
    grade: "10",
    order: 103,
    kicker: "Đánh giá thường xuyên · Cột 3",
    title: "Bài kiểm tra đánh giá thường xuyên cột 3 - Tin học 10",
    subtitle: "Khối 10 · 8 câu trắc nghiệm + 8 nhận định đúng/sai · Tổng điểm 10",
    summary: "Đề kiểm tra tổng hợp kiến thức Bài 9, Bài 10 và Bài 11 (có mật khẩu mở đề từ giáo viên).",
    essay: "",
    isAssessment: true,
    assessmentPassword: "25251325",
    questions: [],
    trueFalse: []
  }
];
