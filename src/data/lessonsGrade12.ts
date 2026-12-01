import type { LessonDefinition } from "../types/curriculum";

export const GRADE_12_LESSONS: LessonDefinition[] = [
  {
    id: "grade12lesson1",
    grade: "12",
    order: 1,
    kicker: "Bài 1 · Tin học 12",
    title: "Bài 1: Làm quen với trí tuệ nhân tạo",
    subtitle: "Khối 12 · Chủ đề: Trí tuệ nhân tạo",
    summary: "Khái niệm AI, 5 đặc trưng cơ bản của AI, phân biệt AI hẹp với AI tổng quát và tự động hóa thuần túy.",
    essay: "Em hãy nêu khái niệm sơ lược về Trí tuệ nhân tạo (AI) và kể tên 5 đặc trưng cơ bản của AI.",
    isAssessment: false,
    questions: [
      { q: "Theo Sách giáo khoa Tin học 12, Trí tuệ nhân tạo (AI) được hiểu là", options: ["Khả năng của máy tính có thể làm những công việc mang tính trí tuệ của con người.", "Khả năng tự động vận hành cơ học của các thiết bị máy móc theo chu trình cố định.", "Việc ứng dụng các linh kiện điện tử để điều khiển thiết bị gia dụng tự ngắt điện.", "Quy trình tự động hóa các dây chuyền sản xuất công nghiệp bằng rô-bốt cơ giới đơn giản."], answer: 0, explain: "AI là khả năng của máy tính có thể làm những công việc mang tính trí tuệ của con người." },
      { q: "Sự kiện nào đánh dấu sự ra đời của ngành Trí tuệ nhân tạo và lần đầu xuất hiện thuật ngữ AI?", options: ["Alan Turing đề xuất phép thử Turing năm 1950.", "Hội thảo khoa học tại Đại học Dartmouth năm 1956.", "Đại học Stanford phát triển hệ chuyên gia MYCIN năm 1972.", "Honda giới thiệu rô-bốt Asimo năm 1986."], answer: 1, explain: "Hội thảo tại Đại học Dartmouth năm 1956 đánh dấu sự ra đời của thuật ngữ AI và ngành AI." },
      { q: "Yếu tố nào là một đặc trưng cơ bản của Trí tuệ nhân tạo?", options: ["Khả năng phát truyền tín hiệu sóng vô tuyến.", "Khả năng tự ngắt mạch điện khi quá nhiệt.", "Khả năng giải quyết vấn đề dựa trên thông tin và tri thức.", "Khả năng vận hành cơ học liên tục không nghỉ."], answer: 2, explain: "Giải quyết vấn đề dựa trên thông tin và tri thức là một trong năm đặc trưng cơ bản của AI." },
      { q: "Hệ chuyên gia MYCIN là ứng dụng AI tiêu biểu trong lĩnh vực nào?", options: ["Giao thông vận tải và điều khiển xe tự lái.", "Y học và chẩn đoán bệnh nhiễm trùng.", "Dịch thuật tự động đa ngôn ngữ.", "Nhận dạng chữ viết tay và xử lý hóa đơn."], answer: 1, explain: "MYCIN là hệ chuyên gia y học hỗ trợ chẩn đoán bệnh nhiễm trùng." },
      { q: "Phát biểu nào đúng về Trí tuệ nhân tạo hẹp (AI hẹp)?", options: ["Có khả năng giải quyết mọi công việc phức tạp như con người.", "Được thiết kế để thực hiện một hoặc một số lượng giới hạn các nhiệm vụ cụ thể.", "Là mục tiêu dài hạn hiện chưa đạt được.", "Có khả năng áp dụng linh hoạt sang lĩnh vực hoàn toàn mới."], answer: 1, explain: "AI hẹp được thiết kế cho một hoặc một số nhiệm vụ cụ thể." },
      { q: "Hệ thống nào là tự động hóa thuần túy, không phải ứng dụng AI?", options: ["Hệ thống đề xuất video của YouTube.", "Phần mềm Google Dịch.", "Ấm đun nước tự động ngắt điện khi nước sôi nhờ rơ-le nhiệt.", "Trợ lý ảo Siri."], answer: 2, explain: "Ấm đun nước dùng rơ-le nhiệt theo quy tắc cố định, không có đặc trưng trí tuệ." },
      { q: "Năng lực nổi bật giúp Google Dịch chuyển đổi ý nghĩa văn bản giữa các ngôn ngữ là", options: ["Nhận thức môi trường qua cảm biến hồng ngoại.", "Hiểu và xử lý ngôn ngữ tự nhiên của con người.", "Điều khiển chuyển động cơ học hai chân.", "Tự ngắt mạch điện khi phát hiện lỗi."], answer: 1, explain: "Google Dịch ứng dụng khả năng hiểu và xử lý ngôn ngữ tự nhiên." },
      { q: "Xe tự lái phát hiện người đi bộ, phân tích tình huống, giảm tốc và dừng an toàn thể hiện sự kết hợp của", options: ["Nhận thức môi trường qua cảm biến và giải quyết vấn đề.", "Tự ngắt rơ-le nhiệt và đọc chữ viết tay.", "Dịch thuật văn bản và nhận dạng chữ ký.", "Mô phỏng luật suy diễn y khoa và gán nhãn ảnh."], answer: 0, explain: "Xe kết hợp nhận thức môi trường với giải quyết vấn đề để đưa ra quyết định an toàn." }
    ],
    trueFalse: [
      { q: "Mục tiêu phát triển AI là xây dựng phần mềm giúp máy tính có những năng lực trí tuệ như con người.", answer: true, explain: "Đây là mục tiêu của việc phát triển các ứng dụng AI." },
      { q: "Mọi hệ thống tự động hóa làm việc lặp đi lặp lại theo quy tắc cố định đều là hệ thống AI.", answer: false, explain: "Tự động hóa thuần túy không có các đặc trưng trí tuệ của AI." },
      { q: "AI hẹp được thiết kế cho nhiệm vụ cụ thể như chơi cờ, nhận dạng khuôn mặt hoặc dự báo thời tiết.", answer: true, explain: "AI hẹp chỉ thực hiện một hoặc một số nhiệm vụ giới hạn." },
      { q: "AI tổng quát hiện đã được phát triển hoàn thiện và áp dụng phổ biến trong thiết bị gia dụng.", answer: false, explain: "AI tổng quát vẫn là mục tiêu nghiên cứu dài hạn." },
      { q: "Rô-bốt Asimo của Honda xuất hiện năm 1986 là rô-bốt hình người đầu tiên tích hợp ứng dụng AI như nhận dạng hình ảnh và tiếng nói.", answer: true, explain: "Asimo là ví dụ tiêu biểu về rô-bốt hình người tích hợp các ứng dụng AI." },
      { q: "Nhận dạng chữ viết tay có thể chuyển hình ảnh chữ viết tay thành dữ liệu văn bản để xử lý hóa đơn.", answer: true, explain: "Công nghệ này hỗ trợ tự động hóa quá trình xử lý hóa đơn." },
      { q: "MYCIN sử dụng luật suy diễn để chẩn đoán vi khuẩn gây nhiễm trùng và đề xuất thuốc kháng sinh.", answer: true, explain: "MYCIN là hệ chuyên gia y học dựa trên các luật suy diễn." },
      { q: "Siri và Google Assistant hoạt động dựa trên rơ-le nhiệt nên không thể trò chuyện bằng tiếng nói.", answer: false, explain: "Trợ lý ảo hiểu ngôn ngữ tự nhiên và tương tác bằng tiếng nói." }
    ]
  },
  {
    id: "grade12lesson2",
    grade: "12",
    order: 2,
    kicker: "Bài 2 · Tin học 12",
    title: "Bài 2: Trí tuệ nhân tạo trong khoa học và đời sống",
    subtitle: "Khối 12 · Chủ đề: Ứng dụng AI, AI tạo sinh và trách nhiệm xã hội",
    summary: "Hệ chuyên gia, AI tạo sinh (Generative AI), ứng dụng trong y tế/nông nghiệp/giao thông và cảnh báo đạo đức AI.",
    essay: "Em hãy nêu định nghĩa AI tạo sinh (Generative AI) và kể tên 3 ứng dụng hoặc mô hình AI tạo sinh phổ biến hiện nay.",
    isAssessment: false,
    questions: [
      { q: "Theo Sách giáo khoa Tin học 12, Hệ chuyên gia là chương trình máy tính được xây dựng dựa trên nền tảng nào?", options: ["Các linh kiện điện tử và cảm biến nhiệt tự động.", "Kiến thức chuyên môn của các chuyên gia trong một lĩnh vực nhất định.", "Các quy trình cơ học của dây chuyền sản xuất tự động hóa.", "Các thuật toán tìm kiếm từ khóa trên mạng Internet toàn cầu."], answer: 1, explain: "Hệ chuyên gia được xây dựng dựa trên kiến thức chuyên môn của các chuyên gia trong một lĩnh vực." },
      { q: "Dạng Trí tuệ nhân tạo nào tập trung vào việc tạo ra nội dung mới như văn bản, hình ảnh và âm thanh?", options: ["AI truyền thống", "AI cơ học", "AI tạo sinh (Generative AI)", "AI tự động hóa thuần túy"], answer: 2, explain: "AI tạo sinh xây dựng các mô hình có thể tự động tạo ra nội dung mới." },
      { q: "AI tạo sinh như ChatGPT giữ vị trí nào trong quá trình phát triển AI?", options: ["Đã hoàn toàn đạt mức AI tổng quát", "Là bước trung gian từ AI hẹp tiến tới AI mạnh", "Là tự động hóa thuần túy không có khả năng học", "Chỉ hoạt động bằng rơ-le nhiệt"], answer: 1, explain: "AI tạo sinh được xem là bước trung gian hoặc quá độ từ AI hẹp tới AI tổng quát." },
      { q: "Hành vi nào bị nghiêm cấm vì vi phạm nghiêm trọng nguyên tắc đạo đức và quyền sống của con người?", options: ["Dùng AI hỗ trợ giáo viên chỉnh sửa phát âm", "Giao toàn quyền cho AI điều khiển vũ khí sát thương tự động", "Dùng drone AI giám sát và phun thuốc cho cây trồng", "Tích hợp AI vào ứng dụng tìm đường"], answer: 1, explain: "Không được giao toàn quyền quyết định cho AI điều khiển vũ khí sát thương tự động." },
      { q: "Một tác động tiêu cực về mặt xã hội khi robot AI và tự động hóa được dùng rộng rãi là gì?", options: ["Tăng chi phí vận hành ngân hàng", "Làm chậm giao dịch trực tuyến", "Gây áp lực thất nghiệp với công việc đơn giản, lặp lại", "Làm giảm khả năng chẩn đoán của bác sĩ"], answer: 2, explain: "AI và tự động hóa có thể thay thế một số công việc đơn giản, lặp lại." },
      { q: "Nhờ AI, hệ chuyên gia hiện đại trở nên thông minh hơn vì có khả năng nào?", options: ["Chỉ hoạt động theo quy tắc cố định ban đầu", "Tự học từ dữ liệu để hình thành quy tắc và tri thức mới", "Không cần kiến thức từ chuyên gia", "Thay thế hoàn toàn bác sĩ trong mọi ca phẫu thuật"], answer: 1, explain: "Hệ chuyên gia hiện đại có thể học từ dữ liệu để bổ sung tri thức mới." },
      { q: "ChatGPT giải phương trình và trình bày các bước biến đổi thể hiện rõ nhất năng lực nào?", options: ["Nhận thức môi trường bằng cảm biến", "Tự ngắt rơ-le nhiệt", "Suy luận dựa trên tri thức toán học đã được huấn luyện", "Điều khiển chuyển động robot"], answer: 2, explain: "Đó là khả năng suy luận dựa trên tri thức toán học đã được huấn luyện." },
      { q: "Google Maps phân tích dữ liệu GPS và giao thông thời gian thực để đề xuất tuyến đường tối ưu. Đây là hệ thống nào?", options: ["Tự động hóa dựa trên bản đồ giấy", "Cảm biến vật lý không cần mạng", "AI có khả năng thu thập, phân tích dữ liệu và giải quyết vấn đề", "Phần mềm quản lý kho không có định vị"], answer: 2, explain: "Google Maps ứng dụng AI để thu thập, phân tích dữ liệu và giải quyết vấn đề." }
    ],
    trueFalse: [
      { q: "Trong y học, AI có thể hỗ trợ phân tích hình ảnh và đề xuất hướng điều trị; AI drone có thể giám sát cây trồng và phun thuốc tự động.", answer: true, explain: "Đây là các ứng dụng AI trong y học và nông nghiệp." },
      { q: "Chatbot AI đã hoàn toàn thay thế giao dịch viên để thực hiện mọi giao dịch ngân hàng.", answer: false, explain: "Chatbot chỉ hỗ trợ một số giao dịch đơn giản, chưa thay thế hoàn toàn giao dịch viên." },
      { q: "Các hệ chuyên gia hiện đại tích hợp AI vẫn chỉ vận hành theo luật cố định và không thể bổ sung tri thức từ dữ liệu.", answer: false, explain: "AI giúp hệ chuyên gia có thể học từ dữ liệu và bổ sung tri thức mới." },
      { q: "Deepfake có thể gây rủi ro lớn về an ninh và an toàn thông tin.", answer: true, explain: "Hình ảnh và giọng nói giả mạo có thể bị lạm dụng để gây hại." },
      { q: "ChatGPT và các công cụ AI tạo sinh hiện nay đã đạt tới AI tổng quát.", answer: false, explain: "Các công cụ hiện nay chưa đạt AI tổng quát như con người." },
      { q: "Cần có ràng buộc pháp lý và giáo dục đạo đức, văn hóa cho người sử dụng AI.", answer: true, explain: "Pháp luật và giáo dục giúp giảm thiểu rủi ro từ AI." },
      { q: "AI tạo sinh có thể tự động tạo ra văn bản, hình ảnh, âm thanh hoặc mã lập trình mới.", answer: true, explain: "Đây là đặc trưng của AI tạo sinh." },
      { q: "Giao toàn quyền cho AI điều khiển vũ khí sát thương tự động là một ứng dụng AI an toàn.", answer: false, explain: "Hành vi này bị cảnh báo và cần bị nghiêm cấm vì đe dọa quyền sống." }
    ]
  },
  {
    id: "grade12lesson3",
    grade: "12",
    order: 3,
    kicker: "Bài 3 · Tin học 12",
    title: "Bài 3: Một số thiết bị mạng thông dụng",
    subtitle: "Khối 12 · Chủ đề: Thiết bị mạng và kết nối Internet",
    summary: "Chức năng Hub, Switch (MAC), Wireless Access Point (WAP), Router (IP) và Modem điều chế/giải điều chế tín hiệu.",
    essay: "Em hãy trình bày chức năng chính của Router và Modem. Nêu vị trí kết nối của Modem trong hệ thống mạng gia đình khi kết nối ra Internet.",
    isAssessment: false,
    questions: [
      { q: "Thiết bị mạng nào kết nối các máy tính trong cùng mạng LAN có dây và chuyển tiếp tín hiệu từ một cổng ra tất cả các cổng còn lại?", options: ["Hub", "Switch", "Router", "Modem"], answer: 0, explain: "Hub truyền tín hiệu nhận được đến tất cả các cổng còn lại." },
      { q: "Thiết bị nào chuyển tiếp dữ liệu đến đúng cổng nhận trong mạng LAN nhờ địa chỉ MAC?", options: ["Hub", "Switch", "Modem ADSL", "Repeater"], answer: 1, explain: "Switch sử dụng địa chỉ MAC để chuyển dữ liệu đúng cổng nhận." },
      { q: "Thiết bị nào cho phép thiết bị di động kết nối LAN bằng sóng vô tuyến?", options: ["Switch", "Hub", "Wireless Access Point", "Modem quang"], answer: 2, explain: "Wireless Access Point kết nối thiết bị đầu cuối vào LAN qua Wi-Fi." },
      { q: "Thiết bị nào kết nối các mạng LAN khác nhau hoặc kết nối LAN với Internet?", options: ["Hub", "Switch", "Router", "Cáp UTP"], answer: 2, explain: "Router định tuyến và kết nối các mạng khác nhau." },
      { q: "Thiết bị nào chuyển đổi hai chiều giữa tín hiệu số và tín hiệu tương tự trên đường truyền viễn thông?", options: ["Modem", "Switch", "Hub", "Wireless Access Point"], answer: 0, explain: "Modem điều chế và giải điều chế tín hiệu." },
      { q: "Vì sao mạng LAN lớn thường ưu tiên Switch thay vì Hub?", options: ["Switch gửi dữ liệu đúng cổng, giảm xung đột và tăng hiệu suất", "Switch phát đến mọi cổng", "Switch đổi tín hiệu số thành tương tự", "Switch dùng sóng vô tuyến"], answer: 0, explain: "Switch truyền trực tiếp đến đúng thiết bị nhận dựa trên địa chỉ MAC." },
      { q: "Vì sao phòng thực hành thường ưu tiên kết nối cáp UTP?", options: ["Ổn định, tin cậy và hiệu suất cao", "Máy tính không thể dùng Internet nếu thiếu Modem GSM", "Wi-Fi chỉ cho phép một máy", "Cáp đổi MAC thành IP"], answer: 0, explain: "Kết nối có dây ổn định và có băng thông cao." },
      { q: "Giải pháp phù hợp cung cấp Wi-Fi trên xe khách đường dài là gì?", options: ["Router Wi-Fi kết nối Modem GSM có SIM", "Cáp UTP nối trực tiếp đến ISP", "Hub nối với điện thoại hành khách", "Modem quay số với điện thoại cố định"], answer: 0, explain: "Modem GSM nhận mạng di động, Router Wi-Fi phát cho hành khách." }
    ],
    trueFalse: [
      { q: "Hub truyền dữ liệu đến tất cả cổng nên dễ gây xung đột và giảm hiệu suất.", answer: true, explain: "Hub phát đến mọi cổng nên dễ xảy ra xung đột." },
      { q: "Switch xác định cổng nhận dựa vào địa chỉ IP.", answer: false, explain: "Switch dùng địa chỉ MAC; Router dùng địa chỉ IP." },
      { q: "Router Wi-Fi gia đình thường tích hợp Router, Switch và WAP.", answer: true, explain: "Đây là thiết bị đa chức năng phổ biến trong gia đình." },
      { q: "Modem ADSL dùng cùng dải tần với thoại như modem quay số.", answer: false, explain: "ADSL dùng dải tần riêng cho dữ liệu và thoại." },
      { q: "Cáp UTP nối máy tính vào Switch phù hợp cho phòng thực hành có nhiều máy.", answer: true, explain: "Kết nối có dây ổn định và hiệu suất cao." },
      { q: "WAP kết nối thiết bị di động vào LAN qua sóng vô tuyến.", answer: true, explain: "WAP cung cấp kết nối Wi-Fi vào mạng LAN." },
      { q: "Router cần thiết để định tuyến kết nối LAN ra Internet.", answer: true, explain: "Router định tuyến gói dữ liệu theo địa chỉ IP." },
      { q: "Mỗi phòng học bắt buộc phải có Repeater và Bridge để truy cập Internet.", answer: false, explain: "Repeater và Bridge không phải thiết bị bắt buộc trong trường hợp này." }
    ]
  },
  {
    id: "grade12lesson4",
    grade: "12",
    order: 4,
    kicker: "Bài 4 · Tin học 12",
    title: "Bài 4: Giao thức mạng",
    subtitle: "Khối 12 · Chủ đề: Ethernet, TCP/IP, địa chỉ và định tuyến",
    summary: "Giao thức Ethernet (địa chỉ MAC), bộ giao thức TCP/IP, chuyển đổi địa chỉ IPv4 nhị phân–thập phân và tên miền DNS/VNNIC.",
    essay: "Em hãy trình bày khái niệm giao thức mạng và nêu ngắn gọn hai chức năng chính của bộ giao thức TCP/IP, gồm giao thức IP và giao thức TCP.",
    isAssessment: false,
    questions: [
      { q: "Giao thức mạng (network protocol) được định nghĩa là", options: ["Tập hợp các quy định về cách thức giao tiếp để truyền dữ liệu giữa các đối tượng tham gia mạng.", "Phần mềm hệ điều hành quản lý các thiết bị phần cứng trong mạng.", "Ứng dụng dùng để soạn thảo và gửi thư điện tử.", "Thiết bị nối các máy tính trong mạng LAN."], answer: 0, explain: "Giao thức mạng là tập hợp các quy định về cách thức giao tiếp để truyền dữ liệu giữa các đối tượng tham gia mạng." },
      { q: "Trong giao thức Ethernet, địa chỉ MAC có đặc điểm nào?", options: ["Địa chỉ logic 4 byte do Router cấp.", "Địa chỉ vật lý 6 byte, gắn cố định với card mạng.", "Tên miền do VNNIC cấp.", "Địa chỉ 16 byte phân tách bằng dấu hai chấm."], answer: 1, explain: "MAC là địa chỉ vật lý 6 byte gắn với card mạng." },
      { q: "Trong bộ giao thức TCP/IP, chức năng chính của IP là", options: ["Cấp cổng và kiểm soát lỗi.", "Đổi tên miền thành địa chỉ số.", "Thiết lập địa chỉ IP và định tuyến dữ liệu từ LAN gửi đến LAN nhận.", "Mã hóa văn bản và kiểm tra hộp thư."], answer: 2, explain: "IP đánh địa chỉ và định tuyến gói tin giữa các mạng." },
      { q: "TCP đảm bảo truyền dữ liệu tin cậy bằng cách", options: ["Định tuyến gói tin qua Router.", "Gán địa chỉ MAC vào khung truyền.", "Cấp cổng, chia nhỏ dữ liệu, đánh số thứ tự, kiểm soát lỗi và báo nhận.", "Giải mã tên miền thành địa chỉ IP."], answer: 2, explain: "TCP quản lý truyền dữ liệu từ ứng dụng tới ứng dụng và có cơ chế kiểm soát lỗi, báo nhận." },
      { q: "Tổ chức chính thức quản lý và cấp phát tên miền quốc gia .vn tại Việt Nam là", options: ["Trung tâm Internet Việt Nam (VNNIC).", "VNPT.", "Cục An toàn thông tin.", "Hiệp hội Tin học Việt Nam."], answer: 0, explain: "VNNIC là tổ chức quản lý và cấp phát tên miền quốc gia .vn." },
      { q: "Phát biểu đúng về IP và TCP là", options: ["IP truyền từ ứng dụng tới ứng dụng, TCP truyền từ LAN tới LAN.", "IP truyền từ LAN tới LAN, TCP truyền từ ứng dụng tới ứng dụng.", "IP dùng MAC, TCP dùng địa chỉ logic.", "IP chia tệp, TCP tìm đường qua Router."], answer: 1, explain: "IP phụ trách truyền giữa các mạng; TCP phụ trách truyền tin cậy giữa các ứng dụng." },
      { q: "Lệnh ping được sử dụng chủ yếu để", options: ["Đổi IPv4 nhị phân sang thập phân.", "Kiểm tra kết nối mạng và độ trễ phản hồi.", "Cấp IP tĩnh cho máy tính.", "Cài driver card mạng."], answer: 1, explain: "Ping gửi yêu cầu và chờ phản hồi để kiểm tra khả năng kết nối." },
      { q: "Địa chỉ IPv4 11000000 10101000 00000001 00001010 là", options: ["192.168.1.10", "192.168.1.2", "172.16.1.10", "192.168.13.10"], answer: 0, explain: "Đổi từng nhóm 8 bit sang thập phân được 192.168.1.10." }
    ],
    trueFalse: [
      { q: "Trong mạng LAN, dữ liệu được truyền căn cứ vào địa chỉ MAC.", answer: true, explain: "Ethernet sử dụng địa chỉ MAC để truyền dữ liệu trong LAN." },
      { q: "Địa chỉ MAC là địa chỉ logic 4 byte có thể do Router gán.", answer: false, explain: "MAC là địa chỉ vật lý 6 byte gắn với card mạng." },
      { q: "Khung Ethernet chứa địa chỉ nguồn, địa chỉ đích và mã kiểm tra CRC.", answer: true, explain: "Frame Ethernet có thông tin địa chỉ và CRC để phát hiện lỗi." },
      { q: "Thiết bị Ethernet kiểm tra đường truyền trước khi gửi để tránh xung đột.", answer: true, explain: "Ethernet có cơ chế kiểm tra đường truyền trước khi truyền." },
      { q: "IP đảm nhận đánh địa chỉ và định tuyến gói tin từ LAN nguồn đến LAN đích.", answer: true, explain: "Đây là chức năng chính của giao thức IP." },
      { q: "Mỗi ứng dụng trao đổi dữ liệu qua TCP được cấp một số hiệu cổng.", answer: true, explain: "Port giúp TCP phân biệt các ứng dụng và luồng dữ liệu." },
      { q: "Định tuyến tĩnh cho phép Router tự động chọn đường đi mà không cần khai báo.", answer: false, explain: "Đó là định tuyến động; định tuyến tĩnh do con người khai báo." },
      { q: "TCP có cơ chế báo nhận để yêu cầu gửi lại khi gói tin lỗi hoặc thất lạc.", answer: true, explain: "TCP dùng acknowledgement để xác nhận và truyền lại dữ liệu khi cần." }
    ]
  },
  {
    id: "grade12lesson5",
    grade: "12",
    order: 5,
    kicker: "Bài 5 · Tin học 12",
    title: "Bài 5: Thực hành chia sẻ tài nguyên trên mạng",
    subtitle: "Khối 12 · Chủ đề: Chia sẻ tệp, thư mục và máy in trong mạng cục bộ",
    summary: "Thiết lập mạng Private, bật Network discovery & File/Printer sharing, phân quyền Read/Write và chia sẻ máy in qua Print Server.",
    essay: "Em hãy trình bày 3 điều kiện thiết lập môi trường bắt buộc cần thực hiện trên hệ điều hành Windows trước khi tiến hành chia sẻ tệp, thư mục và máy in trong mạng cục bộ.",
    isAssessment: false,
    questions: [
      { q: "Ba thiết lập bắt buộc nào cần thực hiện trên Windows để chuẩn bị môi trường chia sẻ tệp và máy in trong mạng cục bộ?", options: ["Bật mạng Public, tắt Network discovery và tắt Tường lửa.", "Thiết lập mạng Private, bật Network discovery và File and printer sharing, tắt tạm thời Tường lửa.", "Thiết lập mạng Private, tắt File and printer sharing và bật Tường lửa.", "Bật mạng Public, bật Network discovery và bật Tường lửa."], answer: 1, explain: "Cần dùng mạng Private, bật Network discovery cùng File and printer sharing và tắt tạm thời tường lửa." },
      { q: "Thư mục công cộng Public folders mặc định của Windows nằm ở đường dẫn nào?", options: ["C:\\Program Files\\Public", "C:\\Windows\\Public", "C:\\Users\\Public", "C:\\Users\\Default"], answer: 2, explain: "Windows tạo sẵn thư mục công cộng tại C:\\Users\\Public." },
      { q: "Để bắt đầu chia sẻ một thư mục bất kỳ trên Windows, người dùng nháy nút phải chuột và chọn mục nào?", options: ["Rename", "Properties", "Copy", "Delete"], answer: 1, explain: "Mở Properties để truy cập các thiết lập chia sẻ thư mục." },
      { q: "Lựa chọn nào trong Printer Properties cho phép chia sẻ máy in qua mạng?", options: ["Share this printer trong thẻ Sharing.", "Set as default trong thẻ General.", "Print test page trong thẻ General.", "Run the troubleshooter trong thẻ Device Settings."], answer: 0, explain: "Tích Share this printer trong thẻ Sharing để bật chia sẻ máy in." },
      { q: "Khi máy in mạng không tự động hiển thị trên máy trạm, người dùng chọn dòng lệnh nào?", options: ["Open print queue", "Remove device", "The printer that I want isn't listed", "Printer properties"], answer: 2, explain: "Chọn The printer that I want isn't listed để tìm máy in thủ công." },
      { q: "Với quyền Read, người dùng từ máy tính khác có thể làm gì với tệp trong thư mục chia sẻ?", options: ["Xem và đọc nhưng không lưu chỉnh sửa vào tệp gốc.", "Đọc, chỉnh sửa và lưu đè tệp gốc.", "Xóa tệp trong thư mục.", "Đổi tên và di chuyển tệp trên máy chủ."], answer: 0, explain: "Quyền Read chỉ cho phép xem và đọc dữ liệu." },
      { q: "Vì sao cần tắt tạm thời Windows Defender Firewall trong giờ thực hành chia sẻ tài nguyên mạng?", options: ["Vì tường lửa làm giảm tốc độ ổ đĩa.", "Vì tường lửa mặc định ngăn các kết nối truy cập từ máy tính bên ngoài.", "Vì tường lửa ẩn mọi tệp trong thư mục chia sẻ.", "Vì tường lửa xóa máy in chưa đặt mặc định."], answer: 1, explain: "Tường lửa kiểm soát và có thể chặn kết nối truy cập từ máy tính khác." },
      { q: "Để hủy chia sẻ thư mục trong Advanced Sharing, thao tác nào đúng?", options: ["Tích Share this folder rồi bấm Cancel.", "Bỏ tích Share this folder rồi bấm OK hoặc Apply.", "Chọn Share rồi Remove tài khoản Owner.", "Đổi tên thư mục rồi bấm OK."], answer: 1, explain: "Bỏ chọn Share this folder và xác nhận bằng OK hoặc Apply." }
    ],
    trueFalse: [
      { q: "Chuyển chế độ mạng sang Private giúp máy tính tin cậy các thiết bị trong cùng mạng cục bộ và cho phép tìm thấy nhau.", answer: true, explain: "Mạng Private phù hợp cho nhóm thiết bị tin cậy và chia sẻ tài nguyên." },
      { q: "Bật Public folder sharing giúp mọi người trong mạng cục bộ nhìn thấy dữ liệu trong C:\\Users\\Public.", answer: true, explain: "Public folder sharing cho phép chia sẻ nội dung thư mục Public." },
      { q: "Cấp quyền Read/Write cho Everyone chỉ cho phép xem tệp, không được sửa đổi.", answer: false, explain: "Read/Write bao gồm quyền đọc và sửa hoặc cập nhật dữ liệu." },
      { q: "Nếu máy B không thấy máy A trong Network, nguyên nhân có thể là máy A chưa bật Network discovery hoặc chưa tắt Tường lửa.", answer: true, explain: "Network discovery và tường lửa ảnh hưởng đến khả năng nhận biết máy tính trong mạng." },
      { q: "Máy tính kết nối trực tiếp với máy in và chia sẻ máy in cho máy khác được gọi là Print Server.", answer: true, explain: "Print Server cung cấp máy in dùng chung cho các máy trạm." },
      { q: "Đặt máy in làm mặc định trên máy Server giúp giáo viên in thuận tiện hơn.", answer: true, explain: "Set as default đặt máy in thành lựa chọn mặc định của hệ thống." },
      { q: "Tài liệu từ Client được gửi thẳng đến máy in mà không cần xếp hàng đợi trên Print Server.", answer: false, explain: "Print Server nhận yêu cầu và xếp tài liệu vào hàng đợi để in lần lượt." },
      { q: "Có thể chia sẻ toàn bộ ổ D bằng Properties -> Sharing -> Advanced Sharing rồi tích Share this folder.", answer: true, explain: "Ổ đĩa có thể được chia sẻ như một thư mục lớn nhất theo quy trình này." }
    ]
  },
  {
    id: "grade12lesson6",
    grade: "12",
    order: 6,
    kicker: "Bài 6 · Tin học 12",
    title: "Bài 6: Giao tiếp và ứng xử trong không gian mạng",
    subtitle: "Khối 12 · Chủ đề: Giao tiếp trực tuyến và tính nhân văn",
    summary: "Ưu/nhược điểm của giao tiếp trực tuyến (tín hiệu phi ngôn ngữ) và 4 khía cạnh nhân văn: Tôn trọng, Lịch sự, Thấu hiểu, Hỗ trợ.",
    essay: "Em hãy nêu 4 khía cạnh biểu hiện tính nhân văn khi giao tiếp trong không gian mạng và giải thích ngắn gọn ý nghĩa của khía cạnh Tôn trọng.",
    isAssessment: false,
    questions: [
      { q: "Theo Sách giáo khoa Tin học 12, không gian mạng được định nghĩa là môi trường như thế nào?", options: ["Môi trường tự nhiên hỗ trợ kết nối thiết bị không dây.", "Môi trường được tạo ra nhờ mạng máy tính, trong đó Internet là không gian mạng lớn nhất.", "Mạng lưới đường cáp quang nối mọi máy tính trên thế giới.", "Tập hợp các trang web mua sắm và giải trí."], answer: 1, explain: "Không gian mạng là môi trường được tạo ra nhờ sử dụng mạng máy tính, trong đó Internet là không gian mạng lớn nhất." },
      { q: "Giao tiếp trong không gian mạng được xác định là quá trình nào?", options: ["Trao đổi thông tin, tư tưởng và cảm xúc giữa người với người qua phần mềm và ứng dụng truyền thông trên Internet.", "Truy vấn dữ liệu từ chatbot trên các trang tuyển sinh.", "Truyền tín hiệu tự động giữa máy tính trong mạng nội bộ.", "Lập trình ứng dụng nhắn tin trực tuyến."], answer: 0, explain: "Giao tiếp trực tuyến vẫn là giao tiếp giữa người với người trong không gian mạng." },
      { q: "Ưu điểm cốt lõi nào thuộc về giao tiếp trong không gian mạng?", options: ["Bổ sung đầy đủ tín hiệu phi ngôn ngữ.", "Loại bỏ hoàn toàn nguy cơ mất an toàn thông tin.", "Tiết kiệm thời gian và chi phí đi lại.", "Không bao giờ gặp sự cố kỹ thuật."], answer: 2, explain: "Giao tiếp trực tuyến giúp tiết kiệm thời gian và chi phí đi lại." },
      { q: "Hạn chế nào là nhược điểm của giao tiếp trong không gian mạng?", options: ["Thiếu tín hiệu phi ngôn ngữ như ánh mắt, nét mặt, cử chỉ và giọng nói.", "Không thể chia sẻ tệp văn bản và hình ảnh.", "Chi phí truyền tải luôn cao hơn đi lại trực tiếp.", "Bắt buộc ở cùng vị trí địa lý."], answer: 0, explain: "Thiếu tín hiệu phi ngôn ngữ có thể làm khó truyền đạt cảm xúc và gây hiểu lầm." },
      { q: "Khía cạnh nào biểu hiện tính nhân văn khi giao tiếp trong không gian mạng?", options: ["Ép người khác chấp nhận quan điểm cá nhân.", "Phát tán thông tin riêng tư khi chưa được phép.", "Tôn trọng quyền riêng tư và quan điểm khác biệt.", "Dùng ngôn từ lăng mạ người có ý kiến trái chiều."], answer: 2, explain: "Tôn trọng là một trong bốn khía cạnh: Tôn trọng, Lịch sự, Thấu hiểu và Hỗ trợ." },
      { q: "Vì sao tin nhắn văn bản dễ dẫn đến hiểu lầm về cảm xúc?", options: ["Tin nhắn luôn bị giới hạn độ dài.", "Thiếu tín hiệu phi ngôn ngữ như nét mặt, ngôn ngữ cơ thể và ngữ điệu.", "Ứng dụng luôn tự động sửa nội dung.", "Không cho phép người ở xa trao đổi."], answer: 1, explain: "Thiếu tín hiệu phi ngôn ngữ khiến việc truyền đạt cảm xúc khó khăn." },
      { q: "Khi gặp ý kiến trái ngược trên diễn đàn, hành vi nào thể hiện tính nhân văn?", options: ["Dùng từ ngữ gay gắt để xúc phạm.", "Bình tĩnh đọc kỹ, lắng nghe và trao đổi lịch sự, tôn trọng.", "Đăng công khai thông tin cá nhân của người đó.", "Gửi tin nhắn rác để ép họ xóa bài."], answer: 1, explain: "Cần bình tĩnh, lịch sự và tôn trọng ý kiến khác biệt." },
      { q: "Gặp thông tin giật gân chưa rõ thực hư, học sinh nên làm gì?", options: ["Chia sẻ ngay để tăng tương tác.", "Kiểm tra tính chính xác trước khi chia sẻ.", "Thêm bình luận kích động rồi gửi bạn bè.", "Công khai tài khoản riêng tư của người liên quan."], answer: 1, explain: "Kiểm tra thông tin trước khi chia sẻ giúp tránh gây tổn hại cho người khác." }
    ],
    trueFalse: [
      { q: "Giao tiếp trong không gian mạng giúp giao tiếp mọi lúc, mọi nơi, không bị giới hạn bởi khoảng cách địa lý.", answer: true, explain: "Đây là ưu điểm của giao tiếp trực tuyến." },
      { q: "Hội nghị và học trực tuyến giúp giảm chi phí đi lại và ăn ở.", answer: true, explain: "Người tham gia không cần di chuyển đến địa điểm trực tiếp." },
      { q: "Giao tiếp qua mạng đảm bảo an toàn tuyệt đối, loại bỏ mọi nguy cơ lộ mật khẩu và tấn công mạng.", answer: false, explain: "Giao tiếp trực tuyến vẫn có nguy cơ về bảo mật và quyền riêng tư." },
      { q: "Thiếu tín hiệu phi ngôn ngữ có thể khiến tin nhắn văn bản gây hiểu lầm.", answer: true, explain: "Nét mặt, cử chỉ và giọng nói không được truyền tải đầy đủ qua văn bản." },
      { q: "Tự ý đăng ảnh cá nhân của bạn trong tư thế không đẹp là hành vi xâm phạm quyền riêng tư.", answer: true, explain: "Hành vi này thiếu tôn trọng quyền riêng tư của người khác." },
      { q: "Ngăn bạn bè đăng video quay cảnh học sinh đánh nhau là hành vi đúng đắn và nhân văn.", answer: true, explain: "Ngăn phát tán video giúp bảo vệ bạn bè và hạn chế bình luận tiêu cực." },
      { q: "Kiểm tra độ chính xác trước khi chia sẻ tin bài thể hiện trách nhiệm trong môi trường số.", answer: true, explain: "Đưa tin đã kiểm nghiệm là nguyên tắc ứng xử có trách nhiệm." },
      { q: "Dùng từ ngữ thô tục, lăng mạ người khác là quyền tự do ngôn luận hợp pháp.", answer: false, explain: "Lăng mạ là bạo lực ngôn ngữ và vi phạm quy tắc ứng xử nhân văn." }
    ]
  },
  {
    id: "grade12lesson7",
    grade: "12",
    order: 7,
    kicker: "Bài 7 · Tin học 12",
    title: "Bài 7: HTML và cấu trúc trang web",
    subtitle: "Khối 12 · Chủ đề: Ngôn ngữ HTML và cấu trúc trang web",
    summary: "Khai báo <!DOCTYPE html>, cấu trúc cây phần tử <html>, <head>, <body>, thẻ HTML và công cụ soạn thảo.",
    essay: "Em hãy trình bày khái niệm ngôn ngữ HTML và nêu tên 2 phần tử con chính thuộc phần tử gốc <html> trong cấu trúc cơ bản của một tệp HTML.",
    isAssessment: false,
    questions: [
      { q: "Các tệp văn bản được thiết lập bằng ngôn ngữ HTML có phần mở rộng mặc định là gì?", options: [".docx hoặc .pdf", ".html hoặc .htm", ".txt hoặc .mp4", ".png hoặc .jpg"], answer: 1, explain: "Trang web được tạo bởi ngôn ngữ HTML có phần mở rộng mặc định là .html hoặc .htm." },
      { q: "Trong ngôn ngữ HTML, cú pháp nào mô tả đúng cách thể hiện của một thẻ đánh dấu HTML?", options: ["[tên thẻ]", "{tên thẻ}", "<tên thẻ>", "(tên thẻ)"], answer: 2, explain: "Thẻ HTML được viết trong cặp dấu ngoặc nhọn < và >." },
      { q: "Dòng khai báo <!DOCTYPE html> có vai trò nào?", options: ["Khai báo phần tử HTML gốc", "Thông báo cho trình duyệt tệp có định dạng HTML và không phải phần tử HTML", "Đặt tên tiêu đề trang", "Thiết lập bảng mã UTF-8"], answer: 1, explain: "DOCTYPE thông báo kiểu tài liệu HTML cho trình duyệt." },
      { q: "Phần tử nào là phần tử gốc bắt buộc chứa các phần tử HTML còn lại?", options: ["<head>", "<body>", "<html>", "<title>"], answer: 2, explain: "<html> là phần tử gốc của tài liệu HTML." },
      { q: "Phần mềm nào thuộc nhóm soạn thảo HTML chuyên nghiệp nguồn mở?", options: ["Microsoft Edge", "Google Chrome", "Notepad", "Sublime Text"], answer: 3, explain: "Sublime Text là phần mềm soạn thảo mã nguồn chuyên nghiệp." },
      { q: "Phát biểu nào phân biệt đúng thẻ HTML và phần tử HTML?", options: ["Thẻ chứa toàn bộ nội dung trang", "Thẻ là từ khóa định dạng, phần tử gồm thẻ và nội dung chịu tác động", "Thẻ luôn là cặp đôi", "Thẻ quy định tên tệp"], answer: 1, explain: "Phần tử HTML bao gồm thẻ và nội dung được thẻ tác động." },
      { q: "Trình duyệt xử lý phím Enter và nhiều dấu cách trong mã nguồn HTML như thế nào?", options: ["Hiển thị chính xác", "Bỏ qua xuống dòng và coi nhiều dấu cách như một dấu cách", "Báo lỗi", "Chuyển thành đường kẻ"], answer: 1, explain: "HTML mặc định không giữ xuống dòng và khoảng trắng thừa." },
      { q: "Trong <p>Thông tin <b>đậm</b>, <i>nghiêng</i> và <u>gạch dưới</u>.</p>, có bao nhiêu phần tử con trực tiếp của <p>?", options: ["1", "2", "3", "4"], answer: 2, explain: "Ba phần tử con trực tiếp là <b>, <i> và <u>." }
    ],
    trueFalse: [
      { q: "Dòng <!DOCTYPE html> là phần tử HTML gốc của trang web.", answer: false, explain: "DOCTYPE chỉ là khai báo kiểu tài liệu, không phải phần tử HTML." },
      { q: "Phần tử <head> chứa các phần tử con <meta> và <title> để khai báo thông tin chung.", answer: true, explain: "<head> chứa metadata và tiêu đề trang." },
      { q: "Thẻ <h1> và <p> nằm trong <body> và mô tả nội dung hiển thị.", answer: true, explain: "<body> chứa nội dung chính hiển thị trên trang." },
      { q: "Đoạn mã HTML cơ bản trong đề gồm tổng cộng 4 phần tử HTML.", answer: false, explain: "Đoạn mã gồm 7 phần tử: html, head, meta, title, body, h1 và p." },
      { q: "Notepad là phần mềm soạn thảo văn bản đơn giản có sẵn trên Windows.", answer: true, explain: "Notepad là trình soạn thảo văn bản cơ bản của Windows." },
      { q: "Notepad++ và Sublime Text có thể tự động tô màu thẻ HTML và thuộc tính.", answer: true, explain: "Các trình soạn thảo chuyên nghiệp hỗ trợ tô màu cú pháp." },
      { q: "Muốn kiểm tra kết quả HTML bắt buộc phải cài đặt Notepad++.", answer: false, explain: "Trình duyệt web mới là công cụ hiển thị HTML." },
      { q: "Chrome, Edge, Firefox và Cốc Cốc là các phần mềm soạn thảo HTML trực tuyến.", answer: false, explain: "Đây là các trình duyệt web." }
    ]
  },
  {
    id: "grade12lesson8",
    grade: "12",
    order: 8,
    kicker: "Bài 8 · Tin học 12",
    title: "Bài 8: Định dạng văn bản",
    subtitle: "Khối 12 · Chủ đề: Thuộc tính HTML và định dạng văn bản",
    summary: "Tiêu đề <h1>–<h6>, đoạn văn <p>, ngắt dòng <br>, <strong>/<em>, chỉ số <sub>/<sup> và thuộc tính style.",
    essay: "Em hãy nêu cú pháp khai báo thuộc tính của thẻ HTML, vị trí đặt thuộc tính và viết đoạn mã đổi màu đỏ cho đoạn văn ‘Chào mừng đến với Tin học 12’.",
    isAssessment: false,
    questions: [
      { q: "Cú pháp chuẩn để khai báo một thuộc tính trong thẻ mở của HTML là gì?", options: ["tên_thuộc_tính = \"giá trị\"", "tên_thuộc_tính : \"giá trị\"", "\"giá trị\" = tên_thuộc_tính", "tên_thuộc_tính -> \"giá trị\""], answer: 0, explain: "Cú pháp chuẩn là tên_thuộc_tính=\"giá trị\"." },
      { q: "Trong HTML, thẻ nào được sử dụng để định dạng đoạn văn bản và tạo khoảng trống nhỏ trước và sau đoạn?", options: ["<br>", "<p>", "<div>", "<span>"], answer: 1, explain: "Thẻ <p> tạo một đoạn văn và khoảng cách nhỏ trước, sau đoạn." },
      { q: "HTML hỗ trợ bao nhiêu mức thẻ tiêu đề <hx>?", options: ["4 mức", "5 mức", "6 mức, từ <h1> đến <h6>", "7 mức, từ <h1> đến <html>"], answer: 2, explain: "HTML có sáu mức tiêu đề từ h1 đến h6." },
      { q: "Thẻ nào được sử dụng để định dạng chữ in đậm trong HTML?", options: ["<em>", "<strong>", "<sub>", "<mark>"], answer: 1, explain: "Thẻ strong, hoặc b, dùng để định dạng chữ đậm." },
      { q: "Thuộc tính con nào trong style dùng để thiết lập phông chữ?", options: ["font-size", "color", "font-family", "text-align"], answer: 2, explain: "font-family thiết lập tên phông chữ." },
      { q: "Điểm khác biệt chính giữa thẻ p và br là gì?", options: ["p tạo đường kẻ ngang", "p tạo khoảng cách giữa các dòng lớn hơn br", "p làm chữ đậm", "br tạo khoảng trống trước và sau đoạn"], answer: 1, explain: "Thẻ p tạo đoạn mới kèm khoảng cách, còn br chỉ ngắt dòng." },
      { q: "Vì sao strong và em được khuyến khích thay cho b và i trong HTML5?", options: ["Giúp trang tải nhanh hơn", "Nhấn mạnh ngữ nghĩa của nội dung", "b và i bị xóa hoàn toàn", "Tự động đổi chữ thành màu đỏ"], answer: 1, explain: "strong và em truyền tải ý nghĩa ngữ nghĩa của nội dung." },
      { q: "Mã HTML đúng để hiển thị công thức H₂SO₄ là gì?", options: ["<p>H<sup>2</sup>SO<sup>4</sup></p>", "<p>H<small>2</small>SO<small>4</small></p>", "<p>H<sub>2</sub>SO<sub>4</sub></p>", "<p>H<down>2</down>SO<down>4</down></p>"], answer: 2, explain: "Thẻ sub tạo chỉ số dưới." }
    ],
    trueFalse: [
      { q: "Thuộc tính style nằm trong thẻ bắt đầu và các khai báo được ngăn cách bằng dấu chấm phẩy.", answer: true, explain: "Thuộc tính đặt trong thẻ mở; các cặp tên-giá trị trong style ngăn cách bằng dấu chấm phẩy." },
      { q: "Khai báo color:red làm chữ hiển thị màu xanh lá cây.", answer: false, explain: "color:red tạo màu chữ đỏ." },
      { q: "Khai báo text-align:center căn giữa dòng tiêu đề.", answer: true, explain: "text-align:center căn nội dung vào giữa." },
      { q: "Thuộc tính style có thể đặt trong thẻ kết thúc mà vẫn định dạng đúng.", answer: false, explain: "Thuộc tính phải nằm trong thẻ bắt đầu." },
      { q: "Thẻ div tạo một khối bắt đầu trên dòng mới.", answer: true, explain: "div là phần tử dạng block." },
      { q: "Thẻ span tạo nội dung dạng inline trên cùng dòng.", answer: true, explain: "span là phần tử inline." },
      { q: "Thẻ sup tạo chỉ số dưới còn sub tạo chỉ số trên.", answer: false, explain: "sup tạo chỉ số trên, sub tạo chỉ số dưới." },
      { q: "HTML5 không hỗ trợ u và big nên nên thay bằng thuộc tính style.", answer: true, explain: "Các thẻ này không còn được khuyến nghị trong HTML5." }
    ]
  },
  {
    id: "grade12lesson9",
    grade: "12",
    order: 9,
    kicker: "Bài 9 · Tin học 12",
    title: "Bài 9: Tạo danh sách, bảng",
    subtitle: "Khối 12 · Chủ đề: Danh sách và bảng trong HTML",
    summary: "Danh sách <ol>, <ul>, <dl> và xây dựng bảng dữ liệu <table>, <tr>, <th>, <td> cùng gộp ô colspan/rowspan.",
    essay: "Em hãy nêu tên và chức năng của 4 thẻ HTML chính được sử dụng để xây dựng cấu trúc của một bảng dữ liệu cơ bản.",
    isAssessment: false,
    questions: [
      { q: "Thẻ HTML nào được sử dụng để tạo danh sách có thứ tự trên trang web?", options: ["<ul>", "<ol>", "<dl>", "<li>"], answer: 1, explain: "Thẻ <ol> dùng để tạo danh sách có thứ tự." },
      { q: "Để tạo ô tiêu đề cho một bảng, ta sử dụng cặp thẻ nào?", options: ["<th></th>", "<td></td>", "<tr></tr>", "<table></table>"], answer: 0, explain: "Thẻ <th> tạo ô tiêu đề, thường in đậm và căn giữa." },
      { q: "list-style-type trong <ul> không nhận giá trị nào sau đây?", options: ["disc", "circle", "square", "shadow"], answer: 3, explain: "Các giá trị phù hợp gồm disc, circle, square và none; shadow không hợp lệ." },
      { q: "Thuộc tính nào dùng để gộp các ô trên cùng một cột qua nhiều hàng?", options: ["colspan", "rowspan", "border", "caption"], answer: 1, explain: "rowspan dùng để gộp các hàng theo chiều dọc." },
      { q: "Kiểu viền nào không phải giá trị hợp lệ của border-style?", options: ["solid", "dotted", "double", "bold"], answer: 3, explain: "bold là kiểu chữ, không phải kiểu viền." },
      { q: "Thẻ <caption> được đặt ở đâu trong bảng?", options: ["Ngay sau <table> và trước <tr> đầu tiên", "Bên ngoài <table>", "Sau <tr> đầu tiên", "Bên trong <tr>"], answer: 0, explain: "<caption> nằm ngay sau thẻ mở <table> và trước hàng đầu tiên." },
      { q: "Trong <ol type=\"A\" start=\"3\">, kí tự đầu dòng đầu tiên là gì?", options: ["1.", "3.", "C.", "c."], answer: 2, explain: "type=\"A\" dùng chữ in hoa và start=\"3\" bắt đầu từ C." },
      { q: "Mã nào tạo ô gộp 2 cột với viền đỏ nét liền 1px?", options: ["<td colspan=\"2\" style=\"border: 1px solid red\">Nội dung</td>", "<td rowspan=\"2\" style=\"border: 1px solid red\">Nội dung</td>", "<td colspan=\"2\" border=\"1px solid red\">Nội dung</td>", "<td rowspan=\"2\" style=\"border-color: red\">Nội dung</td>"], answer: 0, explain: "colspan=\"2\" gộp theo chiều ngang và style khai báo đường viền." }
    ],
    trueFalse: [
      { q: "Thẻ <li> được dùng cho từng mục trong cả <ol> và <ul>.", answer: true, explain: "<li> định nghĩa mục trong danh sách có thứ tự và không thứ tự." },
      { q: "Trong <dl>, <dt> chứa phần mô tả còn <dd> chứa thuật ngữ.", answer: false, explain: "<dt> chứa thuật ngữ, còn <dd> chứa phần mô tả." },
      { q: "Thẻ <th> tạo ô tiêu đề mặc định in đậm và căn giữa.", answer: true, explain: "Đây là cách hiển thị mặc định của ô tiêu đề." },
      { q: "Danh sách con có thể đặt bên trong <li> của danh sách cha.", answer: true, explain: "Đây là kỹ thuật tạo danh sách lồng nhau." },
      { q: "style=\"width: 80%\" làm bảng rộng bằng 80% khối bao ngoài.", answer: true, explain: "Đơn vị phần trăm tạo kích thước theo khối bao ngoài." },
      { q: "rowspan=\"2\" gộp 2 ô theo chiều ngang.", answer: false, explain: "rowspan gộp theo chiều dọc; colspan mới gộp theo chiều ngang." },
      { q: "colspan=\"3\" gộp 3 ô theo chiều ngang.", answer: true, explain: "colspan gộp các cột trên cùng một hàng." },
      { q: "Khi dùng rowspan, hàng tiếp theo phải khai báo lại ô đã bị gộp.", answer: false, explain: "Ô bị gộp được lược bỏ ở các hàng tiếp theo." }
    ]
  },
  {
    id: "grade12lesson10",
    grade: "12",
    order: 10,
    kicker: "Bài 10 · Tin học 12",
    title: "Bài 10: Tạo liên kết",
    subtitle: "Khối 12 · Chủ đề: Siêu văn bản, đường dẫn và liên kết HTML",
    summary: "Siêu văn bản, thẻ <a> với href, đường dẫn tuyệt đối vs tương đối (../), liên kết trong trang (#id) và liên kết ảnh.",
    essay: "Em hãy nêu cú pháp chung của thẻ HTML dùng để tạo siêu liên kết và giải thích ý nghĩa của thẻ a, thuộc tính href, URL và nội dung hiển thị.",
    isAssessment: false,
    questions: [
      { q: "Siêu văn bản (hypertext) có đặc điểm nổi bật nào?", options: ["Chỉ chứa chữ và số", "Chứa nhiều dạng dữ liệu và siêu liên kết tới siêu văn bản khác", "Chỉ mở được bằng Notepad", "Không hỗ trợ âm thanh hoặc video"], answer: 1, explain: "Siêu văn bản có thể chứa nhiều dạng dữ liệu và các siêu liên kết." },
      { q: "Thẻ HTML nào được dùng để tạo siêu liên kết?", options: ["<link>", "<a>", "<img>", "<href>"], answer: 1, explain: "Thẻ <a> (anchor) dùng để tạo siêu liên kết." },
      { q: "Thuộc tính nào trong thẻ <a> cung cấp địa chỉ liên kết?", options: ["src", "id", "href", "alt"], answer: 2, explain: "href chứa URL hoặc đường dẫn tới tài liệu đích." },
      { q: "Đường dẫn tuyệt đối là đường dẫn như thế nào?", options: ["Có đầy đủ giao thức, tên miền và đường dẫn", "Chỉ có tên tệp", "Bắt đầu bằng #", "Dùng ../ để về thư mục cha"], answer: 0, explain: "Đường dẫn tuyệt đối cung cấp địa chỉ đầy đủ của tài nguyên." },
      { q: "Liên kết từ một trang web tới trang web khác trên Internet gọi là gì?", options: ["Liên kết trong", "Liên kết nội trang", "Liên kết ngoài", "Liên kết hình ảnh"], answer: 2, explain: "Đó là liên kết ngoài." },
      { q: "Cụm ../ trong đường dẫn tương đối có tác dụng gì?", options: ["Đi xuống thư mục con", "Trở lại thư mục cha một mức", "Trỏ tới địa chỉ IP", "Đặt mã định danh"], answer: 1, explain: "../ chỉ thư mục ở mức trên, tức thư mục cha." },
      { q: "Ký tự nào đứng trước id khi liên kết tới một vị trí trong cùng trang?", options: ["/", "?", "#", ":"], answer: 2, explain: "Giá trị href có dạng #id_name." },
      { q: "Từ bai_tap/bai_tap_1.html, mã nào liên kết về index.html ở thư mục cha?", options: ["<a href=\"index.html\">Quay lại</a>", "<a href=\"/index.html\">Quay lại</a>", "<a href=\"../index.html\">Quay lại</a>", "<a href=\"#index.html\">Quay lại</a>"], answer: 2, explain: "../index.html đi lên một cấp để về thư mục gốc." }
    ],
    trueFalse: [
      { q: "Đường dẫn tuyệt đối gồm giao thức, tên miền và đường dẫn chi tiết.", answer: true, explain: "Đây là đặc điểm của đường dẫn tuyệt đối." },
      { q: "Đường dẫn tương đối chỉ dùng cho hai trang ở hai tên miền khác nhau.", answer: false, explain: "Đường dẫn tương đối thường dùng trong cùng website." },
      { q: "Hai tệp cùng thư mục có thể liên kết bằng cách chỉ ghi tên tệp trong href.", answer: true, explain: "Không cần ghi lại thư mục khi hai tệp cùng vị trí." },
      { q: "Để tạo liên kết cho ảnh, đặt thẻ a bên trong thẻ img.", answer: false, explain: "Cần đặt thẻ img bên trong cặp thẻ a." },
      { q: "Từ index.html, href=\"bai_tap/bai_tap_1.html\" là đường dẫn đúng tới tệp trong thư mục con.", answer: true, explain: "Đường dẫn đi xuống thư mục bai_tap là chính xác." },
      { q: "Từ bai_tap_on_tap.html về index.html ở thư mục gốc chỉ cần dùng ../index.html.", answer: false, explain: "Cần đi lên hai mức bằng ../../index.html." },
      { q: "Liên kết tới id=LichHoc phải dùng href=\"#LichHoc\".", answer: true, explain: "Dấu # báo hiệu liên kết tới id trong cùng trang." },
      { q: "Thẻ img nằm bên ngoài thẻ a khi tạo liên kết cho hình ảnh.", answer: false, explain: "Thẻ img cần được lồng bên trong thẻ a." }
    ]
  },
  {
    id: "grade12lesson11",
    grade: "12",
    order: 11,
    kicker: "Bài 11 · Tin học 12",
    title: "Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web",
    subtitle: "Khối 12 · Chủ đề: Hình ảnh, âm thanh, video và iframe trong HTML",
    summary: "Chèn ảnh <img> (src, alt, giữ tỉ lệ width/height), thẻ <audio>, <video> và khung nội tuyến <iframe>.",
    essay: "Em hãy nêu tên các thẻ HTML dùng để chèn hình ảnh, âm thanh, video và khung nội tuyến vào trang web. Cho biết thuộc tính bắt buộc của thẻ img.",
    isAssessment: false,
    questions: [
      { q: "Thẻ HTML nào được sử dụng để chèn tệp hình ảnh?", options: ["<image>", "<img>", "<picture>", "<photo>"], answer: 1, explain: "Thẻ <img> dùng để chèn tệp hình ảnh." },
      { q: "Thuộc tính bắt buộc của thẻ <img> để chỉ đường dẫn tới tệp ảnh là gì?", options: ["alt", "width", "height", "src"], answer: 3, explain: "Thuộc tính src chỉ đường dẫn tới tệp ảnh." },
      { q: "Hai định dạng video phổ biến được trình duyệt hỗ trợ trực tiếp là gì?", options: ["MP4 và WebM", "AVI và WMV", "FLV và MOV", "MP3 và WAV"], answer: 0, explain: "MP4 và WebM là hai định dạng video phổ biến trên web." },
      { q: "Thẻ nào tạo khung nội tuyến chứa tài nguyên web khác?", options: ["<frame>", "<iframe>", "<window>", "<embed>"], answer: 1, explain: "Thẻ <iframe> tạo khung nội tuyến." },
      { q: "Thẻ <audio> không hỗ trợ thuộc tính nào sau đây?", options: ["src", "controls", "poster", "autoplay"], answer: 2, explain: "poster là thuộc tính dành cho video, không phải audio." },
      { q: "Thuộc tính alt của <img> có vai trò chính nào?", options: ["Đổi định dạng ảnh", "Cung cấp văn bản thay thế và hỗ trợ trình đọc màn hình", "Tự giảm dung lượng ảnh", "Căn chỉnh ảnh"], answer: 1, explain: "alt cung cấp văn bản thay thế khi ảnh lỗi và hỗ trợ khả năng tiếp cận." },
      { q: "Vì sao autoplay thường không phát video có âm thanh trên Chrome nếu thiếu muted?", options: ["Chrome không nhận thẻ video", "Thiếu width và height", "Chính sách trình duyệt ngăn tự động phát âm thanh", "Bắt buộc phải có source"], answer: 2, explain: "Trình duyệt chặn tự động phát âm thanh để tránh làm phiền người dùng." },
      { q: "Ảnh 720 × 450 pixel đặt width=600 sẽ có chiều cao bao nhiêu?", options: ["300 pixel", "375 pixel", "400 pixel", "450 pixel"], answer: 1, explain: "Giữ tỉ lệ ảnh: 600 × 450/720 = 375 pixel." }
    ],
    trueFalse: [
      { q: "Thẻ <img> là thẻ đôi và bắt buộc có thẻ đóng.", answer: false, explain: "<img> là thẻ đơn, không có thẻ đóng." },
      { q: "Nên ưu tiên đường dẫn tương đối khi chèn tệp trong cùng website.", answer: true, explain: "Đường dẫn tương đối linh hoạt khi thay đổi vị trí website." },
      { q: "Chỉ đặt width hoặc height thì trình duyệt tự tính chiều còn lại theo tỉ lệ ảnh.", answer: true, explain: "Trình duyệt giữ tỉ lệ gốc khi chỉ đặt một chiều." },
      { q: "Thẻ <img> chỉ hỗ trợ ảnh JPG và JPEG.", answer: false, explain: "<img> còn hỗ trợ PNG, GIF, WebP, SVG và nhiều định dạng khác." },
      { q: "<iframe> hiển thị một trang hoặc tài nguyên web khác trong trang hiện tại.", answer: true, explain: "Đó là chức năng của khung nội tuyến." },
      { q: "Thẻ <a> có thể dùng target trùng name hoặc id của iframe để mở liên kết trong khung.", answer: true, explain: "target có thể trỏ tới tên định danh của iframe." },
      { q: "Một thẻ iframe tự tạo ra hai khung hiển thị song song.", answer: false, explain: "Mỗi thẻ iframe chỉ tạo một khung." },
      { q: "Nhúng iframe bên thứ ba tiết kiệm dung lượng nhưng có thể phát sinh rủi ro riêng tư.", answer: true, explain: "Nội dung bên thứ ba có thể liên quan đến theo dõi và bảo mật." }
    ]
  },
  {
    id: "grade12lesson12",
    grade: "12",
    order: 12,
    kicker: "Bài 12 · Tin học 12",
    title: "Bài 12: Tạo biểu mẫu (HTML Form)",
    subtitle: "Khối 12 · Chủ đề: Tạo biểu mẫu web, thẻ form, input, label và select",
    summary: "Định nghĩa biểu mẫu bằng <form>, vùng nhập liệu <input>, nhãn <label>, danh sách thả xuống <select>/<option> và nhóm phần tử <fieldset>/<legend>.",
    essay:
      "Câu 11 (Nhận biết): Trình bày khái niệm biểu mẫu web (form) và nêu tên 4 phần tử HTML được sử dụng phổ biến nhất trong biểu mẫu theo SGK Tin học 12.\n\n" +
      "Câu 12 (Thông hiểu): Phân biệt sự khác nhau giữa hai kiểu dữ liệu type=\"radio\" và type=\"checkbox\" trong phần tử <input> về: số lượng giá trị được chọn và ngữ cảnh sử dụng thực tế.\n\n" +
      "Câu 13 (Vận dụng): Viết đoạn mã HTML hoàn chỉnh để tạo một biểu mẫu ngắn gồm:\n" +
      "- Tiêu đề nhóm \"Thông tin đăng nhập\" bằng cặp thẻ <fieldset> và <legend>.\n" +
      "- Trường \"Tên đăng nhập\" kiểu văn bản 1 dòng có nhãn tương ứng.\n" +
      "- Trường \"Mật khẩu\" kiểu che khuất ký tự có nhãn tương ứng.\n" +
      "- Một nút \"Đăng nhập\" để gửi thông tin.",
    essayAnswerGuide:
      "• Câu 11 [Tự luận Nhận biết]: Khái niệm: Biểu mẫu web là công cụ thu thập dữ liệu do người dùng nhập vào trên web.\n" +
      "4 phần tử phổ biến: <input>, <label>, <select>, <textarea>.\n\n" +
      "• Câu 12 [Tự luận Thông hiểu]:\n" +
      "- Radio: Chọn duy nhất 1 giá trị; dùng cho dữ liệu loại trừ (Giới tính, Tổ hợp).\n" +
      "- Checkbox: Chọn nhiều giá trị độc lập; dùng cho sở thích, môn tự chọn.\n\n" +
      "• Câu 13 [Tự luận Vận dụng]: Mã HTML chuẩn:\n" +
      "<form>\n" +
      "  <fieldset>\n" +
      "    <legend>Thông tin đăng nhập</legend>\n" +
      "    <label for=\"username\">Tên đăng nhập:</label>\n" +
      "    <input type=\"text\" id=\"username\" name=\"username\"><br><br>\n" +
      "    <label for=\"password\">Mật khẩu:</label>\n" +
      "    <input type=\"password\" id=\"password\" name=\"password\"><br><br>\n" +
      "    <input type=\"submit\" value=\"Đăng nhập\">\n" +
      "  </fieldset>\n" +
      "</form>",
    isAssessment: false,
    questions: [
      {
        q: "Thẻ HTML nào sau đây được sử dụng để định nghĩa một biểu mẫu web?",
        options: ["<table>", "<form>", "<iframe>", "<model>"],
        answer: 1,
        explain: "SGK tr. 67 quy định: Biểu mẫu web được tạo bởi thẻ <form> có cấu trúc chung <form>...</form>."
      },
      {
        q: "Trong ngôn ngữ HTML, phần tử nào được sử dụng để xác định vùng nhập dữ liệu như văn bản, mật khẩu hoặc nút bấm?",
        options: ["<label>", "<input>", "<select>", "<textarea>"],
        answer: 1,
        explain: "SGK tr. 67 quy định: Phần tử <input> xác định vùng nhập dữ liệu, được xác định bởi thẻ đơn."
      },
      {
        q: "Để nhóm các phần tử có liên quan trong biểu mẫu thành một cụm bằng một khung hình chữ nhật bao quanh, em sử dụng thẻ HTML nào?",
        options: ["<fieldset>", "<legend>", "<select>", "<option>"],
        answer: 0,
        explain: "SGK tr. 70 quy định: Thẻ <fieldset> dùng để nhóm các phần tử có liên quan bằng khung hình chữ nhật bao quanh."
      },
      {
        q: "Để tham chiếu tới dữ liệu đã nhập khi thực hiện tính toán hay gửi dữ liệu tới máy chủ, em cần sử dụng thuộc tính nào của thẻ <input>?",
        options: ["id", "for", "name", "type"],
        answer: 2,
        explain: "SGK tr. 68 quy định: Thuộc tính name được sử dụng để tham chiếu tới dữ liệu đã nhập khi thực hiện tính toán hay gửi tới máy chủ."
      },
      {
        q: "Để tạo một danh sách chọn thả xuống (drop-down menu) trong biểu mẫu web, cặp thẻ HTML nào được sử dụng để bao quanh các tùy chọn?",
        options: ["<datalist>", "<select>", "<option>", "<textarea>"],
        answer: 1,
        explain: "SGK tr. 68 quy định: Phần tử <select> tạo danh sách thả xuống, chứa các thẻ <option> bên trong."
      },
      {
        q: "Trong biểu mẫu HTML, mối liên kết giữa nhãn <label> và vùng nhập dữ liệu <input> tương ứng được thiết lập bằng cách nào?",
        options: [
          "Thuộc tính name của thẻ <label> trùng với thuộc tính type của thẻ <input>.",
          "Thuộc tính for của thẻ <label> trùng với thuộc tính id của thẻ <input>.",
          "Thuộc tính id của thẻ <label> trùng với thuộc tính name của thẻ <input>.",
          "Thuộc tính value của thẻ <label> trùng với thuộc tính for của thẻ <input>."
        ],
        answer: 1,
        explain: "SGK tr. 67 quy định: Thuộc tính for của <label> có giá trị trùng với mã định danh id của <input> tương ứng."
      },
      {
        q: "Khi tạo nhóm nút chọn duy nhất (radio buttons) cho trường \"Giới tính\" (gồm Nam và Nữ), điều kiện kĩ thuật quan trọng nhất để người dùng chỉ chọn được 1 trong 2 đáp án là gì?",
        options: [
          "Hai thẻ <input type=\"radio\"> phải có thuộc tính id giống nhau.",
          "Hai thẻ <input type=\"radio\"> phải có thuộc tính name giống nhau.",
          "Hai thẻ <input type=\"radio\"> phải có thuộc tính value giống nhau.",
          "Hai thẻ <input type=\"radio\"> phải đặt trong hai thẻ <label> khác nhau."
        ],
        answer: 1,
        explain: "SGK tr. 68 & SGV tr. 82 quy định: Các ô radio trong cùng nhóm bắt buộc phải có chung thuộc tính name để loại trừ lẫn nhau."
      },
      {
        q: "Một giáo viên muốn tạo biểu mẫu đăng ký tham gia câu lạc bộ cho học sinh. Biểu mẫu cần thu thập thông tin \"Khóa học muốn đăng ký\" từ một danh sách gồm 12 tùy chọn có sẵn. Để tiết kiệm tối đa diện tích hiển thị trên giao diện trang web, giáo viên nên lựa chọn sử dụng phần tử HTML nào?",
        options: [
          "Các nút chọn kiểu type=\"radio\" trong thẻ <input>.",
          "Các ô chọn kiểu type=\"checkbox\" trong thẻ <input>.",
          "Ô nhập văn bản nhiều dòng <textarea>.",
          "Danh sách chọn thả xuống bằng phần tử <select> chứa các thẻ <option>."
        ],
        answer: 3,
        explain: "SGK tr. 68-69 & SGV tr. 82 quy định: Khi số lượng lựa chọn lớn hơn 7, thường dùng <select> để tiết kiệm không gian màn hình."
      }
    ],
    trueFalse: [
      {
        context: "Biểu mẫu web (form) trong ngôn ngữ HTML là công cụ dùng để thu thập dữ liệu do người dùng nhập vào trên trang web. Xét tính Đúng/Sai của các phát biểu sau:",
        q: "Cấu trúc khung bao quanh của biểu mẫu web được bắt đầu bằng thẻ <form> và kết thúc bằng thẻ </form>.",
        answer: true,
        explain: "Đúng: Cấu trúc chung của biểu mẫu web bắt đầu bằng thẻ <form> và kết thúc bằng thẻ </form>."
      },
      {
        context: "Biểu mẫu web (form) trong ngôn ngữ HTML là công cụ dùng để thu thập dữ liệu do người dùng nhập vào trên trang web. Xét tính Đúng/Sai của các phát biểu sau:",
        q: "Thẻ <input> xác định vùng nhập dữ liệu là thẻ đôi, bắt buộc phải có thẻ đóng </input>.",
        answer: false,
        explain: "Sai vì <input> là thẻ đơn."
      },
      {
        context: "Biểu mẫu web (form) trong ngôn ngữ HTML là công cụ dùng để thu thập dữ liệu do người dùng nhập vào trên trang web. Xét tính Đúng/Sai của các phát biểu sau:",
        q: "Thuộc tính type=\"password\" trong thẻ <input> tạo ra ô nhập văn bản hiển thị rõ các ký tự người dùng gõ vào.",
        answer: false,
        explain: "Sai vì password che khuất ký tự bằng dấu chấm tròn để bảo mật."
      },
      {
        context: "Biểu mẫu web (form) trong ngôn ngữ HTML là công cụ dùng để thu thập dữ liệu do người dùng nhập vào trên trang web. Xét tính Đúng/Sai của các phát biểu sau:",
        q: "Thuộc tính type=\"submit\" tạo ra nút gửi toàn bộ dữ liệu trong biểu mẫu đến máy chủ xử lý.",
        answer: true,
        explain: "Đúng: Thuộc tính type=\"submit\" tạo ra nút gửi dữ liệu biểu mẫu đến máy chủ xử lý."
      },
      {
        context: "Cho đoạn mã HTML tạo biểu mẫu sau:",
        code:
          "<form>\n" +
          "  <label for=\"hoten\">Họ và tên:</label>\n" +
          "  <input type=\"text\" id=\"hoten\" name=\"txtHoTen\">\n" +
          "  <label for=\"monhoc\">Môn học yêu thích:</label>\n" +
          "  <select id=\"monhoc\" name=\"selMonHoc\">\n" +
          "    <option value=\"tin\">Tin học</option>\n" +
          "    <option value=\"toan\">Toán học</option>\n" +
          "  </select>\n" +
          "</form>",
        q: "Khi người dùng nháy chuột vào dòng chữ \"Họ và tên:\", con trỏ chuột sẽ tự động chuyển vào ô nhập văn bản tương ứng.",
        answer: true,
        explain: "Đúng: Thuộc tính for=\"hoten\" của <label> liên kết với id=\"hoten\" của <input>."
      },
      {
        context: "Cho đoạn mã HTML tạo biểu mẫu sau:",
        code:
          "<form>\n" +
          "  <label for=\"hoten\">Họ và tên:</label>\n" +
          "  <input type=\"text\" id=\"hoten\" name=\"txtHoTen\">\n" +
          "  <label for=\"monhoc\">Môn học yêu thích:</label>\n" +
          "  <select id=\"monhoc\" name=\"selMonHoc\">\n" +
          "    <option value=\"tin\">Tin học</option>\n" +
          "    <option value=\"toan\">Toán học</option>\n" +
          "  </select>\n" +
          "</form>",
        q: "Dữ liệu nhập ở ô \"Họ và tên\" khi gửi về máy chủ sẽ được tham chiếu thông qua tên biến hoten.",
        answer: false,
        explain: "Sai vì tham chiếu máy chủ qua thuộc tính name=\"txtHoTen\", không dùng id."
      },
      {
        context: "Cho đoạn mã HTML tạo biểu mẫu sau:",
        code:
          "<form>\n" +
          "  <label for=\"hoten\">Họ và tên:</label>\n" +
          "  <input type=\"text\" id=\"hoten\" name=\"txtHoTen\">\n" +
          "  <label for=\"monhoc\">Môn học yêu thích:</label>\n" +
          "  <select id=\"monhoc\" name=\"selMonHoc\">\n" +
          "    <option value=\"tin\">Tin học</option>\n" +
          "    <option value=\"toan\">Toán học</option>\n" +
          "  </select>\n" +
          "</form>",
        q: "Phần tử <select> trong đoạn mã trên tạo ra một danh sách chọn thả xuống gồm 2 tùy chọn.",
        answer: true,
        explain: "Đúng: Phần tử <select> chứa 2 thẻ <option> là Tin học và Toán học."
      },
      {
        context: "Cho đoạn mã HTML tạo biểu mẫu sau:",
        code:
          "<form>\n" +
          "  <label for=\"hoten\">Họ và tên:</label>\n" +
          "  <input type=\"text\" id=\"hoten\" name=\"txtHoTen\">\n" +
          "  <label for=\"monhoc\">Môn học yêu thích:</label>\n" +
          "  <select id=\"monhoc\" name=\"selMonHoc\">\n" +
          "    <option value=\"tin\">Tin học</option>\n" +
          "    <option value=\"toan\">Toán học</option>\n" +
          "  </select>\n" +
          "</form>",
        q: "Đoạn mã trên sử dụng thuộc tính type=\"checkbox\" để tạo danh sách chọn môn học.",
        answer: false,
        explain: "Sai vì đoạn mã dùng phần tử <select>."
      }
    ]
  },
  {
    id: "grade12lesson13",
    grade: "12",
    order: 13,
    kicker: "Bài 13 · Tin học 12",
    title: "Bài 13: Khái niệm, vai trò của CSS",
    subtitle: "Khối 12 · Chủ đề: Khái niệm CSS, cấu trúc CSS, 3 cách nhúng CSS và vai trò của CSS",
    summary: "Khái niệm CSS, đặc điểm phân biệt HTML vs CSS, cấu trúc CSS (bộ chọn và vùng mô tả), 3 cách nhúng CSS và vai trò, ý nghĩa của CSS.",
    essay:
      "Câu 1 (Nhận biết): Trình bày khái niệm mẫu định dạng CSS và cấu trúc tổng quát của một mẫu định dạng CSS (nêu rõ hai thành phần chính và các quy tắc cú pháp cơ bản).\n\n" +
      "Câu 2 (Thông hiểu): Phân tích 3 vai trò và ý nghĩa quan trọng nhất của việc sử dụng CSS trong thiết kế trang web so với việc chỉ định dạng trực tiếp bằng thuộc tính của các thẻ HTML.\n\n" +
      "Câu 3 (Vận dụng): Viết đoạn mã CSS trong (internal CSS) đặt giữa cặp thẻ <style>...</style> thuộc phần <head> của trang web để thực hiện đồng thời các yêu cầu định dạng sau:\n" +
      "1. Đổi màu chữ của tất cả các thẻ <h1> thành màu xanh lá cây (green).\n" +
      "2. Thiết lập cho tất cả các thẻ <p> có dòng đầu tiên thụt vào 15px và màu chữ là màu xanh dương (blue).",
    essayAnswerGuide:
      "• Câu 1 (1,0 điểm - Nhận biết):\n" +
      "- Khái niệm CSS: CSS (Cascading Style Sheets) là tập hợp các mẫu định dạng viết độc lập với chuẩn HTML, dùng để thiết lập các mẫu định dạng cho các phần tử HTML tương ứng trong trang web. (0,5 đ)\n" +
      "- Cấu trúc tổng quát: Gồm 2 phần: Bộ chọn (selector) chỉ ra thẻ HTML áp dụng; Vùng mô tả (declaration block) chứa các quy định dạng { thuộc tính : giá trị ; }. Giữa thuộc tính và giá trị cách bởi dấu ':', kết thúc quy định bằng dấu ';'. (0,5 đ)\n\n" +
      "• Câu 2 (1,0 điểm - Thông hiểu):\n" +
      "- Tách biệt nội dung và hình thức: Tách việc nhập nội dung bằng thẻ HTML và việc định dạng hình thức bằng CSS thành 2 công việc độc lập, giúp việc thiết kế chuyên nghiệp và khoa học hơn. (0,35 đ)\n" +
      "- Định nghĩa một lần, sử dụng nhiều lần: Giúp định dạng một kiểu chung thống nhất cho toàn bộ trang web hoặc cả website, tiết kiệm thời gian nhập mã. (0,35 đ)\n" +
      "- Thuận tiện bảo trì và nâng cấp: Khi cần thay đổi hình thức trang web chỉ cần chỉnh sửa trong tệp CSS mà không làm ảnh hưởng đến nội dung mã HTML. (0,30 đ)\n\n" +
      "• Câu 3 (1,0 điểm - Vận dụng):\n" +
      "- Mã nguồn CSS trong chuẩn:\n" +
      "<style>\n" +
      "  h1 {\n" +
      "    color: green;\n" +
      "  }\n" +
      "  p {\n" +
      "    text-indent: 15px;\n" +
      "    color: blue;\n" +
      "  }\n" +
      "</style>\n" +
      "- Thang điểm chi tiết: Viết đúng cặp thẻ <style>...</style> đặt trong <head>: 0,2 đ.\n" +
      "Viết đúng bộ chọn h1 với màu chữ xanh lá color: green;: 0,4 đ.\n" +
      "Viết đúng bộ chọn p với thụt lề text-indent: 15px; và màu chữ blue;: 0,4 đ.",
    isAssessment: false,
    questions: [
      {
        q: "Cụm từ CSS trong lĩnh vực thiết kế và phát triển trang web là viết tắt của thuật ngữ tiếng Anh nào?",
        options: [
          "Computer Style Sheets",
          "Cascading Style Sheets",
          "Creative Style Sheets",
          "Cascading System Sheets"
        ],
        answer: 1,
        explain: "Đáp án B – CSS là viết tắt của Cascading Style Sheets (SGK Tin học 12 trang 72)."
      },
      {
        q: "Cấu trúc tổng quát của một mẫu định dạng CSS bao gồm hai phần cơ bản nào?",
        options: [
          "Thẻ mở và thẻ đóng",
          "Tên tệp và đường dẫn tệp",
          "Bộ chọn và vùng mô tả",
          "Thuộc tính và giá trị"
        ],
        answer: 2,
        explain: "Đáp án C – Cấu trúc tổng quát của CSS gồm hai phần: Bộ chọn (selector) và Vùng mô tả (declaration block) (SGK Tin học 12 trang 72)."
      },
      {
        q: "Trong cấu trúc cú pháp tổng quát của CSS, các quy định định dạng bên trong vùng mô tả (declaration block) bắt buộc phải được đặt giữa cặp dấu nào?",
        options: [
          "Cặp dấu ngoặc đơn ( )",
          "Cặp dấu ngoặc nhọn { }",
          "Cặp dấu ngoặc vuông [ ]",
          "Cặp dấu ngoặc nhọn < >"
        ],
        answer: 1,
        explain: "Đáp án B – Vùng mô tả bao gồm một hay nhiều quy định được đặt trong cặp dấu ngoặc nhọn { } (SGK Tin học 12 trang 72)."
      },
      {
        q: "Để kết nối một tệp CSS ngoài (external CSS) vào trang web HTML, thẻ <link> bắt buộc phải được đặt bên trong phần tử nào của tệp HTML?",
        options: [
          "Phần tử <body>",
          "Phần tử <head>",
          "Phần tử <footer>",
          "Phần tử <title>"
        ],
        answer: 1,
        explain: "Đáp án B – Thẻ <link href='styles.css' rel='stylesheet' type='text/css'> được đặt trong vùng <head> của trang web (SGK Tin học 12 trang 73)."
      },
      {
        q: "Phương pháp thiết lập CSS nội tuyến (inline CSS) sử dụng thuộc tính nào trực tiếp bên trong thẻ của phần tử HTML cần định dạng?",
        options: [
          "Thuộc tính style",
          "Thuộc tính class",
          "Thuộc tính type",
          "Thuộc tính href"
        ],
        answer: 0,
        explain: "Đáp án A – CSS nội tuyến định dạng trực tiếp bên trong thẻ của phần tử HTML bằng cách chỉ ra các thuộc tính và giá trị cho thuộc tính style (SGK Tin học 12 trang 74)."
      },
      {
        q: "Phát biểu nào sau đây phản ánh đúng sự khác biệt về bản chất và chức năng giữa ngôn ngữ HTML và ngôn ngữ CSS?",
        options: [
          "HTML và CSS trùng nhau hoàn toàn về chức năng xây dựng nội dung và giao diện trang web.",
          "Ngôn ngữ HTML hướng đến định hình nội dung và cấu trúc, còn ngôn ngữ CSS tập trung vào trình bày bố cục và hình thức trang web.",
          "HTML dùng để tạo các hiệu ứng động phức tạp, còn CSS dùng để lưu trữ dữ liệu người dùng trên máy chủ.",
          "Ngôn ngữ CSS dùng để tạo nội dung văn bản, còn ngôn ngữ HTML dùng để liên kết các tệp hình ảnh bên ngoài."
        ],
        answer: 1,
        explain: "Đáp án B – HTML hướng đến định hình nội dung và cấu trúc của trang web, còn CSS tập trung vào trình bày bố cục và hình thức trong trang web (SGV Tin học 12 trang 87, Slide trang 8)."
      },
      {
        q: "Một website gồm 50 trang web muốn áp dụng cùng một kiểu định dạng phông chữ và màu sắc giao diện thống nhất. Phương pháp thiết lập CSS nào là tối ưu nhất để tiết kiệm thời gian và thuận tiện cho việc chỉnh sửa sau này?",
        options: [
          "Thiết lập CSS nội tuyến trực tiếp trên từng thẻ HTML của cả 50 trang web.",
          "Viết đoạn mã CSS bên trong cặp thẻ <style> thuộc phần <head> của từng trang web độc lập.",
          "Viết các mẫu định dạng trong một tệp CSS ngoài độc lập và kết nối tệp đó với cả 50 trang web.",
          "Chèn trực tiếp các thuộc tính định dạng màu sắc vào thuộc tính align của từng phần tử HTML."
        ],
        answer: 2,
        explain: "Đáp án C – CSS ngoài cho phép viết các mẫu định dạng trong tệp .css riêng biệt và kết nối với nhiều trang web. Khi cần thay đổi định dạng thì chỉ cần sửa một lần trong tệp CSS (SGK Tin học 12 trang 73-74)."
      },
      {
        q: "Cho đoạn mã định dạng CSS sau:\nh1, h2, h3 { border: 2px solid red; }\nĐoạn mã trên thực hiện chức năng định dạng nào cho trang web?",
        options: [
          "Thiết lập khung viền màu đỏ, nét liền, độ dày 2 pixel chỉ cho riêng phần tử <h1>.",
          "Thiết lập khung viền màu đỏ, nét liền, độ dày 2 pixel đồng thời cho tất cả các phần tử <h1>, <h2> và <h3>.",
          "Thiết lập màu chữ đỏ, kiểu chữ đậm và cỡ chữ 2 pixel cho phần tử <h1> và <h3>.",
          "Thiết lập màu nền đỏ, độ rộng 2 pixel cho phần tử <h2> và <h3>."
        ],
        answer: 1,
        explain: "Đáp án B – Bộ chọn có thể chứa nhiều thẻ HTML cách nhau bởi dấu phẩy ','. Do đó h1, h2, h3 { border: 2px solid red; } sẽ áp dụng khung viền đỏ 2px nét liền cho cả 3 thẻ h1, h2 và h3 (SGK Tin học 12 trang 73, SGV trang 89)."
      }
    ],
    trueFalse: [
      {
        context: "Cho các phát biểu sau đây về khái niệm và đặc điểm cấu trúc cú pháp cơ bản của mẫu định dạng CSS:",
        q: "CSS là tập hợp các mẫu định dạng viết độc lập với chuẩn HTML, dùng để thiết lập các mẫu định dạng cho các phần tử HTML tương ứng.",
        answer: true,
        explain: "Đúng: CSS là tập hợp mẫu định dạng độc lập với HTML (SGK tr. 72)."
      },
      {
        context: "Cho các phát biểu sau đây về khái niệm và đặc điểm cấu trúc cú pháp cơ bản của mẫu định dạng CSS:",
        q: "Vùng mô tả (declaration block) của một mẫu định dạng CSS gồm một hoặc nhiều quy định được đặt trong cặp dấu ngoặc nhọn { }.",
        answer: true,
        explain: "Đúng: Vùng mô tả được đặt giữa cặp dấu ngoặc nhọn { } (SGK tr. 72)."
      },
      {
        context: "Cho các phát biểu sau đây về khái niệm và đặc điểm cấu trúc cú pháp cơ bản của mẫu định dạng CSS:",
        q: "Trong vùng mô tả của CSS, giữa thuộc tính và giá trị được ngăn cách bởi dấu bằng (=).",
        answer: false,
        explain: "Sai: Giữa thuộc tính và giá trị ngăn cách bởi dấu hai chấm (:), không phải dấu bằng (=) (SGK tr. 72)."
      },
      {
        context: "Cho các phát biểu sau đây về khái niệm và đặc điểm cấu trúc cú pháp cơ bản của mẫu định dạng CSS:",
        q: "Mỗi quy định định dạng bên trong vùng mô tả của CSS được kết thúc bằng dấu chấm phẩy (;).",
        answer: true,
        explain: "Đúng: Mỗi quy định định dạng kết thúc bằng dấu chấm phẩy (;) (SGK tr. 72)."
      },
      {
        context: "Một nhà phát triển web đang phân tích các phương pháp thiết lập CSS để áp dụng cho dự án website của trường học:",
        q: "Thiết lập CSS trong (internal CSS) áp dụng các mẫu định dạng cho toàn bộ tệp HTML hiện thời có chứa đoạn mã CSS đó.",
        answer: true,
        explain: "Đúng: Internal CSS chỉ áp dụng cho tệp HTML hiện thời có chứa đoạn mã đó (SGK tr. 73)."
      },
      {
        context: "Một nhà phát triển web đang phân tích các phương pháp thiết lập CSS để áp dụng cho dự án website của trường học:",
        q: "Phương pháp thiết lập CSS nội tuyến (inline CSS) giúp việc quản lý, bảo trì giao diện toàn bộ website diễn ra nhanh chóng và thống nhất nhất.",
        answer: false,
        explain: "Sai: Inline CSS tạo và chỉnh sửa rất chậm, không thống nhất trong trang web (SGK tr. 74, SGV tr. 89). External CSS mới giúp quản lý nhanh và thống nhất nhất."
      },
      {
        context: "Một nhà phát triển web đang phân tích các phương pháp thiết lập CSS để áp dụng cho dự án website của trường học:",
        q: "Thiết lập CSS ngoài (external CSS) cho phép định dạng một lần và áp dụng đồng thời cho nhiều trang web trong cùng một website.",
        answer: true,
        explain: "Đúng: External CSS cho phép định dạng một lần áp dụng cho nhiều trang web (SGK tr. 73-74)."
      },
      {
        context: "Một nhà phát triển web đang phân tích các phương pháp thiết lập CSS để áp dụng cho dự án website của trường học:",
        q: "Khi sử dụng CSS ngoài, tệp .css có thể được kết nối với tệp HTML bằng thẻ <link> hoặc lệnh @import đặt trong phần <head>.",
        answer: true,
        explain: "Đúng: Có thể dùng thẻ <link> hoặc lệnh @import trong phần tử <head> để liên kết tệp CSS ngoài (SGK tr. 73-74)."
      }
    ]
  },
  {
    id: "grade12lesson14",
    grade: "12",
    order: 14,
    kicker: "Bài 14 · Tin học 12",
    title: "Bài 14: Định dạng văn bản bằng CSS",
    subtitle: "Khối 12 · Chủ đề: Định dạng phông chữ, cỡ chữ, dòng văn bản, kế thừa và thứ tự ưu tiên CSS",
    summary: "Thuộc tính phông chữ (font-family, font-size, font-style, font-weight), định dạng dòng văn bản (line-height, text-align, text-decoration, text-indent), tính kế thừa và thứ tự ưu tiên.",
    essay:
      "Câu 1 (Nhận biết): Em hãy trình bày tên và tác dụng của 4 thuộc tính CSS liên quan đến định dạng dòng văn bản gồm: line-height, text-align, text-decoration và text-indent. Trong 4 thuộc tính này, thuộc tính nào có đặc điểm lưu ý quan trọng là KHÔNG có tính kế thừa?\n\n" +
      "Câu 2 (Thông hiểu): Trình bày nguyên tắc kế thừa CSS trong mô hình cây HTML và quy tắc xử lý của trình duyệt khi có nhiều mẫu CSS trùng bộ chọn cùng áp dụng cho một phần tử. Kí hiệu bộ chọn * và kí hiệu !important ảnh hưởng như thế nào đến thứ tự ưu tiên này?\n\n" +
      "Câu 3 (Vận dụng): Em hãy viết đoạn mã CSS hoàn chỉnh (đặt trong cặp thẻ <style>...</style>) để thiết lập giao diện cho trang web thỏa mãn đồng thời các yêu cầu định dạng sau:\n" +
      "- Các tiêu đề <h1> và <h2>: Phông chữ không chân (sans-serif), cỡ chữ 18px, màu chữ đỏ (red), căn lề giữa (center).\n" +
      "- Các đoạn văn bản <p>: Phông chữ có chân (serif), cỡ chữ 16px, màu chữ đen (black), thụt lề dòng đầu tiên 2em, căn đều hai bên (justify).",
    essayAnswerGuide:
      "• Câu 1 (1.0 điểm):\n" +
      "- Tác dụng 4 thuộc tính (0.75đ): line-height (chiều cao dòng), text-align (căn lề ngang), text-decoration (trang trí đường kẻ ngang), text-indent (thụt lề dòng đầu).\n" +
      "- Thuộc tính đặc biệt không kế thừa (0.25đ): text-decoration.\n\n" +
      "• Câu 2 (1.0 điểm):\n" +
      "- Nguyên tắc kế thừa (0.25đ): Phần tử con, cháu tự động kế thừa thuộc tính CSS từ phần tử cha.\n" +
      "- Quy tắc thứ tự (0.25đ): Trùng bộ chọn thì quy tắc viết sau cùng ghi đè quy tắc viết trước.\n" +
      "- Kí hiệu * (0.25đ): Áp dụng cho mọi phần tử chưa có mẫu khác, mức ưu tiên thấp nhất.\n" +
      "- Kí hiệu !important (0.25đ): Mức ưu tiên cao nhất, ghi đè các quy tắc khác.\n\n" +
      "• Câu 3 (1.0 điểm): Mã CSS chuẩn:\n" +
      "<style>\n" +
      "  h1, h2 {\n" +
      "    font-family: sans-serif;\n" +
      "    font-size: 18px;\n" +
      "    color: red;\n" +
      "    text-align: center;\n" +
      "  }\n" +
      "  p {\n" +
      "    font-family: serif;\n" +
      "    font-size: 16px;\n" +
      "    color: black;\n" +
      "    text-indent: 2em;\n" +
      "    text-align: justify;\n" +
      "  }\n" +
      "</style>\n" +
      "(Viết đúng thẻ style & bộ chọn h1, h2: 0.5đ; viết đúng định dạng thẻ p: 0.5đ).",
    isAssessment: false,
    questions: [
      {
        q: "Trong ngôn ngữ CSS, thuộc tính nào sau đây được sử dụng để thiết lập họ phông chữ cho văn bản?",
        options: ["font-size", "font-family", "font-style", "font-weight"],
        answer: 1,
        explain: "Đáp án B – Thuộc tính font-family dùng để chọn phông chữ (SGK tr.76-77)."
      },
      {
        q: "Cỡ chữ mặc định của trình duyệt web (khi chưa thiết lập lại trong thẻ html hoặc body) tương ứng với giá trị tên cỡ chữ nào sau đây?",
        options: ["small", "medium", "large", "x-large"],
        answer: 1,
        explain: "Đáp án B – Cỡ chữ mặc định của trình duyệt web là medium (tương đương 16px) (SGK tr.77)."
      },
      {
        q: "Khi thiết lập thuộc tính font-weight bằng các giá trị số từ 100 đến 900, các mức độ nét chữ được trình duyệt thể hiện dạng viết đậm (bold) bắt đầu từ giá trị nào trở lên?",
        options: [
          "Từ 100 trở lên.",
          "Từ 300 trở lên.",
          "Từ 500 trở lên.",
          "Từ 700 trở lên."
        ],
        answer: 2,
        explain: "Đáp án C – Thuộc tính font-weight đặt từ 500 trở lên thể hiện nét chữ đậm (bold) (SGK tr.77)."
      },
      {
        q: "Đường ngang mà các chữ cái đứng thẳng trên nó trong khối văn bản được gọi là gì?",
        options: [
          "Chiều cao dòng (line-height).",
          "Lề treo (hanging indent).",
          "Đường cơ sở (baseline).",
          "Đường trang trí (text-decoration)."
        ],
        answer: 2,
        explain: "Đáp án C – Đường cơ sở (baseline) là đường ngang mà các chữ cái đứng thẳng trên nó (SGK tr.78)."
      },
      {
        q: "Thuộc tính CSS nào sau đây được sử dụng để căn lề ngang cho các phần tử văn bản (trái, phải, giữa, căn đều)?",
        options: ["text-indent", "text-decoration", "text-align", "line-height"],
        answer: 2,
        explain: "Đáp án C – Thuộc tính text-align dùng để căn lề ngang (left, center, right, justify) (SGK tr.78)."
      },
      {
        q: "Cho mẫu định dạng CSS: p { line-height: 1.5em; }. Nếu cỡ chữ mặc định của trang web đang là 16px, chiều cao dòng của các đoạn văn bản <p> sẽ có kích thước bằng bao nhiêu pixel?",
        options: ["16px", "20px", "24px", "32px"],
        answer: 2,
        explain: "Đáp án C – Cỡ chữ mặc định 16px x 1.5em = 24px (SGK tr.78; Slide/Video Bài 14)."
      },
      {
        q: "Phát biểu nào sau đây là ĐÚNG về nguyên tắc kế thừa và thứ tự ưu tiên áp dụng mẫu định dạng trong CSS?",
        options: [
          "Thuộc tính text-decoration tự động kế thừa từ phần tử cha sang các phần tử con.",
          "Mức độ ưu tiên của bộ chọn kí hiệu đại diện * là cao nhất trong tất cả các quy tắc.",
          "Khi một phần tử có nhiều mẫu CSS trùng bộ chọn, trình duyệt sẽ áp dụng mẫu định dạng được viết sau cùng.",
          "Kí hiệu !important phải luôn được đặt ở cuối cùng của tệp CSS để có hiệu lực cao nhất."
        ],
        answer: 2,
        explain: "Đáp án C – Khi trùng bộ chọn, mẫu CSS viết sau cùng sẽ được áp dụng (SGK tr.80)."
      },
      {
        q: "Cho đoạn mã CSS nhúng trên trang web như sau:\n<style>\n  body { color: blue; }\n  h1 { text-align: center !important; color: red; }\n  h1 { text-align: left; }\n  * { font-family: serif; }\n</style>\nKhi hiển thị trên trình duyệt, tiêu đề <h1> sẽ được căn lề (text-align) và có màu chữ (color) như thế nào?",
        options: [
          "Căn giữa (center) và chữ màu đỏ (red).",
          "Căn trái (left) và chữ màu đỏ (red).",
          "Căn giữa (center) và chữ màu xanh (blue).",
          "Căn trái (left) và chữ màu xanh (blue)."
        ],
        answer: 0,
        explain: "Đáp án A – text-align: center !important có ưu tiên cao nhất nên đè left; color: red áp dụng trực tiếp cho h1 (SGK tr.80-81)."
      }
    ],
    trueFalse: [
      {
        context: "Trong quá trình học tập về các thuộc tính định dạng phông chữ và phân loại phông chữ trong CSS, các phát biểu sau đây đúng hay sai?",
        q: "Thuộc tính font-family cho phép khai báo một danh sách các tên phông chữ phân cách nhau bởi dấu phẩy, trình duyệt sẽ tìm và chọn phông lần lượt từ trái sang phải.",
        answer: true,
        explain: "Đúng: duyệt từ trái sang phải (SGK tr.76-77)."
      },
      {
        context: "Trong quá trình học tập về các thuộc tính định dạng phông chữ và phân loại phông chữ trong CSS, các phát biểu sau đây đúng hay sai?",
        q: "Nếu tên phông chữ có chứa dấu cách (như Times New Roman hoặc Courier New), tên phông đó bắt buộc phải đặt trong cặp dấu nháy kép hoặc nháy đơn.",
        answer: true,
        explain: "Đúng: tên có khoảng trắng phải đóng ngoặc nháy (SGK tr.76-77)."
      },
      {
        context: "Trong quá trình học tập về các thuộc tính định dạng phông chữ và phân loại phông chữ trong CSS, các phát biểu sau đây đúng hay sai?",
        q: "Năm loại phông chữ cơ bản trong CSS bao gồm: serif (chữ có chân), sans-serif (chữ không chân), monospace (chữ có chiều rộng đều nhau), cursive (chữ viết tay) và fantasy (chữ nghệ thuật).",
        answer: true,
        explain: "Đúng: 5 loại phông cơ bản (SGK tr.76-77)."
      },
      {
        context: "Trong quá trình học tập về các thuộc tính định dạng phông chữ và phân loại phông chữ trong CSS, các phát biểu sau đây đúng hay sai?",
        q: "Phông chữ Times New Roman là ví dụ tiêu biểu thuộc loại phông không chân (sans-serif).",
        answer: false,
        explain: "Sai: Times New Roman thuộc loại chữ có chân serif, không phải sans-serif (SGK tr.76-77)."
      },
      {
        context: "Xét đoạn mã HTML và CSS được khai báo trong một trang web như sau. Cho các nhận xét sau về kết quả hiển thị trên trình duyệt, hãy xác định Đúng hoặc Sai cho mỗi nhận xét:",
        code:
          "<style>\n" +
          "  body { color: blue; font-size: 16px; }\n" +
          "  h1 { color: red; text-decoration: underline; }\n" +
          "  p { text-indent: 2em; }\n" +
          "</style>\n" +
          "<body>\n" +
          "  <h1>Tiêu đề chính</h1>\n" +
          "  <p>Đoạn văn bản thứ nhất.</p>\n" +
          "</body>",
        q: "Tiêu đề <h1> hiển thị chữ màu đỏ và có đường gạch dưới chân chữ.",
        answer: true,
        explain: "Đúng: h1 nhận color: red và underline (SGK tr.78-80)."
      },
      {
        context: "Xét đoạn mã HTML và CSS được khai báo trong một trang web như sau. Cho các nhận xét sau về kết quả hiển thị trên trình duyệt, hãy xác định Đúng hoặc Sai cho mỗi nhận xét:",
        code:
          "<style>\n" +
          "  body { color: blue; font-size: 16px; }\n" +
          "  h1 { color: red; text-decoration: underline; }\n" +
          "  p { text-indent: 2em; }\n" +
          "</style>\n" +
          "<body>\n" +
          "  <h1>Tiêu đề chính</h1>\n" +
          "  <p>Đoạn văn bản thứ nhất.</p>\n" +
          "</body>",
        q: "Đoạn văn bản <p> kế thừa thuộc tính color: blue từ phần tử cha body nên có chữ màu xanh dương.",
        answer: true,
        explain: "Đúng: kế thừa color: blue từ body (SGK tr.78-80)."
      },
      {
        context: "Xét đoạn mã HTML và CSS được khai báo trong một trang web như sau. Cho các nhận xét sau về kết quả hiển thị trên trình duyệt, hãy xác định Đúng hoặc Sai cho mỗi nhận xét:",
        code:
          "<style>\n" +
          "  body { color: blue; font-size: 16px; }\n" +
          "  h1 { color: red; text-decoration: underline; }\n" +
          "  p { text-indent: 2em; }\n" +
          "</style>\n" +
          "<body>\n" +
          "  <h1>Tiêu đề chính</h1>\n" +
          "  <p>Đoạn văn bản thứ nhất.</p>\n" +
          "</body>",
        q: "Đoạn văn bản <p> tự động kế thừa thuộc tính gạch chân text-decoration: underline từ tiêu đề <h1>.",
        answer: false,
        explain: "Sai: text-decoration KHÔNG có tính kế thừa (SGK tr.78-80)."
      },
      {
        context: "Xét đoạn mã HTML và CSS được khai báo trong một trang web như sau. Cho các nhận xét sau về kết quả hiển thị trên trình duyệt, hãy xác định Đúng hoặc Sai cho mỗi nhận xét:",
        code:
          "<style>\n" +
          "  body { color: blue; font-size: 16px; }\n" +
          "  h1 { color: red; text-decoration: underline; }\n" +
          "  p { text-indent: 2em; }\n" +
          "</style>\n" +
          "<body>\n" +
          "  <h1>Tiêu đề chính</h1>\n" +
          "  <p>Đoạn văn bản thứ nhất.</p>\n" +
          "</body>",
        q: "Dòng đầu tiên của đoạn văn <p> được thụt lề vào một khoảng chính xác bằng 32px.",
        answer: true,
        explain: "Đúng: 2em x 16px = 32px (SGK tr.78-80)."
      }
    ]
  },
  {
    id: "grade12lesson15",
    grade: "12",
    order: 15,
    kicker: "Bài 15 · Tin học 12",
    title: "Bài 15: Tạo màu cho chữ và nền",
    subtitle: "Khối 12 · Chủ đề: Định dạng màu sắc chữ, màu nền, hệ màu RGB/HSL, kế thừa và bộ chọn tổ hợp CSS",
    summary: "Thuộc tính color, background-color, border; hệ màu RGB/HSL và mã hex; tính kế thừa của màu sắc và các bộ chọn tổ hợp (E F, E > F, E + F, E ~ F).",
    essay:
      "Câu 1 (Nhận biết): Trình bày các cách biểu diễn màu sắc trong CSS bằng hệ màu RGB (gồm dạng số nguyên rgb(r,g,b) và dạng mã hexadecimal #rrggbb). Nêu cụ thể giá trị biểu diễn cho màu đen tuyệt đối và màu trắng tuyệt đối trong hệ màu RGB.\n\n" +
      "Câu 2 (Thông hiểu): So sánh sự khác nhau về phạm vi tác dụng giữa bộ chọn con cháu (E F) và bộ chọn con trực tiếp (E > F). Cho một ví dụ cấu trúc HTML đơn giản và giải thích trường hợp phần tử con/cháu nhận định dạng từ E F nhưng không nhận định dạng từ E > F.\n\n" +
      "Câu 3 (Vận dụng): Cho đoạn mã HTML của một trang web tin tức như sau:\n\n" +
      "<!DOCTYPE html>\n" +
      "<html>\n" +
      "<head>\n" +
      "  <title>Trang tin tức</title>\n" +
      "</head>\n" +
      "<body>\n" +
      "  <h1>Tin tức công nghệ</h1>\n" +
      "  <div class=\"content\">\n" +
      "    <h2>Trí tuệ nhân tạo</h2>\n" +
      "    <p>AI đang phát triển rất nhanh chóng trong kỷ nguyên số.</p>\n" +
      "    <p>Ứng dụng AI giúp tối ưu hóa công việc hàng ngày.</p>\n" +
      "  </div>\n" +
      "</body>\n" +
      "</html>\n\n" +
      "Hãy viết đoạn mã CSS (đặt trong cặp thẻ <style>) thực hiện các yêu cầu định dạng sau:\n" +
      "1. Định dạng màu chữ cho toàn bộ trang web là màu xám đậm (#333333).\n" +
      "2. Thẻ <h1> có màu chữ xanh dương (#0000FF) và màu nền vàng nhạt (#FFFFCC).\n" +
      "3. Sử dụng bộ chọn anh em liền kề để định dạng cho duy nhất đoạn văn <p> đứng ngay sau thẻ <h2> có màu chữ đỏ (red) và khung viền nét liền màu xám rộng 1px (1px solid gray).",
    essayAnswerGuide:
      "• Câu 1 (1.0 điểm):\n" +
      "- Biểu diễn hệ màu RGB: Cú pháp `rgb(r,g,b)` với r,g,b là số nguyên từ 0 đến 255; hoặc mã hexadecimal `#rrggbb` gồm 6 chữ số hexa (0-9, A-F). [0.5đ]\n" +
      "- Mã màu đại diện: Màu đen tuyệt đối là `rgb(0,0,0)` hoặc `#000000`; Màu trắng tuyệt đối là `rgb(255,255,255)` hoặc `#ffffff`. [0.5đ]\n\n" +
      "• Câu 2 (1.0 điểm):\n" +
      "- So sánh: `E F` tác dụng lên tất cả phần tử F là con hoặc cháu (mọi cấp hậu duệ) nằm trong E. Trong khi `E > F` chỉ tác dụng lên phần tử F là con trực tiếp (cấp 1) của E. [0.5đ]\n" +
      "- Ví dụ & Giải thích: Cấu trúc `<div><article><p>Văn bản</p></article></div>`. Ở đây `<p>` là cháu của `<div>`. Bộ chọn `div p` có tác dụng đổi màu `<p>`, nhưng `div > p` KHÔNG đổi màu `<p>` vì `<p>` không phải con trực tiếp của `<div>` (con trực tiếp là `<article>`). [0.5đ]\n\n" +
      "• Câu 3 (1.0 điểm):\n" +
      "- Đoạn mã CSS hoàn chỉnh:\n" +
      "<style>\n" +
      "  body { color: #333333; }\n" +
      "  h1 { color: #0000FF; background-color: #FFFFCC; }\n" +
      "  h2 + p { color: red; border: 1px solid gray; }\n" +
      "</style> [1.0đ\n" +
      "(Đúng ý 1: 0.25đ; Đúng ý 2: 0.35đ; Đúng ý 3: 0.40đ)]",
    isAssessment: false,
    questions: [
      {
        q: "Trong CSS, thuộc tính nào sau đây được sử dụng để định dạng màu chữ cho phần tử HTML?",
        options: ["background-color", "color", "border-color", "text-style"],
        answer: 1,
        explain: "Đáp án B. Thuộc tính `color` dùng để thiết lập màu chữ (màu nổi) cho phần tử HTML. (`background-color` là màu nền, `border-color` là màu viền)."
      },
      {
        q: "Trong CSS, thuộc tính nào sau đây dùng để thiết lập màu nền cho phần tử HTML?",
        options: ["color", "font-color", "background-color", "background-image"],
        answer: 2,
        explain: "Đáp án C. Thuộc tính `background-color` dùng để thiết lập màu nền cho phần tử HTML."
      },
      {
        q: "Trong hệ màu RGB của CSS, mỗi tham số màu Red, Green, Blue được biểu diễn bằng một số nguyên nằm trong khoảng nào sau đây?",
        options: ["Từ 0 đến 100.", "Từ 0 đến 255.", "Từ 0 đến 360.", "Từ 1 đến 512."],
        answer: 1,
        explain: "Đáp án B. Trong hệ RGB, 3 tham số Red, Green, Blue nhận giá trị số nguyên từ 0 đến 255 (tương ứng với 8 bit cho mỗi kênh màu)."
      },
      {
        q: "Trong hệ màu HSL của CSS, tham số Hue (H) được xác định theo vòng tròn màu sắc có giá trị trong khoảng nào sau đây?",
        options: ["Từ 0% đến 100%.", "Từ 0 đến 255.", "Từ 0 đến 360.", "Từ 0 đến 180."],
        answer: 2,
        explain: "Đáp án C. Tham số Hue (H) trong hệ màu HSL là góc màu trên vòng tròn màu sắc từ 0 đến 360 (0°/360°: Đỏ, 120°: Xanh lá, 240°: Xanh dương)."
      },
      {
        q: "Cú pháp bộ chọn tổ hợp E > F trong CSS áp dụng kiểu định dạng cho các phần tử F có mối quan hệ như thế nào với phần tử E?",
        options: [
          "Phần tử F là con trực tiếp của phần tử E.",
          "Phần tử F là con hoặc cháu (hậu duệ) của phần tử E.",
          "Phần tử F là anh em đứng ngay liền kề sau phần tử E.",
          "Phần tử F là tất cả các phần tử anh em đứng sau phần tử E."
        ],
        answer: 0,
        explain: "Đáp án A. Bộ chọn `E > F` là bộ chọn con trực tiếp, chỉ áp dụng kiểu định dạng cho các phần tử F là con trực tiếp cấp 1 của E."
      },
      {
        q: "Phát biểu nào sau đây là đúng khi nói về tính kế thừa của các thuộc tính định dạng màu sắc trong CSS?",
        options: [
          "Thuộc tính color và background-color không có tính kế thừa, còn border có tính kế thừa.",
          "Thuộc tính color và background-color có tính kế thừa từ phần tử cha sang phần tử con, trong khi border không có tính kế thừa.",
          "Cả 3 thuộc tính color, background-color và border đều tự động kế thừa từ phần tử cha sang phần tử con.",
          "Cả 3 thuộc tính color, background-color và border đều không có tính kế thừa trong mô hình cây HTML."
        ],
        answer: 1,
        explain: "Đáp án B. Theo SGK tr. 85 & SGV tr. 96-97, thuộc tính `color` và `background-color` có tính kế thừa từ phần tử cha sang phần tử con, còn thuộc tính `border` KHÔNG có tính kế thừa."
      },
      {
        q: "Cho hai bộ chọn tổ hợp trong CSS là E + F và E ~ F. Điểm khác biệt cơ bản về phạm vi tác dụng giữa hai bộ chọn này là gì?",
        options: [
          "E + F áp dụng cho tất cả phần tử F đứng sau E, còn E ~ F chỉ áp dụng cho 1 phần tử F đứng ngay liền kề sau E.",
          "E + F chỉ áp dụng cho 1 phần tử F đứng ngay liền kề sau E, còn E ~ F áp dụng cho tất cả phần tử F đứng sau E có cùng phần tử cha.",
          "E + F áp dụng cho phần tử F là con trực tiếp của E, còn E ~ F áp dụng cho phần tử F là con hoặc cháu của E.",
          "E + F áp dụng cho phần tử F nằm bên trong E, còn E ~ F áp dụng cho phần tử F nằm bên ngoài E."
        ],
        answer: 1,
        explain: "Đáp án B. Bộ chọn anh em liền kề `E + F` chỉ áp dụng cho duy nhất 1 phần tử F đứng ngay liền kề sau E; trong khi bộ chọn anh em `E ~ F` áp dụng cho tất cả các phần tử F đứng sau E có cùng cha."
      },
      {
        q: "Cho đoạn mã HTML và CSS sau:\n\nMã HTML:\n<div class=\"main\">\n  <p>Đoạn văn 1</p>\n  <div>\n    <p>Đoạn văn 2</p>\n  </div>\n  <span>Đoạn văn 3</span>\n</div>\n\nMã CSS:\n.main > p {\n  color: red;\n}\n\nKết quả hiển thị màu chữ của các đoạn văn trên trang web như thế nào?",
        options: [
          "Cả \"Đoạn văn 1\", \"Đoạn văn 2\" và \"Đoạn văn 3\" đều có chữ màu đỏ.",
          "Chỉ có \"Đoạn văn 1\" và \"Đoạn văn 2\" có chữ màu đỏ, \"Đoạn văn 3\" không có màu đỏ.",
          "Chỉ có \"Đoạn văn 1\" có chữ màu đỏ, \"Đoạn văn 2\" và \"Đoạn văn 3\" không đổi màu.",
          "Chỉ có \"Đoạn văn 2\" có chữ màu đỏ, \"Đoạn văn 1\" và \"Đoạn văn 3\" không đổi màu."
        ],
        answer: 2,
        explain: "Đáp án C. Bộ chọn `.main > p` chỉ tác dụng lên phần tử `<p>` là con trực tiếp của `.main`. `Đoạn văn 1` là con trực tiếp của `.main` nên có màu đỏ. `Đoạn văn 2` nằm trong `<div>` nên là cháu của `.main` (không đổi màu). `Đoạn văn 3` là thẻ `<span>` (không phải `<p>`)."
      }
    ],
    trueFalse: [
      {
        context: "Một học sinh tìm hiểu về hệ thống màu sắc và các thuộc tính tô màu trong CSS. Mỗi phát biểu sau đây là Đúng hay Sai?",
        q: "Hệ màu RGB trong CSS sử dụng 3 tham số số nguyên trong khoảng 0–255 đại diện cho mức độ kết hợp của ba màu Red (Đỏ), Green (Xanh lá), Blue (Xanh dương).",
        answer: true,
        explain: "Đúng: Hệ màu RGB kết hợp 3 kênh màu Red, Green, Blue với giá trị từ 0 đến 255."
      },
      {
        context: "Một học sinh tìm hiểu về hệ thống màu sắc và các thuộc tính tô màu trong CSS. Mỗi phát biểu sau đây là Đúng hay Sai?",
        q: "Trong hệ màu HSL, tham số Lightness (L) biểu diễn độ sáng của màu, trong đó giá trị 0% ứng với màu trắng tuyệt đối và 100% ứng với màu đen tuyệt đối.",
        answer: false,
        explain: "Sai: Trong hệ HSL, Lightness 0% là màu đen tuyệt đối, 100% mới là màu trắng tuyệt đối (đặt 50% là màu đúng)."
      },
      {
        context: "Một học sinh tìm hiểu về hệ thống màu sắc và các thuộc tính tô màu trong CSS. Mỗi phát biểu sau đây là Đúng hay Sai?",
        q: "Tên màu có sẵn trong CSS (như red, blue, green) bắt buộc phải viết bằng chữ hoa, nếu viết chữ thường trình duyệt sẽ bị lỗi định dạng.",
        answer: false,
        explain: "Sai: Tên màu có sẵn trong CSS không phân biệt chữ hoa hay chữ thường (ví dụ: `red`, `Red`, `RED` đều hợp lệ)."
      },
      {
        context: "Một học sinh tìm hiểu về hệ thống màu sắc và các thuộc tính tô màu trong CSS. Mỗi phát biểu sau đây là Đúng hay Sai?",
        q: "Thuộc tính border trong CSS cho phép thiết lập đồng thời màu sắc, độ rộng và kiểu viền cho khung viền của phần tử HTML.",
        answer: true,
        explain: "Đúng: Thuộc tính `border` cho phép khai báo gộp đồng thời màu sắc, độ rộng và kiểu đường viền."
      },
      {
        context: "Khi phân tích quy tắc kế thừa định dạng và cơ chế hoạt động của các bộ chọn tổ hợp trong CSS, các phát biểu sau đây Đúng hay Sai?",
        q: "Khi áp dụng thuộc tính color: blue; cho thẻ <body>, các thẻ con như <h1>, <p> nằm bên trong <body> sẽ mặc định nhận màu chữ xanh dương nhờ tính kế thừa.",
        answer: true,
        explain: "Đúng: Thuộc tính `color` có tính kế thừa nên các thẻ con trong `<body>` tự động nhận màu chữ xanh nếu không định dạng riêng."
      },
      {
        context: "Khi phân tích quy tắc kế thừa định dạng và cơ chế hoạt động của các bộ chọn tổ hợp trong CSS, các phát biểu sau đây Đúng hay Sai?",
        q: "Thuộc tính border có tính kế thừa tự động, do đó nếu thẻ cha <div> có đường viền thì tất cả các thẻ con <p> bên trong cũng tự động xuất hiện đường viền tương tự.",
        answer: false,
        explain: "Sai: Thuộc tính `border` KHÔNG có tính kế thừa. Thẻ cha có viền không làm cho các thẻ con tự xuất hiện viền."
      },
      {
        context: "Khi phân tích quy tắc kế thừa định dạng và cơ chế hoạt động của các bộ chọn tổ hợp trong CSS, các phát biểu sau đây Đúng hay Sai?",
        q: "Bộ chọn tổ hợp div p sẽ áp dụng kiểu định dạng màu sắc cho tất cả các thẻ <p> nằm bên trong thẻ <div>, không phân biệt thẻ <p> đó là con trực tiếp hay cháu.",
        answer: true,
        explain: "Đúng: Bộ chọn con cháu `div p` tác dụng lên tất cả thẻ `<p>` nằm trong `<div>`, kể cả con trực tiếp hay cháu."
      },
      {
        context: "Khi phân tích quy tắc kế thừa định dạng và cơ chế hoạt động của các bộ chọn tổ hợp trong CSS, các phát biểu sau đây Đúng hay Sai?",
        q: "Bộ chọn tổ hợp h2 + p sẽ áp dụng kiểu định dạng cho mọi thẻ <p> xuất hiện trên trang web nằm sau thẻ <h2>, bất kể khoảng cách giữa chúng.",
        answer: false,
        explain: "Sai: Bộ chọn `h2 + p` là bộ chọn anh em liền kề, chỉ tác dụng lên duy nhất 1 thẻ `<p>` đứng NGAY LIỀN KỀ sau `<h2>`."
      }
    ]
  },
  {
    id: "grade12assessment1",
    grade: "12",
    order: 101,
    kicker: "Đánh giá thường xuyên · Cột 1",
    title: "Bài kiểm tra đánh giá thường xuyên cột 1 - Tin học 12",
    subtitle: "Khối 12 · 8 câu trắc nghiệm + 8 nhận định đúng/sai · Tổng điểm 10",
    summary: "Đề kiểm tra tổng hợp kiến thức từ Bài 1 đến Bài 4 (có mật khẩu mở đề từ giáo viên).",
    essay: "",
    isAssessment: true,
    assessmentPassword: "3105",
    questions: [],
    trueFalse: []
  },
  {
    id: "grade12assessment2",
    grade: "12",
    order: 102,
    kicker: "Đánh giá thường xuyên · Cột 2",
    title: "Bài kiểm tra đánh giá thường xuyên cột 2 - Tin học 12",
    subtitle: "Khối 12 · 8 câu trắc nghiệm + 8 nhận định đúng/sai · Tổng điểm 10",
    summary: "Đề kiểm tra tổng hợp kiến thức Bài 3 và Bài 4 (có mật khẩu mở đề từ giáo viên).",
    essay: "",
    isAssessment: true,
    assessmentPassword: "39061",
    questions: [],
    trueFalse: []
  },
  {
    id: "grade12assessment3",
    grade: "12",
    order: 103,
    kicker: "Đánh giá thường xuyên · Cột 3",
    title: "Bài kiểm tra đánh giá thường xuyên cột 3 - Tin học 12",
    subtitle: "Khối 12 · 8 câu trắc nghiệm + 8 nhận định đúng/sai · Tổng điểm 10",
    summary: "Đề kiểm tra tổng hợp kiến thức Bài 5 và Bài 6 (có mật khẩu mở đề từ giáo viên).",
    essay: "",
    isAssessment: true,
    assessmentPassword: "79797979",
    questions: [],
    trueFalse: []
  }
];
