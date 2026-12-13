# [3261. 统计满足 K 约束的子字符串数量 II (Count Substrings That Satisfy K-Constraint II)](https://leetcode.cn/problems/count-substrings-that-satisfy-k-constraint-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`二分查找`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-that-satisfy-k-constraint-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/description/) | 源码：[JavaScript](./3261%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20II.js) · [Go](./3261%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20II.go) · [Rust](./3261%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20II.rs)

## 题目描述

<p>给你一个 <strong>二进制</strong> 字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p>另给你一个二维整数数组 <code>queries</code> ，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code> 。</p>

<p>如果一个 <strong>二进制字符串</strong> 满足以下任一条件，则认为该字符串满足 <strong>k 约束</strong>：</p>

<ul>
	<li>字符串中 <code>0</code> 的数量最多为 <code>k</code>。</li>
	<li>字符串中 <code>1</code> 的数量最多为 <code>k</code>。</li>
</ul>

<p>返回一个整数数组 <code>answer</code> ，其中 <code>answer[i]</code> 表示 <code>s[l<sub>i</sub>..r<sub>i</sub>]</code> 中满足 <strong>k 约束</strong> 的 <span data-keyword="substring-nonempty">子字符串</span> 的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "0001111", k = 2, queries = [[0,6]]</span></p>

<p><strong>输出：</strong><span class="example-io">[26]</span></p>

<p><strong>解释：</strong></p>

<p>对于查询 <code>[0, 6]</code>， <code>s[0..6] = "0001111"</code> 的所有子字符串中，除 <code>s[0..5] = "000111"</code> 和 <code>s[0..6] = "0001111"</code> 外，其余子字符串都满足 k 约束。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "010101", k = 1, queries = [[0,5],[1,4],[2,3]]</span></p>

<p><strong>输出：</strong><span class="example-io">[15,9,3]</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 的所有子字符串中，长度大于 3 的子字符串都不满足 k 约束。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 是 <code>'0'</code> 或 <code>'1'</code></li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] == [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; s.length</code></li>
	<li>所有查询互不相同</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口 + 前缀和

> **思考**
>
> 单次查询的 $k$-约束计数可用 I 的滑窗在线性内完成，但查询达 $10^5$、 $n$ 亦 $10^5$，必须预处理。对每个左端，右端的合法范围是一段前缀，滑窗可求出每个 $i$ 右边第一个非法位置 $d[i]$。
>
> 再让 $\textit{pre}[j]$ 为「右端 $\le j$」的合法子串个数。询问 $[l,r]$ 拆成「左端为 $l$ 且右端不超过 $\min(r+1,d[l])-1$ 的三角形个数」加上 $\textit{pre}[r+1]-\textit{pre}[p]$。预处理 $O(n)$，询问 $O(1)$。

我们用两个变量 $\textit{cnt0}$ 和 $\textit{cnt1}$ 分别记录当前窗口内的 $0$ 和 $1$ 的个数，指针 $i$ 和 $j$ 分别标识窗口的左右边界。用一个数组 $d$ 记录每个位置 $i$ 右边第一个不满足 $k$ 约束的位置，初始时 $d[i] = n$。另外，用一个长度为 $n + 1$ 的前缀和数组 $\textit{pre}[i]$ 记录以前 $i$ 个位置作为右边界的满足 $k$ 约束的子字符串的个数。

当我们右移窗口时，如果窗口内的 $0$ 和 $1$ 的个数都大于 $k$，我们将 $d[i]$ 更新为 $j$，表示位置 $i$ 右边第一个不满足 $k$ 约束的位置。然后我们将 $i$ 右移一位，直到窗口内的 $0$ 和 $1$ 的个数都不大于 $k$。此时，我们可以计算出以 $j$ 为右边界的满足 $k$ 约束的子字符串的个数，即 $j - i + 1$，我们更新到前缀和数组中。

最后，对于每个查询 $[l, r]$，我们首先找出 $l$ 右边第一个不满足 $k$ 约束的位置 $p$，那么 $p = \min(r + 1, d[l])$，那么 $[l, p - 1]$ 的所有子字符串都满足 $k$ 约束，个数为 $(1 + p - l) \times (p - l) / 2$，然后，我们计算以 $[p, r]$ 为右边界的满足 $k$ 约束的子字符串的个数，即 $\textit{pre}[r + 1] - \textit{pre}[p]$，最后将两者相加即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为字符串 $s$ 的长度和查询数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window + Prefix Sum

> **Thinking**
>
> One $k$-constraint count is a linear slide as in I, but there are $10^5$ queries on a string of length $10^5$. For each left end the legal right ends form a prefix; a slide stores the first illegal index $d[i]$.
>
> $\textit{pre}[j]$ is the number of legal substrings with right end $\le j$. A query $[l,r]$ splits into the triangle of strings starting at $l$ with right end $<\min(r+1,d[l])$, plus $\textit{pre}[r+1]-\textit{pre}[p]$. Preprocess in $O(n)$, answer in $O(1)$.

We use two variables $\textit{cnt0}$ and $\textit{cnt1}$ to record the number of $0$s and $1$s in the current window, respectively. Pointers $i$ and $j$ mark the left and right boundaries of the window. We use an array $d$ to record the first position to the right of each position $i$ that does not satisfy the $k$ constraint, initially setting $d[i] = n$. Additionally, we use a prefix sum array $\textit{pre}[i]$ of length $n + 1$ to record the number of substrings that satisfy the $k$ constraint with the right boundary at position $i$.

When we move the window to the right, if the number of $0$s and $1$s in the window both exceed $k$, we update $d[i]$ to $j$, indicating that the first position to the right of $i$ that does not satisfy the $k$ constraint is $j$. Then we move $i$ one position to the right until the number of $0$s and $1$s in the window are both less than or equal to $k$. At this point, we can calculate the number of substrings that satisfy the $k$ constraint with the right boundary at $j$, which is $j - i + 1$, and update this in the prefix sum array.

Finally, for each query $[l, r]$, we first find the first position $p$ to the right of $l$ that does not satisfy the $k$ constraint, which is $p = \min(r + 1, d[l])$. All substrings in the range $[l, p - 1]$ satisfy the $k$ constraint, and the number of such substrings is $(1 + p - l) \times (p - l) / 2$. Then, we calculate the number of substrings that satisfy the $k$ constraint with the right boundary in the range $[p, r]$, which is $\textit{pre}[r + 1] - \textit{pre}[p]$. Finally, we add the two results together.

The time complexity is $O(n + m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the string $s$ and the query array $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, k 与查询列表 queries"]) --> A["滑窗预处理每个右端对应的合法最左边界与 d[l]"]
    A --> B["构造合法子串数量的前缀和数组 pre"]
    B --> C["遍历查询 [l, r]，计算分界点 p = min(d[l], r+1)"]
    C --> D["左段算等差长度和，右段用 pre[r+1] - pre[p]"]
    D --> E{"所有查询处理完?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回各查询结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3261 Count Substrings That Satisfy K-Constraint II.js](./3261%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
function countKConstraintSubstrings(s, k, queries) {
    const cnt = [
        0,
        0
    ];
    const n = s.length;
    const d = Array(n).fill(n);
    const pre = Array(n + 1).fill(0);
    for(let i = 0, j = 0; j < n; ++j){
        cnt[+s[j]]++;
        while(Math.min(cnt[0], cnt[1]) > k){
            d[i] = j;
            cnt[+s[i++]]--;
        }
        pre[j + 1] = pre[j] + j - i + 1;
    }
    const ans = [];
    for (const [l, r] of queries){
        const p = Math.min(r + 1, d[l]);
        const a = (1 + p - l) * (p - l) / 2;
        const b = pre[r + 1] - pre[p];
        ans.push(a + b);
    }
    return ans;
}
```

### Go

> 源码：[3261 Count Substrings That Satisfy K-Constraint II.go](./3261%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/description/

func countKConstraintSubstrings(s string, k int, queries [][]int) (ans []int64) {
	cnt := [2]int{}
	n := len(s)
	d := make([]int, n)
	for i := range d {
		d[i] = n
	}
	pre := make([]int, n+1)
	for i, j := 0, 0; j < n; j++ {
		cnt[s[j]-'0']++
		for cnt[0] > k && cnt[1] > k {
			d[i] = j
			cnt[s[i]-'0']--
			i++
		}
		pre[j+1] = pre[j] + j - i + 1
	}
	for _, q := range queries {
		l, r := q[0], q[1]
		p := min(r+1, d[l])
		a := (1 + p - l) * (p - l) / 2
		b := pre[r+1] - pre[p]
		ans = append(ans, int64(a+b))
	}
	return
}
```

### Rust

> 源码：[3261 Count Substrings That Satisfy K-Constraint II.rs](./3261%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/description/

impl Solution {
    pub fn count_k_constraint_substrings(s: String, k: i32, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let s = s.as_bytes();
        let n = s.len();
        let k = k as usize;
        let mut cnt = [0usize; 2];
        let mut d = vec![n; n];
        let mut pre = vec![0i64; n + 1];
        let mut i = 0;
        for j in 0..n {
            cnt[(s[j] - b'0') as usize] += 1;
            while cnt[0] > k && cnt[1] > k {
                d[i] = j;
                cnt[(s[i] - b'0') as usize] -= 1;
                i += 1;
            }
            pre[j + 1] = pre[j] + (j - i + 1) as i64;
        }
        queries
            .into_iter()
            .map(|q| {
                let l = q[0] as usize;
                let r = q[1] as usize;
                let p = (r + 1).min(d[l]);
                let len = (p - l) as i64;
                len * (len + 1) / 2 + pre[r + 1] - pre[p]
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3261](https://leetcode.cn/problems/count-substrings-that-satisfy-k-constraint-ii/description/) · [LeetCode #3261](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/description/)。
