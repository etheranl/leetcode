# [473. 火柴拼正方形 (Matchsticks to Square)](https://leetcode.cn/problems/matchsticks-to-square/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/matchsticks-to-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/matchsticks-to-square/description/) | 源码：[JavaScript](./473%20Matchsticks%20to%20Square.js) · [Go](./473%20Matchsticks%20to%20Square.go) · [Rust](./473%20Matchsticks%20to%20Square.rs)

## 题目描述

<p>你将得到一个整数数组 <code>matchsticks</code> ，其中 <code>matchsticks[i]</code> 是第 <code>i</code>&nbsp;个火柴棒的长度。你要用 <strong>所有的火柴棍</strong>&nbsp;拼成一个正方形。你 <strong>不能折断</strong> 任何一根火柴棒，但你可以把它们连在一起，而且每根火柴棒必须 <strong>使用一次</strong> 。</p>

<p>如果你能使这个正方形，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<p><img src="./images/matchsticks1-grid.jpg" /></p>

<pre>
<strong>输入:</strong> matchsticks = [1,1,2,2,2]
<strong>输出:</strong> true
<strong>解释:</strong> 能拼成一个边长为2的正方形，每边两根火柴。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> matchsticks = [3,3,3,3,4]
<strong>输出:</strong> false
<strong>解释:</strong> 不能用所有火柴拼成一个正方形。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= matchsticks.length &lt;= 15</code></li>
	<li><code>1 &lt;= matchsticks[i] &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 回溯

> **思考**
>
> 四边等长即总和能被 $4$ 整除，且没有一根超过边长。把火柴分配到四条边， $n\le 15$，朴素 $4^n$ 需剪枝。
>
> 从大到小放：当前棍尝试加入每条尚未超长的边，相同长度的边只试一次。边长或最大棍不合法则直接失败。
>
> 大棍先放更容易提前超限；相等边去重避免对称状态。

用 $\textit{edges}[i]$ 记录正方形每条边当前的长度，对于第 $u$ 根火柴，尝试把它加到 $\textit{edges}[i]$ 每条边，若加入后 $\textit{edges}[i]$ 不超过正方形期望长度 $x$，则继续往下递归 $u+1$ 根火柴。若所有火柴都能被加入，说明满足拼成正方形的要求。

这里对 $\textit{matchsticks}$ 从大到小排序，可以减少搜索次数。

时间复杂度 $O(4^n)$。其中 $n$ 表示 $\textit{matchsticks}$ 的长度。每根火柴可以被放入正方形的 $4$ 条边，共有 $n$ 根火柴。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A square needs a total divisible by $4$ and no stick longer than a side. Assigning $n\le 15$ sticks to four sides is $4^n$ without pruning.
>
> Place large sticks first: try each side that would not overflow, and skip a side equal to the previous one. Fail immediately on a bad total or a too-long stick.
>
> Large sticks overflow sooner; equal-side skipping removes symmetric states.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入火柴数组 matchsticks"]) --> A{"总和能否被 4 整除?"}
    A -->|"否"| Z(["返回 false"])
    A -->|"是"| B["算边长 side = sum / 4 并将火柴降序排序"]
    B --> C{"最长火柴大于 side?"}
    C -->|"是"| Z
    C -->|"否"| D["DFS 尝试将第 idx 根火柴放入 4 条边之一"]
    D --> E["放满则成功 超限或同长边已试过则剪枝回溯"]
    E --> F(["返回能否拼成正方形"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[473 Matchsticks to Square.js](./473%20Matchsticks%20to%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/matchsticks-to-square/description/
 */

/**
 * @param {number[]} matchsticks
 * @return {boolean}
 */
var makesquare = function (matchsticks) {
  const total = matchsticks.reduce((a, b) => a + b, 0);
  if (total % 4) return false;
  const side = total / 4, sides = [0, 0, 0, 0];
  matchsticks.sort((a, b) => b - a);
  if (matchsticks[0] > side) return false;
  const place = (index) => {
    if (index === matchsticks.length) return true;
    for (let i = 0; i < 4; i++) {
      if (sides[i] + matchsticks[index] > side || (i > 0 && sides[i] === sides[i - 1])) continue;
      sides[i] += matchsticks[index];
      if (place(index + 1)) return true;
      sides[i] -= matchsticks[index];
    }
    return false;
  };
  return place(0);
};
```

### Go

> 源码：[473 Matchsticks to Square.go](./473%20Matchsticks%20to%20Square.go)

```go
// @desc see:https://leetcode.com/problems/matchsticks-to-square/description/

func makesquare(matchsticks []int) bool {
	s := 0
	for _, v := range matchsticks {
		s += v
	}
	if s%4 != 0 {
		return false
	}
	sort.Sort(sort.Reverse(sort.IntSlice(matchsticks)))
	edges := make([]int, 4)
	var dfs func(u, x int) bool
	dfs = func(u, x int) bool {
		if u == len(matchsticks) {
			return true
		}
		for i := 0; i < 4; i++ {
			if i > 0 && edges[i-1] == edges[i] {
				continue
			}
			edges[i] += matchsticks[u]
			if edges[i] <= x && dfs(u+1, x) {
				return true
			}
			edges[i] -= matchsticks[u]
		}
		return false
	}
	return dfs(0, s/4)
}
```

### Rust

> 源码：[473 Matchsticks to Square.rs](./473%20Matchsticks%20to%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/matchsticks-to-square/description/

impl Solution {
    pub fn makesquare(matchsticks: Vec<i32>) -> bool {
        let mut matchsticks = matchsticks;

        fn dfs(matchsticks: &Vec<i32>, edges: &mut [i32; 4], u: usize, x: i32) -> bool {
            if u == matchsticks.len() {
                return true;
            }
            for i in 0..4 {
                if i > 0 && edges[i - 1] == edges[i] {
                    continue;
                }
                edges[i] += matchsticks[u];
                if edges[i] <= x && dfs(matchsticks, edges, u + 1, x) {
                    return true;
                }
                edges[i] -= matchsticks[u];
            }
            false
        }

        let sum: i32 = matchsticks.iter().sum();
        if sum % 4 != 0 {
            return false;
        }
        matchsticks.sort_by(|x, y| y.cmp(x));
        let mut edges = [0; 4];

        dfs(&matchsticks, &mut edges, 0, sum / 4)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #473](https://leetcode.cn/problems/matchsticks-to-square/description/) · [LeetCode #473](https://leetcode.com/problems/matchsticks-to-square/description/)。
