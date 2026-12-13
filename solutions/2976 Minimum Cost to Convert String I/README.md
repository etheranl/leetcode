# [2976. 转换字符串的最小成本 I (Minimum Cost to Convert String I)](https://leetcode.cn/problems/minimum-cost-to-convert-string-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`字符串`、`最短路`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-convert-string-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-convert-string-i/description/) | 源码：[JavaScript](./2976%20Minimum%20Cost%20to%20Convert%20String%20I.js) · [Go](./2976%20Minimum%20Cost%20to%20Convert%20String%20I.go) · [Rust](./2976%20Minimum%20Cost%20to%20Convert%20String%20I.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong> 开始的字符串 <code>source</code> 和 <code>target</code> ，它们的长度均为 <code>n</code> 并且由 <strong>小写 </strong>英文字母组成。</p>

<p>另给你两个下标从 <strong>0</strong> 开始的字符数组 <code>original</code> 和 <code>changed</code> ，以及一个整数数组 <code>cost</code> ，其中 <code>cost[i]</code> 代表将字符 <code>original[i]</code> 更改为字符 <code>changed[i]</code> 的成本。</p>

<p>你从字符串 <code>source</code> 开始。在一次操作中，<strong>如果 </strong>存在 <strong>任意</strong> 下标 <code>j</code> 满足 <code>cost[j] == z</code>&nbsp; 、<code>original[j] == x</code> 以及 <code>changed[j] == y</code> 。你就可以选择字符串中的一个字符 <code>x</code> 并以 <code>z</code> 的成本将其更改为字符 <code>y</code> 。</p>

<p>返回将字符串 <code>source</code> 转换为字符串 <code>target</code> 所需的<strong> 最小 </strong>成本。如果不可能完成转换，则返回 <code>-1</code> 。</p>

<p><strong>注意</strong>，可能存在下标 <code>i</code> 、<code>j</code> 使得 <code>original[j] == original[i]</code> 且 <code>changed[j] == changed[i]</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>source = "abcd", target = "acbe", original = ["a","b","c","c","e","d"], changed = ["b","c","b","e","b","e"], cost = [2,5,5,1,2,20]
<strong>输出：</strong>28
<strong>解释：</strong>将字符串 "abcd" 转换为字符串 "acbe" ：
- 更改下标 1 处的值 'b' 为 'c' ，成本为 5 。
- 更改下标 2 处的值 'c' 为 'e' ，成本为 1 。
- 更改下标 2 处的值 'e' 为 'b' ，成本为 2 。
- 更改下标 3 处的值 'd' 为 'e' ，成本为 20 。
产生的总成本是 5 + 1 + 2 + 20 = 28 。
可以证明这是可能的最小成本。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>source = "aaaa", target = "bbbb", original = ["a","c"], changed = ["c","b"], cost = [1,2]
<strong>输出：</strong>12
<strong>解释：</strong>要将字符 'a' 更改为 'b'：
- 将字符 'a' 更改为 'c'，成本为 1 
- 将字符 'c' 更改为 'b'，成本为 2 
产生的总成本是 1 + 2 = 3。
将所有 'a' 更改为 'b'，产生的总成本是 3 * 4 = 12 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>source = "abcd", target = "abce", original = ["a"], changed = ["e"], cost = [10000]
<strong>输出：</strong>-1
<strong>解释：</strong>无法将 source 字符串转换为 target 字符串，因为下标 3 处的值无法从 'd' 更改为 'e' 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= source.length == target.length &lt;= 10<sup>5</sup></code></li>
	<li><code>source</code>、<code>target</code> 均由小写英文字母组成</li>
	<li><code>1 &lt;= cost.length== original.length == changed.length &lt;= 2000</code></li>
	<li><code>original[i]</code>、<code>changed[i]</code> 是小写英文字母</li>
	<li><code>1 &lt;= cost[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>original[i] != changed[i]</code></li>
</ul>

## 解题思路（中文）

### 方法一：Floyd 算法

> **思考**
>
> 每次把一个字母改成另一个，有代价，求 $\textit{source}$ 到 $\textit{target}$ 的最小总价。字母仅 $26$ 个，改写可串联，故需任意字母对的最短路。Floyd 在 $26^3$ 内求出 $g[x][y]$。
>
> 逐位累加；若某对不可达则整体无解。重边取最小代价。串长 $10^5$，预处理与扫描分离。

根据题目描述，我们可以将每个字母看作一个节点，每对字母的转换成本看作一条有向边。那么我们先初始化一个 $26 \times 26$ 的二维数组 $g$，其中 $g[i][j]$ 表示字母 $i$ 转换成字母 $j$ 的最小成本。初始时 $g[i][j] = \infty$，如果 $i = j$，那么 $g[i][j] = 0$。

然后我们遍历数组 $\textit{original}$, $\textit{changed}$ 和 $\textit{cost}$，对于每个下标 $i$，我们将 $\textit{original}[i]$ 转换成 $\textit{changed}[i]$ 的成本 $\textit{cost}[i]$ 更新到 $g[\textit{original}[i]][\textit{changed}[i]]$ 中，取最小值。

接下来，我们使用 Floyd 算法计算出 $g$ 中任意两个节点之间的最小成本。最后，我们遍历字符串 $\textit{source}$ 和 $\textit{target}$，如果 $\textit{source}[i] \neq \textit{target}[i]$，并且 $g[\textit{source}[i]][\textit{target}[i]] \geq \infty$，那么说明无法完成转换，返回 $-1$。否则，我们将 $g[\textit{source}[i]][\textit{target}[i]]$ 累加到答案中。

遍历结束后，返回答案即可。

时间复杂度 $O(m + n + |\Sigma|^3)$，空间复杂度 $O(|\Sigma|^2)$。其中 $m$ 和 $n$ 分别是数组 $\textit{original}$ 和 $\textit{source}$ 的长度；而 $|\Sigma|$ 是字母表的大小，即 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Floyd Algorithm

> **Thinking**
>
> A letter may be rewritten into another at a given cost; we want the cheapest map from $\textit{source}$ to $\textit{target}$. There are $26$ letters and rewrites compose, so we need all-pairs shortest paths. Floyd finishes $g[x][y]$ in $26^3$.
>
> Sum per position; an unreachable pair fails the instance. Parallel edges keep the lighter cost. The string length is $10^5$, so preprocessing is separate from the scan.

According to the problem description, we can consider each letter as a node, and the conversion cost between each pair of letters as a directed edge. We first initialize a $26 \times 26$ two-dimensional array $g$, where $g[i][j]$ represents the minimum cost of converting letter $i$ to letter $j$. Initially, $g[i][j] = \infty$, and if $i = j$, then $g[i][j] = 0$.

Next, we traverse the arrays $\textit{original}$, $\textit{changed}$, and $\textit{cost}$. For each index $i$, we update the cost $\textit{cost}[i]$ of converting $\textit{original}[i]$ to $\textit{changed}[i]$ to $g[\textit{original}[i]][\textit{changed}[i]]$, taking the minimum value.

Then, we use the Floyd algorithm to calculate the minimum cost between any two nodes in $g$. Finally, we traverse the strings $\textit{source}$ and $\textit{target}$. If $\textit{source}[i] \neq \textit{target}[i]$ and $g[\textit{source}[i]][\textit{target}[i]] \geq \infty$, it means that the conversion cannot be completed, so we return $-1$. Otherwise, we add $g[\textit{source}[i]][\textit{target}[i]]$ to the answer.

After the traversal ends, we return the answer.

The time complexity is $O(m + n + |\Sigma|^3)$, and the space complexity is $O(|\Sigma|^2)$, where $m$ and $n$ are the lengths of the arrays $\textit{original}$ and $\textit{source}$ respectively; and $|\Sigma|$ is the size of the alphabet, that is, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 source、target、original、changed、cost"]) --> A["初始化 26×26 邻接矩阵 g（对角 0，重边取最小代价）"]
    A --> B["对 26 个字母运行 Floyd 算法求全源最短路"]
    B --> C["逐位遍历 i：累加 g[source[i]][target[i]]"]
    C --> D{"存在某位不可达 (距离为 ∞)?"}
    D -->|"是"| E(["返回 -1"])
    D -->|"否"| Z(["返回最小总成本"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2976 Minimum Cost to Convert String I.js](./2976%20Minimum%20Cost%20to%20Convert%20String%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-convert-string-i/description/
 */

/**
 * @param {string} source
 * @param {string} target
 * @param {character[]} original
 * @param {character[]} changed
 * @param {number[]} cost
 * @return {number}
 */
var minimumCost = function (source, target, original, changed, cost) {
    const [n, m, MAX] = [source.length, original.length, Number.POSITIVE_INFINITY];
    const g = Array.from({ length: 26 }, () => Array(26).fill(MAX));
    const getIndex = ch => ch.charCodeAt(0) - 'a'.charCodeAt(0);

    for (let i = 0; i < 26; ++i) g[i][i] = 0;
    for (let i = 0; i < m; ++i) {
        const x = getIndex(original[i]);
        const y = getIndex(changed[i]);
        const z = cost[i];
        g[x][y] = Math.min(g[x][y], z);
    }

    for (let k = 0; k < 26; ++k) {
        for (let i = 0; i < 26; ++i) {
            for (let j = 0; g[i][k] < MAX && j < 26; j++) {
                if (g[k][j] < MAX) {
                    g[i][j] = Math.min(g[i][j], g[i][k] + g[k][j]);
                }
            }
        }
    }

    let ans = 0;
    for (let i = 0; i < n; ++i) {
        const x = getIndex(source[i]);
        const y = getIndex(target[i]);
        if (x === y) continue;
        if (g[x][y] === MAX) return -1;
        ans += g[x][y];
    }
    return ans;
};
```

### Go

> 源码：[2976 Minimum Cost to Convert String I.go](./2976%20Minimum%20Cost%20to%20Convert%20String%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-convert-string-i/description/

func minimumCost(source string, target string, original []byte, changed []byte, cost []int) (ans int64) {
	const inf = 1 << 29
	g := make([][]int, 26)
	for i := range g {
		g[i] = make([]int, 26)
		for j := range g[i] {
			if i == j {
				g[i][j] = 0
			} else {
				g[i][j] = inf
			}
		}
	}

	for i := 0; i < len(original); i++ {
		x := int(original[i] - 'a')
		y := int(changed[i] - 'a')
		z := cost[i]
		g[x][y] = min(g[x][y], z)
	}

	for k := 0; k < 26; k++ {
		for i := 0; i < 26; i++ {
			for j := 0; j < 26; j++ {
				g[i][j] = min(g[i][j], g[i][k]+g[k][j])
			}
		}
	}
	n := len(source)
	for i := 0; i < n; i++ {
		x := int(source[i] - 'a')
		y := int(target[i] - 'a')
		if x != y {
			if g[x][y] >= inf {
				return -1
			}
			ans += int64(g[x][y])
		}
	}
	return
}
```

### Rust

> 源码：[2976 Minimum Cost to Convert String I.rs](./2976%20Minimum%20Cost%20to%20Convert%20String%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-convert-string-i/description/

impl Solution {
    pub fn minimum_cost(
        source: String,
        target: String,
        original: Vec<char>,
        changed: Vec<char>,
        cost: Vec<i32>,
    ) -> i64 {
        let inf: i64 = i64::MAX / 4;
        let mut g = vec![vec![inf; 26]; 26];

        for i in 0..26 {
            g[i][i] = 0;
        }

        for i in 0..original.len() {
            let x = (original[i] as u8 - b'a') as usize;
            let y = (changed[i] as u8 - b'a') as usize;
            g[x][y] = g[x][y].min(cost[i] as i64);
        }

        for k in 0..26 {
            for i in 0..26 {
                for j in 0..26 {
                    let v = g[i][k] + g[k][j];
                    if v < g[i][j] {
                        g[i][j] = v;
                    }
                }
            }
        }

        let mut ans: i64 = 0;
        for (a, b) in source.bytes().zip(target.bytes()) {
            if a != b {
                let x = (a - b'a') as usize;
                let y = (b - b'a') as usize;
                if g[x][y] >= inf {
                    return -1;
                }
                ans += g[x][y];
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2976](https://leetcode.cn/problems/minimum-cost-to-convert-string-i/description/) · [LeetCode #2976](https://leetcode.com/problems/minimum-cost-to-convert-string-i/description/)。
