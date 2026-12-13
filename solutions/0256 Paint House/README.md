# [256. 粉刷房子 (Paint House) 🔒](https://leetcode.cn/problems/paint-house/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/paint-house/description/) · [LeetCode 英文题面](https://leetcode.com/problems/paint-house/description/) | 源码：[JavaScript](./256%20Paint%20House.js) · [Go](./256%20Paint%20House.go) · [Rust](./256%20Paint%20House.rs)

## 题目描述

<p>假如有一排房子，共 <code>n</code> 个，每个房子可以被粉刷成红色、蓝色或者绿色这三种颜色中的一种，你需要粉刷所有的房子并且使其相邻的两个房子颜色不能相同。</p>

<p>当然，因为市场上不同颜色油漆的价格不同，所以房子粉刷成不同颜色的花费成本也是不同的。每个房子粉刷成不同颜色的花费是以一个 <code>n x 3</code><em> </em>的正整数矩阵 <code>costs</code> 来表示的。</p>

<p>例如，<code>costs[0][0]</code> 表示第 0 号房子粉刷成红色的成本花费；<code>costs[1][2]</code> 表示第 1 号房子粉刷成绿色的花费，以此类推。</p>

<p>请计算出粉刷完所有房子最少的花费成本。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong>costs = [[17,2,17],[16,16,5],[14,3,19]]
<strong>输出: </strong>10
<strong>解释: </strong>将 0 号房子粉刷成蓝色，1 号房子粉刷成绿色，2 号房子粉刷成蓝色<strong>。</strong>
     最少花费: 2 + 5 + 3 = 10。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入: </strong>costs = [[7,6,2]]
<strong>输出: 2</strong>
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>costs.length == n</code></li>
	<li><code>costs[i].length == 3</code></li>
	<li><code>1 <= n <= 100</code></li>
	<li><code>1 <= costs[i][j] <= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 相邻房屋颜色不能相同，枚举着色方案过多。第 $i$ 间选某色的最小花费，只依赖上一间另外两色的最小花费。
>
> 用三个变量滚动记录刷成三种颜色的累计最小代价，最后取最小者。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 表示房子的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent houses cannot share a color, so listing paintings is too large. The best cost of color $c$ on house $i$ depends only on the other two colors on house $i-1$.
>
> Three rolling variables store the best totals for the three colors; the answer is their minimum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入各房刷三色代价矩阵 costs"]) --> A["初始化累计最小代价 a=0, b=0, c=0"]
    A --> B["依次遍历每间房子代价 [ca, cb, cc]"]
    B --> C["并行计算选三色新代价: 当前色代价加另两色较小者"]
    C --> D["滚动更新 (a, b, c) 为新代价"]
    D --> E{"还有下一间房子?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回 min(a, b, c)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[256 Paint House.js](./256%20Paint%20House.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/paint-house/description/
 */

/**
 * @param {number[][]} costs
 * @return {number}
 */
var minCost = function (costs) {
    let [a, b, c] = [0, 0, 0];
    for (let [ca, cb, cc] of costs) {
        [a, b, c] = [Math.min(b, c) + ca, Math.min(a, c) + cb, Math.min(a, b) + cc];
    }
    return Math.min(a, b, c);
};
```

### Go

> 源码：[256 Paint House.go](./256%20Paint%20House.go)

```go
// @desc see:https://leetcode.com/problems/paint-house/description/

func minCost(costs [][]int) int {
	r, g, b := 0, 0, 0
	for _, cost := range costs {
		_r, _g, _b := r, g, b
		r = min(_g, _b) + cost[0]
		g = min(_r, _b) + cost[1]
		b = min(_r, _g) + cost[2]
	}
	return min(r, min(g, b))
}
```

### Rust

> 源码：[256 Paint House.rs](./256%20Paint%20House.rs)

```rust
// @desc see:https://leetcode.com/problems/paint-house/description/

impl Solution {
    pub fn min_cost(costs: Vec<Vec<i32>>) -> i32 {
        let n = costs.len();
        if n == 0 {
            return 0;
        }
        let mut r = costs[0][0];
        let mut g = costs[0][1];
        let mut b = costs[0][2];
        for i in 1..n {
            let rr = i32::min(g, b) + costs[i][0];
            let gg = i32::min(r, b) + costs[i][1];
            let bb = i32::min(r, g) + costs[i][2];
            r = rr;
            g = gg;
            b = bb;
        }
        let mut res: Vec<i32> = [r, g, b].to_vec();
        res.sort_unstable();
        res[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #256](https://leetcode.cn/problems/paint-house/description/) · [LeetCode #256](https://leetcode.com/problems/paint-house/description/)。
