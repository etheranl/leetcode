# [3015. 按距离统计房屋对数目 I (Count the Number of Houses at a Certain Distance I)](https://leetcode.cn/problems/count-the-number-of-houses-at-a-certain-distance-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-houses-at-a-certain-distance-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/description/) | 源码：[JavaScript](./3015%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20I.js) · [Go](./3015%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20I.go) · [Rust](./3015%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20I.rs)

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
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= x, y &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n \le 100$，任意两点最短路可用枚举。图是一条链外加边 $(x,y)$。
>
> $i$ 到 $j$ 的最短路只有三种：沿链、 $i \to x \to y \to j$，以及 $i \to y \to x \to j$。
>
> 枚举有序对并在三种距离中取最小，将对应桶加 $2$ 以同时计入 $(j,i)$。

我们可以枚举每个点对 $(i, j)$，那么从 $i$ 到 $j$ 的最短距离为 $\min(|i - j|, |i - x| + 1 + |j - y|, |i - y| + 1 + |j - x|)$，我们将该距离的出现次数加 $2$，因为 $(i, j)$ 和 $(j, i)$ 都是满足要求的点对。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是题目给定的 $n$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $n \le 100$, so every pair can be enumerated. The graph is a path plus the extra edge $(x,y)$.
>
> The shortest $i$– $j$ path is the minimum of the path distance and the two routes that use the extra edge in either direction.
>
> We enumerate ordered pairs, take that minimum, and add $2$ to the corresponding bucket for $(i,j)$ and $(j,i)$.

We can enumerate each pair of points $(i, j)$. The shortest distance from $i$ to $j$ is $\min(|i - j|, |i - x| + 1 + |j - y|, |i - y| + 1 + |j - x|)$. We add $2$ to the count of this distance because both $(i, j)$ and $(j, i)$ are valid pairs of points.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the $n$ given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, x, y"]) --> A["初始化长度为 n 的计数数组 ans"]
    A --> B["枚举有序房屋对 (i, j), i 小于 j"]
    B --> C["求直连、经 x→y、经 y→x 的最小距离 d"]
    C --> D["ans[d - 1] 累加 2"]
    D --> E{"枚举完所有点对?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3015 Count the Number of Houses at a Certain Distance I.js](./3015%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number[]}
 */
function countOfPairs(n, x, y) {
    const ans = Array(n).fill(0);
    x--;
    y--;
    for(let i = 0; i < n; ++i){
        for(let j = i + 1; j < n; ++j){
            const a = j - i;
            const b = Math.abs(x - i) + Math.abs(y - j) + 1;
            const c = Math.abs(y - i) + Math.abs(x - j) + 1;
            ans[Math.min(a, b, c) - 1] += 2;
        }
    }
    return ans;
}
```

### Go

> 源码：[3015 Count the Number of Houses at a Certain Distance I.go](./3015%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/description/

func countOfPairs(n int, x int, y int) []int {
	ans := make([]int, n)
	x, y = x-1, y-1
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			a := j - i
			b := abs(x-i) + abs(y-j) + 1
			c := abs(x-j) + abs(y-i) + 1
			ans[min(a, min(b, c))-1] += 2
		}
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

> 源码：[3015 Count the Number of Houses at a Certain Distance I.rs](./3015%20Count%20the%20Number%20of%20Houses%20at%20a%20Certain%20Distance%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/description/

impl Solution {
    pub fn count_of_pairs(n: i32, x: i32, y: i32) -> Vec<i32> {
        let n_us = n as usize;
        let mut ans = vec![0; n_us];
        let x = x - 1;
        let y = y - 1;
        for i in 0..n {
            for j in (i + 1)..n {
                let a = j - i;
                let b = (x - i).abs() + (y - j).abs() + 1;
                let c = (x - j).abs() + (y - i).abs() + 1;
                let d = a.min(b).min(c) as usize;
                ans[d - 1] += 2;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3015](https://leetcode.cn/problems/count-the-number-of-houses-at-a-certain-distance-i/description/) · [LeetCode #3015](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/description/)。
