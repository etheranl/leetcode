# [3290. 最高乘法得分 (Maximum Multiplication Score)](https://leetcode.cn/problems/maximum-multiplication-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-multiplication-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-multiplication-score/description/) | 源码：[JavaScript](./3290%20Maximum%20Multiplication%20Score.js) · [Go](./3290%20Maximum%20Multiplication%20Score.go) · [Rust](./3290%20Maximum%20Multiplication%20Score.rs)

## 题目描述

<p>给你一个大小为 4 的整数数组 <code>a</code> 和一个大小 <strong>至少</strong>为 4 的整数数组 <code>b</code>。</p>

<p>你需要从数组 <code>b</code> 中选择四个下标 <code>i<sub>0</sub></code>, <code>i<sub>1</sub></code>, <code>i<sub>2</sub></code>, 和 <code>i<sub>3</sub></code>，并满足 <code>i<sub>0</sub> &lt; i<sub>1</sub> &lt; i<sub>2</sub> &lt; i<sub>3</sub></code>。你的得分将是 <code>a[0] * b[i<sub>0</sub>] + a[1] * b[i<sub>1</sub>] + a[2] * b[i<sub>2</sub>] + a[3] * b[i<sub>3</sub>]</code> 的值。</p>

<p>返回你能够获得的 <strong>最大 </strong>得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = [3,2,5,6], b = [2,-6,4,-5,-3,2,-7]</span></p>

<p><strong>输出：</strong> <span class="example-io">26</span></p>

<p><strong>解释：</strong><br />
选择下标 0, 1, 2 和 5。得分为 <code>3 * 2 + 2 * (-6) + 5 * 4 + 6 * 2 = 26</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = [-1,4,5,-2], b = [-5,-1,-3,-2,-4]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong><br />
选择下标 0, 1, 3 和 4。得分为 <code>(-1) * (-5) + 4 * (-1) + 5 * (-2) + (-2) * (-4) = -1</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>a.length == 4</code></li>
	<li><code>4 &lt;= b.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= a[i], b[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> $a$ 只有 $4$ 个数，要从 $b$ 中按顺序选 $4$ 个位置相乘求和，最大化。 $|b|\le 10^5$，枚举四下标为 $O(n^4)$。阶段只有 $4$，对 $b$ 的位置做匹配 DP。
>
> $\textit{dfs}(i,j)$：已用掉 $a$ 的前 $i$ 个、考虑到 $b[j]$。可跳过 $b[j]$，或选中并加上 $a[i]\times b[j]$。记忆化状态 $4\times n$。

我们设计一个函数 $\textit{dfs}(i, j)$，表示从数组 $a$ 的第 $i$ 个元素开始，从数组 $b$ 的第 $j$ 个元素开始，能够获得的最大得分。那么答案就是 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的计算方式如下：

- 如果 $j \geq \textit{len}(b)$，表示数组 $b$ 已经遍历完了，此时如果数组 $a$ 也遍历完了，返回 $0$，否则返回负无穷；
- 如果 $i \geq \textit{len}(a)$，表示数组 $a$ 已经遍历完了，返回 $0$；
- 否则，我们可以不选择数组 $b$ 的第 $j$ 个元素，直接跳到下一个元素，即 $\textit{dfs}(i, j + 1)$；也可以选择数组 $b$ 的第 $j$ 个元素，此时得分为 $a[i] \times b[j]$，再加上 $\textit{dfs}(i + 1, j + 1)$。我们取这两者的最大值作为 $\textit{dfs}(i, j)$ 的返回值。

我们可以使用记忆化搜索的方式，避免重复计算。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为数组 $a$ 和 $b$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> $a$ has four entries; we pick four increasing indices in $b$ and maximize the dot product. $|b|\le 10^5$ forbids $O(n^4)$ index tuples. There are only four stages, so we DP on the position in $b$.
>
> $\textit{dfs}(i,j)$: $i$ of $a$ used, at $b[j]$. Skip $b[j]$, or take $a[i]\times b[j]$ and advance both. Memoized states are $4\times n$.

We design a function $\textit{dfs}(i, j)$, which represents the maximum score that can be obtained starting from the $i$-th element of array $a$ and the $j$-th element of array $b$. Then the answer is $\textit{dfs}(0, 0)$.

The function $\textit{dfs}(i, j)$ is calculated as follows:

- If $j \geq \textit{len}(b)$, it means array $b$ has been completely traversed. At this point, if array $a$ has also been completely traversed, return $0$; otherwise, return negative infinity.
- If $i \geq \textit{len}(a)$, it means array $a$ has been completely traversed. Return $0$.
- Otherwise, we can either skip the $j$-th element of array $b$ and move to the next element, i.e., $\textit{dfs}(i, j + 1)$; or we can choose the $j$-th element of array $b$, in which case the score is $a[i] \times b[j]$ plus $\textit{dfs}(i + 1, j + 1)$. We take the maximum of these two values as the return value of $\textit{dfs}(i, j)$.

We can use memoization to avoid redundant calculations.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of arrays $a$ and $b$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长为 4 的数组 a 与数组 b"]) --> A["初始化 4×n 记忆化数组 f 为 -1"]
    A --> B["定义 dfs(i, j)：匹配 a[i..] 与 b[j..] 的最大分"]
    B --> C{"i == 4 或 j == n?"}
    C -->|"i == 4"| D["全部匹配完成，返回 0"]
    C -->|"j == n"| E["未配完耗尽，返回负无穷"]
    C -->|"均未越界"| F["转移 max(dfs(i, j+1), a[i]×b[j] + dfs(i+1, j+1))"]
    F --> Z(["存入记忆化 f[i][j] 并返回 dfs(0, 0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3290 Maximum Multiplication Score.js](./3290%20Maximum%20Multiplication%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-multiplication-score/description/
 */

/**
 * @param {number[]} a
 * @param {number[]} b
 * @return {number}
 */
function maxScore(a, b) {
    const [m, n] = [
        a.length,
        b.length
    ];
    const f = Array.from({
        length: m
    }, ()=>Array(n).fill(-1));
    const dfs = (i, j)=>{
        if (j >= n) {
            return i >= m ? 0 : -Infinity;
        }
        if (i >= m) {
            return 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        return f[i][j] = Math.max(dfs(i, j + 1), a[i] * b[j] + dfs(i + 1, j + 1));
    };
    return dfs(0, 0);
}
```

### Go

> 源码：[3290 Maximum Multiplication Score.go](./3290%20Maximum%20Multiplication%20Score.go)

```go
// @desc see:https://leetcode.com/problems/maximum-multiplication-score/description/

func maxScore(a []int, b []int) int64 {
	m, n := len(a), len(b)
	f := make([][]int64, m)
	for i := range f {
		f[i] = make([]int64, n)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, j int) int64
	dfs = func(i, j int) int64 {
		if j >= n {
			if i >= m {
				return 0
			}
			return math.MinInt64 / 2
		}
		if i >= m {
			return 0
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		f[i][j] = max(dfs(i, j+1), int64(a[i])*int64(b[j])+dfs(i+1, j+1))
		return f[i][j]
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[3290 Maximum Multiplication Score.rs](./3290%20Maximum%20Multiplication%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-multiplication-score/description/

impl Solution {
    pub fn max_score(a: Vec<i32>, b: Vec<i32>) -> i64 {
        let a = <(_, _, _, _)>::from(<[_; 4]>::map(a.try_into().ok().unwrap(), i64::from));
        let mut cache = (i64::MIN / 2, i64::MIN / 2, i64::MIN / 2, i64::MIN / 2);

        for x in b {
            let x = i64::from(x);

            cache = (
                cache.0.max(a.0 * x),
                cache.1.max(cache.0 + a.1 * x),
                cache.2.max(cache.1 + a.2 * x),
                cache.3.max(cache.2 + a.3 * x),
            );
        }

        cache.3
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3290](https://leetcode.cn/problems/maximum-multiplication-score/description/) · [LeetCode #3290](https://leetcode.com/problems/maximum-multiplication-score/description/)。
