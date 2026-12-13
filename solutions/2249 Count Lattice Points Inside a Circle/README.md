# [2249. 统计圆内格点数目 (Count Lattice Points Inside a Circle)](https://leetcode.cn/problems/count-lattice-points-inside-a-circle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`哈希表`、`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-lattice-points-inside-a-circle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-lattice-points-inside-a-circle/description/) | 源码：[JavaScript](./2249%20Count%20Lattice%20Points%20Inside%20a%20Circle.js) · [Go](./2249%20Count%20Lattice%20Points%20Inside%20a%20Circle.go) · [Rust](./2249%20Count%20Lattice%20Points%20Inside%20a%20Circle.rs)

## 题目描述

<p>给你一个二维整数数组 <code>circles</code> ，其中 <code>circles[i] = [x<sub>i</sub>, y<sub>i</sub>, r<sub>i</sub>]</code> 表示网格上圆心为 <code>(x<sub>i</sub>, y<sub>i</sub>)</code> 且半径为 <code>r<sub>i</sub></code> 的第 <code>i</code> 个圆，返回出现在<strong> 至少一个 </strong>圆内的 <strong>格点数目</strong> 。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>格点</strong> 是指整数坐标对应的点。</li>
	<li><strong>圆周上的点</strong> 也被视为出现在圆内的点。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/exa-11.png" style="width: 300px; height: 300px;" /></p>

<pre>
<strong>输入：</strong>circles = [[2,2,1]]
<strong>输出：</strong>5
<strong>解释：</strong>
给定的圆如上图所示。
出现在圆内的格点为 (1, 2)、(2, 1)、(2, 2)、(2, 3) 和 (3, 2)，在图中用绿色标识。
像 (1, 1) 和 (1, 3) 这样用红色标识的点，并未出现在圆内。
因此，出现在至少一个圆内的格点数目是 5 。</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/exa-22.png" style="width: 300px; height: 300px;" /></p>

<pre>
<strong>输入：</strong>circles = [[2,2,2],[3,4,1]]
<strong>输出：</strong>16
<strong>解释：</strong>
给定的圆如上图所示。
共有 16 个格点出现在至少一个圆内。
其中部分点的坐标是 (0, 2)、(2, 0)、(2, 4)、(3, 2) 和 (4, 4) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= circles.length &lt;= 200</code></li>
	<li><code>circles[i].length == 3</code></li>
	<li><code>1 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 100</code></li>
	<li><code>1 &lt;= r<sub>i</sub> &lt;= min(x<sub>i</sub>, y<sub>i</sub>)</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 统计至少被一个圆覆盖的整点。圆至多 $200$ 个，坐标与半径不超过 $100$，整点范围很小。对每个圆枚举其外接正方形再判重，需要去重集合；对边界盒内每个整点测试是否落入任一圆，实现更直接。
>
> 取所有 $x+r$、 $y+r$ 的最大值作为枚举上界，对每个 $(i,j)$ 检查是否存在圆满足距离平方不超过 $r^2$，命中即计数并跳出。 $O(X \times Y \times n)$ 在本题范围内可通过。

枚举所有的格点，判断其是否在圆内，如果在圆内，则答案加一。

枚举的时候，可以将所有圆的最大横纵坐标求出来，作为枚举的上界。

时间复杂度 $O(X \times Y \times n)$，空间复杂度 $O(1)$。其中 $X$ 和 $Y$ 分别为所有圆的最大横纵坐标，而 $n$ 为圆的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count lattice points covered by at least one circle. There are at most $200$ circles and coordinates stay within $100$, so the bounding box is small. Enumerating each disk and deduplicating needs a set; testing each lattice point against the circles is simpler.
>
> The box runs to $\max(x+r)$ and $\max(y+r)$. For each $(i,j)$ check whether some circle satisfies the squared-distance test, count it, and break. $O(X \times Y \times n)$ fits the limits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入圆列表 circles"]) --> A["求全部圆右边界 mx 与上边界 my"]
    A --> B["枚举边界框内整点 (i, j)"]
    B --> C["遍历各个圆 (x, y, r)"]
    C --> D{"(i-x)² + (j-y)² ≤ r²?"}
    D -->|"是"| E["计数加一并跳至下个整点"]
    D -->|"否"| C
    E --> B
    B -->|"枚举结束"| Z(["返回圆内格点总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2249 Count Lattice Points Inside a Circle.js](./2249%20Count%20Lattice%20Points%20Inside%20a%20Circle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-lattice-points-inside-a-circle/description/
 */

/**
 * @param {number[][]} circles
 * @return {number}
 */
function countLatticePoints(circles) {
    let mx = 0;
    let my = 0;
    for (const [x, y, r] of circles){
        mx = Math.max(mx, x + r);
        my = Math.max(my, y + r);
    }
    let ans = 0;
    for(let i = 0; i <= mx; ++i){
        for(let j = 0; j <= my; ++j){
            for (const [x, y, r] of circles){
                const dx = i - x;
                const dy = j - y;
                if (dx * dx + dy * dy <= r * r) {
                    ++ans;
                    break;
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2249 Count Lattice Points Inside a Circle.go](./2249%20Count%20Lattice%20Points%20Inside%20a%20Circle.go)

```go
// @desc see:https://leetcode.com/problems/count-lattice-points-inside-a-circle/description/

func countLatticePoints(circles [][]int) (ans int) {
	mx, my := 0, 0
	for _, c := range circles {
		mx = max(mx, c[0]+c[2])
		my = max(my, c[1]+c[2])
	}
	for i := 0; i <= mx; i++ {
		for j := 0; j <= my; j++ {
			for _, c := range circles {
				dx, dy := i-c[0], j-c[1]
				if dx*dx+dy*dy <= c[2]*c[2] {
					ans++
					break
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[2249 Count Lattice Points Inside a Circle.rs](./2249%20Count%20Lattice%20Points%20Inside%20a%20Circle.rs)

```rust
// @desc see:https://leetcode.com/problems/count-lattice-points-inside-a-circle/description/

impl Solution {
    pub fn count_lattice_points(circles: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2249](https://leetcode.cn/problems/count-lattice-points-inside-a-circle/description/) · [LeetCode #2249](https://leetcode.com/problems/count-lattice-points-inside-a-circle/description/)。
