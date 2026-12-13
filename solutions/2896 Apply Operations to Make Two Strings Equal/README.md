# [2896. 执行操作使两个字符串相等 (Apply Operations to Make Two Strings Equal)](https://leetcode.cn/problems/apply-operations-to-make-two-strings-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-operations-to-make-two-strings-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-operations-to-make-two-strings-equal/description/) | 源码：[JavaScript](./2896%20Apply%20Operations%20to%20Make%20Two%20Strings%20Equal.js) · [Go](./2896%20Apply%20Operations%20to%20Make%20Two%20Strings%20Equal.go) · [Rust](./2896%20Apply%20Operations%20to%20Make%20Two%20Strings%20Equal.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始的二进制字符串&nbsp;<code>s1</code> 和&nbsp;<code>s2</code>&nbsp;，两个字符串的长度都是&nbsp;<code>n</code>&nbsp;，再给你一个正整数&nbsp;<code>x</code>&nbsp;。</p>

<p>你可以对字符串 <code>s1</code>&nbsp;执行以下操作 <strong>任意次</strong>&nbsp;：</p>

<ul>
	<li>选择两个下标&nbsp;<code>i</code>&nbsp;和&nbsp;<code>j</code>&nbsp;，将&nbsp;<code>s1[i]</code> 和&nbsp;<code>s1[j]</code>&nbsp;都反转，操作的代价为&nbsp;<code>x</code>&nbsp;。</li>
	<li>选择满足 <code>i &lt; n - 1</code>&nbsp;的下标&nbsp;<code>i</code>&nbsp;，反转&nbsp;<code>s1[i]</code> 和&nbsp;<code>s1[i + 1]</code>&nbsp;，操作的代价为&nbsp;<code>1</code>&nbsp;。</li>
</ul>

<p>请你返回使字符串&nbsp;<code>s1</code>&nbsp;和&nbsp;<code>s2</code>&nbsp;相等的&nbsp;<strong>最小</strong>&nbsp;操作代价之和，如果无法让二者相等，返回&nbsp;<code>-1</code>&nbsp;。</p>

<p><strong>注意</strong>&nbsp;，反转字符的意思是将&nbsp;<code>0</code>&nbsp;变成&nbsp;<code>1</code>&nbsp;，或者 <code>1</code>&nbsp;变成 <code>0</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>s1 = "1100011000", s2 = "0101001010", x = 2
<b>输出：</b>4
<b>解释：</b>我们可以执行以下操作：
- 选择 i = 3 执行第二个操作。结果字符串是 s1 = "110<em><strong>11</strong></em>11000" 。
- 选择 i = 4 执行第二个操作。结果字符串是 s1 = "1101<em><strong>00</strong></em>1000" 。
- 选择 i = 0 和 j = 8 ，执行第一个操作。结果字符串是 s1 = "<em><strong>0</strong></em>1010010<em><strong>1</strong></em>0" = s2 。
总代价是 1 + 1 + 2 = 4 。这是最小代价和。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s1 = "10110", s2 = "00011", x = 4
<b>输出：</b>-1
<b>解释：</b>无法使两个字符串相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == s1.length == s2.length</code></li>
	<li><code>1 &lt;= n, x &lt;= 500</code></li>
	<li><code>s1</code> 和&nbsp;<code>s2</code>&nbsp;只包含字符&nbsp;<code>'0'</code> 和&nbsp;<code>'1'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每次翻转两位，不同位置个数为奇数则无解。把不同下标收入 $\textit{idx}$ 后，区间 $\textit{dfs}(i,j)$ 的最小代价来自三种配对：两端用代价 $x$ 配对，或左端与次左、右端与次右按距离配对。

我们注意到，由于每次操作都是反转两个字符，因此，如果不同的字符个数为奇数，那么无法使两个字符串相等，直接返回 $-1$。否则，我们将两个字符串中不同的字符的下标存入数组 $\textit{idx}$ 中，记数组长度为 $m$。

接下来，我们设计一个函数 $\textit{dfs}(i, j)$，表示将 $\textit{idx}[i..j]$ 中的字符反转的最小操作代价。答案即为 $\textit{dfs}(0, m - 1)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

如果 $i \gt j$，那么不需要进行任何操作，返回 $0$；

否则，我们考虑对区间 $[i, j]$ 的端点进行操作：

- 如果我们对端点 $i$ 进行第一种操作，由于代价 $x$ 已经固定，因此，我们最优的选择是将 $\textit{idx}[i]$ 和 $\textit{idx}[j]$ 反转，然后递归计算 $\textit{dfs}(i + 1, j - 1)$，总代价为 $\textit{dfs}(i + 1, j - 1) + x$；
- 如果我们对端点 $i$ 进行第二种操作，那么我们需要将 $[\textit{idx}[i]..\textit{idx}[i + 1]]$ 中的字符全部反转，然后递归计算 $\textit{dfs}(i + 2, j)$，总代价为 $\textit{dfs}(i + 2, j) + \textit{idx}[i + 1] - \textit{idx}[i]$；
- 如果我们对端点 $j$ 进行第二种操作，那么我们需要将 $[\textit{idx}[j - 1]..\textit{idx}[j]]$ 中的字符全部反转，然后递归计算 $\textit{dfs}(i, j - 2)$，总代价为 $\textit{dfs}(i, j - 2) + \textit{idx}[j] - \textit{idx}[j - 1]$。

我们取上述三种操作的最小值，即为 $\textit{dfs}(i, j)$ 的值。

为了避免重复计算，我们可以使用记忆化搜索。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> Each operation flips two bits, so an odd number of mismatches is impossible. Collect mismatch indices and let $\textit{dfs}(i,j)$ take the best of pairing the two ends at cost $x$, or pairing the two leftmost / two rightmost indices at distance cost.

We notice that since each operation reverses two characters, if the number of different characters in the two strings is odd, it is impossible to make them equal, and we directly return $-1$. Otherwise, we store the indices of the different characters in the two strings in an array $\textit{idx}$, and let $m$ be the length of $\textit{idx}$.

Next, we design a function $\textit{dfs}(i, j)$, which represents the minimum cost of reversing the characters in $\textit{idx}[i..j]$. The answer is $\textit{dfs}(0, m - 1)$.

The calculation process of the function $\textit{dfs}(i, j)$ is as follows:

If $i > j$, we do not need to perform any operation, and return $0$.

Otherwise, we consider the two endpoints of the interval $[i, j]$:

- If we perform the first operation on endpoint $i$, since the cost $x$ is fixed, the optimal choice is to reverse $\textit{idx}[i]$ and $\textit{idx}[j]$, and then recursively calculate $\textit{dfs}(i + 1, j - 1)$, with a total cost of $\textit{dfs}(i + 1, j - 1) + x$.
- If we perform the second operation on endpoint $i$, we need to reverse all the characters in $[\textit{idx}[i]..\textit{idx}[i + 1]]$, and then recursively calculate $\textit{dfs}(i + 2, j)$, with a total cost of $\textit{dfs}(i + 2, j) + \textit{idx}[i + 1] - \textit{idx}[i]$.
- If we perform the second operation on endpoint $j$, we need to reverse all the characters in $[\textit{idx}[j - 1]..\textit{idx}[j]]$, and then recursively calculate $\textit{dfs}(i, j - 2)$, with a total cost of $\textit{dfs}(i, j - 2) + \textit{idx}[j] - \textit{idx}[j - 1]$.

We take the minimum value of the above three operations as the value of $\textit{dfs}(i, j)$.

To avoid redundant calculations, we can use memoization to record the return value of $\textit{dfs}(i, j)$ in a 2D array $f$. If $f[i][j]$ is not equal to $-1$, it means that we have already calculated it, so we can directly return $f[i][j]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s1, s2 与操作代价 x"]) --> A["收集 s1[i] ≠ s2[i] 的下标到 idx"]
    A --> B{"长度 m 为奇数?"}
    B -->|"是"| Z1(["无法配对直接返回 -1"])
    B -->|"否"| C["记忆化搜索区间 dfs(i, j)"]
    C --> D["取两端配对 x 与相邻配对的最小值"]
    D --> Z2(["返回 dfs(0, m - 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2896 Apply Operations to Make Two Strings Equal.js](./2896%20Apply%20Operations%20to%20Make%20Two%20Strings%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-make-two-strings-equal/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @param {number} x
 * @return {number}
 */
function minOperations(s1, s2, x) {
    const idx = [];
    for(let i = 0; i < s1.length; ++i){
        if (s1[i] !== s2[i]) {
            idx.push(i);
        }
    }
    const m = idx.length;
    if (m % 2 === 1) {
        return -1;
    }
    if (m === 0) {
        return 0;
    }
    const f = Array.from({
        length: m
    }, ()=>Array.from({
            length: m
        }, ()=>-1));
    const dfs = (i, j)=>{
        if (i > j) {
            return 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        f[i][j] = dfs(i + 1, j - 1) + x;
        f[i][j] = Math.min(f[i][j], dfs(i + 2, j) + idx[i + 1] - idx[i]);
        f[i][j] = Math.min(f[i][j], dfs(i, j - 2) + idx[j] - idx[j - 1]);
        return f[i][j];
    };
    return dfs(0, m - 1);
}
```

### Go

> 源码：[2896 Apply Operations to Make Two Strings Equal.go](./2896%20Apply%20Operations%20to%20Make%20Two%20Strings%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/apply-operations-to-make-two-strings-equal/description/

func minOperations(s1 string, s2 string, x int) int {
	idx := []int{}
	for i := range s1 {
		if s1[i] != s2[i] {
			idx = append(idx, i)
		}
	}
	m := len(idx)
	if m&1 == 1 {
		return -1
	}
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, m)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i > j {
			return 0
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		f[i][j] = dfs(i+1, j-1) + x
		f[i][j] = min(f[i][j], dfs(i+2, j)+idx[i+1]-idx[i])
		f[i][j] = min(f[i][j], dfs(i, j-2)+idx[j]-idx[j-1])
		return f[i][j]
	}
	return dfs(0, m-1)
}
```

### Rust

> 源码：[2896 Apply Operations to Make Two Strings Equal.rs](./2896%20Apply%20Operations%20to%20Make%20Two%20Strings%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-operations-to-make-two-strings-equal/description/

impl Solution {
    pub fn min_operations(s1: String, s2: String, x: i32) -> i32 {
        fn dfs(
            i: isize,
            j: isize,
            idx: &[i32],
            x: i32,
            f: &mut [Vec<i32>],
        ) -> i32 {
            if i > j {
                return 0;
            }
            let (iu, ju) = (i as usize, j as usize);
            if f[iu][ju] != -1 {
                return f[iu][ju];
            }
            let mut res = dfs(i + 1, j - 1, idx, x, f) + x;
            res = res.min(dfs(i + 2, j, idx, x, f) + idx[iu + 1] - idx[iu]);
            res = res.min(dfs(i, j - 2, idx, x, f) + idx[ju] - idx[ju - 1]);
            f[iu][ju] = res;
            res
        }

        let idx: Vec<i32> = s1
            .bytes()
            .zip(s2.bytes())
            .enumerate()
            .filter_map(|(i, (a, b))| if a != b { Some(i as i32) } else { None })
            .collect();
        let m = idx.len();
        if m % 2 == 1 {
            return -1;
        }
        if m == 0 {
            return 0;
        }
        let mut f = vec![vec![-1; m]; m];
        dfs(0, (m - 1) as isize, &idx, x, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2896](https://leetcode.cn/problems/apply-operations-to-make-two-strings-equal/description/) · [LeetCode #2896](https://leetcode.com/problems/apply-operations-to-make-two-strings-equal/description/)。
