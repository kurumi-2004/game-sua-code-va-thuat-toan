// Định nghĩa các màn chơi
const levels = [
    {
        id: 1,
        title: "Màn 1: Bắt đầu hành trình",
        description: "Hãy sửa lỗi trong đoạn code sau để nó in ra \"Hello, World!\"",
        difficulty: "Dễ",
        language: "python",
        initialCode: `print("Hello, Word!")`,
        solution: `print("Hello, World!")`,
        hint: "Kiểm tra kỹ lỗi chính tả trong chuỗi.",
        testCases: [
            {
                input: "",
                expectedOutput: "Hello, World!"
            }
        ]
    },
    {
        id: 2,
        title: "Màn 2: Tính tổng",
        description: "Sửa lỗi trong hàm tính tổng hai số.",
        difficulty: "Dễ",
        language: "python",
        initialCode: `def add_numbers(a, b):
    return a - b

print(add_numbers(5, 3))`,
        solution: `def add_numbers(a, b):
    return a + b

print(add_numbers(5, 3))`,
        hint: "Kiểm tra phép toán trong hàm add_numbers.",
        testCases: [
            {
                input: "",
                expectedOutput: "8"
            }
        ]
    },
    {
        id: 3,
        title: "Màn 3: Vòng lặp vô hạn",
        description: "Sửa lỗi vòng lặp vô hạn để in ra các số từ 1 đến 5.",
        difficulty: "Dễ",
        language: "python",
        initialCode: `i = 1
while i <= 5:
    print(i)`,
        solution: `i = 1
while i <= 5:
    print(i)
    i += 1`,
        hint: "Vòng lặp while cần có điều kiện dừng. Biến i cần được tăng lên sau mỗi lần lặp.",
        testCases: [
            {
                input: "",
                expectedOutput: "1\n2\n3\n4\n5"
            }
        ]
    },
    {
        id: 4,
        title: "Màn 4: Kiểm tra số nguyên tố",
        description: "Sửa lỗi trong hàm kiểm tra số nguyên tố.",
        difficulty: "Trung bình",
        language: "python",
        initialCode: `def is_prime(n):
    if n <= 1:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

print(is_prime(7))
print(is_prime(8))`,
        solution: `def is_prime(n):
    if n <= 1:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

print(is_prime(7))
print(is_prime(8))`,
        hint: "Để tối ưu hóa, bạn chỉ cần kiểm tra đến căn bậc hai của n.",
        testCases: [
            {
                input: "",
                expectedOutput: "True\nFalse"
            }
        ]
    },
    {
        id: 5,
        title: "Màn 5: Đảo ngược chuỗi",
        description: "Sửa lỗi trong hàm đảo ngược chuỗi.",
        difficulty: "Trung bình",
        language: "python",
        initialCode: `def reverse_string(s):
    reversed = ""
    for i in range(len(s)):
        reversed = s[i] + reversed
    return reversed

print(reverse_string("Hello"))`,
        solution: `def reverse_string(s):
    reversed = ""
    for i in range(len(s)):
        reversed = s[i] + reversed
    return reversed

print(reverse_string("Hello"))`,
        hint: "Hàm này thực ra đã đúng! Đôi khi bạn cần xác nhận rằng code đã hoạt động chính xác.",
        testCases: [
            {
                input: "",
                expectedOutput: "olleH"
            }
        ]
    },
    {
        id: 6,
        title: "Màn 6: Tìm số Fibonacci",
        description: "Tối ưu hóa hàm tìm số Fibonacci thứ n.",
        difficulty: "Trung bình",
        language: "python",
        initialCode: `def fibonacci(n):
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    else:
        return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))`,
        solution: `def fibonacci(n):
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    
    a, b = 0, 1
    for _ in range(2, n+1):
        a, b = b, a + b
    return b

print(fibonacci(10))`,
        hint: "Phương pháp đệ quy rất chậm cho số Fibonacci lớn. Hãy thử sử dụng vòng lặp.",
        testCases: [
            {
                input: "",
                expectedOutput: "55"
            }
        ]
    },
    {
        id: 7,
        title: "Màn 7: Sắp xếp mảng",
        description: "Sửa lỗi trong thuật toán sắp xếp nổi bọt.",
        difficulty: "Trung bình",
        language: "python",
        initialCode: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

print(bubble_sort([64, 34, 25, 12, 22, 11, 90]))`,
        solution: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr

print(bubble_sort([64, 34, 25, 12, 22, 11, 90]))`,
        hint: "Thuật toán sắp xếp nổi bọt có thể được tối ưu bằng cách dừng sớm nếu không có phép hoán đổi nào được thực hiện.",
        testCases: [
            {
                input: "",
                expectedOutput: "[11, 12, 22, 25, 34, 64, 90]"
            }
        ]
    },
    {
        id: 8,
        title: "Màn 8: Tìm phần tử lặp lại",
        description: "Sửa lỗi trong hàm tìm phần tử lặp lại trong mảng.",
        difficulty: "Khó",
        language: "python",
        initialCode: `def find_duplicate(nums):
    seen = []
    for num in nums:
        if num in seen:
            return num
        seen.append(num)
    return -1

print(find_duplicate([1, 3, 4, 2, 2]))`,
        solution: `def find_duplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return num
        seen.add(num)
    return -1

print(find_duplicate([1, 3, 4, 2, 2]))`,
        hint: "Sử dụng set thay vì list để tìm kiếm nhanh hơn.",
        testCases: [
            {
                input: "",
                expectedOutput: "2"
            }
        ]
    },
    {
        id: 9,
        title: "Màn 9: Đếm từ trong chuỗi",
        description: "Sửa lỗi trong hàm đếm số lần xuất hiện của mỗi từ trong chuỗi.",
        difficulty: "Khó",
        language: "python",
        initialCode: `def count_words(text):
    words = text.split()
    word_count = {}
    
    for word in words:
        word = word.lower()
        if word in word_count:
            word_count[word] += 1
        else:
            word_count[word] = 1
            
    return word_count

text = "Lập trình là vui, lập trình là thú vị"
print(count_words(text))`,
        solution: `def count_words(text):
    words = text.split()
    word_count = {}
    
    for word in words:
        word = word.lower().strip('.,!?;:"')
        if word in word_count:
            word_count[word] += 1
        else:
            word_count[word] = 1
            
    return word_count

text = "Lập trình là vui, lập trình là thú vị"
print(count_words(text))`,
        hint: "Hãy xử lý các dấu câu trong từ trước khi đếm.",
        testCases: [
            {
                input: "",
                expectedOutput: "{'lập': 2, 'trình': 2, 'là': 2, 'vui': 1, 'thú': 1, 'vị': 1}"
            }
        ]
    },
    {
        id: 10,
        title: "Màn 10: Tìm đường đi trong ma trận",
        description: "Sửa lỗi trong thuật toán tìm đường đi từ góc trên bên trái đến góc dưới bên phải của ma trận.",
        difficulty: "Khó",
        language: "python",
        initialCode: `def find_path(matrix):
    if not matrix:
        return []
    
    m, n = len(matrix), len(matrix[0])
    path = []
    
    def dfs(i, j, path):
        if i == m-1 and j == n-1:
            return True
        
        # Đi xuống
        if i+1 < m and matrix[i+1][j] == 0:
            path.append('D')
            if dfs(i+1, j, path):
                return True
            path.pop()
        
        # Đi sang phải
        if j+1 < n and matrix[i][j+1] == 0:
            path.append('R')
            if dfs(i, j+1, path):
                return True
            path.pop()
        
        return False
    
    dfs(0, 0, path)
    return path

matrix = [
    [0, 0, 1, 0],
    [1, 0, 0, 0],
    [0, 0, 1, 0],
    [0, 1, 0, 0]
]

print(find_path(matrix))`,
        solution: `def find_path(matrix):
    if not matrix:
        return []
    
    m, n = len(matrix), len(matrix[0])
    path = []
    
    def dfs(i, j, path):
        if i == m-1 and j == n-1:
            return True
        
        # Đánh dấu ô đã đi qua
        matrix[i][j] = 2
        
        # Đi xuống
        if i+1 < m and matrix[i+1][j] == 0:
            path.append('D')
            if dfs(i+1, j, path):
                return True
            path.pop()
        
        # Đi sang phải
        if j+1 < n and matrix[i][j+1] == 0:
            path.append('R')
            if dfs(i, j+1, path):
                return True
            path.pop()
        
        # Đi lên
        if i-1 >= 0 and matrix[i-1][j] == 0:
            path.append('U')
            if dfs(i-1, j, path):
                return True
            path.pop()
        
        # Đi sang trái
        if j-1 >= 0 and matrix[i][j-1] == 0:
            path.append('L')
            if dfs(i, j-1, path):
                return True
            path.pop()
        
        # Bỏ đánh dấu nếu không tìm thấy đường
        matrix[i][j] = 0
        return False
    
    if matrix[0][0] == 0 and dfs(0, 0, path):
        return path
    return []

matrix = [
    [0, 0, 1, 0],
    [1, 0, 0, 0],
    [0, 0, 1, 0],
    [0, 1, 0, 0]
]

print(find_path(matrix))`,
        hint: "Thuật toán cần đánh dấu các ô đã đi qua để tránh lặp lại, và cần xem xét cả 4 hướng di chuyển.",
        testCases: [
            {
                input: "",
                expectedOutput: "['R', 'D', 'D', 'R', 'D', 'R']"
            }
        ]
    },
    {
        id: 11,
        title: "Màn 11: Tìm chuỗi con chung dài nhất",
        description: "Tối ưu hóa thuật toán tìm chuỗi con chung dài nhất của hai chuỗi.",
        difficulty: "Rất khó",
        language: "python",
        initialCode: `def longest_common_substring(s1, s2):
    m, n = len(s1), len(s2)
    result = 0
    end = 0
    
    # Tạo bảng lưu độ dài chuỗi con chung
    dp = [[0 for _ in range(n+1)] for _ in range(m+1)]
    
    for i in range(1, m+1):
        for j in range(1, n+1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
                if dp[i][j] > result:
                    result = dp[i][j]
                    end = i
    
    return s1[end-result:end]

print(longest_common_substring("abcdefg", "xyzabcde"))`,
        solution: `def longest_common_substring(s1, s2):
    m, n = len(s1), len(s2)
    result = 0
    end = 0
    
    # Tối ưu: Chỉ cần lưu hàng trước đó
    prev = [0] * (n+1)
    curr = [0] * (n+1)
    
    for i in range(1, m+1):
        for j in range(1, n+1):
            if s1[i-1] == s2[j-1]:
                curr[j] = prev[j-1] + 1
                if curr[j] > result:
                    result = curr[j]
                    end = i
            else:
                curr[j] = 0
        
        # Swap arrays
        prev, curr = curr, [0] * (n+1)
    
    return s1[end-result:end]

print(longest_common_substring("abcdefg", "xyzabcde"))`,
        hint: "Thuật toán hiện tại sử dụng O(m*n) bộ nhớ. Bạn có thể tối ưu xuống O(n) bộ nhớ vì chỉ cần lưu hàng trước đó.",
        testCases: [
            {
                input: "",
                expectedOutput: "abcde"
            }
        ]
    },
    {
        id: 12,
        title: "Màn 12: Tìm số nguyên tố lớn",
        description: "Tối ưu hóa thuật toán tìm số nguyên tố thứ n.",
        difficulty: "Rất khó",
        language: "python",
        initialCode: `def is_prime(n):
    if n <= 1:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

def find_nth_prime(n):
    count = 0
    num = 1
    
    while count < n:
        num += 1
        if is_prime(num):
            count += 1
    
    return num

print(find_nth_prime(10000))`,
        solution: `def find_nth_prime(n):
    if n == 1:
        return 2
    
    # Sàng Eratosthenes cho khoảng đủ lớn
    # Ước tính: số nguyên tố thứ n < n * (ln(n) + ln(ln(n)))
    limit = n * (int(n * 0.1) + 10)
    
    # Khởi tạo sàng
    sieve = [True] * (limit + 1)
    sieve[0] = sieve[1] = False
    
    for i in range(2, int(limit**0.5) + 1):
        if sieve[i]:
            for j in range(i*i, limit + 1, i):
                sieve[j] = False
    
    # Đếm số nguyên tố
    count = 0
    for i in range(2, limit + 1):
        if sieve[i]:
            count += 1
            if count == n:
                return i
    
    return -1  # Không tìm thấy

print(find_nth_prime(10000))`,
        hint: "Sử dụng Sàng Eratosthenes để tìm tất cả số nguyên tố trong một khoảng, thay vì kiểm tra từng số.",
        testCases: [
            {
                input: "",
                expectedOutput: "104729"
            }
        ]
    },
    {
        id: 13,
        title: "Màn 13: Giải mã chuỗi",
        description: "Sửa lỗi trong thuật toán giải mã chuỗi được mã hóa.",
        difficulty: "Rất khó",
        language: "python",
        initialCode: `def decode_string(s):
    stack = []
    curr_num = 0
    curr_str = ""
    
    for c in s:
        if c.isdigit():
            curr_num = curr_num * 10 + int(c)
        elif c == '[':
            stack.append(curr_str)
            stack.append(curr_num)
            curr_str = ""
            curr_num = 0
        elif c == ']':
            num = stack.pop()
            prev_str = stack.pop()
            curr_str = prev_str + curr_str * num
        else:
            curr_str += c
    
    return curr_str

print(decode_string("3[a]2[bc]"))
print(decode_string("3[a2[c]]"))`,
        solution: `def decode_string(s):
    stack = []
    curr_num = 0
    curr_str = ""
    
    for c in s:
        if c.isdigit():
            curr_num = curr_num * 10 + int(c)
        elif c == '[':
            stack.append(curr_str)
            stack.append(curr_num)
            curr_str = ""
            curr_num = 0
        elif c == ']':
            num = stack.pop()
            prev_str = stack.pop()
            curr_str = prev_str + curr_str * num
        else:
            curr_str += c
    
    return curr_str

print(decode_string("3[a]2[bc]"))
print(decode_string("3[a2[c]]"))`,
        hint: "Thuật toán này thực ra đã đúng! Đôi khi bạn cần xác nhận rằng code đã hoạt động chính xác.",
        testCases: [
            {
                input: "",
                expectedOutput: "aaabcbc\naccaccacc"
            }
        ]
    },
    {
        id: 14,
        title: "Màn 14: Tìm đường đi ngắn nhất",
        description: "Sửa lỗi trong thuật toán Dijkstra tìm đường đi ngắn nhất.",
        difficulty: "Rất khó",
        language: "python",
        initialCode: `import heapq

def dijkstra(graph, start, end):
    # Khởi tạo khoảng cách
    distances = {node: float('infinity') for node in graph}
    distances[start] = 0
    priority_queue = [(0, start)]
    previous = {node: None for node in graph}
    
    while priority_queue:
        current_distance, current_node = heapq.heappop(priority_queue)
        
        # Nếu đã đến đích
        if current_node == end:
            path = []
            while current_node:
                path.append(current_node)
                current_node = previous[current_node]
            return path[::-1], distances[end]
        
        # Nếu đã tìm thấy đường đi ngắn hơn
        if current_distance > distances[current_node]:
            continue
            
        for neighbor, weight in graph[current_node].items():
            distance = current_distance + weight
            
            if distance < distances[neighbor]:
                distances[neighbor] = distance
                previous[neighbor] = current_node
                heapq.heappush(priority_queue, (distance, neighbor))
    
    return [], float('infinity')

# Đồ thị mẫu
graph = {
    'A': {'B': 1, 'C': 4},
    'B': {'A': 1, 'C': 2, 'D': 5},
    'C': {'A': 4, 'B': 2, 'D': 1},
    'D': {'B': 5, 'C': 1}
}

path, distance = dijkstra(graph, 'A', 'D')
print(f"Đường đi: {path}")
print(f"Khoảng cách: {distance}")`,
        solution: `import heapq

def dijkstra(graph, start, end):
    # Khởi tạo khoảng cách
    distances = {node: float('infinity') for node in graph}
    distances[start] = 0
    priority_queue = [(0, start)]
    previous = {node: None for node in graph}
    visited = set()  # Thêm tập hợp các đỉnh đã xét
    
    while priority_queue:
        current_distance, current_node = heapq.heappop(priority_queue)
        
        # Bỏ qua nếu đã xét
        if current_node in visited:
            continue
            
        # Đánh dấu đã xét
        visited.add(current_node)
        
        # Nếu đã đến đích
        if current_node == end:
            path = []
            while current_node:
                path.append(current_node)
                current_node = previous[current_node]
            return path[::-1], distances[end]
            
        for neighbor, weight in graph[current_node].items():
            if neighbor in visited:
                continue
                
            distance = current_distance + weight
            
            if distance < distances[neighbor]:
                distances[neighbor] = distance
                previous[neighbor] = current_node
                heapq.heappush(priority_queue, (distance, neighbor))
    
    return [], float('infinity')

# Đồ thị mẫu
graph = {
    'A': {'B': 1, 'C': 4},
    'B': {'A': 1, 'C': 2, 'D': 5},
    'C': {'A': 4, 'B': 2, 'D': 1},
    'D': {'B': 5, 'C': 1}
}

path, distance = dijkstra(graph, 'A', 'D')
print(f"Đường đi: {path}")
print(f"Khoảng cách: {distance}")`,
        hint: "Thuật toán Dijkstra cần đánh dấu các đỉnh đã xét để tránh xét lại nhiều lần.",
        testCases: [
            {
                input: "",
                expectedOutput: "Đường đi: ['A', 'B', 'C', 'D']\nKhoảng cách: 4"
            }
        ]
    },
    {
        id: 15,
        title: "Màn 15: Tìm chuỗi Palindrome dài nhất",
        description: "Tối ưu hóa thuật toán tìm chuỗi Palindrome (đọc xuôi ngược như nhau) dài nhất trong một chuỗi.",
        difficulty: "Cực khó",
        language: "python",
        initialCode: `def longest_palindrome(s):
    if not s:
        return ""
        
    n = len(s)
    # Tạo bảng dp[i][j] = True nếu s[i:j+1] là palindrome
    dp = [[False for _ in range(n)] for _ in range(n)]
    
    # Mọi chuỗi độ dài 1 đều là palindrome
    for i in range(n):
        dp[i][i] = True
        
    start = 0
    max_length = 1
    
    # Kiểm tra chuỗi độ dài 2
    for i in range(n-1):
        if s[i] == s[i+1]:
            dp[i][i+1] = True
            start = i
            max_length = 2
            
    # Kiểm tra chuỗi độ dài > 2
    for length in range(3, n+1):
        for i in range(n-length+1):
            j = i + length - 1  # Vị trí kết thúc
            
            # Kiểm tra s[i+1:j] có phải palindrome và s[i] == s[j]
            if dp[i+1][j-1] and s[i] == s[j]:
                dp[i][j] = True
                
                if length > max_length:
                    start = i
                    max_length = length
    
    return s[start:start+max_length]

print(longest_palindrome("babad"))
print(longest_palindrome("cbbd"))`,
        solution: `def longest_palindrome(s):
    if not s:
        return ""
        
    def expand_around_center(left, right):
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        return right - left - 1
    
    start = 0
    max_length = 0
    
    for i in range(len(s)):
        # Trường hợp palindrome độ dài lẻ (aba)
        len1 = expand_around_center(i, i)
        # Trường hợp palindrome độ dài chẵn (abba)
        len2 = expand_around_center(i, i + 1)
        
        length = max(len1, len2)
        if length > max_length:
            max_length = length
            start = i - (length - 1) // 2
    
    return s[start:start + max_length]

print(longest_palindrome("babad"))
print(longest_palindrome("cbbd"))`,
        hint: "Thay vì sử dụng quy hoạch động với O(n²) bộ nhớ, bạn có thể sử dụng phương pháp mở rộng từ tâm với O(1) bộ nhớ.",
        testCases: [
            {
                input: "",
                expectedOutput: "bab\nbb"
            }
        ]
    },
    {
        id: 16,
        title: "Màn 16: Tìm dãy con tăng dài nhất",
        description: "Tối ưu hóa thuật toán tìm dãy con tăng dài nhất.",
        difficulty: "Cực khó",
        language: "python",
        initialCode: `def longest_increasing_subsequence(nums):
    if not nums:
        return 0
        
    n = len(nums)
    # dp[i] là độ dài dãy con tăng dài nhất kết thúc tại nums[i]
    dp = [1] * n
    
    for i in range(1, n):
        for j in range(i):
            if nums[i] > nums[j]:
                dp[i] = max(dp[i], dp[j] + 1)
    
    return max(dp)

print(longest_increasing_subsequence([10, 9, 2, 5, 3, 7, 101, 18]))`,
        solution: `def longest_increasing_subsequence(nums):
    if not nums:
        return 0
        
    # tails[i] là giá trị nhỏ nhất kết thúc dãy con tăng độ dài i+1
    tails = []
    
    for num in nums:
        # Tìm kiếm nhị phân vị trí để chèn num
        left, right = 0, len(tails)
        while left < right:
            mid = (left + right) // 2
            if tails[mid] < num:
                left = mid + 1
            else:
                right = mid
        
        # Nếu num lớn hơn tất cả giá trị trong tails, thêm vào cuối
        if left == len(tails):
            tails.append(num)
        # Nếu không, cập nhật giá trị tại vị trí left
        else:
            tails[left] = num
    
    return len(tails)

print(longest_increasing_subsequence([10, 9, 2, 5, 3, 7, 101, 18]))`,
        hint: "Thuật toán hiện tại có độ phức tạp O(n²). Bạn có thể tối ưu xuống O(n log n) bằng cách sử dụng tìm kiếm nhị phân.",
        testCases: [
            {
                input: "",
                expectedOutput: "4"
            }
        ]
    },
    {
        id: 17,
        title: "Màn 17: Tìm tổng lớn nhất của dãy con liên tiếp",
        description: "Tối ưu hóa thuật toán tìm tổng lớn nhất của dãy con liên tiếp.",
        difficulty: "Cực khó",
        language: "python",
        initialCode: `def max_subarray_sum(nums):
    if not nums:
        return 0
        
    n = len(nums)
    # dp[i] là tổng lớn nhất của dãy con kết thúc tại nums[i]
    dp = [0] * n
    dp[0] = nums[0]
    
    for i in range(1, n):
        dp[i] = max(nums[i], dp[i-1] + nums[i])
    
    return max(dp)

print(max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,
        solution: `def max_subarray_sum(nums):
    if not nums:
        return 0
        
    max_so_far = nums[0]
    max_ending_here = nums[0]
    
    for i in range(1, len(nums)):
        # Thuật toán Kadane: Chỉ cần lưu giá trị hiện tại
        max_ending_here = max(nums[i], max_ending_here + nums[i])
        max_so_far = max(max_so_far, max_ending_here)
    
    return max_so_far

print(max_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,
        hint: "Thuật toán hiện tại sử dụng O(n) bộ nhớ. Bạn có thể tối ưu xuống O(1) bộ nhớ bằng cách chỉ lưu giá trị hiện tại (Thuật toán Kadane).",
        testCases: [
            {
                input: "",
                expectedOutput: "6"
            }
        ]
    },
    {
        id: 18,
        title: "Màn 18: Tìm đường đi trong mê cung",
        description: "Sửa lỗi trong thuật toán tìm đường đi trong mê cung sử dụng thuật toán A*.",
        difficulty: "Siêu khó",
        language: "python",
        initialCode: `import heapq

def astar(maze, start, end):
    def heuristic(a, b):
        # Khoảng cách Manhattan
        return abs(a[0] - b[0]) + abs(a[1] - b[1])
    
    # Các hướng di chuyển: lên, phải, xuống, trái
    directions = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    
    # Kích thước mê cung
    rows, cols = len(maze), len(maze[0])
    
    # Hàng đợi ưu tiên: (f_score, position)
    open_set = [(heuristic(start, end), start)]
    heapq.heapify(open_set)
    
    # Điểm đến từ đâu
    came_from = {}
    
    # g_score[position] là chi phí từ start đến position
    g_score = {start: 0}
    
    # f_score[position] = g_score[position] + heuristic(position, end)
    f_score = {start: heuristic(start, end)}
    
    # Tập các vị trí đã xét
    open_set_hash = {start}
    
    while open_set:
        # Lấy vị trí có f_score nhỏ nhất
        current = heapq.heappop(open_set)[1]
        open_set_hash.remove(current)
        
        # Nếu đã đến đích
        if current == end:
            # Tái tạo đường đi
            path = []
            while current in came_from:
                path.append(current)
                current = came_from[current]
            path.append(start)
            return path[::-1]
        
        # Xét các hướng di chuyển
        for dx, dy in directions:
            neighbor = (current[0] + dx, current[1] + dy)
            
            # Kiểm tra tính hợp lệ của vị trí
            if (0 <= neighbor[0] < rows and 0 <= neighbor[1] < cols and
                maze[neighbor[0]][neighbor[1]] == 0):
                
                # Chi phí từ start đến neighbor qua current
                tentative_g_score = g_score[current] + 1
                
                # Nếu tìm thấy đường đi tốt hơn đến neighbor
                if (neighbor not in g_score or 
                    tentative_g_score < g_score[neighbor]):
                    
                    # Cập nhật đường đi
                    came_from[neighbor] = current
                    g_score[neighbor] = tentative_g_score
                    f_score[neighbor] = tentative_g_score + heuristic(neighbor, end)
                    
                    if neighbor not in open_set_hash:
                        heapq.heappush(open_set, (f_score[neighbor], neighbor))
                        open_set_hash.add(neighbor)
    
    # Không tìm thấy đường đi
    return None

# Mê cung mẫu: 0 là đường đi, 1 là tường
maze = [
    [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 1, 1, 0, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 0, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
]

start = (0, 0)
end = (9, 9)

path = astar(maze, start, end)
if path:
    print(f"Tìm thấy đường đi với {len(path)-1} bước:")
    for i, (x, y) in enumerate(path):
        print(f"Bước {i}: ({x}, {y})")
else:
    print("Không tìm thấy đường đi!")`,
        solution: `import heapq

def astar(maze, start, end):
    def heuristic(a, b):
        # Khoảng cách Manhattan
        return abs(a[0] - b[0]) + abs(a[1] - b[1])
    
    # Các hướng di chuyển: lên, phải, xuống, trái
    directions = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    
    # Kích thước mê cung
    rows, cols = len(maze), len(maze[0])
    
    # Hàng đợi ưu tiên: (f_score, count, position)
    # count để đảm bảo tính ổn định khi f_score bằng nhau
    count = 0
    open_set = [(heuristic(start, end), count, start)]
    heapq.heapify(open_set)
    
    # Điểm đến từ đâu
    came_from = {}
    
    # g_score[position] là chi phí từ start đến position
    g_score = {start: 0}
    
    # f_score[position] = g_score[position] + heuristic(position, end)
    f_score = {start: heuristic(start, end)}
    
    # Tập các vị trí đang xét
    open_set_hash = {start}
    
    # Tập các vị trí đã xét
    closed_set = set()
    
    while open_set:
        # Lấy vị trí có f_score nhỏ nhất
        _, _, current = heapq.heappop(open_set)
        open_set_hash.remove(current)
        
        # Thêm vào tập đã xét
        closed_set.add(current)
        
        # Nếu đã đến đích
        if current == end:
            # Tái tạo đường đi
            path = []
            while current in came_from:
                path.append(current)
                current = came_from[current]
            path.append(start)
            return path[::-1]
        
        # Xét các hướng di chuyển
        for dx, dy in directions:
            neighbor = (current[0] + dx, current[1] + dy)
            
            # Kiểm tra tính hợp lệ của vị trí
            if (0 <= neighbor[0] < rows and 0 <= neighbor[1] < cols and
                maze[neighbor[0]][neighbor[1]] == 0 and
                neighbor not in closed_set):
                
                # Chi phí từ start đến neighbor qua current
                tentative_g_score = g_score[current] + 1
                
                # Nếu tìm thấy đường đi tốt hơn đến neighbor
                if (neighbor not in g_score or 
                    tentative_g_score < g_score[neighbor]):
                    
                    # Cập nhật đường đi
                    came_from[neighbor] = current
                    g_score[neighbor] = tentative_g_score
                    f_score[neighbor] = tentative_g_score + heuristic(neighbor, end)
                    
                    if neighbor not in open_set_hash:
                        count += 1
                        heapq.heappush(open_set, (f_score[neighbor], count, neighbor))
                        open_set_hash.add(neighbor)
    
    # Không tìm thấy đường đi
    return None

# Mê cung mẫu: 0 là đường đi, 1 là tường
maze = [
    [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 1, 1, 0, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 0, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
]

start = (0, 0)
end = (9, 9)

path = astar(maze, start, end)
if path:
    print(f"Tìm thấy đường đi với {len(path)-1} bước:")
    for i, (x, y) in enumerate(path):
        print(f"Bước {i}: ({x}, {y})")
else:
    print("Không tìm thấy đường đi!")`,
        hint: "Thuật toán A* cần thêm một bộ đếm để đảm bảo tính ổn định khi f_score bằng nhau, và cần tách biệt tập các vị trí đã xét và đang xét.",
        testCases: [
            {
                input: "",
                expectedOutput: "Tìm thấy đường đi với 18 bước:"
            }
        ]
    },
    {
        id: 19,
        title: "Màn 19: Tìm chuỗi con chung dài nhất của nhiều chuỗi",
        description: "Tối ưu hóa thuật toán tìm chuỗi con chung dài nhất của nhiều chuỗi.",
        difficulty: "Siêu khó",
        language: "python",
        initialCode: `def longest_common_subsequence(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0 for _ in range(n+1)] for _ in range(m+1)]
    
    for i in range(1, m+1):
        for j in range(1, n+1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    
    # Tái tạo chuỗi con chung
    i, j = m, n
    lcs = []
    
    while i > 0 and j > 0:
        if s1[i-1] == s2[j-1]:
            lcs.append(s1[i-1])
            i -= 1
            j -= 1
        elif dp[i-1][j] > dp[i][j-1]:
            i -= 1
        else:
            j -= 1
    
    return ''.join(reversed(lcs))

def longest_common_subsequence_multiple(strings):
    if not strings:
        return ""
    
    result = strings[0]
    for i in range(1, len(strings)):
        result = longest_common_subsequence(result, strings[i])
        if not result:
            return ""
    
    return result

strings = ["ABCDEFG", "ABCDHIJ", "ABCDKLM"]
print(longest_common_subsequence_multiple(strings))`,
        solution: `def longest_common_subsequence(strings):
    if not strings:
        return ""
    
    # Tìm chuỗi ngắn nhất để tối ưu
    shortest = min(strings, key=len)
    
    # Tìm tất cả các chuỗi con của chuỗi ngắn nhất
    def get_all_subsequences(s):
        result = []
        
        def backtrack(start, current):
            if start == len(s):
                if current:  # Không thêm chuỗi rỗng
                    result.append(''.join(current))
                return
            
            # Không lấy ký tự hiện tại
            backtrack(start + 1, current)
            
            # Lấy ký tự hiện tại
            current.append(s[start])
            backtrack(start + 1, current)
            current.pop()
        
        backtrack(0, [])
        # Sắp xếp theo độ dài giảm dần
        return sorted(result, key=len, reverse=True)
    
    # Kiểm tra một chuỗi có phải là chuỗi con của chuỗi khác không
    def is_subsequence(s, t):
        i, j = 0, 0
        while i < len(s) and j < len(t):
            if s[i] == t[j]:
                i += 1
            j += 1
        return i == len(s)
    
    # Lấy tất cả chuỗi con của chuỗi ngắn nhất
    subsequences = get_all_subsequences(shortest)
    
    # Kiểm tra từng chuỗi con
    for sub in subsequences:
        is_common = True
        for s in strings:
            if not is_subsequence(sub, s):
                is_common = False
                break
        if is_common:
            return sub
    
    return ""

strings = ["ABCDEFG", "ABCDHIJ", "ABCDKLM"]
print(longest_common_subsequence(strings))`,
        hint: "Thay vì so sánh từng cặp chuỗi, hãy tìm tất cả chuỗi con của chuỗi ngắn nhất và kiểm tra xem chúng có phải là chuỗi con của tất cả các chuỗi khác không.",
        testCases: [
            {
                input: "",
                expectedOutput: "ABCD"
            }
        ]
    },
    {
        id: 20,
        title: "Màn 20: Giải mã mật mã",
        description: "Sửa lỗi trong thuật toán giải mã mật mã Caesar.",
        difficulty: "Siêu khó",
        language: "python",
        initialCode: `def caesar_decrypt(encrypted_text, shift):
    decrypted = ""
    
    for char in encrypted_text:
        if char.isalpha():
            ascii_offset = ord('A') if char.isupper() else ord('a')
            # Dịch chuyển ngược lại
            decrypted_char = chr((ord(char) - ascii_offset - shift) % 26 + ascii_offset)
            decrypted += decrypted_char
        else:
            decrypted += char
    
    return decrypted

def find_shift(encrypted_text):
    # Tần suất xuất hiện của các chữ cái trong tiếng Anh
    english_freq = {
        'E': 12.02, 'T': 9.10, 'A': 8.12, 'O': 7.68, 'I': 7.31, 'N': 6.95,
        'S': 6.28, 'R': 6.02, 'H': 5.92, 'D': 4.32, 'L': 3.98, 'U': 2.88,
        'C': 2.71, 'M': 2.61, 'F': 2.30, 'Y': 2.11, 'W': 2.09, 'G': 2.03,
        'P': 1.82, 'B': 1.49, 'V': 1.11, 'K': 0.69, 'X': 0.17, 'Q': 0.11,
        'J': 0.10, 'Z': 0.07
    }
    
    best_shift = 0
    best_score = float('-inf')
    
    # Thử tất cả các khả năng dịch chuyển
    for shift in range(26):
        decrypted = caesar_decrypt(encrypted_text, shift)
        
        # Tính điểm dựa trên tần suất
        score = 0
        for char in decrypted.upper():
            if char in english_freq:
                score += english_freq[char]
        
        if score > best_score:
            best_score = score
            best_shift = shift
    
    return best_shift

def auto_decrypt(encrypted_text):
    shift = find_shift(encrypted_text)
    return caesar_decrypt(encrypted_text, shift), shift

# Mật mã mẫu
encrypted = "Ymj vznhp gwtbs ktc ozrux tajw ymj qfed itl"
decrypted, shift = auto_decrypt(encrypted)

print(f"Mật mã: {encrypted}")
print(f"Giải mã: {decrypted}")
print(f"Dịch chuyển: {shift}")`,
        solution: `def caesar_decrypt(encrypted_text, shift):
    decrypted = ""
    
    for char in encrypted_text:
        if char.isalpha():
            ascii_offset = ord('A') if char.isupper() else ord('a')
            # Dịch chuyển ngược lại
            decrypted_char = chr((ord(char) - ascii_offset - shift) % 26 + ascii_offset)
            decrypted += decrypted_char
        else:
            decrypted += char
    
    return decrypted

def find_shift(encrypted_text):
    # Tần suất xuất hiện của các chữ cái trong tiếng Anh
    english_freq = {
        'E': 12.02, 'T': 9.10, 'A': 8.12, 'O': 7.68, 'I': 7.31, 'N': 6.95,
        'S': 6.28, 'R': 6.02, 'H': 5.92, 'D': 4.32, 'L': 3.98, 'U': 2.88,
        'C': 2.71, 'M': 2.61, 'F': 2.30, 'Y': 2.11, 'W': 2.09, 'G': 2.03,
        'P': 1.82, 'B': 1.49, 'V': 1.11, 'K': 0.69, 'X': 0.17, 'Q': 0.11,
        'J': 0.10, 'Z': 0.07
    }
    
    best_shift = 0
    best_score = float('-inf')
    
    # Thử tất cả các khả năng dịch chuyển
    for shift in range(26):
        decrypted = caesar_decrypt(encrypted_text, shift)
        
        # Tính điểm dựa trên tần suất
        score = 0
        char_count = 0
        
        for char in decrypted.upper():
            if char in english_freq:
                score += english_freq[char]
                char_count += 1
        
        # Chuẩn hóa điểm theo số lượng ký tự
        if char_count > 0:
            score = score / char_count
        
        # Thêm điểm cho các từ thông dụng
        common_words = ["THE", "AND", "THAT", "HAVE", "FOR", "NOT", "WITH", "YOU", "THIS", "BUT"]
        decrypted_upper = decrypted.upper()
        for word in common_words:
            if word in decrypted_upper:
                score += 5  # Thưởng điểm cho từ thông dụng
        
        if score > best_score:
            best_score = score
            best_shift = shift
    
    return best_shift

def auto_decrypt(encrypted_text):
    shift = find_shift(encrypted_text)
    return caesar_decrypt(encrypted_text, shift), shift

# Mật mã mẫu
encrypted = "Ymj vznhp gwtbs ktc ozrux tajw ymj qfed itl"
decrypted, shift = auto_decrypt(encrypted)

print(f"Mật mã: {encrypted}")
print(f"Giải mã: {decrypted}")
print(f"Dịch chuyển: {shift}")`,
        hint: "Thuật toán hiện tại chỉ dựa vào tần suất của từng ký tự. Hãy cải thiện bằng cách chuẩn hóa điểm theo số lượng ký tự và thêm điểm cho các từ thông dụng.",
        testCases: [
            {
                input: "",
                expectedOutput: "The quick brown fox jumps over the lazy dog"
            }
        ]
    }
];

// Lưu trữ trạng thái màn chơi
const gameState = {
    currentLevel: 1,
    completedLevels: [],
    score: 0,
    originalCode: ""
};