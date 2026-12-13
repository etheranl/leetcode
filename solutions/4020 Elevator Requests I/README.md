# [4020. 电梯请求 I (Elevator Requests I)](https://leetcode.cn/problems/elevator-requests-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/elevator-requests-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/elevator-requests-i/description/) | 源码：[JavaScript](./4020%20Elevator%20Requests%20I.js) · [Go](./4020%20Elevator%20Requests%20I.go) · [Rust](./4020%20Elevator%20Requests%20I.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，表示一栋楼房的楼层数，楼层编号从 0 到 <code>n - 1</code> 。</p>

<p>同时给你一个整数数组 <code>requests</code> ，其中 <code>requests</code> 表示楼层请求的序列。</p>

<p>一部电梯初始在 0 层，遵循以下规则：</p>

<ul>
	<li>电梯每秒移动一层。</li>
	<li>电梯按给定的顺序处理请求。</li>
	<li>如果电梯已经在请求的楼层，则不需要移动。</li>
	<li>处理完一个请求后，电梯立即开始向下一个请求的楼层移动。</li>
</ul>

<p>返回处理所有请求所需的 <strong>总时间</strong> （以秒为单位）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, requests = [2,1,4,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>requests[0] = 2</code>：从 0 层移动到 2 层需要 2 秒。</li>
	<li><code>requests[1] = 1</code>：从 2 层移动到 1 层需要 1 秒。</li>
	<li><code>requests[2] = 4</code>：从 1 层移动到 4 层需要 3 秒。</li>
	<li><code>requests[3] = 3</code>：从 4 层移动到 3 层需要 1 秒。</li>
</ul>

<p>所需的总时间是 <code>2 + 1 + 3 + 1 = 7</code> 秒。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, requests = [2,0,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>requests[0] = 2</code>：从 0 层移动到 2 层需要 2 秒。</li>
	<li><code>requests[1] = 0</code>：从 2 层移动到 0 层需要 2 秒。</li>
	<li><code>requests[2] = 0</code>：不需要移动。</li>
</ul>

<p>所需的总时间是 <code>2 + 2 + 0 = 4</code> 秒。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= requests.length &lt;= 100</code></li>
	<li><code>0 &lt;= requests[i] &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 请求顺序已经给定，电梯必须按该顺序移动，没有改序的余地。
>
> 相邻两次请求之间的耗时即楼层差的绝对值；从 $0$ 层出发的第一段恰为 $\textit{requests}[0]$。
>
> 把这些差值累加即为总时间，线性扫描即可。

电梯从 $0$ 层出发，按给定顺序处理请求。相邻两次请求之间的移动时间为两层楼层编号之差的绝对值。第一个请求从 $0$ 层到 $\textit{requests}[0]$，耗时即为 $\textit{requests}[0]$；之后将相邻请求的楼层差绝对值累加即可。

时间复杂度 $O(m)$，空间复杂度 $O(1)$。其中 $m$ 是请求的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The request order is fixed, so the elevator has no choice of permutation.
>
> Travel time between consecutive requests is the absolute floor difference; the first leg from floor $0$ is exactly $\textit{requests}[0]$.
>
> Summing those differences is the total time and needs only a linear scan.

The elevator starts at floor $0$ and serves requests in the given order. The travel time between two consecutive requests is the absolute difference of their floor numbers. The first request goes from floor $0$ to $\textit{requests}[0]$, which takes $\textit{requests}[0]$ seconds. Then we add the absolute differences of adjacent requests.

The time complexity is $O(m)$, and the space complexity is $O(1)$, where $m$ is the number of requests.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入楼层上限 n 与请求序列 requests"]) --> A["初始在 0 层, 初始化耗时 ans = requests[0]"]
    A --> B["下标 i 从 1 遍历至末尾"]
    B --> C["累加相邻请求距离 |requests[i] - requests[i-1]|"]
    C --> D{"是否到达序列末尾?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回总移动时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4020 Elevator Requests I.js](./4020%20Elevator%20Requests%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/elevator-requests-i/description/
 */

/**
 * @param {number} n
 * @param {number[]} requests
 * @return {number}
 */
function elevatorRequests(n, requests) {
    let ans = requests[0];
    for(let i = 1; i < requests.length; ++i){
        ans += Math.abs(requests[i] - requests[i - 1]);
    }
    return ans;
}
```

### Go

> 源码：[4020 Elevator Requests I.go](./4020%20Elevator%20Requests%20I.go)

```go
// @desc see:https://leetcode.com/problems/elevator-requests-i/description/

func elevatorRequests(n int, requests []int) int {
	ans := requests[0]
	for i, x := range requests[1:] {
		ans += abs(x - requests[i])
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[4020 Elevator Requests I.rs](./4020%20Elevator%20Requests%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/elevator-requests-i/description/

impl Solution {
    pub fn elevator_requests(n: i32, requests: Vec<i32>) -> i32 {
        _ = n;

        let mut result = 0;
        let mut prev = 0;

        for request in requests {
            result += request.abs_diff(prev);
            prev = request;
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4020](https://leetcode.cn/problems/elevator-requests-i/description/) · [LeetCode #4020](https://leetcode.com/problems/elevator-requests-i/description/)。
