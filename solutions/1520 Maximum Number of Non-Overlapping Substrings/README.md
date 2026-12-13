# [1520. 最多的不重叠子字符串 (Maximum Number of Non-Overlapping Substrings)](https://leetcode.cn/problems/maximum-number-of-non-overlapping-substrings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-non-overlapping-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/description/) | 源码：[JavaScript](./1520%20Maximum%20Number%20of%20Non-Overlapping%20Substrings.js) · [Go](./1520%20Maximum%20Number%20of%20Non-Overlapping%20Substrings.go) · [Rust](./1520%20Maximum%20Number%20of%20Non-Overlapping%20Substrings.rs)

## 题目描述

<p>给你一个只包含小写字母的字符串&nbsp;<code>s</code>&nbsp;，你需要找到 <code>s</code>&nbsp;中最多数目的非空子字符串，满足如下条件：</p>

<ol>
	<li>这些字符串之间互不重叠，也就是说对于任意两个子字符串&nbsp;<code>s[i..j]</code> 和&nbsp;<code>s[x..y]</code>&nbsp;，要么&nbsp;<code>j &lt; x</code>&nbsp;要么&nbsp;<code>i &gt; y</code>&nbsp;。</li>
	<li>如果一个子字符串包含字符&nbsp;<code>char</code> ，那么&nbsp;<code>s</code>&nbsp;中所有&nbsp;<code>char</code> 字符都应该在这个子字符串中。</li>
</ol>

<p>请你找到满足上述条件的最多子字符串数目。如果有多个解法有相同的子字符串数目，请返回这些子字符串总长度最小的一个解。可以证明最小总长度解是唯一的。</p>

<p>请注意，你可以以 <strong>任意</strong>&nbsp;顺序返回最优解的子字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "adefaddaccc"
<strong>输出：</strong>["e","f","ccc"]
<strong>解释：</strong>下面为所有满足第二个条件的子字符串：
[
&nbsp; "adefaddaccc"
&nbsp; "adefadda",
&nbsp; "ef",
&nbsp; "e",
  "f",
&nbsp; "ccc",
]
如果我们选择第一个字符串，那么我们无法再选择其他任何字符串，所以答案为 1 。如果我们选择 "adefadda" ，剩下子字符串中我们只可以选择 "ccc" ，它是唯一不重叠的子字符串，所以答案为 2 。同时我们可以发现，选择 "ef" 不是最优的，因为它可以被拆分成 2 个子字符串。所以最优解是选择 ["e","f","ccc"] ，答案为 3 。不存在别的相同数目子字符串解。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abbaccd"
<strong>输出：</strong>["d","bb","cc"]
<strong>解释：</strong>注意到解 ["d","abba","cc"] 答案也为 3 ，但它不是最优解，因为它的总长度更长。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10^5</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 要选出尽量多段互不重叠的子串，且每段必须覆盖其中每个字符在整个字符串里的全部出现。 $n\le 10^5$，不能枚举全部子串再验证。
>
> 每个字符有确定的首次与末次出现。从某一左端出发，不断把区间扩大到内部字符的最右出现，得到一条不可再缩的合法段。所有这样的极小段构成区间图，按右端点贪心选取互不重叠者，即可同时达到数量最多且总长度最短。

我们先用数组或哈希表 $\textit{first}$ 和 $\textit{last}$ 记录每个字母在 $s$ 中首次和末次出现的下标。

接下来枚举每一个出现过的字母 $c$，以 $\textit{first}[c]$ 作为候选左端点 $l$，以 $\textit{last}[c]$ 作为初始右端点 $r$。从 $l$ 向右扫描到 $r$，对扫到的每个字母 $ch$：

- 若 $\textit{first}[ch] < l$，说明该字母在 $l$ 之前还出现过，当前区间无法覆盖其全部出现，这段候选不合法，直接放弃；
- 否则将 $r$ 更新为 $\max(r, \textit{last}[ch])$，把该字母的全部出现纳入区间。

若扫描能够顺利结束，则得到一段合法子串区间 $[l, r]$。

可以证明，这些合法区间之间只可能互不相交或相互包含，不会部分重叠。因此我们将所有合法区间按右端点升序排序，再贪心选取：用变量 $\textit{end}$ 记录上一个已选区间的右端点，初始为 $-1$。从左到右遍历排序后的区间，若当前区间左端点大于 $\textit{end}$，则将其对应子串加入答案，并更新 $\textit{end}$。

按右端点排序保证了每次选择的都是结束最早的区间，从而可以选出数量最多的互不重叠子串；由于相互包含时更短的区间右端点更小，也会被优先选中，因此总长度同时最短。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $|\Sigma|$ 是字符集的大小。本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> We want as many non-overlapping substrings as possible, each containing every occurrence of the characters it uses. $n\le 10^5$, so we cannot test every substring.
>
> Each character has a first and last index. Starting from a left boundary, expand the interval to the rightmost occurrence of every character inside it, producing a minimal legal segment. These segments form an interval graph; picking them greedily by right endpoint maximizes the count and minimizes the total length.

We first use arrays or hash tables $\textit{first}$ and $\textit{last}$ to record the first and last occurrence of each letter in $s$.

Next, enumerate every letter $c$ that appears, taking $\textit{first}[c]$ as a candidate left bound $l$ and $\textit{last}[c]$ as the initial right bound $r$. Scan from $l$ to $r$. For each letter $ch$ encountered:

- If $\textit{first}[ch] < l$, this letter also occurs before $l$, so the current interval cannot cover all of its occurrences and is invalid;
- Otherwise update $r = \max(r, \textit{last}[ch])$ to include every occurrence of $ch$.

If the scan finishes successfully, we obtain a valid substring interval $[l, r]$.

These valid intervals can only be disjoint or nested; they never partially overlap. Therefore we sort them by right endpoint in ascending order and pick greedily: let $\textit{end}$ be the right endpoint of the last chosen interval, initially $-1$. Traverse the sorted intervals from left to right; if the current left endpoint is greater than $\textit{end}$, append the corresponding substring to the answer and update $\textit{end}$.

Sorting by right endpoint always chooses the interval that finishes earliest, so we obtain the maximum number of non-overlapping substrings. Nested shorter intervals have smaller right endpoints and are chosen first, so the total length is also minimized.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of $s$, and $|\Sigma|$ is the size of the character set. In this problem, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["预处理每个字母首次 first 与末次 last 下标"]
    A --> B["从每个字母 first 出发向内扩展右界覆盖内部字母末次位置"]
    B --> C["遇左界更小字符则舍弃，得所有极小合法区间"]
    C --> D["按右端点升序排序并贪心选取互不重叠的区间"]
    D --> Z(["提取对应子串返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1520 Maximum Number of Non-Overlapping Substrings.js](./1520%20Maximum%20Number%20of%20Non-Overlapping%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
function maxNumOfSubstrings(s) {
    const n = s.length;
    const idx = (c)=>c.charCodeAt(0) - 97;
    const first = Array(26).fill(-1);
    const last = Array(26).fill(0);
    for(let i = 0; i < n; ++i){
        const x = idx(s[i]);
        if (first[x] === -1) {
            first[x] = i;
        }
        last[x] = i;
    }
    const segs = [];
    for(let x = 0; x < 26; ++x){
        if (first[x] === -1) {
            continue;
        }
        let l = first[x], r = last[x];
        let i = l;
        for(; i <= r; ++i){
            const y = idx(s[i]);
            if (first[y] < l) {
                break;
            }
            r = Math.max(r, last[y]);
        }
        if (i > r) {
            segs.push([
                l,
                r
            ]);
        }
    }
    segs.sort((a, b)=>a[1] - b[1]);
    const ans = [];
    let end = -1;
    for (const [l, r] of segs){
        if (l > end) {
            ans.push(s.slice(l, r + 1));
            end = r;
        }
    }
    return ans;
}
```

### Go

> 源码：[1520 Maximum Number of Non-Overlapping Substrings.go](./1520%20Maximum%20Number%20of%20Non-Overlapping%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/description/

func maxNumOfSubstrings(s string) (ans []string) {
	first := [26]int{}
	last := [26]int{}
	for i := range first {
		first[i] = -1
	}
	for i := range s {
		x := int(s[i] - 'a')
		if first[x] == -1 {
			first[x] = i
		}
		last[x] = i
	}
	var segs [][2]int
	for x, l := range first {
		if l == -1 {
			continue
		}
		r := last[x]
		i := l
		for ; i <= r; i++ {
			y := int(s[i] - 'a')
			if first[y] < l {
				break
			}
			r = max(r, last[y])
		}
		if i > r {
			segs = append(segs, [2]int{l, r})
		}
	}
	sort.Slice(segs, func(i, j int) bool { return segs[i][1] < segs[j][1] })
	end := -1
	for _, e := range segs {
		l, r := e[0], e[1]
		if l > end {
			ans = append(ans, s[l:r+1])
			end = r
		}
	}
	return
}
```

### Rust

> 源码：[1520 Maximum Number of Non-Overlapping Substrings.rs](./1520%20Maximum%20Number%20of%20Non-Overlapping%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/description/

impl Solution {
    pub fn max_num_of_substrings(s: String) -> Vec<String> {
        let n = s.len();
        let bs = s.as_bytes();
        let mut first = [-1; 26];
        let mut last = [0; 26];
        for i in 0..n {
            let x = (bs[i] - b'a') as usize;
            if first[x] == -1 {
                first[x] = i as i32;
            }
            last[x] = i as i32;
        }
        let mut segs = vec![];
        for x in 0..26 {
            if first[x] == -1 {
                continue;
            }
            let l = first[x];
            let mut r = last[x];
            let mut i = l;
            while i <= r {
                let y = (bs[i as usize] - b'a') as usize;
                if first[y] < l {
                    break;
                }
                r = r.max(last[y]);
                i += 1;
            }
            if i > r {
                segs.push((l, r));
            }
        }
        segs.sort_by_key(|&(_, r)| r);
        let mut ans = vec![];
        let mut end = -1;
        for (l, r) in segs {
            if l > end {
                ans.push(s[l as usize..=r as usize].to_string());
                end = r;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1520](https://leetcode.cn/problems/maximum-number-of-non-overlapping-substrings/description/) · [LeetCode #1520](https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/description/)。
