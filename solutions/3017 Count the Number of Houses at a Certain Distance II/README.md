# [3017. 按距离统计房屋对数目 II (Count the Number of Houses at a Certain Distance II)](https://leetcode.cn/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/) | 源码：[JavaScript](./3017%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20II.js) · [Go](./3017%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20II.go) · [Rust](./3017%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20II.rs)

## 题目描述

<p>给你三个<strong> 正整数 </strong><code>n</code> 、<code>x</code> 和 <code>y</code> 。</p>

<p>在城市中，存在编号从 <code>1</code> 到 <code>n</code> 的房屋，由 <code>n</code> 条街道相连。对所有 <code>1 &lt;= i &lt; n</code> ，都存在一条街道连接编号为 <code>i</code> 的房屋与编号为 <code>i + 1</code> 的房屋。另存在一条街道连接编号为 <code>x</code> 的房屋与编号为 <code>y</code> 的房屋。</p>

<p>对于每个 <code>k</code>（<code>1 &lt;= k &lt;= n</code>），你需要找出所有满足要求的 <strong>房屋对 </strong><code>[house<sub>1</sub>, house<sub>2</sub>]</code> ，即从 <code>house<sub>1</sub></code> 到 <code>house<sub>2</sub></code> 需要经过的<strong> 最少</strong> 街道数为 <code>k</code> 。</p>

<p>返回一个下标从 <strong>1</strong> 开始且长度为 <code>n</code> 的数组 <code>result</code> ，其中 <code>result[k]</code> 表示所有满足要求的房屋对的数量，即从一个房屋到另一个房屋需要经过的<strong> 最少 </strong>街道数为 <code>k</code> 。</p>

<p><strong>注意</strong>，<code>x</code> 与 <code>y</code> 可以 <strong>相等 </strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/example2.png" style="width: 474px; height: 197px;" />
<pre>
<strong>输入：</strong>n = 3, x = 1, y = 3
<strong>输出：</strong>[6,0,0]
<strong>解释：</strong>让我们检视每个房屋对
- 对于房屋对 (1, 2)，可以直接从房屋 1 到房屋 2。
- 对于房屋对 (2, 1)，可以直接从房屋 2 到房屋 1。
- 对于房屋对 (1, 3)，可以直接从房屋 1 到房屋 3。
- 对于房屋对 (3, 1)，可以直接从房屋 3 到房屋 1。
- 对于房屋对 (2, 3)，可以直接从房屋 2 到房屋 3。
- 对于房屋对 (3, 2)，可以直接从房屋 3 到房屋 2。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/example3.png" style="width: 668px; height: 174px;" />
<pre>
<strong>输入：</strong>n = 5, x = 2, y = 4
<strong>输出：</strong>[10,8,2,0,0]
<strong>解释：</strong>对于每个距离 k ，满足要求的房屋对如下：
- 对于 k == 1，满足要求的房屋对有 (1, 2), (2, 1), (2, 3), (3, 2), (2, 4), (4, 2), (3, 4), (4, 3), (4, 5), 以及 (5, 4)。
- 对于 k == 2，满足要求的房屋对有 (1, 3), (3, 1), (1, 4), (4, 1), (2, 5), (5, 2), (3, 5), 以及 (5, 3)。
- 对于 k == 3，满足要求的房屋对有 (1, 5)，以及 (5, 1) 。
- 对于 k == 4 和 k == 5，不存在满足要求的房屋对。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/example5.png" style="width: 544px; height: 130px;" />
<pre>
<strong>输入：</strong>n = 4, x = 1, y = 1
<strong>输出：</strong>[6,4,2,0]
<strong>解释：</strong>对于每个距离 k ，满足要求的房屋对如下：
- 对于 k == 1，满足要求的房屋对有 (1, 2), (2, 1), (2, 3), (3, 2), (3, 4), 以及 (4, 3)。
- 对于 k == 2，满足要求的房屋对有 (1, 3), (3, 1), (2, 4), 以及 (4, 2)。
- 对于 k == 3，满足要求的房屋对有 (1, 4), 以及 (4, 1)。
- 对于 k == 4，不存在满足要求的房屋对。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= x, y &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n$ 升至 $10^5$，I 中 $O(n^2)$ 枚举不再可行。图仍是链加一条边，距离分布有封闭结构。
>
> 若 $|x-y| \le 1$，额外边无用，答案就是链上距离的计数。否则中间形成长为 $|x-y|+1$ 的环，两侧各有一条尾巴。
>
> 分别累加「纯链」「环内」「尾巴到环」三类点对的距离直方图，按环长奇偶处理直径上的折半，避免重复计数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n$ is now $10^5$, so the $O(n^2)$ enumeration of part I is gone. The graph is still a path plus one edge, and the distance histogram has a closed form.
>
> If $|x-y| \le 1$ the extra edge is useless and we count distances on a path. Otherwise a cycle of length $|x-y|+1$ appears, with a tail on each side.
>
> We add the histograms of path pairs, cycle pairs, and tail-to-cycle pairs, treating even/odd cycle length so the diameter is not double-counted.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, x, y"]) --> A["下标减 1 并保证 x ≤ y, 建差分数组 diff"]
    A --> B["遍历起点 i = 0 到 n - 1"]
    B --> C{"|x - y| ≤ 1 或无捷径收益?"}
    C -->|"是"| D["按纯链距离区间向 diff 加 2"]
    C -->|"否"| E["分段向 diff 累加环上与两端尾巴距离"]
    D --> F["扫描 diff 求前缀和得到各距离计数"]
    E --> F
    F --> Z(["返回答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3017 Count the Number of Houses at a Certain Distance II.js](./3017%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number[]}
 */
var countOfPairs = function(n, x, y) {
  x--;
  y--;
  if (x > y) {
    const t = x;
    x = y;
    y = t;
  }
  const diff = new Array(n).fill(0);
  const half0 = (y - x) >> 1;
  const half1 = (y - x + 1) >> 1;
  for (let i = 0; i < n; i++) {
    diff[0] += 2;
    const dx = Math.abs(i - x);
    const dy = Math.abs(i - y);
    diff[Math.min(dx, dy + 1)]++;
    diff[Math.min(dy, dx + 1)]++;
    diff[Math.min(i, dy + 1 + x)]--;
    diff[Math.min(n - 1 - i, dx + 1 + (n - 1 - y))]--;
    const outside = (x > i ? x - i : 0) + (i > y ? i - y : 0);
    diff[outside + half0]--;
    diff[outside + half1]--;
  }
  for (let i = 0; i + 1 < n; i++) {
    diff[i + 1] += diff[i];
  }
  return diff;
};
```

### Go

> 源码：[3017 Count the Number of Houses at a Certain Distance II.go](./3017%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/

func countOfPairs(n int, x int, y int) []int64 {
	if x > y {
		x, y = y, x
	}
	A := make([]int64, n)
	for i := 1; i <= n; i++ {
		A[0] += 2
		A[min(int64(i-1), int64(math.Abs(float64(i-y)))+int64(x))] -= 1
		A[min(int64(n-i), int64(math.Abs(float64(i-x)))+1+int64(n-y))] -= 1
		A[min(int64(math.Abs(float64(i-x))), int64(math.Abs(float64(y-i)))+1)] += 1
		A[min(int64(math.Abs(float64(i-x)))+1, int64(math.Abs(float64(y-i))))] += 1
		r := max(int64(x-i), 0) + max(int64(i-y), 0)
		A[r+int64((y-x+0)/2)] -= 1
		A[r+int64((y-x+1)/2)] -= 1
	}
	for i := 1; i < n; i++ {
		A[i] += A[i-1]
	}

	return A
}
```

### Rust

> 源码：[3017 Count the Number of Houses at a Certain Distance II.rs](./3017%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/

impl Solution {
    pub fn count_of_pairs(n: i32, mut x: i32, mut y: i32) -> Vec<i64> {
        if x > y {
            std::mem::swap(&mut x, &mut y);
        }
        let n_us = n as usize;
        let mut diff = vec![0i64; n_us];
        for i in 1..=n {
            diff[0] += 2;
            let d1 = (i - 1).min((i - y).abs() + x) as usize;
            let d2 = (n - i).min((i - x).abs() + 1 + n - y) as usize;
            let d3 = (i - x).abs().min((y - i).abs() + 1) as usize;
            let d4 = ((i - x).abs() + 1).min((y - i).abs()) as usize;
            diff[d1] -= 1;
            diff[d2] -= 1;
            diff[d3] += 1;
            diff[d4] += 1;
            let r = (x - i).max(0) + (i - y).max(0);
            diff[(r + (y - x) / 2) as usize] -= 1;
            diff[(r + (y - x + 1) / 2) as usize] -= 1;
        }
        for i in 1..n_us {
            diff[i] += diff[i - 1];
        }
        diff
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3017](https://leetcode.cn/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/) · [LeetCode #3017](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/description/)。
