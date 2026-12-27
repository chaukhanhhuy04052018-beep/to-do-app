// UI translations only. Dataset values, identifiers and calculations stay unchanged.
const entries=`
Đổi giao diện|Switch theme|테마 전환
Tiếng Việt|Vietnamese|베트남어
Trình chiếu toàn màn hình|Fullscreen presentation|전체 화면 발표
Trình chiếu|Present|발표
Thoát trình chiếu (Esc)|Exit presentation (Esc)|발표 종료 (Esc)
Thoát trình chiếu|Exit presentation|발표 종료
Giao diện|Appearance|화면 테마
Trắng|Light|라이트
Đen|Dark|다크
Thực tế|Actual|실제
Chọn file Excel|Choose Excel files|Excel 파일 선택
Tong cong doan|Total operations|총 공정 수
Thu cong|Manual|수작업
Tu dong|Automated|자동화
Chua ro phuong thuc|Unclassified method|방식 미확인
Khac OIB|OIB deviations|OIB 불일치
Applicable con thu cong|Applicable, still manual|적용 가능하나 수작업 중
Thieu du lieu doi chieu|Missing comparison data|대조 데이터 누락
File nguon|Source file|원본 파일
Chi tiet|Component|부품
Nhom lieu|Material group|소재군
Loai lieu|Material type|소재 유형
May OIB/PFC|OIB/PFC machine|OIB/PFC 설비
May thuc te|Actual machine|실제 설비
Doi chieu|Comparison|대조 결과
Ghi chu|Remarks|비고
Dong|Source row|원본 행
Cong doan|Operation|공정
Co so doi chieu|Comparison basis|대조 기준
Phuong thuc thuc te|Actual method|실제 방식
SI Output (pairs) - Stitching source|SI Output (pairs) - Stitching source|SI 생산량(켤레) - 컴퓨터 봉제 기준
SI Output (pairs)|SI Output (pairs)|SI 생산량(켤레)
Total component/process volume|Total component/process volume|총 부품/공정 처리량
Auto volume|Auto volume|자동화 처리량
Implementation rate|Implementation rate|적용률
Non-auto volume|Non-auto volume|미자동화 처리량
Category filter|Category filter|제품군 필터
Period|Period|기간
Source|Source|출처
Không co OIB trong nguon|No OIB in source|원본에 OIB 없음
Khong co OIB trong nguon|No OIB in source|원본에 OIB 없음
Lũy kế|Year to date|누계
Công đoạn|Operation|공정
tự động|automated|자동화
chưa rõ phương thức|unclassified method|방식 미확인
NB CUSTOMER REPORT|NB CUSTOMER REPORT|NB 고객 보고서
DATA CONFIDENCE|DATA CONFIDENCE|데이터 신뢰성
MONTHLY DATA UPDATE|MONTHLY DATA UPDATE|월별 데이터 업데이트
Model · Công đoạn|Model · Operation|모델 · 공정
Kỳ báo cáo không hợp lệ.|Invalid reporting period.|유효하지 않은 보고 기간입니다.
Cần đủ 4 hạng mục, mỗi hạng mục đúng một file.|All 4 areas are required, one file per area.|4개 영역 모두 필요하며 영역당 파일은 1개입니다.
4 file phải có cùng tập tháng/năm để cập nhật đồng bộ. Có thể dùng 4 file của một tháng hoặc 4 file lũy kế.|All 4 files must cover the same months/year. Use 4 monthly files or 4 cumulative files.|4개 파일은 동일한 월/연도 범위여야 합니다. 월별 파일 4개 또는 누적 파일 4개를 사용하세요.
Chỉ nhận định dạng .xlsx.|Only .xlsx files are accepted.|.xlsx 파일만 허용됩니다.
Mỗi file tối đa 32 MB.|Maximum 32 MB per file.|파일당 최대 32 MB입니다.
File không phải .xlsx hợp lệ hoặc đang được mã hóa bằng mật khẩu.|Invalid .xlsx file or password-encrypted workbook.|유효하지 않은 .xlsx 파일이거나 암호화된 통합 문서입니다.
Không hỗ trợ Excel có mật khẩu.|Password-protected Excel files are not supported.|암호로 보호된 Excel 파일은 지원하지 않습니다.
Trình duyệt chưa hỗ trợ đọc Excel. Vui lòng dùng Chrome hoặc Edge phiên bản mới.|This browser cannot read the Excel file. Use a recent Chrome or Edge version.|이 브라우저는 Excel 읽기를 지원하지 않습니다. 최신 Chrome 또는 Edge를 사용하세요.
Không nhận diện được hạng mục từ tiêu đề Power BI Raw.|Cannot identify the area from the Power BI Raw title.|Power BI Raw 제목에서 영역을 식별할 수 없습니다.
Cột Power BI Raw khác cấu trúc NB đã cung cấp.|Power BI Raw columns differ from the supplied NB format.|Power BI Raw 열이 제공된 NB 양식과 다릅니다.
Không có dữ liệu SA1 trong Power BI Raw.|No SA1 data in Power BI Raw.|Power BI Raw에 SA1 데이터가 없습니다.
Mỗi file chỉ chứa một năm để xác định đúng mục tiêu Executive Summary. Tải từng năm theo từng bộ 4 file.|Each file must contain one year to identify Executive Summary targets. Upload each year as a set of 4 files.|Executive Summary 목표 확인을 위해 파일당 1개 연도만 포함해야 합니다. 연도별로 파일 4개를 한 세트로 업로드하세요.
Kho lưu dữ liệu chưa sẵn sàng. Vui lòng thử lại sau.|Data storage is not ready. Try again later.|데이터 저장소가 준비되지 않았습니다. 나중에 다시 시도하세요.
Dashboard đã được cập nhật ở một phiên khác. Tải lại dữ liệu rồi thử lại; chưa ghi thay đổi từ phiên này.|Another session updated the dashboard. Reload data and try again; no changes from this session were saved.|다른 세션에서 대시보드를 업데이트했습니다. 데이터를 다시 불러온 후 재시도하세요. 이 세션의 변경사항은 저장되지 않았습니다.
Có phiên cập nhật đồng thời. Vui lòng tải lại dữ liệu rồi thử lại.|A concurrent update occurred. Reload data and try again.|동시 업데이트가 발생했습니다. 데이터를 다시 불러온 후 재시도하세요.
Chưa thể kết nối kho lưu dữ liệu. Dữ liệu đã lưu trước đó được giữ nguyên.|Cannot connect to data storage. Previously saved data is retained.|데이터 저장소에 연결할 수 없습니다. 기존 데이터는 유지됩니다.
Mỗi dòng Detail được đếm một lần; tổng = thủ công + tự động + chưa rõ phương thức.|Each Detail row is counted once; total = manual + automated + unclassified.|Detail 각 행은 한 번만 계산하며 총계 = 수작업 + 자동화 + 방식 미확인입니다.
Khác OIB là số đếm độc lập, có thể trùng với thủ công/tự động; không cộng vào tổng.|OIB deviations are counted independently and may overlap manual/automated counts; do not add them to the total.|OIB 불일치 수량은 별도로 집계하며 수작업/자동화 수량과 중복될 수 있으므로 총계에 더하지 않습니다.
Phương thức thực tế theo cờ Conventional/Auto Cut (H/I); khác OIB theo tên máy G/J.|Actual method follows Conventional/Auto Cut flags (H/I); OIB deviations compare machine names G/J.|실제 방식은 Conventional/Auto Cut 플래그(H/I)를 따르며 OIB 불일치는 설비명 G/J를 비교합니다.
CS được xếp tự động; khác OIB chỉ so sánh Manual/CS.|CS is classified as automated; OIB deviations compare Manual/CS only.|CS는 자동화로 분류하며 OIB 불일치는 수작업/CS만 비교합니다.
Nguồn không có OIB: cột Khác OIB hiển thị “—”, không coi là 0.|No OIB in source: the OIB deviation column shows “—”, not zero.|원본에 OIB가 없어 OIB 불일치 열은 0이 아닌 ‘—’로 표시합니다.
Nguồn có Applicable thay cho OIB: cột Khác OIB hiển thị “—”; Applicable còn thủ công được thống kê riêng.|The source has applicability instead of OIB: OIB deviations show “—”; applicable operations still done manually are counted separately.|원본에는 OIB 대신 적용 가능 여부가 있어 OIB 불일치는 ‘—’로 표시하고 적용 가능하나 수작업 중인 공정은 별도 집계합니다.
Bản Detail không có tháng; không nhân số công đoạn theo sản lượng hoặc cộng lặp theo tháng/quý/năm.|Detail has no month field; operation counts are neither multiplied by output nor repeatedly summed across months/quarters/years.|Detail에는 월 정보가 없어 공정 수에 생산량을 곱하거나 월/분기/연도별로 중복 합산하지 않습니다.
Số thủ công là danh sách cần rà soát, chưa phải số có thể chuyển đổi đã xác nhận.|Manual counts identify items for review, not confirmed conversion opportunities.|수작업 수량은 검토 대상을 나타내며 전환 가능성이 확인된 수량은 아닙니다.
¹ SI Output lấy một lần từ Executive Summary của Computer Stitching. KPI tháng dùng trực tiếp tỷ lệ nguồn; Tổng năm/YTD ưu tiên cột YTD cùng phạm vi. Quý/nửa năm tính tỷ lệ tháng có trọng số theo khối lượng nguồn (CSEI: SI Output; các mục khác: tổng lượt). Tháng chưa có dữ liệu hiển thị “—”.|¹ SI Output is counted once from Computer Stitching Executive Summary. Monthly KPI follows the source rate; Annual/YTD prioritizes the matching YTD column. Quarter/half-year uses volume-weighted monthly rates (CSEI: SI Output; other areas: total volume). Months without data show “—”.|¹ SI 생산량은 Computer Stitching의 Executive Summary에서 한 번만 집계합니다. 월별 KPI는 원본 비율, 연간/YTD는 동일 범위의 YTD 열을 우선합니다. 분기/반기는 물량 가중 월별 비율을 사용합니다(CSEI: SI 생산량, 기타: 총 처리량). 데이터가 없는 월은 ‘—’로 표시합니다.
Xác nhận tính khả thi kỹ thuật trước khi lập kế hoạch chuyển đổi.|Confirm technical feasibility before planning conversion.|전환 계획 수립 전에 기술적 타당성을 확인하세요.
% thực hiện|Actual %|실적 %
KPI theo Executive Summary · Vùng tô: kỳ được chọn|KPI from Executive Summary · Shaded area: selected period|Executive Summary 기준 KPI · 음영: 선택 기간
Nhóm tất cả|All categories|전체 제품군
Nhóm Lifestyle|Lifestyle category|Lifestyle 제품군
Nhóm Running|Running category|Running 제품군
KPI tháng: đọc trực tiếp Executive Summary,|Monthly KPI: read directly from Executive Summary,|월별 KPI: Executive Summary 직접 참조,
CSEI dòng 16; CS% dòng 14; MAC dòng 15; SI Output dòng 11.|CSEI row 16; CS% row 14; MAC row 15; SI Output row 11.|CSEI 16행, CS% 14행, MAC 15행, SI 생산량 11행.
tổng lượt dòng 3, lượt đã áp dụng dòng 4, tỷ lệ dòng 5, mục tiêu dòng 6.|total volume row 3, implemented volume row 4, rate row 5, target row 6.|총 처리량 3행, 적용 물량 4행, 비율 5행, 목표 6행.
Quý/nửa năm: tỷ lệ tháng có trọng số theo khối lượng Executive Summary. Tổng năm/YTD: dùng cột YTD nếu đúng phạm vi; nếu không có thì tổng hợp các tháng nguồn. Bảng mã hàng và khoảng trống là phân tích riêng từ Power BI Raw.|Quarter/half-year: monthly rates weighted by Executive Summary volume. Annual/YTD: use YTD if scope matches; otherwise aggregate source months. Model tables and gaps are separate Power BI Raw analyses.|분기/반기: Executive Summary 물량 가중 월별 비율. 연간/YTD: 범위가 일치하는 YTD를 사용하고 없으면 원본 월별 데이터를 통합합니다. 모델 표와 격차는 별도 Power BI Raw 분석입니다.
KPI: Executive Summary; phân tích mã hàng: Power BI Raw.|KPI: Executive Summary; model analysis: Power BI Raw.|KPI: Executive Summary, 모델 분석: Power BI Raw.
Nguyên tắc:|Principles:|원칙:
Power BI Raw chỉ dùng phân tích theo mã hàng và đối chiếu. Các file gốc không bị sửa. Tháng không có sản lượng hiển thị “—”.|Power BI Raw is used only for model analysis and reconciliation. Original files are unchanged. Months without output show “—”.|Power BI Raw는 모델 분석 및 대조에만 사용합니다. 원본 파일은 수정하지 않으며 생산량이 없는 월은 ‘—’로 표시합니다.
Chênh lệch Auto Cut|Auto Cut discrepancies|자동 재단 차이
Tính từ Raw|Calculated from Raw|Raw 계산값
Summary nguồn|Source Summary|원본 Summary
Chênh lệch|Difference|차이
Tử số / Mẫu số Raw|Raw numerator / denominator|Raw 분자 / 분모
Ô Summary|Summary cells|Summary 셀
Đối chiếu SI Output|SI Output reconciliation|SI 생산량 대조
SI Output trên KPI lấy một lần từ Executive Summary của Computer Stitching. Bảng đối chiếu dưới đây so sánh sản lượng Raw giữa các file.|KPI SI Output is counted once from Computer Stitching Executive Summary. The table below compares Raw output across files.|KPI의 SI 생산량은 Computer Stitching Executive Summary에서 한 번만 집계합니다. 아래 표는 파일 간 Raw 생산량을 비교합니다.
Không phát hiện chênh lệch ở các kỳ có dữ liệu đối chiếu.|No discrepancies found in periods with comparison data.|대조 데이터가 있는 기간에서 차이가 발견되지 않았습니다.
Sản lượng các file khớp nhau ở các kỳ có dữ liệu.|Output matches across files for periods with data.|데이터가 있는 기간의 파일별 생산량이 일치합니다.
Không cộng bốn tỷ lệ thành một KPI chung vì định nghĩa khác nhau. Tổng năm ưu tiên YTD đúng phạm vi; quý/nửa năm có trọng số theo số liệu Summary.|Do not add the four rates into one KPI: their definitions differ. Annual totals prioritize matching YTD; quarters/half-years are weighted by Summary data.|4개 비율은 정의가 달라 하나의 KPI로 합산하지 않습니다. 연간은 동일 범위 YTD를 우선하며 분기/반기는 Summary 데이터로 가중 계산합니다.
Mục tiêu được đọc từ Executive Summary theo tháng; CSEI tổng có trọng số theo cơ cấu sản phẩm.|Monthly targets use Executive Summary; overall CSEI is weighted by product mix.|월별 목표는 Executive Summary를 사용하며 전체 CSEI는 제품 구성으로 가중 계산합니다.
Auto Cut: tỷ lệ tháng đọc dòng 5 của Executive Summary, kể cả khi khác tỷ số dòng 4/dòng 3. Không tự ghi đè tỷ lệ đã báo cáo.|Auto Cut: monthly rates use Executive Summary row 5 even if different from row 4 / row 3. Reported rates are not overwritten.|자동 재단: 4행/3행의 비율과 달라도 월별 비율은 Executive Summary 5행을 사용하며 보고된 비율을 임의로 덮어쓰지 않습니다.
Adhesive: KPI theo Executive Summary, nhãn nhóm Lifestyle của nguồn. Cơ cấu công đoạn và mã hàng từ Power BI Raw được ghi riêng.|Adhesive: KPI uses Executive Summary and its Lifestyle category label. Operation mix and model analysis from Power BI Raw are shown separately.|접착제 도포: KPI는 Executive Summary의 Lifestyle 제품군 기준이며 Power BI Raw의 공정 구성 및 모델 분석은 별도로 표시합니다.
Các dòng trùng tên mã hàng trong cùng tháng được giữ theo nguồn và gộp theo sản lượng; cần kiểm tra với người lập file khi nghi ngờ trùng nhập liệu.|Rows with the same model name in one month are retained and aggregated by output; check with the file owner if duplicate entry is suspected.|동일 월의 동일 모델명 행은 원본대로 유지하고 생산량으로 통합합니다. 중복 입력이 의심되면 작성자에게 확인하세요.
Nguồn & công thức|Sources & formulas|출처 및 산식
File nguồn|Source file|원본 파일
Số hàng|Row count|행 수
Đpt = điểm phần trăm.|pp = percentage points.|%p = 퍼센트포인트.
Kỳ|Period|기간
Cập nhật gần nhất:|Last updated:|최근 업데이트:
Cập nhật:|Updated:|업데이트:
Dữ liệu khởi tạo:|Initial dataset:|초기 데이터:
Dữ liệu gốc:|Original dataset:|원본 데이터:
Đơn vị: cặp / lượt chi tiết / lượt công đoạn · Nguồn: 4 file báo cáo NB|Units: pairs / component volume / operation volume · Source: 4 NB report files|단위: 켤레 / 부품 처리량 / 공정 처리량 · 출처: NB 보고 파일 4개
Nguồn:|Source:|출처:
Sheet:|Sheet:|시트:
Không tải được dữ liệu từ kho lưu.|Unable to load stored data.|저장된 데이터를 불러올 수 없습니다.
Không tải được dữ liệu mới nhất từ dashboard.|Unable to load the latest dashboard data.|최신 대시보드 데이터를 불러올 수 없습니다.
Nếu kết nối gián đoạn sau khi gửi, nhấn Refresh ở đầu trang để kiểm tra phiên bản đã lưu.|If the connection drops after submission, press Refresh at the top to check the saved version.|전송 후 연결이 끊기면 상단 새로고침을 눌러 저장된 버전을 확인하세요.
Bấm “Xóa lựa chọn” để chọn lại.|Press “Clear selection” to select again.|‘선택 지우기’를 눌러 다시 선택하세요.
Tổng quan|Overview|종합 현황
Tổng quan hiệu quả sản xuất|Manufacturing performance overview|제조 효율 종합 현황
Bốn hạng mục tự động hóa. Một góc nhìn điều hành.|Four automation areas. One management view.|4개 자동화 영역을 한눈에 보는 경영 현황.
Thực hiện, mục tiêu và cơ hội cải tiến|Performance, targets and improvement opportunities|실적, 목표 및 개선 기회
Cắt tự động|Automatic cutting|자동 재단
Hiệu quả may vi tính|Computer stitching effectiveness|컴퓨터 봉제 효율
In tự động|Automatic printing|자동 인쇄
Ứng dụng keo tự động|Automated adhesive application|자동 접착제 도포
Auto Cut|Auto Cut|자동 재단
Computer Stitching|Computer Stitching|컴퓨터 봉제
Auto Printing|Auto Printing|자동 인쇄
Adhesive Application|Adhesive Application|접착제 도포
Adhesive|Adhesive|접착제 도포
Tải Excel|Upload Excel|Excel 업로드
Refresh|Refresh|새로고침
ⓘ Nguồn & đối chiếu|ⓘ Sources & reconciliation|ⓘ 데이터 출처 및 대조
In / Lưu PDF|Print / Save PDF|인쇄 / PDF 저장
Ngôn ngữ|Language|언어
Hiện chú thích|Show notes|설명 표시
Ẩn chú thích|Hide notes|설명 숨기기
Năm báo cáo|Report year|보고 연도
Năm|Year|연도
Kỳ báo cáo|Reporting period|보고 기간
Nhóm sản phẩm|Product category|제품군
Tất cả|All|전체
Nhà máy|Factory|공장
Khách hàng|Customer|고객사
hạng mục đạt · toàn nhà máy|areas on target · factory-wide|개 영역 목표 달성 · 공장 전체
Chưa có dữ liệu kỳ này|No data for this period|해당 기간 데이터 없음
Chưa có dữ liệu|No data|데이터 없음
Đạt mục tiêu|On target|목표 달성
Dưới mục tiêu|Below target|목표 미달
Mục tiêu|Target|목표
Chưa có kỳ trước để so sánh|No previous period available for comparison|비교할 이전 기간 데이터 없음
so với quý trước|vs previous quarter|전 분기 대비
so với nửa năm trước|vs previous half-year|이전 반기 대비
so với tháng trước|vs previous month|전월 대비
Xem chi tiết|View details|상세 보기
Xu hướng tự động hóa|Automation trend|자동화 추이
Trọng tâm cải tiến|Improvement priorities|중점 개선 사항
Khoảng cách theo Executive Summary|Gap based on Executive Summary|Executive Summary 기준 목표 격차
CÁCH MỤC TIÊU|GAP TO TARGET|목표 대비 격차
Bảng điều hành theo tháng|Monthly performance table|월별 실적 현황표
Chọn tháng để đồng bộ toàn bộ dashboard · Màu đỏ: dưới mục tiêu|Select a month to update the dashboard · Red: below target|월을 선택하면 전체 대시보드에 반영됩니다 · 빨간색: 목표 미달
Xuất bảng CSV|Export table CSV|표 CSV 내보내기
SI Output · cặp¹|SI Output · pairs¹|SI 생산량 · 켤레¹
Tổng hợp theo kỳ chọn|Selected-period total|선택 기간 합계
Tổng hợp theo quý|Quarter totals|분기별 합계
Tổng hợp nửa năm|Half-year totals|반기별 합계
Tổng hợp năm|Annual totals|연간 합계
Tỷ lệ thực hiện|Implementation rate|실행률
CSEI thực hiện|Actual CSEI|CSEI 실적
Cặp thành phẩm|Finished pairs|완제품 켤레
Đã áp dụng tự động|Automated volume|자동화 적용 물량
Lượt chi tiết|Component volume|부품 처리량
Lượt công đoạn|Operation volume|공정 처리량
Trọng số theo SI Output|Weighted by SI Output|SI 생산량 가중 평균
Theo Executive Summary · Computer Stitching %|From Executive Summary · Computer Stitching %|Executive Summary 기준 · 컴퓨터 봉제 비율
Theo Executive Summary · dòng 4|From Executive Summary · row 4|Executive Summary 기준 · 4행
MAC bình quân|Average MAC|평균 MAC
Chưa áp dụng tự động|Non-automated volume|미자동화 물량
Khoảng trống trên tổng đủ điều kiện|Gap within eligible volume|적용 가능 물량 중 미자동화 물량
Tổng đủ điều kiện|Total eligible volume|총 적용 가능 물량
Thực hiện so với mục tiêu nguồn|Actual vs source target|실적과 원본 목표 비교
Thực hiện|Actual|실적
So kỳ trước|Vs previous period|이전 기간 대비
Kỳ trước|Previous period|이전 기간
Cơ cấu & mức tự động hóa|Mix & automation level|구성 및 자동화 수준
Tỷ lệ theo nhóm vật liệu|Rate by material group|소재군별 비율
Cơ cấu áp dụng · Raw|Implementation mix · Raw|적용 구성 · Raw
Trọng số theo sản lượng từng nhóm|Weighted by category output|제품군별 생산량 가중 평균
Lượt chi tiết tự động / tổng lượt cùng nhóm|Automated / total component volume in the group|소재군 내 자동화 부품 처리량 / 전체 처리량
Tỷ trọng lượt đã áp dụng theo loại công đoạn|Share of automated volume by operation type|공정 유형별 자동화 적용 물량 비중
Khoảng trống theo mã hàng|Automation gap by model|모델별 자동화 격차
Hành động đề xuất|Recommended actions|권장 조치
KPI theo Summary · Cơ hội theo Raw|KPI from Summary · Opportunities from Raw|Summary 기준 KPI · Raw 기준 개선 기회
Chi tiết theo mã hàng|Model performance details|모델별 실적 상세
Phân tích Power BI Raw theo mã · Không dùng để thay thế KPI Executive Summary|Power BI Raw analysis by model · Does not replace Executive Summary KPI|모델별 Power BI Raw 분석 · Executive Summary KPI를 대체하지 않음
Tìm mã hàng…|Search model…|모델 검색…
Tìm mã hàng|Search model|모델 검색
Xuất CSV|Export CSV|CSV 내보내기
Mã hàng|Model|모델
SI Output · cặp|SI Output · pairs|SI 생산량 · 켤레
Tổng lượt chi tiết|Total component volume|총 부품 처리량
Tổng lượt công đoạn|Total operation volume|총 공정 처리량
Lượt tự động|Automated volume|자동화 처리량
Tỷ lệ áp dụng|Implementation rate|적용률
Chưa tự động|Non-automated|미자동화
Không có mã hàng phù hợp.|No matching models.|일치하는 모델이 없습니다.
Tổng hợp theo model|Model summary|모델별 요약
Xuất tổng hợp CSV|Export summary CSV|요약 CSV 내보내기
Tìm model tổng hợp|Search summary models|요약 모델 검색
Tìm model|Search model|모델 검색
Nhập model…|Enter model…|모델 입력…
Cơ hội cải tiến|Improvement opportunities|개선 기회
Lọc cơ hội cải tiến|Filter improvement opportunities|개선 기회 필터
Tất cả model|All models|전체 모델
Có công đoạn thủ công|Has manual operations|수작업 공정 있음
Có công đoạn khác OIB|Has OIB deviations|OIB 불일치 공정 있음
Thiếu dữ liệu|Missing data|데이터 누락
Applicable nhưng còn thủ công|Applicable but still manual|적용 가능하나 수작업 중
Sắp xếp model tổng hợp|Sort model summary|모델별 요약 정렬
Sắp xếp|Sort by|정렬 기준
Thủ công nhiều nhất|Most manual operations|수작업 공정 많은 순
Tổng công đoạn nhiều nhất|Most total operations|총 공정 많은 순
Tự động nhiều nhất|Most automated operations|자동화 공정 많은 순
Khác OIB nhiều nhất|Most OIB deviations|OIB 불일치 많은 순
Thiếu dữ liệu nhiều nhất|Most missing data|누락 데이터 많은 순
Tên model A–Z|Model name A–Z|모델명 A–Z
Tổng công đoạn|Total operations|총 공정 수
Thủ công|Manual|수작업
Tự động|Automated|자동화
Chưa rõ phương thức|Unclassified method|방식 미확인
Khác OIB|OIB deviation|OIB 불일치
Applicable còn thủ công|Applicable, still manual|적용 가능하나 수작업 중
Thiếu dữ liệu đối chiếu|Missing comparison data|대조 데이터 누락
Tổng theo bộ lọc|Filtered total|필터 적용 합계
Không có model phù hợp.|No matching models.|일치하는 모델이 없습니다.
Theo dõi máy theo chi tiết|Machine tracking by component|부품별 설비 추적
Chi tiết công đoạn|Operation details|공정 상세
Xuất danh sách CSV|Export detail CSV|상세 CSV 내보내기
Ẩn chi tiết|Hide details|상세 숨기기
Model · Chi tiết · Máy OIB/PFC · Máy thực tế|Model · Component · OIB/PFC machine · Actual machine|모델 · 부품 · OIB/PFC 설비 · 실제 설비
Bản Detail năm|Annual Detail snapshot|연간 Detail 현황
Xem công đoạn|Operation view|공정 보기
Xem nhóm công đoạn|Operation group|공정 그룹
Tất cả công đoạn|All operations|전체 공정
Model trong Detail|Model in Detail|Detail 모델
Máy OIB/PFC|OIB/PFC machine|OIB/PFC 설비
Máy OIB trong Detail|OIB machine in Detail|Detail OIB 설비
Tất cả máy OIB|All OIB machines|전체 OIB 설비
Máy thực tế trong Detail|Actual machine in Detail|Detail 실제 설비
Máy thực tế|Actual machine|실제 설비
Tất cả máy thực tế|All actual machines|전체 실제 설비
Đối chiếu máy|Machine comparison|설비 대조
Đối chiếu|Comparison|대조 결과
Tất cả trạng thái|All statuses|전체 상태
Khớp OIB|Matches OIB|OIB 일치
Chưa khai báo máy|Machine not specified|설비 미입력
Chưa khai báo|Not specified|미입력
Tìm chi tiết / nhóm liệu|Search component / material group|부품 / 소재군 검색
Tìm chi tiết trong Detail|Search components in Detail|Detail 부품 검색
Ví dụ: VAMP, Foam…|e.g. VAMP, Foam…|예: VAMP, Foam…
Xóa bộ lọc|Clear filters|필터 초기화
Chi tiết|Component|부품
Nhóm liệu|Material group|소재군
Dòng nguồn|Source row|원본 행
Trang trước|Previous page|이전 페이지
Trang sau|Next page|다음 페이지
Không có chi tiết phù hợp với bộ lọc.|No components match the filters.|필터와 일치하는 부품이 없습니다.
OIB/PFC · phương thức|OIB/PFC · method|OIB/PFC · 방식
Đối chiếu Manual/CS|Manual/CS comparison|수작업/CS 대조
Đối chiếu OIB|OIB comparison|OIB 대조
Máy có thể áp dụng|Applicable machines|적용 가능 설비
Đối chiếu Applicable|Applicability comparison|적용 가능 여부 대조
Phương thức thực tế trong Detail|Actual method in Detail|Detail 실제 작업 방식
Phương thức thực tế|Actual method|실제 작업 방식
OIB hoặc Applicable trong Detail|OIB or applicability in Detail|Detail OIB 또는 적용 가능 여부
Tất cả phương thức|All methods|전체 방식
Tất cả máy|All machines|전체 설비
Trạng thái đối chiếu Detail|Detail comparison status|Detail 대조 상태
Tìm công đoạn trong Detail|Search operations in Detail|Detail 공정 검색
Tìm công đoạn|Search operations|공정 검색
Tên công đoạn / ghi chú…|Operation name / remark…|공정명 / 비고…
Công đoạn / chi tiết|Operation / component|공정 / 부품
Máy / công nghệ thực tế|Actual machine / technology|실제 설비 / 기술
MAC thực tế|Actual MAC|실제 MAC
Nơi in|Printing location|인쇄 장소
Ghi chú|Remarks|비고
Nguồn chưa có OIB|No OIB in source|원본에 OIB 없음
Nguồn không có OIB|No OIB in source|원본에 OIB 없음
Không có trong nguồn|Not provided in source|원본에 없음
Trong danh sách áp dụng|Within applicable list|적용 가능 목록에 포함
Còn thủ công / ngoài danh sách|Still manual / outside list|수작업 중 / 목록 외
Không áp dụng|Not applicable|적용 대상 아님
Còn thủ công|Still manual|수작업 중
Ngoài danh sách áp dụng|Outside applicable list|적용 가능 목록 외
Chưa khai báo loại máy|Machine type not specified|설비 유형 미입력
Có|Yes|예
Không|No|아니요
Không có công đoạn phù hợp.|No matching operations.|일치하는 공정이 없습니다.
Duy trì & chuẩn hóa|Sustain & standardize|유지 및 표준화
Thu hẹp khoảng cách|Close the gap|격차 축소
Chọn một thử nghiệm có kiểm soát|Select a controlled trial|관리된 조건의 시험 선정
Xác nhận lợi ích tại hiện trường|Validate benefits on the shop floor|현장 개선 효과 검증
Giao chủ trì ME/IE cùng sản xuất và QA; đo cycle time, nhân lực và chất lượng trước/sau. Chốt thời hạn sau khi xác minh hiện trạng.|Assign ME/IE with Production and QA; measure cycle time, staffing and quality before/after. Set a deadline after verifying current conditions.|ME/IE가 생산 및 QA와 함께 주관하고 전후 사이클 타임, 인원 및 품질을 측정합니다. 현황 확인 후 완료 일정을 확정합니다.
Phân tích riêng CS% và MAC theo nhóm sản phẩm. Kiểm chứng tác động thay đổi cơ cấu đơn hàng trước khi kết luận năng lực máy giảm.|Analyze CS% and MAC separately by product category. Verify the effect of order mix before concluding that machine capability has declined.|제품군별 CS%와 MAC를 별도로 분석합니다. 설비 능력 저하를 판단하기 전에 주문 구성 변화의 영향을 확인합니다.
Rà soát các chi tiết còn cắt thủ công, đặc biệt nhóm vật liệu có tỷ lệ áp dụng thấp; thử nghiệm theo khả năng cắt và tiêu chuẩn chất lượng.|Review components still cut manually, especially material groups with low implementation; trial against cutting capability and quality standards.|수작업 재단 부품, 특히 적용률이 낮은 소재군을 검토하고 재단 능력 및 품질 기준에 따라 시험합니다.
Phân loại công đoạn in thủ công, in ngoài và in nội bộ; xác nhận công đoạn có thể chuyển sang máy trước khi lập phương án đầu tư.|Classify manual, subcontracted and in-house printing; confirm which operations can move to machines before preparing an investment plan.|수작업, 외주 및 사내 인쇄를 분류하고 투자 계획 수립 전에 설비 전환이 가능한 공정을 확인합니다.
Rà soát các bước priming/cementing đủ điều kiện 2D roller hoặc 3D spray; kiểm chứng độ bám dính và lượng keo trong thử nghiệm.|Review priming/cementing steps eligible for 2D roller or 3D spray; verify bond strength and adhesive consumption in trials.|2D 롤러 또는 3D 분사 적용이 가능한 프라이밍/접착 공정을 검토하고 시험을 통해 접착력과 도포량을 확인합니다.
Chưa có dữ liệu để đề xuất.|No data available for recommendations.|권장 조치를 제시할 데이터가 없습니다.
Nguồn báo cáo:|Report source:|보고서 출처:
KPI và xu hướng lấy từ Executive Summary. Tháng dùng tỷ lệ lưu trong ô nguồn; tổng năm ưu tiên cột YTD hợp lệ. Quý/nửa năm dùng tỷ lệ tháng có trọng số theo khối lượng Executive Summary.|KPI and trends use Executive Summary. Monthly rates follow the source cells; annual totals use a valid YTD column when available. Quarter/half-year rates are weighted by Executive Summary volumes.|KPI와 추이는 Executive Summary를 사용합니다. 월별 비율은 원본 셀을 따르며 연간 합계는 유효한 YTD 열을 우선합니다. 분기/반기 비율은 Executive Summary 물량으로 가중 계산합니다.
Khoảng cách mục tiêu theo Executive Summary; gợi ý mã hàng phân tích từ Power BI Raw. Các tỷ lệ được trình bày riêng theo định nghĩa nguồn.|Target gaps use Executive Summary; model recommendations use Power BI Raw. Rates are presented separately according to their source definitions.|목표 격차는 Executive Summary, 모델별 제안은 Power BI Raw를 사용합니다. 비율은 원본 정의에 따라 각각 표시합니다.
KPI theo Executive Summary, nhóm được ghi trong nguồn: Lifestyle. Bảng mã hàng/cơ cấu công đoạn bên dưới dùng Power BI Raw để phân tích chi tiết.|KPI uses Executive Summary, source category: Lifestyle. The model/operation mix tables below use Power BI Raw for detail analysis.|KPI는 Executive Summary의 Lifestyle 제품군 기준입니다. 아래 모델/공정 구성표는 Power BI Raw 상세 분석입니다.
Mục tiêu từng nhóm lấy từ Executive Summary của file tương ứng; mục tiêu tổng có trọng số theo SI Output.|Category targets use the relevant Executive Summary; the overall target is weighted by SI Output.|제품군별 목표는 해당 파일의 Executive Summary를 사용하며 전체 목표는 SI 생산량으로 가중 계산합니다.
Tỷ lệ nhóm vật liệu lấy từ Executive Summary, dòng 7–12. Kỳ gộp dùng trọng số tổng lượt chi tiết; cả năm ưu tiên cột YTD.|Material-group rates use Executive Summary rows 7–12. Combined periods are weighted by total component volume; annual totals prioritize YTD.|소재군별 비율은 Executive Summary 7–12행을 사용합니다. 통합 기간은 총 부품 처리량으로 가중 계산하며 연간은 YTD를 우선합니다.
Tổng đủ điều kiện = SI Output × số công đoạn. Mỗi cặp có thể có nhiều công đoạn.|Eligible volume = SI Output × operation count. Each pair may require multiple operations.|적용 가능 물량 = SI 생산량 × 공정 수. 한 켤레에 여러 공정이 포함될 수 있습니다.
Khoảng trống = SI Output × (tổng số − số tự động).|Gap = SI Output × (total count − automated count).|미자동화 물량 = SI 생산량 × (총 수량 − 자동화 수량).
Đây là khối lượng công đoạn thủ công, chưa phản ánh trực tiếp tác động MAC lên CSEI.|This is manual operation volume and does not directly reflect the effect of MAC on CSEI.|이는 수작업 공정 물량이며 MAC가 CSEI에 미치는 영향을 직접 나타내지는 않습니다.
Cần đánh giá OIB/PFC, chất lượng và năng lực thiết bị trước khi chuyển đổi.|Assess OIB/PFC, quality and equipment capability before conversion.|전환 전에 OIB/PFC, 품질 및 설비 능력을 평가해야 합니다.
Không có tháng cho từng chi tiết; hiển thị bản Detail của file, không cộng lặp theo kỳ tháng/quý/năm.|Components have no month field; this shows the file's Detail snapshot without adding it repeatedly across months/quarters/years.|부품별 월 정보가 없어 파일의 Detail 현황을 표시하며 월/분기/연도별로 중복 합산하지 않습니다.
Không có tháng cho từng công đoạn; hiển thị bản Detail của file, không cộng lặp theo kỳ tháng/quý/năm.|Operations have no month field; this shows the file's Detail snapshot without adding it repeatedly across months/quarters/years.|공정별 월 정보가 없어 파일의 Detail 현황을 표시하며 월/분기/연도별로 중복 합산하지 않습니다.
Cơ sở đối chiếu:|Comparison basis:|대조 기준:
Mỗi dòng là một chi tiết trong sheet Detail. “Khác OIB” phản ánh tên máy khác nhau giữa hai cột; ô trống hiển thị “Chưa khai báo”. Không suy đoán máy từ loại vật liệu hoặc tỷ lệ KPI.|Each row is one component from Detail. “OIB deviation” means the two machine-name columns differ; blank cells show “Not specified”. Machines are not inferred from materials or KPI rates.|각 행은 Detail 시트의 부품 1개입니다. ‘OIB 불일치’는 두 설비명 열이 다름을 의미하며 빈 셀은 ‘미입력’으로 표시합니다. 소재나 KPI 비율로 설비를 추정하지 않습니다.
Đọc trực tiếp các cột được ghi trên sheet. Ô thiếu giữ “Chưa khai báo”; không suy đoán loại máy.|Read directly from the sheet columns. Missing cells remain “Not specified”; machine types are not inferred.|시트의 해당 열을 직접 읽습니다. 누락 셀은 ‘미입력’으로 유지하며 설비 유형을 추정하지 않습니다.
Trạng thái khớp OIB chỉ so sánh Manual/CS, không xác nhận loại máy OIB cụ thể.|OIB matching compares Manual/CS only; it does not confirm a specific OIB machine type.|OIB 일치는 수작업/CS만 비교하며 구체적인 OIB 설비 유형을 확인하지 않습니다.
Nguồn chưa có OIB nên không kết luận khớp hoặc khác OIB.|The source has no OIB, so no match/deviation conclusion is drawn.|원본에 OIB가 없어 일치 또는 불일치를 판단하지 않습니다.
Đối chiếu theo điều kiện Applicable và dữ liệu thực tế; không coi danh sách máy có thể áp dụng là một máy OIB đã được chỉ định.|Compare applicability conditions with actual data; the applicable-machine list is not a designated OIB machine.|적용 가능 조건과 실제 데이터를 대조하며 적용 가능 설비 목록을 지정 OIB 설비로 간주하지 않습니다.
OIB/PFC D:E (Manual/CS), thực tế F:G; loại máy thực tế H, MAC I. Nguồn không ghi loại máy OIB cụ thể.|OIB/PFC D:E (Manual/CS), actual F:G; actual machine H, MAC I. No specific OIB machine type in source.|OIB/PFC D:E(수작업/CS), 실제 F:G, 실제 설비 H, MAC I. 원본에 구체적인 OIB 설비 유형이 없습니다.
Nguồn có nơi in C:D, Manual/Auto E:F và máy/công nghệ G; không có cột OIB/PFC riêng nên chưa thể kết luận khớp hoặc khác OIB.|Source: printing location C:D, Manual/Auto E:F, machine/technology G. No separate OIB/PFC column, so OIB matching cannot be assessed.|원본: 인쇄 장소 C:D, 수작업/자동 E:F, 설비/기술 G. 별도 OIB/PFC 열이 없어 OIB 일치 여부를 판단할 수 없습니다.
Applicable D và danh sách máy có thể áp dụng E; thực tế F:G, loại máy H. Applicable là điều kiện áp dụng, không phải máy OIB đã chỉ định.|Applicable D and applicable-machine list E; actual F:G, machine H. Applicability is a condition, not a designated OIB machine.|적용 가능 여부 D 및 적용 가능 설비 목록 E, 실제 F:G, 설비 유형 H. 적용 가능 여부는 조건이며 지정 OIB 설비가 아닙니다.
Nguồn dữ liệu & đối chiếu|Data sources & reconciliation|데이터 출처 및 대조
Đóng|Close|닫기
Đóng cập nhật Excel|Close Excel upload|Excel 업로드 닫기
Cập nhật 4 file Excel|Update 4 Excel files|Excel 파일 4개 업데이트
Chọn file mới rồi nhấn Refresh để cập nhật toàn bộ Dashboard.|Choose new files, then press Refresh to update the dashboard.|새 파일을 선택한 후 새로고침을 눌러 전체 대시보드를 업데이트하세요.
Chọn 4 file Excel .xlsx|Choose 4 Excel .xlsx files|Excel .xlsx 파일 4개 선택
Có thể chọn cùng lúc hoặc chọn thêm các file còn thiếu · tối đa 32 MB/file|Select together or add missing files · maximum 32 MB/file|동시에 선택하거나 누락 파일을 추가하세요 · 파일당 최대 32 MB
Chưa chọn file|No file selected|선택된 파일 없음
Sheet Power BI Raw + Executive Summary|Power BI Raw + Executive Summary sheets|Power BI Raw + Executive Summary 시트
Chọn đủ 4 hạng mục rồi nhấn Refresh để cập nhật.|Select all 4 areas, then press Refresh to update.|4개 영역 파일을 모두 선택한 후 새로고침을 누르세요.
Xóa lựa chọn|Clear selection|선택 지우기
Refresh · Cập nhật Dashboard|Refresh · Update dashboard|새로고침 · 대시보드 업데이트
Đang Refresh…|Refreshing…|새로고침 중…
Đang đọc và kiểm tra Excel…|Reading and checking Excel…|Excel 읽기 및 검증 중…
Đang lưu dữ liệu và cập nhật dashboard…|Saving data and updating dashboard…|데이터 저장 및 대시보드 업데이트 중…
Đã Refresh dữ liệu đang lưu trên dashboard.|Saved dashboard data refreshed.|저장된 대시보드 데이터를 새로고침했습니다.
File cùng tháng sẽ thay thế dữ liệu tháng đó; lịch sử các tháng khác được giữ lại. 4 file phải thuộc SA1, cùng năm và cùng tập tháng. KPI đọc từ Executive Summary; bảng mã hàng đọc từ Power BI Raw. Dữ liệu được lưu trên dashboard và tự tải lại ở lần mở sau.|Files replace their matching months and retain other history. All 4 files must be SA1, the same year and the same months. KPI uses Executive Summary; model tables use Power BI Raw. Data is saved and loaded on the next visit.|동일 월 파일은 해당 월 데이터를 대체하고 다른 이력은 유지합니다. 4개 파일은 SA1, 동일 연도 및 동일 월 범위여야 합니다. KPI는 Executive Summary, 모델 표는 Power BI Raw를 사용합니다. 데이터는 저장되어 다음 접속 시 불러옵니다.
Chưa tải được dữ liệu|Data could not be loaded|데이터를 불러올 수 없음
Vui lòng tải lại trang để kết nối lại với báo cáo. Dữ liệu đã lưu được giữ nguyên.|Reload the page to reconnect to the report. Saved data is retained.|보고서에 다시 연결하려면 페이지를 새로고침하세요. 저장된 데이터는 유지됩니다.
Manufacturing Efficiency|Manufacturing Efficiency|제조 효율
MONTHLY PERFORMANCE|MONTHLY PERFORMANCE|월별 실적
Vietnam Factory|Vietnam Factory|베트남 공장
Customer · New Balance|Customer · New Balance|고객사 · New Balance
SI Output|SI Output|SI 생산량
Computer Stitching %|Computer Stitching %|컴퓨터 봉제 비율
Machine Automation Coefficient|Machine Automation Coefficient|설비 자동화 계수
Model|Model|모델
Manual|Manual|수작업
Auto|Auto|자동
Inhouse|In-house|사내
Sub-con|Subcontracted|외주
Lasting Materials|Lasting Materials|라스팅 소재
Leather|Leather|가죽
Synthetics|Synthetics|합성 소재
Textiles|Textiles|직물
Foam|Foam|폼
Other|Other|기타
Screen Printing|Screen Printing|스크린 인쇄
Digital Printing|Digital Printing|디지털 인쇄
Strobel Printing|Strobel Printing|스트로벨 인쇄
Stitch Line Marking|Stitch Line Marking|봉제선 마킹
Stockfit UV date|Stockfit UV date|스톡핏 UV 처리
Rubber Priming|Rubber Priming|고무 프라이밍
Rubber Cementing|Rubber Cementing|고무 접착제 도포
MD Top UV Priming|MD Top UV Priming|미드솔 상부 UV 프라이밍
SF Priming|SF Priming|스톡핏 프라이밍
SF Cementing|SF Cementing|스톡핏 접착제 도포
công đoạn|operations|공정
chi tiết|components|부품
model|models|모델
thủ công|manual|수작업
khác OIB|OIB deviations|OIB 불일치
chưa khai báo máy|machines not specified|설비 미입력
khớp OIB|OIB matches|OIB 일치
thiếu dữ liệu|missing data|데이터 누락
nguồn chưa có OIB|no OIB in source|원본에 OIB 없음
trong danh sách áp dụng|within applicable list|적용 가능 목록에 포함
còn thủ công / ngoài danh sách|still manual / outside list|수작업 중 / 목록 외
đpt|pp|%p
cặp|pairs|켤레
`;
const dictionary=new Map(entries.trim().split('\n').map(line=>{const [vi,en,ko]=line.split('|');return [vi,[en,ko]]}));
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const phraseRE=new RegExp([...dictionary.keys()].sort((a,b)=>b.length-a.length).map(escape).join('|'),'gu');
const patterns=[
 [/^Đã nhận (\d+)\/4 hạng mục\. Chọn thêm file còn thiếu\.$/,(_,n)=>[`Received ${n}/4 areas. Select the missing files.`,`${n}/4개 영역 수신. 누락 파일을 선택하세요.`]],
 [/^Đã kiểm tra đủ 4 file · (.+)\. Nhấn Refresh để lưu và cập nhật cả 5 trang\.$/,(_,ps)=>[`4 files validated · ${ps}. Press Refresh to save and update all 5 pages.`,`파일 4개 검증 완료 · ${ps}. 새로고침을 눌러 저장하고 5개 페이지를 업데이트하세요.`]],
 [/^Cập nhật thành công: (.+)\. Đã lưu dữ liệu, tính lại KPI, biểu đồ và lũy kế của cả 5 trang\.$/,(_,ps)=>[`Updated successfully: ${ps}. Data saved; KPI, charts and cumulative totals recalculated across all 5 pages.`,`업데이트 완료: ${ps}. 데이터 저장 및 5개 페이지 KPI, 차트, 누계 재계산 완료.`]],
 [/^Đã cập nhật và lưu dữ liệu: (.+)\.$/,(_,ps)=>[`Data updated and saved: ${ps}.`,`데이터 업데이트 및 저장 완료: ${ps}.`]],
 [/^Tháng (\d{1,2})\s*\/\s*(\d{4})$/,(_,m,y)=>[`Month ${m} / ${y}`,`${y}년 ${+m}월`]],
 [/^Tổng năm (\d{4})(.*)$/,(_,y,tail)=>[`Annual total ${y}${tail}`,`${y}년 연간 합계${tail}`]],
 [/^Lũy kế năm (\d{4})$/,(_,y)=>[`Year to date ${y}`,`${y}년 누계`]],
 [/^Quý ([IV]+)\/(\d{4}) \((.*)\)$/,(_,q,y,r)=>[`Q${{I:1,II:2,III:3,IV:4}[q]} / ${y} (${r})`,`${y}년 ${{I:1,II:2,III:3,IV:4}[q]}분기 (${r})`]],
 [/^6 tháng (đầu|cuối) năm (\d{4}) \((.*)\)$/,(_,h,y,r)=>[`${h==='đầu'?'First':'Second'} half ${y} (${r})`,`${y}년 ${h==='đầu'?'상반기':'하반기'} (${r})`]],
 [/^(\d+) mã hàng trong kỳ$/,(_,n)=>[`${n} models in period`,`${n}개 모델 · 선택 기간`]],
 [/^Xu hướng (.+)$/,(_,k)=>[`${k} trend`,`${k} 추이`]],
 [/^Bấm model để xem chi tiết; bấm số đếm để xem từng nhóm · nguồn Detail năm (\d{4})$/,(_,y)=>[`Select a model for details or a count for a specific group · Detail ${y}`,`모델을 누르면 상세, 수량을 누르면 해당 그룹 표시 · ${y}년 Detail`]],
 [/^Xem chi tiết model (.+)$/,(_,m)=>[`View details for model ${m}`,`${m} 모델 상세 보기`]],
 [/^Bấm “Xóa lựa chọn” và chọn lại bộ file đúng\.$/,()=>['Press “Clear selection” and choose the correct files again.','‘선택 지우기’를 누르고 올바른 파일을 다시 선택하세요.']],
 [/^Bắt đầu rà soát (.+), với ([\d,]+) lượt chưa tự động hóa trong kỳ\.$/,(_,m,n)=>[`Start with ${m}: ${n} non-automated operations in this period.`,`${m}부터 검토: 선택 기간 미자동화 처리량 ${n}회.`]],
 [/^(.+?) ([\d.]+%), mục tiêu ([\d.]+%)\. Khoảng cách (.+)\.$/,(_,k,a,t,g)=>[`${k} ${a}; target ${t}. Gap ${g}.`,`${k} ${a}, 목표 ${t}. 격차 ${g}.`]],
 [/^Rà soát (.+) — ([\d,]+) lượt (chi tiết|công đoạn) chưa tự động hóa\.$/,(_,m,n,k)=>[`Review ${m} — ${n} non-automated ${k==='chi tiết'?'components':'operations'}.`,`${m} 검토 — 미자동화 ${k==='chi tiết'?'부품':'공정'} 처리량 ${n}회.`]],
 [/^Tách tác động cơ cấu Lifestyle\/Running và MAC trước khi chọn công đoạn thử nghiệm\. (.*)$/,(_,tail)=>[`Separate the effects of Lifestyle/Running mix and MAC before selecting a trial. ${tail}`,`시험 공정 선정 전에 Lifestyle/Running 구성과 MAC의 영향을 구분하세요. ${tail}`]],
 [/^Rà soát (.+), một mã có khoảng trống lớn theo sản lượng\.$/,(_,m)=>[`Review ${m}, a model with a large output-weighted gap.`,`${m} 검토: 생산량 기준 자동화 격차가 큰 모델.`]],
 [/^T0?([1-9]|1[0-2])$/,(_,m)=>[`M${String(m).padStart(2,'0')}`,`${+m}월`]],
];
export function translate(text,lang='vi'){
 if(lang==='vi'||!['en','ko'].includes(lang)||!text?.trim())return text;
 const leading=text.match(/^\s*/)[0],trailing=text.match(/\s*$/)[0];let s=text.trim().replace(/\s+/g,' '),i=lang==='en'?0:1;
 const files=[];s=s.replace(/\b\d{4}Y SA1 [^;\n]*?\.xlsx/g,v=>{files.push(v);return `\uE000${files.length-1}\uE001`});
 const exact=dictionary.get(s);if(exact)return leading+exact[i]+trailing;
 for(const [re,fn]of patterns){const m=s.match(re);if(m){s=fn(...m)[i];break}}
 s=s.replace(/Quý ([IV]+)\/(\d{4}) \((.*?)\)/g,(_,q,y,r)=>lang==='en'?`Q${{I:1,II:2,III:3,IV:4}[q]} / ${y} (${r})`:`${y}년 ${{I:1,II:2,III:3,IV:4}[q]}분기 (${r})`)
 .replace(/6 tháng (đầu|cuối) năm (\d{4}) \((.*?)\)/g,(_,h,y,r)=>lang==='en'?`${h==='đầu'?'First':'Second'} half ${y} (${r})`:`${y}년 ${h==='đầu'?'상반기':'하반기'} (${r})`)
 .replace(/Tổng năm (\d{4})/g,(_,y)=>lang==='en'?`Annual total ${y}`:`${y}년 연간 합계`)
 .replace(/Lũy kế năm (\d{4})/g,(_,y)=>lang==='en'?`Year to date ${y}`:`${y}년 누계`)
 .replace(/([\d,]+) hàng ·/g,(_,n)=>lang==='en'?`${n} rows ·`:`${n}행 ·`)
 .replace(/Bắt đầu rà soát (.+?), với ([\d,]+) lượt chưa tự động hóa trong kỳ\./g,(_,m,n)=>lang==='en'?`Start with ${m}: ${n} non-automated operations in this period.`:`${m}부터 검토: 선택 기간 미자동화 처리량 ${n}회.`)
 .replace(/Rà soát (.+?) — ([\d,]+) lượt (chi tiết|công đoạn) chưa tự động hóa\./g,(_,m,n,k)=>lang==='en'?`Review ${m} — ${n} non-automated ${k==='chi tiết'?'components':'operations'}.`:`${m} 검토 — 미자동화 ${k==='chi tiết'?'부품':'공정'} 처리량 ${n}회.`)
 .replace(/Rà soát (.+?), một mã có khoảng trống lớn theo sản lượng\./g,(_,m)=>lang==='en'?`Review ${m}, a model with a large output-weighted gap.`:`${m} 검토: 생산량 기준 자동화 격차가 큰 모델.`)
 .replace(/Power BI Raw · 6 mã có nhiều lượt (chi tiết|công đoạn) chưa tự động hóa nhất/g,(_,k)=>lang==='en'?`Power BI Raw · Top 6 models by non-automated ${k==='chi tiết'?'component':'operation'} volume`:`Power BI Raw · 미자동화 ${k==='chi tiết'?'부품':'공정'} 물량 상위 6개 모델`)
 .replace(/KPI hiển thị trực tiếp theo Executive Summary của SA1, năm (\d{4})\./g,(_,y)=>lang==='en'?`Displayed KPI follows SA1 Executive Summary for ${y}.`:`표시 KPI는 ${y}년 SA1 Executive Summary 기준입니다.`)
 .replace(/(\d+)–(\d+) \/ ([\d,]+) (chi tiết|công đoạn) · Trang (\d+)\/(\d+)/g,(_,a,b,n,k,p,q)=>lang==='en'?`${a}–${b} / ${n} ${k==='chi tiết'?'components':'operations'} · Page ${p}/${q}`:`${a}–${b} / ${n}개 ${k==='chi tiết'?'부품':'공정'} · ${p}/${q} 페이지`)
 .replace(/có dữ liệu (\d+)\/(\d+) tháng trong kỳ; chưa có (.*?)\. Tổng và tỷ lệ chỉ tính trên dữ liệu hiện có\./g,(_,a,b,m)=>lang==='en'?`Data covers ${a}/${b} months; missing ${m}. Totals and rates use available data only.`:`기간 내 ${a}/${b}개월 데이터 보유, 누락: ${m}. 합계 및 비율은 보유 데이터만 반영합니다.`)
 .replace(/Phạm vi tổng hợp:/g,lang==='en'?'Data coverage:':'집계 범위:');
 s=s.replace(phraseRE,v=>dictionary.get(v)[i]);
 s=s.replace(/Tháng (\d{1,2})\s*\/\s*(\d{4})/g,(_,m,y)=>lang==='en'?`Month ${m} / ${y}`:`${y}년 ${+m}월`)
 .replace(/T(\d{1,2})\/(\d{4})/g,(_,m,y)=>lang==='en'?`M${String(m).padStart(2,'0')}/${y}`:`${y}년 ${+m}월`)
 .replace(/\bT(\d{1,2})(?!\d)/g,(_,m)=>lang==='en'?`M${m}`:`${+m}월`)
 .replace(/Trang (\d+)\/(\d+)/g,(_,a,b)=>lang==='en'?`Page ${a}/${b}`:`${a}/${b} 페이지`);
 if(lang==='ko')s=s.replace(/ actual\b/g,' 실적').replace(/ target\b/g,' 목표');
 return leading+s.replace(/\uE000(\d+)\uE001/g,(_,n)=>files[+n])+trailing;
}
export function setupPresentation(){
 let language='vi';try{const saved=localStorage.getItem('nb-report-language');if(['vi','en','ko'].includes(saved))language=saved}catch{}
 let theme='light';try{if(localStorage.getItem('nb-report-theme')==='dark')theme='dark'}catch{}
 const notes=new Map(),original=new WeakMap(),last=new WeakMap(),attributeOriginal=new WeakMap(),attributeLast=new WeakMap();
 const page=()=>['overview','cut','stitch','print','adhesive'].includes(location.hash.slice(1))?location.hash.slice(1):'overview';
 const selector=document.querySelector('#reportLanguage'),button=document.querySelector('#notesToggle');
 function localize(){
  const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode())){if(node.parentElement?.closest('script,style,[data-no-translate]'))continue;const current=node.nodeValue;if(!original.has(node)||current!==last.get(node))original.set(node,current);const result=translate(original.get(node),language);if(result!==current)node.nodeValue=result;last.set(node,result)}
  for(const el of document.querySelectorAll('[aria-label],[placeholder],[title],optgroup[label]')){let source=attributeOriginal.get(el)||{},prev=attributeLast.get(el)||{};for(const attr of ['aria-label','placeholder','label','title']){if(!el.hasAttribute(attr))continue;const current=el.getAttribute(attr);if(!(attr in source)||current!==prev[attr])source[attr]=current;const value=translate(source[attr],language);if(current!==value)el.setAttribute(attr,value);prev[attr]=value}attributeOriginal.set(el,source);attributeLast.set(el,prev)}
  document.documentElement.lang=language;selector.value=language;for(const el of document.querySelectorAll('[data-report-language]'))el.setAttribute('aria-pressed',String(el.dataset.reportLanguage===language));
 }
 function sync(){const shown=notes.get(page())===true;document.body.classList.toggle('notes-hidden',!shown);button.setAttribute('aria-label',shown?'Ẩn chú thích':'Hiện chú thích');button.setAttribute('title',shown?'Ẩn chú thích':'Hiện chú thích');button.setAttribute('aria-expanded',String(shown));button.setAttribute('aria-pressed',String(shown));localize()}
 function applyTheme(){document.documentElement.dataset.theme=theme;document.querySelector('#themeLabel').textContent=theme==='dark'?'Dark':'Light';document.querySelector('#themeToggle').setAttribute('aria-pressed',String(theme==='dark'));document.querySelector('.theme-sun').toggleAttribute('hidden',theme==='dark');document.querySelector('.theme-moon').toggleAttribute('hidden',theme!=='dark');for(const el of document.querySelectorAll('[data-theme-choice]'))el.setAttribute('aria-pressed',String(el.dataset.themeChoice===theme));}
 for(const el of document.querySelectorAll('[data-theme-choice]'))el.onclick=()=>{theme=el.dataset.themeChoice;try{localStorage.setItem('nb-report-theme',theme)}catch{}applyTheme()};applyTheme();
 const chooseLanguage=value=>{language=value;try{localStorage.setItem('nb-report-language',language)}catch{}sync()};selector.onchange=()=>chooseLanguage(selector.value);for(const el of document.querySelectorAll('[data-report-language]'))el.onclick=()=>chooseLanguage(el.dataset.reportLanguage);document.querySelector('#themeToggle').onclick=()=>{theme=theme==='dark'?'light':'dark';try{localStorage.setItem('nb-report-theme',theme)}catch{}applyTheme()};
 button.onclick=()=>{notes.set(page(),!notes.get(page()));sync()};
 new MutationObserver(()=>localize()).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','label','title']});
 window.addEventListener('hashchange',sync);sync();
 return{translate:s=>translate(String(s),language),sync};
}
