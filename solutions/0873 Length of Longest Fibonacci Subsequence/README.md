# [873. 最长的斐波那契子序列的长度 (Length of Longest Fibonacci Subsequence)](https://leetcode.cn/problems/length-of-longest-fibonacci-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/length-of-longest-fibonacci-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/description/) | 源码：[JavaScript](./873%20Length%20of%20Longest%20Fibonacci%20Subsequence.js) · [Go](./873%20Length%20of%20Longest%20Fibonacci%20Subsequence.go) · [Rust](./873%20Length%20of%20Longest%20Fibonacci%20Subsequence.rs)

## 题目描述

<p>如果序列&nbsp;<code>x<sub>1</sub>, x<sub>2</sub>, ..., x<sub>n</sub></code>&nbsp;满足下列条件，就说它是&nbsp;<em>斐波那契式&nbsp;</em>的：</p>

<ul>
	<li><code>n &gt;= 3</code></li>
	<li>对于所有&nbsp;<code>i + 2 &lt;= n</code>，都有&nbsp;<code>x<sub>i</sub>&nbsp;+ x<sub>i+1</sub>&nbsp;== x<sub>i+2</sub></code></li>
</ul>

<p>给定一个&nbsp;<strong>严格递增&nbsp;</strong>的正整数数组形成序列 <code>arr</code>&nbsp;，找到 <code><font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.600000381469727px"><span style="caret-color:#c7254e"><span style="background-color:#f9f2f4">arr</span></span></span></font></font></code>&nbsp;中最长的斐波那契式的子序列的长度。如果不存在，返回&nbsp;&nbsp;<code>0</code> 。</p>

<p><strong>子序列</strong> 是通过从另一个序列 <code>arr</code> 中删除任意数量的元素（包括删除 0 个元素）得到的，同时不改变剩余元素顺序。例如，<code>[3, 5, 8]</code> 是 <code>[3, 4, 5, 6, 7, 8]</code>&nbsp;的子序列。</p>

<p>&nbsp;</p>

<ul>
</ul>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong>arr =<strong> </strong>[1,2,3,4,5,6,7,8]
<strong>输出: </strong>5
<strong>解释: </strong>最长的斐波那契式子序列为 [1,2,3,5,8] 。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入: </strong>arr =<strong> </strong>[1,3,7,11,12,14,18]
<strong>输出: </strong>3
<strong>解释</strong>: 最长的斐波那契式子序列有 [1,11,12]、[3,11,14] 以及 [7,11,18] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= arr.length &lt;= 1000</code></li>
	<li>
	<p><code>1 &lt;= arr[i] &lt; arr[i + 1] &lt;= 10<sup>9</sup></code></p>
	</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 在严格递增数组中找最长斐波那契子序列。 $n\le 1000$，枚举前两项再向后跳可行，但对同一对结尾会重复。
>
> 令 $f[i][j]$ 为以 $\textit{arr}[j],\textit{arr}[i]$ 结尾的最长长度。若 $\textit{arr}[i]-\textit{arr}[j]$ 出现在 $j$ 之前，则可接在那对后面。长度至少为 $3$ 才更新答案。

我们定义 $f[i][j]$ 表示以 $\textit{arr}[i]$ 作为最后一个元素，以 $\textit{arr}[j]$ 作为倒数第二个元素的最长斐波那契子序列的长度。初始时，对于任意的 $i \in [0, n)$ 和 $j \in [0, i)$，都有 $f[i][j] = 2$。其余的元素都是 $0$。

我们用一个哈希表 $d$ 记录数组 $\textit{arr}$ 中每个元素对应的下标。

然后，我们可以枚举 $\textit{arr}[i]$ 和 $\textit{arr}[j]$，其中 $i \in [2, n)$ 且 $j \in [1, i)$。假设当前枚举到的元素是 $\textit{arr}[i]$ 和 $\textit{arr}[j]$，我们可以得到 $\textit{arr}[i] - \textit{arr}[j]$，记作 $t$。如果 $t$ 在数组 $\textit{arr}$ 中，且 $t$ 的下标 $k$ 满足 $k < j$，那么我们可以得到一个以 $\textit{arr}[j]$ 和 $\textit{arr}[i]$ 作为最后两个元素的斐波那契子序列，其长度为 $f[i][j] = \max(f[i][j], f[j][k] + 1)$。我们可以用这种方法不断更新 $f[i][j]$ 的值，然后更新答案。

枚举结束后，返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Find the longest Fibonacci subsequence of a strictly increasing array. $n\le 1000$, so jumping from every pair works but repeats work for the same ending pair.
>
> $f[i][j]$ is the longest sequence ending at $\textit{arr}[j],\textit{arr}[i]$. If $\textit{arr}[i]-\textit{arr}[j]$ occurs before $j$, we extend that pair. Only lengths at least $3$ update the answer.

We define $f[i][j]$ as the length of the longest Fibonacci-like subsequence, with $\textit{arr}[i]$ as the last element and $\textit{arr}[j]$ as the second to last element. Initially, for any $i \in [0, n)$ and $j \in [0, i)$, we have $f[i][j] = 2$. All other elements are $0$.

We use a hash table $d$ to record the indices of each element in the array $\textit{arr}$.

Then, we can enumerate $\textit{arr}[i]$ and $\textit{arr}[j]$, where $i \in [2, n)$ and $j \in [1, i)$. Suppose the currently enumerated elements are $\textit{arr}[i]$ and $\textit{arr}[j]$, we can obtain $\textit{arr}[i] - \textit{arr}[j]$, denoted as $t$. If $t$ is in the array $\textit{arr}$, and the index $k$ of $t$ satisfies $k < j$, then we can get a Fibonacci-like subsequence with $\textit{arr}[j]$ and $\textit{arr}[i]$ as the last two elements, and its length is $f[i][j] = \max(f[i][j], f[j][k] + 1)$. We can continuously update the value of $f[i][j]$ in this way, and then update the answer.

After the enumeration ends, return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入严格递增数组 arr"]) --> A["建立值到下标哈希表 d，初始化 f[i][j] = 2"]
    A --> B["枚举结尾对 (j, i)，求前驱值 prev = arr[i] - arr[j]"]
    B --> C{"d 中存在 prev 且下标 k 小于 j?"}
    C -->|"是"| D["状态转移 f[i][j] = f[j][k] + 1，更新 ans"]
    C -->|"否"| B
    D --> E{"枚举完所有 (j, i)?"}
    E -->|"否"| B
    E -->|"是"| Z(["若 ans ≥ 3 返回 ans，否则返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[873 Length of Longest Fibonacci Subsequence.js](./873%20Length%20of%20Longest%20Fibonacci%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
var lenLongestFibSubseq = function (arr) {
    const n = arr.length;
    const f = Array.from({ length: n }, () => Array(n).fill(0));
    const d = new Map();
    for (let i = 0; i < n; ++i) {
        d.set(arr[i], i);
        for (let j = 0; j < i; ++j) {
            f[i][j] = 2;
        }
    }
    let ans = 0;
    for (let i = 2; i < n; ++i) {
        for (let j = 1; j < i; ++j) {
            const t = arr[i] - arr[j];
            const k = d.get(t);
            if (k !== undefined && k < j) {
                f[i][j] = Math.max(f[i][j], f[j][k] + 1);
                ans = Math.max(ans, f[i][j]);
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[873 Length of Longest Fibonacci Subsequence.go](./873%20Length%20of%20Longest%20Fibonacci%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/description/

func lenLongestFibSubseq(arr []int) (ans int) {
	n := len(arr)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
	}

	d := make(map[int]int)
	for i, x := range arr {
		d[x] = i
		for j := 0; j < i; j++ {
			f[i][j] = 2
		}
	}

	for i := 2; i < n; i++ {
		for j := 1; j < i; j++ {
			t := arr[i] - arr[j]
			if k, ok := d[t]; ok && k < j {
				f[i][j] = max(f[i][j], f[j][k]+1)
				ans = max(ans, f[i][j])
			}
		}
	}

	return
}
```

### Rust

> 源码：[873 Length of Longest Fibonacci Subsequence.rs](./873%20Length%20of%20Longest%20Fibonacci%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/description/

use std::collections::HashMap;
impl Solution {
    pub fn len_longest_fib_subseq(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let mut f = vec![vec![0; n]; n];
        let mut d = HashMap::new();
        for i in 0..n {
            d.insert(arr[i], i);
            for j in 0..i {
                f[i][j] = 2;
            }
        }
        let mut ans = 0;
        for i in 2..n {
            for j in 1..i {
                let t = arr[i] - arr[j];
                if let Some(&k) = d.get(&t) {
                    if k < j {
                        f[i][j] = f[i][j].max(f[j][k] + 1);
                        ans = ans.max(f[i][j]);
                    }
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #873](https://leetcode.cn/problems/length-of-longest-fibonacci-subsequence/description/) · [LeetCode #873](https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/description/)。
