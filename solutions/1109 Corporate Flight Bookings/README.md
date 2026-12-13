# [1109. 航班预订统计 (Corporate Flight Bookings)](https://leetcode.cn/problems/corporate-flight-bookings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/corporate-flight-bookings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/corporate-flight-bookings/description/) | 源码：[JavaScript](./1109%20Corporate%20Flight%20Bookings.js) · [Go](./1109%20Corporate%20Flight%20Bookings.go) · [Rust](./1109%20Corporate%20Flight%20Bookings.rs)

## 题目描述

<p>这里有&nbsp;<code>n</code>&nbsp;个航班，它们分别从 <code>1</code> 到 <code>n</code> 进行编号。</p>

<p>有一份航班预订表&nbsp;<code>bookings</code> ，表中第&nbsp;<code>i</code>&nbsp;条预订记录&nbsp;<code>bookings[i] = [first<sub>i</sub>, last<sub>i</sub>, seats<sub>i</sub>]</code>&nbsp;意味着在从 <code>first<sub>i</sub></code>&nbsp;到 <code>last<sub>i</sub></code> （<strong>包含</strong> <code>first<sub>i</sub></code> 和 <code>last<sub>i</sub></code> ）的 <strong>每个航班</strong> 上预订了 <code>seats<sub>i</sub></code>&nbsp;个座位。</p>

<p>请你返回一个长度为 <code>n</code> 的数组&nbsp;<code>answer</code>，里面的元素是每个航班预定的座位总数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>bookings = [[1,2,10],[2,3,20],[2,5,25]], n = 5
<strong>输出：</strong>[10,55,45,25,25]
<strong>解释：</strong>
航班编号        1   2   3   4   5
预订记录 1 ：   10  10
预订记录 2 ：       20  20
预订记录 3 ：       25  25  25  25
总座位数：      10  55  45  25  25
因此，answer = [10,55,45,25,25]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>bookings = [[1,2,10],[2,2,15]], n = 2
<strong>输出：</strong>[10,25]
<strong>解释：</strong>
航班编号        1   2
预订记录 1 ：   10  10
预订记录 2 ：       15
总座位数：      10  25
因此，answer = [10,25]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= bookings.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>bookings[i].length == 3</code></li>
	<li><code>1 &lt;= first<sub>i</sub> &lt;= last<sub>i</sub> &lt;= n</code></li>
	<li><code>1 &lt;= seats<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 每次预订给闭区间 $[\textit{first},\textit{last}]$ 加上同一增量。若对区间内每个航班逐格修改，总时间与区间长度之和成正比，最坏达 $O(nm)$。
>
> 差分数组在左端点 $+\textit{seats}$、在 $\textit{last}+1$ 处 $-\textit{seats}$，把一次区间更新降为两次单点操作；最后对差分数组求前缀和，即还原每个航班的座位数。

我们注意到，每一次预订都是在某个区间 `[first, last]` 内的所有航班上预订了 $\textit{seats}$ 个座位。因此，我们可以利用差分数组的思想，对于每一次预订，将 $\textit{first}$ 位置的数加上 $\textit{seats}$，将 `last + 1` 位置的数减去 $\textit{seats}$。最后，对差分数组求前缀和，即可得到每个航班预定的座位总数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为航班数。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Each booking adds the same amount on the closed range $[\textit{first},\textit{last}]$. Updating every flight in the range costs time proportional to the sum of lengths, worst-case $O(nm)$.
>
> A difference array adds $\textit{seats}$ at the left endpoint and subtracts it at $\textit{last}+1$, so each range update is two point updates. A final prefix sum restores the booked seats on every flight.

We notice that each booking is for $\textit{seats}$ seats on all flights within a certain interval `[first, last]`. Therefore, we can use the idea of a difference array. For each booking, we add $\textit{seats}$ to the number at the $\textit{first}$ position and subtract $\textit{seats}$ from the number at the `last + 1` position. Finally, we calculate the prefix sum of the difference array to get the total number of seats booked for each flight.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of flights.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 bookings 与航班数 n"]) --> A["初始化长度为 n 的差分数组 ans = 0"]
    A --> B["遍历每条预订 [first, last, seats]"]
    B --> C["左端点 ans[first - 1] += seats"]
    C --> D{"last 小于 n?"}
    D -->|"是"| E["右端点后一位 ans[last] -= seats"]
    D -->|"否"| B
    E -->|"继续"| B
    B -->|"处理完预订"| F["从 i = 1 起求前缀和 ans[i] += ans[i - 1]"]
    F --> Z(["返回各航班总预订座位数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1109 Corporate Flight Bookings.js](./1109%20Corporate%20Flight%20Bookings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/corporate-flight-bookings/description/
 */

/**
 * @param {number[][]} bookings
 * @param {number} n
 * @return {number[]}
 */
var corpFlightBookings = function (bookings, n) {
    const ans = new Array(n).fill(0);
    for (const [first, last, seats] of bookings) {
        ans[first - 1] += seats;
        if (last < n) {
            ans[last] -= seats;
        }
    }
    for (let i = 1; i < n; ++i) {
        ans[i] += ans[i - 1];
    }
    return ans;
};
```

### Go

> 源码：[1109 Corporate Flight Bookings.go](./1109%20Corporate%20Flight%20Bookings.go)

```go
// @desc see:https://leetcode.com/problems/corporate-flight-bookings/description/

func corpFlightBookings(bookings [][]int, n int) []int {
	ans := make([]int, n)
	for _, e := range bookings {
		first, last, seats := e[0], e[1], e[2]
		ans[first-1] += seats
		if last < n {
			ans[last] -= seats
		}
	}
	for i := 1; i < n; i++ {
		ans[i] += ans[i-1]
	}
	return ans
}
```

### Rust

> 源码：[1109 Corporate Flight Bookings.rs](./1109%20Corporate%20Flight%20Bookings.rs)

```rust
// @desc see:https://leetcode.com/problems/corporate-flight-bookings/description/

impl Solution {
    #[allow(dead_code)]
    pub fn corp_flight_bookings(bookings: Vec<Vec<i32>>, n: i32) -> Vec<i32> {
        let mut ans = vec![0; n as usize];

        // Build the difference vector first
        for b in &bookings {
            let (l, r) = ((b[0] as usize) - 1, (b[1] as usize) - 1);
            ans[l] += b[2];
            if r < (n as usize) - 1 {
                ans[r + 1] -= b[2];
            }
        }

        // Build the prefix sum vector based on the difference vector
        for i in 1..n as usize {
            ans[i] += ans[i - 1];
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1109](https://leetcode.cn/problems/corporate-flight-bookings/description/) · [LeetCode #1109](https://leetcode.com/problems/corporate-flight-bookings/description/)。
