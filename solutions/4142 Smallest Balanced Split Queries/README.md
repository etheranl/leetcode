# [4142. 最小平衡分割点 (Smallest Balanced Split Queries)](https://leetcode.cn/problems/smallest-balanced-split-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`排序`、`记忆化`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-balanced-split-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-balanced-split-queries/description/) | 源码：[JavaScript](./4142%20Smallest%20Balanced%20Split%20Queries.js) · [Go](./4142%20Smallest%20Balanced%20Split%20Queries.go) · [Rust](./4142%20Smallest%20Balanced%20Split%20Queries.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 且仅由小写英文字母组成的字符串 <code>s</code>，以及一个字符串数组 <code>queries</code>，其中 <code>queries[j] = "c<sub>j</sub>d<sub>j</sub>"</code> 是一个由两个字符组成的字符串，满足 <code>c<sub>j</sub> &lt;= d<sub>j</sub></code>。</p>

<p>对于一次查询 <code>queries[j]</code>，只统计落在区间 <code>c<sub>j</sub></code> 到 <code>d<sub>j</sub></code> <strong>之内（包含边界）</strong>的字母。<code>s</code> 中的其他所有字母都将被&nbsp;<strong>忽略&nbsp;</strong>。</p>


<p>如果一个下标&nbsp;<code>i</code>&nbsp;（<code>0 &lt;= i &lt; n - 1</code>）满足&nbsp;<code>s[0..i]</code> 中&nbsp;<strong>不同&nbsp;</strong>字母的数量&nbsp;<strong>等于</strong> <code>s[i + 1..n - 1]</code> 中&nbsp;<strong>不同&nbsp;</strong>字母的数量， 那么称它为该查询的 <strong>平衡分割点&nbsp;</strong>。</p>

<p>返回一个整数数组 <code>ans</code>，其中 <code>ans[j]</code> 是对应于 <code>queries[j]</code> 的&nbsp;<strong>最小&nbsp;</strong>平衡分割点下标，如果不存在，则为 -1。</p>

<p><strong>子串&nbsp;</strong>是字符串中连续且&nbsp;<strong>非空&nbsp;</strong>的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcba", queries = ["ac","aa","bb","yz"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,0,1,0]</span></p>

<p><strong>解释：</strong></p>

<p>被忽略的字母用 <code>_</code> 表示。</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">查询</th>
			<th scope="col" style="text-align:center;">下标 i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">左侧计数</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">右侧计数</th>
			<th scope="col" style="text-align:center;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td rowspan="4" style="text-align:center;">"ac"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"bcba"</td>
			<td style="text-align:center;">3</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"cba"</td>
			<td style="text-align:center;">3</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"abc"</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"ba"</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"abcb"</td>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"aa"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"___a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">"bb"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"_b"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"_b_"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"yz"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"____"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>
</div>

<p>因此，<code>ans = [-1, 0, 1, 0]</code>。</p>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabbc", queries = ["ac","ab","cc","dz"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1,-1,0]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">查询</th>
			<th scope="col" style="text-align:center;">下标 i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">左侧计数</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">右侧计数</th>
			<th scope="col" style="text-align:center;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">"ac"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"aab"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"bc"</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">2</td>
		</tr>
		<tr>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"aa"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"bb_"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td rowspan="4" style="text-align:center;">"cc"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"___c"</td>
			<td style="text-align:center;">1</td>
			<td rowspan="4" style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"__"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"__c"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">"___"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_c"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">3</td>
			<td style="text-align:center;">"____"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"c"</td>
			<td style="text-align:center;">1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"dz"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"____"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [2, 1, -1, 0]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "ab", queries = ["ab","aa","yz"]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,-1,0]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">查询</th>
			<th scope="col" style="text-align:center;">下标 i</th>
			<th scope="col" style="text-align:center;">s[0..i]</th>
			<th scope="col" style="text-align:center;">左侧计数</th>
			<th scope="col" style="text-align:center;">s[i + 1..n - 1]</th>
			<th scope="col" style="text-align:center;">右侧计数</th>
			<th scope="col" style="text-align:center;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;">"ab"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"b"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">"aa"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"a"</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">-1</td>
		</tr>
		<tr>
			<td style="text-align:center;">"yz"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">"_"</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [0, -1, 0]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[j].length == 2</code></li>
	<li><code>queries[j]</code> 仅包含小写英文字母。</li>
	<li><code>queries[j][0] &lt;= queries[j][1]</code></li>
</ul>

## 解题思路（中文）

### 方法一：首尾位置排序 + 记忆化

> **思考**
>
> $n$ 与查询数均高达 $10^5$，但字符集仅有 $\Sigma = 26$ 个小写字母。对于任意字母，它是否出现在左半段 $s[0..i]$ 只取决于其首次出现下标 $f$，是否出现在右半段 $s[i+1..n-1]$ 只取决于其末次出现下标 $l$。
>
> 把左右不同字母数相等的等式稍作移项，会得到一个极其简洁的结论：在查询范围内出现的 $k$ 种字母所对应的 $2k$ 个首尾端点中，恰好有 $k$ 个端点 $\le i$！
>
> 因此只需把这 $2k$ 个端点排序，直接比较中间相邻两个端点即可一步得出最小平衡分割；再把结果按 $(c, d)$ 记忆化（至多 $26 \times 26$ 种查询），就能高速回答全部查询。

#### 1. 预处理与等式变形

遍历一次字符串 `s`，记录 $26$ 个小写字母各自首次出现的下标 `first[ch]` 和末次出现的下标 `last[ch]`（未出现则为 $-1$）。

对于一次查询 $[c, d]$，统计区间内实际出现在 `s` 中的字母集合，设共有 $k$ 种字母：

- 若 $k = 0$（范围内无字母出现），任意分割点左右计数均为 $0$，最小分割下标为 $0$。
- 若 $k \ge 1$，对任意分割点 $i \in [0, n - 2]$：
  - 左侧不同字母数 $L(i) = \#\{\textit{ch} : \textit{first}[\textit{ch}] \le i\}$；
  - 右侧不同字母数 $R(i) = \#\{\textit{ch} : \textit{last}[\textit{ch}] > i\} = k - \#\{\textit{ch} : \textit{last}[\textit{ch}] \le i\}$。

令 $L(i) = R(i)$，移项得：

$$
\#\{\textit{ch} : \textit{first}[\textit{ch}] \le i\} + \#\{\textit{ch} : \textit{last}[\textit{ch}] \le i\} = k
$$

将这 $k$ 种字母的全部 $m = 2k$ 个端点 $\{\textit{first}[\textit{ch}], \textit{last}[\textit{ch}]\}$ 放入数组 `events` 并升序排序得到 `sub[0..2k-1]`。上述等式表示 `sub` 中恰好有 $k$ 个元素 $\le i$，这等价于：

$$
\textit{sub}[k - 1] \le i < \textit{sub}[k]
$$

由于所有端点都在 $[0, n - 1]$ 内，只要 $\textit{sub}[k - 1] < \textit{sub}[k]$，就自动满足 $0 \le \textit{sub}[k - 1] < n - 1$，因此最小平衡分割恰好为 `sub[k - 1]`；若 $\textit{sub}[k - 1] = \textit{sub}[k]$，区间为空，不存在平衡分割，返回 `-1`。

#### 2. 记忆化加速

不同的查询对 $(c, d)$ 至多只有 $\frac{\Sigma(\Sigma + 1)}{2} = 351$ 种，使用大小为 $26 \times 26$ 的数组 `cache`（初值 `-2`）按 `key = c * 26 + d` 缓存每种查询的答案，重复查询直接 $O(1)$ 返回。

时间复杂度 $O(n + q + \min(q, \Sigma^2) \cdot \Sigma \log \Sigma)$，空间复杂度 $O(\Sigma^2)$（不计返回结果数组）。其中 $n$ 是字符串 `s` 的长度，$q$ 是查询次数，$\Sigma = 26$ 是字符集大小。

## Solution Explanation (English)

### Solution 1: Sorting First/Last Occurrences + Memoization

> **Thinking**
>
> Both $n$ and the number of queries are up to $10^5$, yet the alphabet size is only $\Sigma = 26$ lowercase letters. For any letter, whether it appears in the left half $s[0..i]$ depends solely on its first occurrence index $f$, and whether it appears in the right half $s[i+1..n-1]$ depends solely on its last occurrence index $l$.
>
> Rearranging the equality between the left and right distinct-letter counts yields a remarkably clean characterization: among the $2k$ first/last endpoints of the $k$ letters appearing within the query range, **exactly $k$ endpoints are $\le i$**!
>
> Therefore, we simply sort these $2k$ endpoints and compare the two middle adjacent endpoints to find the minimum balanced split in one step. Memoizing the results by $(c, d)$ (at most $26 \times 26$ possible queries) answers all queries rapidly.

#### 1. Preprocessing and Equation Transformation

Traverse the string `s` once to record the first occurrence index `first[ch]` and last occurrence index `last[ch]` for each of the $26$ lowercase letters ($-1$ if absent).

For a query $[c, d]$, gather the letters within this range that actually appear in `s`, and suppose there are $k$ such letters:

- If $k = 0$ (no letter in the range appears in `s`), both sides have $0$ distinct letters at every split, so the minimum split index is $0$.
- If $k \ge 1$, for any split index $i \in [0, n - 2]$:
  - The number of distinct letters on the left is $L(i) = \#\{\textit{ch} : \textit{first}[\textit{ch}] \le i\}$;
  - The number of distinct letters on the right is $R(i) = \#\{\textit{ch} : \textit{last}[\textit{ch}] > i\} = k - \#\{\textit{ch} : \textit{last}[\textit{ch}] \le i\}$.

Setting $L(i) = R(i)$ and rearranging gives:

$$
\#\{\textit{ch} : \textit{first}[\textit{ch}] \le i\} + \#\{\textit{ch} : \textit{last}[\textit{ch}] \le i\} = k
$$

Collect all $m = 2k$ endpoints $\{\textit{first}[\textit{ch}], \textit{last}[\textit{ch}]\}$ of these $k$ letters into an array `events` and sort them in ascending order to get `sub[0..2k-1]`. The equation above means `sub` has exactly $k$ elements $\le i$, which is equivalent to:

$$
\textit{sub}[k - 1] \le i < \textit{sub}[k]
$$

Because all endpoints lie within $[0, n - 1]$, whenever $\textit{sub}[k - 1] < \textit{sub}[k]$, we automatically have $0 \le \textit{sub}[k - 1] < n - 1$, so the minimum balanced split is `sub[k - 1]`; if $\textit{sub}[k - 1] = \textit{sub}[k]$, the interval is empty and no balanced split exists, so return `-1`.

#### 2. Memoization

There are at most $\frac{\Sigma(\Sigma + 1)}{2} = 351$ distinct query pairs $(c, d)$. Use an array `cache` of size $26 \times 26$ (initialized to `-2`) keyed by `key = c * 26 + d` to cache the answer for each query type, returning repeated queries in $O(1)$ time.

The time complexity is $O(n + q + \min(q, \Sigma^2) \cdot \Sigma \log \Sigma)$, and the space complexity is $O(\Sigma^2)$ (excluding the output array), where $n$ is the length of `s`, $q$ is the number of queries, and $\Sigma = 26$ is the alphabet size.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与查询集合 queries"]) --> A["预处理 26 个字母首次下标 first[c] 与末次下标 last[c]"]
    A --> B["遍历每个查询并收集区间内出现字母对应的 2k 个首尾端点"]
    B --> C["将 2k 个端点排序后利用结论检查恰有 k 个端点 ≤ i 的分割点"]
    C --> D["直接比较第 k 与第 k+1 个端点并缓存结果记忆化复用"]
    D --> Z(["返回全部查询的最小平衡分割点"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4142 Smallest Balanced Split Queries.js](./4142%20Smallest%20Balanced%20Split%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-balanced-split-queries/description/
 */

/**
 * @param {string} s
 * @param {string[]} queries
 * @return {number[]}
 */
var balancedSplits = function(s, queries) {
  const n = s.length;
  const first = new Int32Array(26).fill(-1);
  const last = new Int32Array(26).fill(-1);
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    if (first[c] === -1) first[c] = i;
    last[c] = i;
  }

  const cache = new Int32Array(26 * 26).fill(-2);
  const events = new Int32Array(52);
  const ans = new Array(queries.length);

  for (let q = 0; q < queries.length; q++) {
    const c = queries[q].charCodeAt(0) - 97;
    const d = queries[q].charCodeAt(1) - 97;
    const key = c * 26 + d;
    let res = cache[key];
    if (res === -2) {
      let m = 0;
      for (let ch = c; ch <= d; ch++) {
        if (first[ch] !== -1) {
          events[m++] = first[ch];
          events[m++] = last[ch];
        }
      }
      if (m === 0) {
        res = 0;
      } else {
        const sub = events.subarray(0, m);
        sub.sort();
        const k = m >> 1;
        res = sub[k - 1] < sub[k] ? sub[k - 1] : -1;
      }
      cache[key] = res;
    }
    ans[q] = res;
  }
  return ans;
};
```

### Go

> 源码：[4142 Smallest Balanced Split Queries.go](./4142%20Smallest%20Balanced%20Split%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/smallest-balanced-split-queries/description/

import "slices"

func balancedSplits(s string, queries []string) []int {
	n := len(s)
	var first, last [26]int
	for i := range first {
		first[i] = -1
		last[i] = -1
	}
	for i := 0; i < n; i++ {
		c := int(s[i] - 'a')
		if first[c] == -1 {
			first[c] = i
		}
		last[c] = i
	}

	var cache [26 * 26]int
	for i := range cache {
		cache[i] = -2
	}
	var events [52]int
	ans := make([]int, len(queries))

	for q, qry := range queries {
		c := int(qry[0] - 'a')
		d := int(qry[1] - 'a')
		key := c*26 + d
		res := cache[key]
		if res == -2 {
			m := 0
			for ch := c; ch <= d; ch++ {
				if first[ch] != -1 {
					events[m] = first[ch]
					m++
					events[m] = last[ch]
					m++
				}
			}
			if m == 0 {
				res = 0
			} else {
				sub := events[:m]
				slices.Sort(sub)
				k := m >> 1
				if sub[k-1] < sub[k] {
					res = sub[k-1]
				} else {
					res = -1
				}
			}
			cache[key] = res
		}
		ans[q] = res
	}
	return ans
}
```

### Rust

> 源码：[4142 Smallest Balanced Split Queries.rs](./4142%20Smallest%20Balanced%20Split%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-balanced-split-queries/description/

impl Solution {
    pub fn balanced_splits(s: String, queries: Vec<String>) -> Vec<i32> {
        let mut first = [-1i32; 26];
        let mut last = [-1i32; 26];
        for (i, &b) in s.as_bytes().iter().enumerate() {
            let c = (b - b'a') as usize;
            if first[c] == -1 {
                first[c] = i as i32;
            }
            last[c] = i as i32;
        }

        let mut cache = [-2i32; 26 * 26];
        let mut ans = Vec::with_capacity(queries.len());
        let mut events = Vec::with_capacity(52);

        for q in queries {
            let qb = q.as_bytes();
            let c = (qb[0] - b'a') as usize;
            let d = (qb[1] - b'a') as usize;
            let key = c * 26 + d;
            if cache[key] == -2 {
                events.clear();
                for ch in c..=d {
                    if first[ch] != -1 {
                        events.push(first[ch]);
                        events.push(last[ch]);
                    }
                }
                cache[key] = if events.is_empty() {
                    0
                } else {
                    events.sort_unstable();
                    let k = events.len() / 2;
                    if events[k - 1] < events[k] {
                        events[k - 1]
                    } else {
                        -1
                    }
                };
            }
            ans.push(cache[key]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目来源：[力扣中文 #4142](https://leetcode.cn/problems/smallest-balanced-split-queries/description/) · [LeetCode #4142](https://leetcode.com/problems/smallest-balanced-split-queries/description/)。
