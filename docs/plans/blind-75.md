# Blind 75 / 经典高频 75 题

> [← Back to Home](../../README.md) · [中文主页](../../README_CN.md) · [JS Templates](../../templates/README.md)
>
> The essential 75 interview problems covering every foundational data structure and algorithm pattern. / 覆盖全部核心数据结构与算法套路的 75 道必刷面试题。 (**75** problems)

### Practice locally with CLI
```bash
npm run random -- --plan blind75
```

## 数组与哈希 / Array & Hashing (10)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 1 | [两数之和](../../solutions/0001%20Two%20Sum/) <br><sub>Two Sum</sub> | 🟢 Easy | `数组` `哈希表` | [JS](../../solutions/0001%20Two%20Sum/1%20Two%20Sum.js) · [题解](../../solutions/0001%20Two%20Sum/) |
| 121 | [买卖股票的最佳时机](../../solutions/0121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock/) <br><sub>Best Time to Buy and Sell Stock</sub> | 🟢 Easy | `数组` `动态规划` | [JS](../../solutions/0121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock/121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.js) · [题解](../../solutions/0121%20Best%20Time%20to%20Buy%20and%20Sell%20Stock/) |
| 217 | [存在重复元素](../../solutions/0217%20Contains%20Duplicate/) <br><sub>Contains Duplicate</sub> | 🟢 Easy | `数组` `哈希表` `排序` | [JS](../../solutions/0217%20Contains%20Duplicate/217%20Contains%20Duplicate.js) · [题解](../../solutions/0217%20Contains%20Duplicate/) |
| 238 | [除了自身以外数组的乘积](../../solutions/0238%20Product%20of%20Array%20Except%20Self/) <br><sub>Product of Array Except Self</sub> | 🟡 Medium | `数组` `前缀和` | [JS](../../solutions/0238%20Product%20of%20Array%20Except%20Self/238%20Product%20of%20Array%20Except%20Self.js) · [题解](../../solutions/0238%20Product%20of%20Array%20Except%20Self/) |
| 53 | [最大子数组和](../../solutions/0053%20Maximum%20Subarray/) <br><sub>Maximum Subarray</sub> | 🟡 Medium | `数组` `分治` `动态规划` | [JS](../../solutions/0053%20Maximum%20Subarray/53%20Maximum%20Subarray.js) · [题解](../../solutions/0053%20Maximum%20Subarray/) |
| 152 | [乘积最大子数组](../../solutions/0152%20Maximum%20Product%20Subarray/) <br><sub>Maximum Product Subarray</sub> | 🟡 Medium | `数组` `动态规划` | [JS](../../solutions/0152%20Maximum%20Product%20Subarray/152%20Maximum%20Product%20Subarray.js) · [题解](../../solutions/0152%20Maximum%20Product%20Subarray/) |
| 153 | [寻找旋转排序数组中的最小值](../../solutions/0153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array/) <br><sub>Find Minimum in Rotated Sorted Array</sub> | 🟡 Medium | `数组` `二分查找` | [JS](../../solutions/0153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array/153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array.js) · [题解](../../solutions/0153%20Find%20Minimum%20in%20Rotated%20Sorted%20Array/) |
| 33 | [搜索旋转排序数组](../../solutions/0033%20Search%20in%20Rotated%20Sorted%20Array/) <br><sub>Search in Rotated Sorted Array</sub> | 🟡 Medium | `数组` `二分查找` | [JS](../../solutions/0033%20Search%20in%20Rotated%20Sorted%20Array/33%20Search%20in%20Rotated%20Sorted%20Array.js) · [题解](../../solutions/0033%20Search%20in%20Rotated%20Sorted%20Array/) |
| 15 | [三数之和](../../solutions/0015%203Sum/) <br><sub>3Sum</sub> | 🟡 Medium | `数组` `双指针` `排序` | [JS](../../solutions/0015%203Sum/15%203Sum.js) · [题解](../../solutions/0015%203Sum/) |
| 11 | [盛最多水的容器](../../solutions/0011%20Container%20With%20Most%20Water/) <br><sub>Container With Most Water</sub> | 🟡 Medium | `贪心` `数组` `双指针` | [JS](../../solutions/0011%20Container%20With%20Most%20Water/11%20Container%20With%20Most%20Water.js) · [题解](../../solutions/0011%20Container%20With%20Most%20Water/) |

## 位运算 / Binary & Bitwise (5)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 371 | [两整数之和](../../solutions/0371%20Sum%20of%20Two%20Integers/) <br><sub>Sum of Two Integers</sub> | 🟡 Medium | `位运算` `数学` | [JS](../../solutions/0371%20Sum%20of%20Two%20Integers/371%20Sum%20of%20Two%20Integers.js) · [题解](../../solutions/0371%20Sum%20of%20Two%20Integers/) |
| 191 | [位1的个数](../../solutions/0191%20Number%20of%201%20Bits/) <br><sub>Number of 1 Bits</sub> | 🟢 Easy | `位运算` `分治` | [JS](../../solutions/0191%20Number%20of%201%20Bits/191%20Number%20of%201%20Bits.js) · [题解](../../solutions/0191%20Number%20of%201%20Bits/) |
| 338 | [比特位计数](../../solutions/0338%20Counting%20Bits/) <br><sub>Counting Bits</sub> | 🟢 Easy | `位运算` `动态规划` | [JS](../../solutions/0338%20Counting%20Bits/338%20Counting%20Bits.js) · [题解](../../solutions/0338%20Counting%20Bits/) |
| 268 | [丢失的数字](../../solutions/0268%20Missing%20Number/) <br><sub>Missing Number</sub> | 🟢 Easy | `位运算` `数组` `哈希表` | [JS](../../solutions/0268%20Missing%20Number/268%20Missing%20Number.js) · [题解](../../solutions/0268%20Missing%20Number/) |
| 190 | [颠倒二进制位](../../solutions/0190%20Reverse%20Bits/) <br><sub>Reverse Bits</sub> | 🟢 Easy | `位运算` `分治` | [JS](../../solutions/0190%20Reverse%20Bits/190%20Reverse%20Bits.js) · [题解](../../solutions/0190%20Reverse%20Bits/) |

## 动态规划 / Dynamic Programming (11)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 70 | [爬楼梯](../../solutions/0070%20Climbing%20Stairs/) <br><sub>Climbing Stairs</sub> | 🟢 Easy | `记忆化` `数学` `动态规划` | [JS](../../solutions/0070%20Climbing%20Stairs/70%20Climbing%20Stairs.js) · [题解](../../solutions/0070%20Climbing%20Stairs/) |
| 322 | [零钱兑换](../../solutions/0322%20Coin%20Change/) <br><sub>Coin Change</sub> | 🟡 Medium | `广度优先搜索` `数组` `动态规划` | [JS](../../solutions/0322%20Coin%20Change/322%20Coin%20Change.js) · [题解](../../solutions/0322%20Coin%20Change/) |
| 300 | [最长递增子序列](../../solutions/0300%20Longest%20Increasing%20Subsequence/) <br><sub>Longest Increasing Subsequence</sub> | 🟡 Medium | `数组` `二分查找` `动态规划` | [JS](../../solutions/0300%20Longest%20Increasing%20Subsequence/300%20Longest%20Increasing%20Subsequence.js) · [题解](../../solutions/0300%20Longest%20Increasing%20Subsequence/) |
| 1143 | [最长公共子序列](../../solutions/1143%20Longest%20Common%20Subsequence/) <br><sub>Longest Common Subsequence</sub> | 🟡 Medium | `字符串` `动态规划` `最长公共子序列` | [JS](../../solutions/1143%20Longest%20Common%20Subsequence/1143%20Longest%20Common%20Subsequence.js) · [题解](../../solutions/1143%20Longest%20Common%20Subsequence/) |
| 139 | [单词拆分](../../solutions/0139%20Word%20Break/) <br><sub>Word Break</sub> | 🟡 Medium | `字典树` `记忆化` `数组` | [JS](../../solutions/0139%20Word%20Break/139%20Word%20Break.js) · [题解](../../solutions/0139%20Word%20Break/) |
| 377 | [组合总和 Ⅳ](../../solutions/0377%20Combination%20Sum%20IV/) <br><sub>Combination Sum IV</sub> | 🟡 Medium | `数组` `动态规划` | [JS](../../solutions/0377%20Combination%20Sum%20IV/377%20Combination%20Sum%20IV.js) · [题解](../../solutions/0377%20Combination%20Sum%20IV/) |
| 198 | [打家劫舍](../../solutions/0198%20House%20Robber/) <br><sub>House Robber</sub> | 🟡 Medium | `数组` `动态规划` | [JS](../../solutions/0198%20House%20Robber/198%20House%20Robber.js) · [题解](../../solutions/0198%20House%20Robber/) |
| 213 | [打家劫舍 II](../../solutions/0213%20House%20Robber%20II/) <br><sub>House Robber II</sub> | 🟡 Medium | `数组` `动态规划` | [JS](../../solutions/0213%20House%20Robber%20II/213%20House%20Robber%20II.js) · [题解](../../solutions/0213%20House%20Robber%20II/) |
| 91 | [解码方法](../../solutions/0091%20Decode%20Ways/) <br><sub>Decode Ways</sub> | 🟡 Medium | `字符串` `动态规划` | [JS](../../solutions/0091%20Decode%20Ways/91%20Decode%20Ways.js) · [题解](../../solutions/0091%20Decode%20Ways/) |
| 62 | [不同路径](../../solutions/0062%20Unique%20Paths/) <br><sub>Unique Paths</sub> | 🟡 Medium | `数学` `动态规划` `组合数学` | [JS](../../solutions/0062%20Unique%20Paths/62%20Unique%20Paths.js) · [题解](../../solutions/0062%20Unique%20Paths/) |
| 55 | [跳跃游戏](../../solutions/0055%20Jump%20Game/) <br><sub>Jump Game</sub> | 🟡 Medium | `贪心` `数组` `动态规划` | [JS](../../solutions/0055%20Jump%20Game/55%20Jump%20Game.js) · [题解](../../solutions/0055%20Jump%20Game/) |

## 图论 / Graph (8)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 133 | [克隆图](../../solutions/0133%20Clone%20Graph/) <br><sub>Clone Graph</sub> | 🟡 Medium | `深度优先搜索` `广度优先搜索` `图` | [JS](../../solutions/0133%20Clone%20Graph/133%20Clone%20Graph.js) · [题解](../../solutions/0133%20Clone%20Graph/) |
| 207 | [课程表](../../solutions/0207%20Course%20Schedule/) <br><sub>Course Schedule</sub> | 🟡 Medium | `深度优先搜索` `广度优先搜索` `图` | [JS](../../solutions/0207%20Course%20Schedule/207%20Course%20Schedule.js) · [题解](../../solutions/0207%20Course%20Schedule/) |
| 417 | [太平洋大西洋水流问题](../../solutions/0417%20Pacific%20Atlantic%20Water%20Flow/) <br><sub>Pacific Atlantic Water Flow</sub> | 🟡 Medium | `深度优先搜索` `广度优先搜索` `数组` | [JS](../../solutions/0417%20Pacific%20Atlantic%20Water%20Flow/417%20Pacific%20Atlantic%20Water%20Flow.js) · [题解](../../solutions/0417%20Pacific%20Atlantic%20Water%20Flow/) |
| 200 | [岛屿数量](../../solutions/0200%20Number%20of%20Islands/) <br><sub>Number of Islands</sub> | 🟡 Medium | `深度优先搜索` `广度优先搜索` `并查集` | [JS](../../solutions/0200%20Number%20of%20Islands/200%20Number%20of%20Islands.js) · [题解](../../solutions/0200%20Number%20of%20Islands/) |
| 128 | [最长连续序列](../../solutions/0128%20Longest%20Consecutive%20Sequence/) <br><sub>Longest Consecutive Sequence</sub> | 🟡 Medium | `并查集` `数组` `哈希表` | [JS](../../solutions/0128%20Longest%20Consecutive%20Sequence/128%20Longest%20Consecutive%20Sequence.js) · [题解](../../solutions/0128%20Longest%20Consecutive%20Sequence/) |
| 269 | [火星词典](../../solutions/0269%20Alien%20Dictionary/) <br><sub>Alien Dictionary 🔒</sub> | 🔴 Hard | `深度优先搜索` `广度优先搜索` `图` | [JS](../../solutions/0269%20Alien%20Dictionary/269%20Alien%20Dictionary.js) · [题解](../../solutions/0269%20Alien%20Dictionary/) |
| 261 | [以图判树](../../solutions/0261%20Graph%20Valid%20Tree/) <br><sub>Graph Valid Tree 🔒</sub> | 🟡 Medium | `深度优先搜索` `广度优先搜索` `并查集` | [JS](../../solutions/0261%20Graph%20Valid%20Tree/261%20Graph%20Valid%20Tree.js) · [题解](../../solutions/0261%20Graph%20Valid%20Tree/) |
| 323 | [无向图中连通分量的数目](../../solutions/0323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph/) <br><sub>Number of Connected Components in an Undirected Graph 🔒</sub> | 🟡 Medium | `深度优先搜索` `广度优先搜索` `并查集` | [JS](../../solutions/0323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph/323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph.js) · [题解](../../solutions/0323%20Number%20of%20Connected%20Components%20in%20an%20Undirected%20Graph/) |

## 区间 / Intervals (5)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 57 | [插入区间](../../solutions/0057%20Insert%20Interval/) <br><sub>Insert Interval</sub> | 🟡 Medium | `数组` | [JS](../../solutions/0057%20Insert%20Interval/57%20Insert%20Interval.js) · [题解](../../solutions/0057%20Insert%20Interval/) |
| 56 | [合并区间](../../solutions/0056%20Merge%20Intervals/) <br><sub>Merge Intervals</sub> | 🟡 Medium | `数组` `排序` `快速排序` | [JS](../../solutions/0056%20Merge%20Intervals/56%20Merge%20Intervals.js) · [题解](../../solutions/0056%20Merge%20Intervals/) |
| 435 | [无重叠区间](../../solutions/0435%20Non-overlapping%20Intervals/) <br><sub>Non-overlapping Intervals</sub> | 🟡 Medium | `贪心` `数组` `动态规划` | [JS](../../solutions/0435%20Non-overlapping%20Intervals/435%20Non-overlapping%20Intervals.js) · [题解](../../solutions/0435%20Non-overlapping%20Intervals/) |
| 252 | [会议室](../../solutions/0252%20Meeting%20Rooms/) <br><sub>Meeting Rooms 🔒</sub> | 🟢 Easy | `数组` `排序` `快速排序` | [JS](../../solutions/0252%20Meeting%20Rooms/252%20Meeting%20Rooms.js) · [题解](../../solutions/0252%20Meeting%20Rooms/) |
| 253 | [会议室 II](../../solutions/0253%20Meeting%20Rooms%20II/) <br><sub>Meeting Rooms II 🔒</sub> | 🟡 Medium | `贪心` `数组` `双指针` | [JS](../../solutions/0253%20Meeting%20Rooms%20II/253%20Meeting%20Rooms%20II.js) · [题解](../../solutions/0253%20Meeting%20Rooms%20II/) |

## 链表 / Linked List (6)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 206 | [反转链表](../../solutions/0206%20Reverse%20Linked%20List/) <br><sub>Reverse Linked List</sub> | 🟢 Easy | `递归` `链表` | [JS](../../solutions/0206%20Reverse%20Linked%20List/206%20Reverse%20Linked%20List.js) · [题解](../../solutions/0206%20Reverse%20Linked%20List/) |
| 141 | [环形链表](../../solutions/0141%20Linked%20List%20Cycle/) <br><sub>Linked List Cycle</sub> | 🟢 Easy | `哈希表` `链表` `双指针` | [JS](../../solutions/0141%20Linked%20List%20Cycle/141%20Linked%20List%20Cycle.js) · [题解](../../solutions/0141%20Linked%20List%20Cycle/) |
| 21 | [合并两个有序链表](../../solutions/0021%20Merge%20Two%20Sorted%20Lists/) <br><sub>Merge Two Sorted Lists</sub> | 🟢 Easy | `递归` `链表` | [JS](../../solutions/0021%20Merge%20Two%20Sorted%20Lists/21%20Merge%20Two%20Sorted%20Lists.js) · [题解](../../solutions/0021%20Merge%20Two%20Sorted%20Lists/) |
| 23 | [合并 K 个升序链表](../../solutions/0023%20Merge%20k%20Sorted%20Lists/) <br><sub>Merge k Sorted Lists</sub> | 🔴 Hard | `链表` `分治` `堆（优先队列）` | [JS](../../solutions/0023%20Merge%20k%20Sorted%20Lists/23%20Merge%20k%20Sorted%20Lists.js) · [题解](../../solutions/0023%20Merge%20k%20Sorted%20Lists/) |
| 19 | [删除链表的倒数第 N 个结点](../../solutions/0019%20Remove%20Nth%20Node%20From%20End%20of%20List/) <br><sub>Remove Nth Node From End of List</sub> | 🟡 Medium | `链表` `双指针` | [JS](../../solutions/0019%20Remove%20Nth%20Node%20From%20End%20of%20List/19%20Remove%20Nth%20Node%20From%20End%20of%20List.js) · [题解](../../solutions/0019%20Remove%20Nth%20Node%20From%20End%20of%20List/) |
| 143 | [重排链表](../../solutions/0143%20Reorder%20List/) <br><sub>Reorder List</sub> | 🟡 Medium | `栈` `递归` `链表` | [JS](../../solutions/0143%20Reorder%20List/143%20Reorder%20List.js) · [题解](../../solutions/0143%20Reorder%20List/) |

## 矩阵 / Matrix (4)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 73 | [矩阵置零](../../solutions/0073%20Set%20Matrix%20Zeroes/) <br><sub>Set Matrix Zeroes</sub> | 🟡 Medium | `数组` `哈希表` `矩阵` | [JS](../../solutions/0073%20Set%20Matrix%20Zeroes/73%20Set%20Matrix%20Zeroes.js) · [题解](../../solutions/0073%20Set%20Matrix%20Zeroes/) |
| 54 | [螺旋矩阵](../../solutions/0054%20Spiral%20Matrix/) <br><sub>Spiral Matrix</sub> | 🟡 Medium | `数组` `矩阵` `模拟` | [JS](../../solutions/0054%20Spiral%20Matrix/54%20Spiral%20Matrix.js) · [题解](../../solutions/0054%20Spiral%20Matrix/) |
| 48 | [旋转图像](../../solutions/0048%20Rotate%20Image/) <br><sub>Rotate Image</sub> | 🟡 Medium | `数组` `数学` `矩阵` | [JS](../../solutions/0048%20Rotate%20Image/48%20Rotate%20Image.js) · [题解](../../solutions/0048%20Rotate%20Image/) |
| 79 | [单词搜索](../../solutions/0079%20Word%20Search/) <br><sub>Word Search</sub> | 🟡 Medium | `深度优先搜索` `数组` `字符串` | [JS](../../solutions/0079%20Word%20Search/79%20Word%20Search.js) · [题解](../../solutions/0079%20Word%20Search/) |

## 字符串 / String (10)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 3 | [无重复字符的最长子串](../../solutions/0003%20Longest%20Substring%20Without%20Repeating%20Characters/) <br><sub>Longest Substring Without Repeating Characters</sub> | 🟡 Medium | `哈希表` `字符串` `滑动窗口` | [JS](../../solutions/0003%20Longest%20Substring%20Without%20Repeating%20Characters/3%20Longest%20Substring%20Without%20Repeating%20Characters.js) · [题解](../../solutions/0003%20Longest%20Substring%20Without%20Repeating%20Characters/) |
| 424 | [替换后的最长重复字符](../../solutions/0424%20Longest%20Repeating%20Character%20Replacement/) <br><sub>Longest Repeating Character Replacement</sub> | 🟡 Medium | `哈希表` `字符串` `滑动窗口` | [JS](../../solutions/0424%20Longest%20Repeating%20Character%20Replacement/424%20Longest%20Repeating%20Character%20Replacement.js) · [题解](../../solutions/0424%20Longest%20Repeating%20Character%20Replacement/) |
| 76 | [最小覆盖子串](../../solutions/0076%20Minimum%20Window%20Substring/) <br><sub>Minimum Window Substring</sub> | 🔴 Hard | `哈希表` `字符串` `滑动窗口` | [JS](../../solutions/0076%20Minimum%20Window%20Substring/76%20Minimum%20Window%20Substring.js) · [题解](../../solutions/0076%20Minimum%20Window%20Substring/) |
| 242 | [有效的字母异位词](../../solutions/0242%20Valid%20Anagram/) <br><sub>Valid Anagram</sub> | 🟢 Easy | `哈希表` `字符串` `排序` | [JS](../../solutions/0242%20Valid%20Anagram/242%20Valid%20Anagram.js) · [题解](../../solutions/0242%20Valid%20Anagram/) |
| 49 | [字母异位词分组](../../solutions/0049%20Group%20Anagrams/) <br><sub>Group Anagrams</sub> | 🟡 Medium | `数组` `哈希表` `字符串` | [JS](../../solutions/0049%20Group%20Anagrams/49%20Group%20Anagrams.js) · [题解](../../solutions/0049%20Group%20Anagrams/) |
| 20 | [有效的括号](../../solutions/0020%20Valid%20Parentheses/) <br><sub>Valid Parentheses</sub> | 🟢 Easy | `栈` `字符串` `括号序列` | [JS](../../solutions/0020%20Valid%20Parentheses/20%20Valid%20Parentheses.js) · [题解](../../solutions/0020%20Valid%20Parentheses/) |
| 125 | [验证回文串](../../solutions/0125%20Valid%20Palindrome/) <br><sub>Valid Palindrome</sub> | 🟢 Easy | `双指针` `字符串` | [JS](../../solutions/0125%20Valid%20Palindrome/125%20Valid%20Palindrome.js) · [题解](../../solutions/0125%20Valid%20Palindrome/) |
| 5 | [最长回文子串](../../solutions/0005%20Longest%20Palindromic%20Substring/) <br><sub>Longest Palindromic Substring</sub> | 🟡 Medium | `双指针` `字符串` `动态规划` | [JS](../../solutions/0005%20Longest%20Palindromic%20Substring/5%20Longest%20Palindromic%20Substring.js) · [题解](../../solutions/0005%20Longest%20Palindromic%20Substring/) |
| 647 | [回文子串](../../solutions/0647%20Palindromic%20Substrings/) <br><sub>Palindromic Substrings</sub> | 🟡 Medium | `双指针` `字符串` `动态规划` | [JS](../../solutions/0647%20Palindromic%20Substrings/647%20Palindromic%20Substrings.js) · [题解](../../solutions/0647%20Palindromic%20Substrings/) |
| 271 | [字符串的编码与解码](../../solutions/0271%20Encode%20and%20Decode%20Strings/) <br><sub>Encode and Decode Strings 🔒</sub> | 🟡 Medium | `设计` `数组` `字符串` | [JS](../../solutions/0271%20Encode%20and%20Decode%20Strings/271%20Encode%20and%20Decode%20Strings.js) · [题解](../../solutions/0271%20Encode%20and%20Decode%20Strings/) |

## 树与字典树 / Tree & Trie (14)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 104 | [二叉树的最大深度](../../solutions/0104%20Maximum%20Depth%20of%20Binary%20Tree/) <br><sub>Maximum Depth of Binary Tree</sub> | 🟢 Easy | `树` `深度优先搜索` `广度优先搜索` | [JS](../../solutions/0104%20Maximum%20Depth%20of%20Binary%20Tree/104%20Maximum%20Depth%20of%20Binary%20Tree.js) · [题解](../../solutions/0104%20Maximum%20Depth%20of%20Binary%20Tree/) |
| 100 | [相同的树](../../solutions/0100%20Same%20Tree/) <br><sub>Same Tree</sub> | 🟢 Easy | `树` `深度优先搜索` `广度优先搜索` | [JS](../../solutions/0100%20Same%20Tree/100%20Same%20Tree.js) · [题解](../../solutions/0100%20Same%20Tree/) |
| 226 | [翻转二叉树](../../solutions/0226%20Invert%20Binary%20Tree/) <br><sub>Invert Binary Tree</sub> | 🟢 Easy | `树` `深度优先搜索` `广度优先搜索` | [JS](../../solutions/0226%20Invert%20Binary%20Tree/226%20Invert%20Binary%20Tree.js) · [题解](../../solutions/0226%20Invert%20Binary%20Tree/) |
| 124 | [二叉树中的最大路径和](../../solutions/0124%20Binary%20Tree%20Maximum%20Path%20Sum/) <br><sub>Binary Tree Maximum Path Sum</sub> | 🔴 Hard | `树` `深度优先搜索` `动态规划` | [JS](../../solutions/0124%20Binary%20Tree%20Maximum%20Path%20Sum/124%20Binary%20Tree%20Maximum%20Path%20Sum.js) · [题解](../../solutions/0124%20Binary%20Tree%20Maximum%20Path%20Sum/) |
| 102 | [二叉树的层序遍历](../../solutions/0102%20Binary%20Tree%20Level%20Order%20Traversal/) <br><sub>Binary Tree Level Order Traversal</sub> | 🟡 Medium | `树` `广度优先搜索` `二叉树` | [JS](../../solutions/0102%20Binary%20Tree%20Level%20Order%20Traversal/102%20Binary%20Tree%20Level%20Order%20Traversal.js) · [题解](../../solutions/0102%20Binary%20Tree%20Level%20Order%20Traversal/) |
| 297 | [二叉树的序列化与反序列化](../../solutions/0297%20Serialize%20and%20Deserialize%20Binary%20Tree/) <br><sub>Serialize and Deserialize Binary Tree</sub> | 🔴 Hard | `树` `深度优先搜索` `广度优先搜索` | [JS](../../solutions/0297%20Serialize%20and%20Deserialize%20Binary%20Tree/297%20Serialize%20and%20Deserialize%20Binary%20Tree.js) · [题解](../../solutions/0297%20Serialize%20and%20Deserialize%20Binary%20Tree/) |
| 572 | [另一棵树的子树](../../solutions/0572%20Subtree%20of%20Another%20Tree/) <br><sub>Subtree of Another Tree</sub> | 🟢 Easy | `树` `深度优先搜索` `二叉树` | [JS](../../solutions/0572%20Subtree%20of%20Another%20Tree/572%20Subtree%20of%20Another%20Tree.js) · [题解](../../solutions/0572%20Subtree%20of%20Another%20Tree/) |
| 105 | [从前序与中序遍历序列构造二叉树](../../solutions/0105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal/) <br><sub>Construct Binary Tree from Preorder and Inorder Traversal</sub> | 🟡 Medium | `树` `数组` `哈希表` | [JS](../../solutions/0105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal/105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal.js) · [题解](../../solutions/0105%20Construct%20Binary%20Tree%20from%20Preorder%20and%20Inorder%20Traversal/) |
| 98 | [验证二叉搜索树](../../solutions/0098%20Validate%20Binary%20Search%20Tree/) <br><sub>Validate Binary Search Tree</sub> | 🟡 Medium | `树` `深度优先搜索` `二叉搜索树` | [JS](../../solutions/0098%20Validate%20Binary%20Search%20Tree/98%20Validate%20Binary%20Search%20Tree.js) · [题解](../../solutions/0098%20Validate%20Binary%20Search%20Tree/) |
| 230 | [二叉搜索树中第 K 小的元素](../../solutions/0230%20Kth%20Smallest%20Element%20in%20a%20BST/) <br><sub>Kth Smallest Element in a BST</sub> | 🟡 Medium | `树` `深度优先搜索` `二叉搜索树` | [JS](../../solutions/0230%20Kth%20Smallest%20Element%20in%20a%20BST/230%20Kth%20Smallest%20Element%20in%20a%20BST.js) · [题解](../../solutions/0230%20Kth%20Smallest%20Element%20in%20a%20BST/) |
| 235 | [二叉搜索树的最近公共祖先](../../solutions/0235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree/) <br><sub>Lowest Common Ancestor of a Binary Search Tree</sub> | 🟡 Medium | `树` `深度优先搜索` `二叉搜索树` | [JS](../../solutions/0235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree/235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree.js) · [题解](../../solutions/0235%20Lowest%20Common%20Ancestor%20of%20a%20Binary%20Search%20Tree/) |
| 208 | [实现 Trie (前缀树)](../../solutions/0208%20Implement%20Trie%20%28Prefix%20Tree%29/) <br><sub>Implement Trie (Prefix Tree)</sub> | 🟡 Medium | `设计` `字典树` `哈希表` | [JS](../../solutions/0208%20Implement%20Trie%20%28Prefix%20Tree%29/208%20Implement%20Trie%20%28Prefix%20Tree%29.js) · [题解](../../solutions/0208%20Implement%20Trie%20%28Prefix%20Tree%29/) |
| 211 | [添加与搜索单词 - 数据结构设计](../../solutions/0211%20Design%20Add%20and%20Search%20Words%20Data%20Structure/) <br><sub>Design Add and Search Words Data Structure</sub> | 🟡 Medium | `深度优先搜索` `设计` `字典树` | [JS](../../solutions/0211%20Design%20Add%20and%20Search%20Words%20Data%20Structure/211%20Design%20Add%20and%20Search%20Words%20Data%20Structure.js) · [题解](../../solutions/0211%20Design%20Add%20and%20Search%20Words%20Data%20Structure/) |
| 212 | [单词搜索 II](../../solutions/0212%20Word%20Search%20II/) <br><sub>Word Search II</sub> | 🔴 Hard | `字典树` `数组` `字符串` | [JS](../../solutions/0212%20Word%20Search%20II/212%20Word%20Search%20II.js) · [题解](../../solutions/0212%20Word%20Search%20II/) |

## 堆 / Heap (2)

| # | Problem / 题目 | Difficulty | Tags | Solution |
|:---:|:---|:---:|:---|:---:|
| 347 | [前 K 个高频元素](../../solutions/0347%20Top%20K%20Frequent%20Elements/) <br><sub>Top K Frequent Elements</sub> | 🟡 Medium | `数组` `哈希表` `分治` | [JS](../../solutions/0347%20Top%20K%20Frequent%20Elements/347%20Top%20K%20Frequent%20Elements.js) · [题解](../../solutions/0347%20Top%20K%20Frequent%20Elements/) |
| 295 | [数据流的中位数](../../solutions/0295%20Find%20Median%20from%20Data%20Stream/) <br><sub>Find Median from Data Stream</sub> | 🔴 Hard | `设计` `双指针` `数据流` | [JS](../../solutions/0295%20Find%20Median%20from%20Data%20Stream/295%20Find%20Median%20from%20Data%20Stream.js) · [题解](../../solutions/0295%20Find%20Median%20from%20Data%20Stream/) |
