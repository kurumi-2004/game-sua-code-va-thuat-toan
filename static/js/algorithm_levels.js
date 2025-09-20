// Danh sách các bài toán thuật toán
const algorithmLevels = [
    {
        id: 1,
        title: "Simple Chess",
        description: "Cho một bàn cờ kích thước N×N, với một số quân đã đặt sẵn, xác định xem có di chuyển một quân vua từ ô này sang ô kia không (ví dụ: tránh các ô bị tấn công)",
        difficulty: "Trung bình",
        category: "BFS / Graph",
        initial_code: `def can_king_move(board, start, end):
    # board: ma trận N×N, 0 là ô trống, 1 là ô bị tấn công
    # start: tuple (x, y) vị trí bắt đầu
    # end: tuple (x, y) vị trí kết thúc
    # Trả về True nếu vua có thể di chuyển từ start đến end, ngược lại False
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng BFS để tìm đường đi từ start đến end, chỉ đi qua các ô không bị tấn công (giá trị 0)"
    },
    {
        id: 2,
        title: "The Sound of a Cat",
        description: "Cho một chuỗi ký tự, kiểm tra xem nó có khớp mẫu \"meow\", \"purr\" theo quy tắc: bắt đầu bằng 'm', sau đó ít nhất một 'e', rồi có 'o', rồi ít nhất một 'w', hoặc bắt đầu bằng \"pu\" rồi ít nhất hai 'r'.",
        difficulty: "Dễ",
        category: "Xử lý chuỗi",
        initial_code: `def is_cat_sound(sound):
    # sound: chuỗi ký tự cần kiểm tra
    # Trả về True nếu sound khớp với mẫu "meow" hoặc "purr", ngược lại False
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng biểu thức chính quy (regex) hoặc xử lý chuỗi theo trạng thái để kiểm tra mẫu"
    },
    {
        id: 3,
        title: "A Great Invention",
        description: "Cho N đồ vật với các đặc tính, tìm cách chọn một tập con tối đa sao cho các đồ vật không xung đột theo điều kiện nào đó.",
        difficulty: "Trung bình",
        category: "Greedy",
        initial_code: `def max_non_conflicting_items(items):
    # items: danh sách các đồ vật, mỗi đồ vật là tuple (start_time, end_time)
    # Trả về số lượng đồ vật tối đa có thể chọn mà không xung đột
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sắp xếp các đồ vật theo thời điểm kết thúc và chọn các đồ vật không xung đột"
    },
    {
        id: 4,
        title: "Wizarding World",
        description: "Có các \"phép thuật\" chuyển từ trạng thái này sang trạng thái kia; tìm số bước tối thiểu để từ trạng thái bắt đầu tới trạng thái đích.",
        difficulty: "Khó",
        category: "BFS",
        initial_code: `def min_spells(start, target, spells):
    # start: trạng thái bắt đầu (số nguyên)
    # target: trạng thái đích (số nguyên)
    # spells: danh sách các phép thuật, mỗi phép là một hàm f(x) -> y
    # Trả về số phép thuật tối thiểu cần sử dụng, hoặc -1 nếu không thể
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng BFS để tìm đường đi ngắn nhất từ start đến target, mỗi bước áp dụng một phép thuật"
    },
    {
        id: 5,
        title: "A Very Hard Problem",
        description: "Một bài toán với dữ liệu lớn cần tối ưu hoá: ví dụ đếm số cặp (i,j) thỏa mãn điều kiện f(ai, aj) hợp lệ.",
        difficulty: "Rất khó",
        category: "Cấu trúc dữ liệu",
        initial_code: `def count_valid_pairs(arr, k):
    # arr: mảng các số nguyên
    # k: giá trị ngưỡng
    # Trả về số cặp (i,j) sao cho i < j và arr[i] + arr[j] <= k
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng cấu trúc dữ liệu như Fenwick Tree hoặc kỹ thuật two pointers để tối ưu"
    },
    {
        id: 6,
        title: "Massive Mission",
        description: "Cho một đồ thị lớn, tìm đường đi/trạm trung chuyển tốt nhất với nhiều ràng buộc (ví dụ hạn chế số bước, trọng số).",
        difficulty: "Rất khó",
        category: "Dijkstra",
        initial_code: `def find_best_path(graph, start, end, max_stops):
    # graph: đồ thị biểu diễn dưới dạng dictionary {node: [(neighbor, weight)]}
    # start: đỉnh bắt đầu
    # end: đỉnh kết thúc
    # max_stops: số trạm trung gian tối đa được phép
    # Trả về chi phí nhỏ nhất để đi từ start đến end với không quá max_stops trạm
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng thuật toán Dijkstra với trạng thái mở rộng (node, số trạm đã đi qua)"
    },
    {
        id: 7,
        title: "Database",
        description: "Thiết kế truy vấn để trả lời nhanh các yêu cầu: ví dụ số bản ghi có trường \"x\" trong miền [L, R], hoặc cập nhật.",
        difficulty: "Khó",
        category: "Segment Tree",
        initial_code: `class RangeDatabase:
    def __init__(self, n):
        # Khởi tạo cấu trúc dữ liệu cho n phần tử
        pass
        
    def update(self, index, value):
        # Cập nhật giá trị tại vị trí index thành value
        pass
        
    def query(self, left, right):
        # Trả về tổng các giá trị trong đoạn [left, right]
        pass`,
        hint: "Sử dụng Segment Tree hoặc Binary Indexed Tree (Fenwick Tree) để hỗ trợ các truy vấn hiệu quả"
    },
    {
        id: 8,
        title: "Mr. Courage",
        description: "Có một ma trận hoặc lưới, với các ô có thể nguy hiểm, cần tính đường đi an toàn tối đa / đường đi ít nguy hiểm nhất.",
        difficulty: "Trung bình",
        category: "Dijkstra",
        initial_code: `def safest_path(grid):
    # grid: ma trận, mỗi ô là mức độ nguy hiểm (0-100)
    # Trả về tổng mức độ nguy hiểm nhỏ nhất của đường đi từ (0,0) đến (n-1,m-1)
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng thuật toán Dijkstra để tìm đường đi với tổng mức độ nguy hiểm nhỏ nhất"
    },
    {
        id: 9,
        title: "Cows",
        description: "Cho N con bò với các vị trí / độ cao / tốc độ, cần sắp xếp / tìm số cặp gặp nhau / va chạm.",
        difficulty: "Trung bình",
        category: "Sweep Line",
        initial_code: `def count_cow_meetings(positions, speeds):
    # positions: vị trí ban đầu của các con bò
    # speeds: tốc độ di chuyển của các con bò (dương là đi phải, âm là đi trái)
    # Trả về số cặp bò sẽ gặp nhau
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Xét từng cặp bò, kiểm tra xem chúng có gặp nhau không dựa trên vị trí và tốc độ"
    },
    {
        id: 10,
        title: "Consecutive Floods",
        description: "Dữ liệu thể hiện sự kiện \"lũ lụt\" dâng lên theo các ngày; cần tính từng khoảng thời gian bị chìm / không chìm, hoặc tìm khoảng dài nhất.",
        difficulty: "Trung bình",
        category: "Prefix Sum",
        initial_code: `def longest_dry_period(flood_levels, threshold):
    # flood_levels: mảng các mức nước theo ngày
    # threshold: ngưỡng nước gây ngập lụt
    # Trả về độ dài của khoảng thời gian khô ráo dài nhất
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng kỹ thuật sliding window hoặc two pointers để tìm khoảng dài nhất thỏa mãn điều kiện"
    },
    {
        id: 11,
        title: "Quick Sort",
        description: "Mô phỏng hoặc phân tích thuật toán Quick Sort: đếm số lần so sánh, hoặc sắp xếp một mảng cho trước, hoặc tìm k phần tử lớn thứ k.",
        difficulty: "Trung bình",
        category: "Sorting",
        initial_code: `def quick_sort(arr):
    # arr: mảng cần sắp xếp
    # Trả về mảng đã sắp xếp và số lần so sánh
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Triển khai thuật toán Quick Sort với pivot là phần tử ở giữa hoặc ngẫu nhiên để tránh trường hợp xấu nhất"
    },
    {
        id: 12,
        title: "Stranger from Multiverse",
        description: "Hoán vị / tổ hợp / thay đổi trạng thái trong nhiều vũ trụ / bản sao; ví dụ tính số cách hoặc lựa chọn sao cho thỏa mãn điều kiện chung.",
        difficulty: "Khó",
        category: "DP",
        initial_code: `def count_valid_permutations(n, k):
    # n: độ dài của hoán vị
    # k: số lần xuất hiện tối đa của mẫu 123
    # Trả về số hoán vị độ dài n có không quá k lần xuất hiện mẫu 123
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng quy hoạch động với trạng thái là (độ dài hiện tại, số mẫu 123 đã xuất hiện)"
    },
    {
        id: 13,
        title: "Binary Strings with Constraints",
        description: "Cho chuỗi nhị phân độ dài N, không cho phép có quá k bit 1 liên tiếp, hoặc có các bit 0/1 phải theo quy tắc nào đó. Tính số chuỗi khả thi.",
        difficulty: "Trung bình",
        category: "DP",
        initial_code: `def count_binary_strings(n, k):
    # n: độ dài chuỗi
    # k: số bit 1 liên tiếp tối đa
    # Trả về số chuỗi nhị phân độ dài n không có quá k bit 1 liên tiếp
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng quy hoạch động với trạng thái (vị trí hiện tại, số bit 1 liên tiếp)"
    },
    {
        id: 14,
        title: "Tree Queries",
        description: "Cho cây với N đỉnh, có Q truy vấn: mỗi truy vấn hỏi khoảng cách giữa hai đỉnh, hoặc số đỉnh trên đường đi có đặc tính nào đó.",
        difficulty: "Khó",
        category: "LCA",
        initial_code: `class TreeQuery:
    def __init__(self, n, edges):
        # n: số đỉnh
        # edges: danh sách cạnh [(u, v), ...]
        # Khởi tạo cấu trúc dữ liệu
        pass
        
    def distance(self, u, v):
        # Trả về khoảng cách giữa đỉnh u và v
        pass
        
    def lca(self, u, v):
        # Trả về tổ tiên chung gần nhất của u và v
        pass`,
        hint: "Sử dụng thuật toán LCA (Lowest Common Ancestor) và tiền xử lý cây để trả lời truy vấn nhanh"
    },
    {
        id: 15,
        title: "Grid Shortest Path with Obstacles Removal",
        description: "Cho ma trận với các ô chướng ngại, được phép phá hoặc vượt qua một số chướng ngại tối đa K, tìm đường đi ngắn nhất.",
        difficulty: "Khó",
        category: "BFS",
        initial_code: `def shortest_path_with_removal(grid, k):
    # grid: ma trận 0-1, 0 là đường đi, 1 là chướng ngại
    # k: số chướng ngại tối đa được phép phá
    # Trả về độ dài đường đi ngắn nhất từ (0,0) đến (n-1,m-1)
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng BFS với trạng thái mở rộng (x, y, số chướng ngại đã phá)"
    },
    {
        id: 16,
        title: "Subset Sum / Partition",
        description: "Cho một tập các số, tìm xem có thể chia thành hai phần có tổng bằng nhau, hoặc có tập con có tổng bằng S.",
        difficulty: "Trung bình",
        category: "DP",
        initial_code: `def can_partition(nums):
    # nums: mảng các số nguyên dương
    # Trả về True nếu có thể chia thành hai phần có tổng bằng nhau, ngược lại False
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Kiểm tra xem có thể tạo tập con có tổng bằng sum(nums)/2 không bằng quy hoạch động"
    },
    {
        id: 17,
        title: "Maximum Flow / Min-Cut",
        description: "Trong mạng trọng số, tìm lưu lượng lớn nhất từ nguồn đến đích, hoặc tính min-cut, sau đó sử dụng vào ứng dụng (ví dụ phân vùng đồ thị).",
        difficulty: "Rất khó",
        category: "Flow Network",
        initial_code: `def max_flow(graph, source, sink):
    # graph: đồ thị biểu diễn dưới dạng ma trận kề, graph[u][v] là dung lượng từ u đến v
    # source: đỉnh nguồn
    # sink: đỉnh đích
    # Trả về lưu lượng lớn nhất từ source đến sink
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng thuật toán Ford-Fulkerson hoặc Edmonds-Karp để tính lưu lượng cực đại"
    },
    {
        id: 18,
        title: "String Matching / Pattern Counting",
        description: "Cho một chuỗi lớn và nhiều mẫu nhỏ, đếm số lần các mẫu xuất hiện, hoặc tìm xuất hiện mẫu dài nhất chia nhỏ.",
        difficulty: "Khó",
        category: "String Matching",
        initial_code: `def count_pattern_occurrences(text, pattern):
    # text: chuỗi văn bản
    # pattern: chuỗi mẫu cần tìm
    # Trả về số lần pattern xuất hiện trong text
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng thuật toán KMP (Knuth-Morris-Pratt) để tìm kiếm mẫu hiệu quả"
    },
    {
        id: 19,
        title: "Dynamic Programming on Intervals",
        description: "Bài toán trên dãy / chuỗi / mảng: chọn các khoảng, chọn cắt sao cho tối ưu (ví dụ: matrix chain multiplication, hoặc merge stones).",
        difficulty: "Khó",
        category: "DP",
        initial_code: `def matrix_chain_multiplication(dimensions):
    # dimensions: mảng kích thước các ma trận, ví dụ [10, 30, 5, 60]
    # biểu thị các ma trận kích thước 10x30, 30x5, 5x60
    # Trả về số phép nhân tối thiểu cần thực hiện
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng quy hoạch động với trạng thái (i, j) là chi phí nhỏ nhất để nhân các ma trận từ i đến j"
    },
    {
        id: 20,
        title: "Expected Value / Probability",
        description: "Cho một trò chơi / biến cố ngẫu nhiên, tính kì vọng số bước / số lần xảy ra một sự kiện nào đó.",
        difficulty: "Rất khó",
        category: "Probability",
        initial_code: `def expected_coin_flips(p, target):
    # p: xác suất ra mặt ngửa (0 < p < 1)
    # target: số mặt ngửa liên tiếp cần đạt được
    # Trả về kỳ vọng số lần tung để đạt được target mặt ngửa liên tiếp
    
    # Viết code của bạn ở đây
    pass`,
        hint: "Sử dụng kỳ vọng có điều kiện và phương trình hồi quy để tính kỳ vọng"
    }
];