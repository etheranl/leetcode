# [956. 最高的广告牌 (Tallest Billboard)](https://leetcode.cn/problems/tallest-billboard/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`0-1 背包`、`中途相遇`
>
> [力扣中文题面](https://leetcode.cn/problems/tallest-billboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tallest-billboard/description/) | 源码：[JavaScript](./956%20Tallest%20Billboard.js) · [Go](./956%20Tallest%20Billboard.go) · [Rust](./956%20Tallest%20Billboard.rs)

## 题目描述

<p>你正在安装一个广告牌，并希望它高度最大。这块广告牌将有两个钢制支架，两边各一个。每个钢支架的高度必须相等。</p>

<p>你有一堆可以焊接在一起的钢筋 <code>rods</code>。举个例子，如果钢筋的长度为 <code>1</code>、<code>2</code> 和 <code>3</code>，则可以将它们焊接在一起形成长度为 <code>6</code>&nbsp;的支架。</p>

<p>返回 <em>广告牌的最大可能安装高度</em> 。如果没法安装广告牌，请返回 <code>0</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>[1,2,3,6]
<strong>输出：</strong>6
<strong>解释：</strong>我们有两个不相交的子集 {1,2,3} 和 {6}，它们具有相同的和 sum = 6。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>[1,2,3,4,5,6]
<strong>输出：</strong>10
<strong>解释：</strong>我们有两个不相交的子集 {2,3,5} 和 {4,6}，它们具有相同的和 sum = 10。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>[1,2]
<strong>输出：</strong>0
<strong>解释：</strong>没法安装广告牌，所以返回 0。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>0 &lt;= rods.length &lt;= 20</code></li>
	<li><code>1 &lt;= rods[i] &lt;= 1000</code></li>
	<li><code>sum(rods[i]) &lt;= 5000</code></li>
</ol>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 三分配钢筋：左柱、右柱或丢弃，使两柱等高且尽量高。 $n$ 不大但子集和较大，枚举 $3^n$ 不可行。状态只需“用到第 $i$ 根、当前高度差 $j$”的最大共同高度。三选一转移，差为 $0$ 时即为可行高度。记忆化避免重复。

我们设计一个函数 $\textit{dfs}(i, j)$，表示从第 $i$ 根钢筋开始，且当前高度差为 $j$ 时，两边的最大共同高度。那么答案就是 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

如果 $i=n$，此时判断 $j$ 是否为 $0$，如果是则返回 $0$，否则返回 $-\infty$。

如果 $i \lt n$，此时有三种情况：

1. 不选择第 $i$ 根钢筋，此时 $\textit{dfs}(i, j) = \textit{dfs}(i+1, j)$；
1. 选择第 $i$ 根钢筋，并且放置在原本高度较高的一边，那么 $\textit{dfs}(i, j) = \textit{dfs}(i+1, j+\textit{rods}[i])$；
1. 选择第 $i$ 根钢筋，并且放置在高度较低的一边，此时共同高度增加了 $\min(j, \textit{rods}[i])$，那么 $\textit{dfs}(i, j) = \textit{dfs}(i+1, |\textit{rods}[i]-j|) + \min(j, \textit{rods}[i])$。

我们取这三种情况下的最大值，即可得到 $\textit{dfs}(i, j)$ 的值。

为了避免重复计算，我们使用一个二维数组 $f$ 来记录已经计算过的 $\textit{dfs}(i, j)$ 的值，调用 $\textit{dfs}(i, j)$ 时，如果 $f[i][j]$ 已经被计算过，则直接返回 $f[i][j]$。否则，我们计算 $\textit{dfs}(i, j)$ 的值，并将其存入 $f[i][j]$。

时间复杂度 $O(n \times S)$，空间复杂度 $O(n \times S)$。其中 $n$ 和 $S$ 分别为 $\textit{rods}$ 的长度和 $\textit{rods}$ 中所有元素的和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each rod goes left, right, or is discarded; the two sides should match and be as tall as possible. $3^n$ assignments are too many. The useful state is the largest common height after considering rod $i$ with current difference $j$. Three transitions cover the choices; a difference of $0$ is a feasible height. Memoization cuts repeats.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入钢筋长度数组 rods"]) --> A["定义 dfs(i, j): 前 i 根后差值为 j 的最大公共高"]
    A --> B{"已枚举完所有钢筋 (i ≥ n)?"}
    B -->|"是"| C(["j==0 返回 0, 否则返回 -∞"])
    B -->|"否"| D["决策1: 丢弃第 i 根 → dfs(i+1, j)"]
    D --> E["决策2: 接高柱 → dfs(i+1, j+rods[i])"]
    E --> F["决策3: 接矮柱 → dfs(i+1, abs(j-rods[i])) + min(j, rods[i])"]
    F --> Z(["取三者最大值记忆化并返回 dfs(0, 0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[956 Tallest Billboard.js](./956%20Tallest%20Billboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/tallest-billboard/description/
 */

/**
 * @param {number[]} rods
 * @return {number}
 */
function tallestBillboard(rods) {
    const s = rods.reduce((a, b)=>a + b, 0);
    const n = rods.length;
    const f = new Array(n).fill(0).map(()=>new Array(s + 1).fill(-1));
    const dfs = (i, j)=>{
        if (i >= n) {
            return j === 0 ? 0 : -(1 << 30);
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        let ans = Math.max(dfs(i + 1, j), dfs(i + 1, j + rods[i]));
        ans = Math.max(ans, dfs(i + 1, Math.abs(j - rods[i])) + Math.min(j, rods[i]));
        return f[i][j] = ans;
    };
    return dfs(0, 0);
}
```

### Go

> 源码：[956 Tallest Billboard.go](./956%20Tallest%20Billboard.go)

```go
// @desc see:https://leetcode.com/problems/tallest-billboard/description/

func tallestBillboard(rods []int) int {
	s := 0
	for _, x := range rods {
		s += x
	}
	n := len(rods)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, s+1)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i >= n {
			if j == 0 {
				return 0
			}
			return -(1 << 30)
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		ans := max(dfs(i+1, j), dfs(i+1, j+rods[i]))
		ans = max(ans, dfs(i+1, abs(j-rods[i]))+min(j, rods[i]))
		f[i][j] = ans
		return ans
	}
	return dfs(0, 0)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[956 Tallest Billboard.rs](./956%20Tallest%20Billboard.rs)

```rust
// @desc see:https://leetcode.com/problems/tallest-billboard/description/

use std::collections::HashMap;
use std::mem;

impl Solution {
    pub fn tallest_billboard(rods: Vec<i32>) -> i32 {
        let mut cache = HashMap::from([(0, 0)]);
        let mut temp = HashMap::new();

        for rod in rods {
            let rod = rod.cast_unsigned();

            temp.extend(cache.iter().map(|(&key, &value)| (key, value)));

            for (&diff, &short_length) in &cache {
                let this_length = short_length + rod;
                let other_length = short_length + diff;

                let (new_diff, new_short_length) = if other_length < this_length {
                    (this_length - other_length, other_length)
                } else {
                    (other_length - this_length, this_length)
                };

                for (diff, length) in [(new_diff, new_short_length), (diff + rod, short_length)] {
                    temp.entry(diff)
                        .and_modify(|target| *target = (*target).max(length))
                        .or_insert(length);
                }
            }

            mem::swap(&mut cache, &mut temp);
        }

        cache.get(&0).copied().unwrap_or(0) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #956](https://leetcode.cn/problems/tallest-billboard/description/) · [LeetCode #956](https://leetcode.com/problems/tallest-billboard/description/)。
