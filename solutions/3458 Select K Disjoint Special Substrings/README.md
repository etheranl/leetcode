# [3458. 选择 K 个互不重叠的特殊子字符串 (Select K Disjoint Special Substrings)](https://leetcode.cn/problems/select-k-disjoint-special-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/select-k-disjoint-special-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/select-k-disjoint-special-substrings/description/) | 源码：[JavaScript](./3458%20Select%20K%20Disjoint%20Special%20Substrings.js) · [Go](./3458%20Select%20K%20Disjoint%20Special%20Substrings.go) · [Rust](./3458%20Select%20K%20Disjoint%20Special%20Substrings.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串 <code>s</code> 和一个整数 <code>k</code>，判断是否可以选择 <code>k</code> 个互不重叠的&nbsp;<strong>特殊子字符串&nbsp;</strong>。</p>

<p><strong>特殊子字符串</strong> 是满足以下条件的子字符串：</p>

<ul>
	<li>子字符串中的任何字符都不应该出现在字符串其余部分中。</li>
	<li>子字符串不能是整个字符串 <code>s</code>。</li>
</ul>

<p><strong>注意：</strong>所有 <code>k</code> 个子字符串必须是互不重叠的，即它们不能有任何重叠部分。</p>

<p>如果可以选择 <code>k</code> 个这样的互不重叠的特殊子字符串，则返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p><strong>子字符串</strong> 是字符串中的连续、<strong>非空</strong>字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcdbaefab", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>我们可以选择两个互不重叠的特殊子字符串：<code>"cd"</code> 和 <code>"ef"</code>。</li>
	<li><code>"cd"</code> 包含字符 <code>'c'</code> 和 <code>'d'</code>，它们没有出现在字符串的其他部分。</li>
	<li><code>"ef"</code> 包含字符 <code>'e'</code> 和 <code>'f'</code>，它们没有出现在字符串的其他部分。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "cdefdc", k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>最多可以找到 2 个互不重叠的特殊子字符串：<code>"e"</code> 和 <code>"f"</code>。由于 <code>k = 3</code>，输出为 <code>false</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abeabe", k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= k &lt;= 26</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 特殊子串由某个字母在全串中的首次与末次出现界定，且内部出现的字母也都落在这段内。 $n\le 5\times 10^4$， $k\le 26$。
>
> 每个字母至多对应一段候选区间。选出 $k$ 段互不重叠的区间，等价于区间图上的最大独立集，区间可按右端贪心。
>
> 先对 $26$ 个字母求 $[\textit{first},\textit{last}]$，再扩展到闭包（内部字母把端点外推）。按右端排序后贪心选取，能选出不少于 $k$ 段则可行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A special substring is the span from a letter's first to last occurrence, and every letter inside must stay inside that span. $n\le 5\times 10^4$, $k\le 26$.
>
> Each letter yields at most one candidate interval. Selecting $k$ disjoint ones is an interval-graph independent set, solvable by sorting right ends.
>
> Compute $[\textit{first},\textit{last}]$ for $26$ letters, close each interval under contained letters, sort by right end, and greedily pick. Feasible if at least $k$ intervals are taken.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 k"]) --> A["统计各字母首末出现区间 [first, last]"]
    A --> B["对每个字母向内扩展成完整自包含闭包，剔除整串"]
    B --> C["将合法候选区间按右端点升序排序"]
    C --> D["贪心选取互不重叠的区间并计数 cnt"]
    D --> E{"cnt ≥ k?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3458 Select K Disjoint Special Substrings.js](./3458%20Select%20K%20Disjoint%20Special%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/select-k-disjoint-special-substrings/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var maxSubstringLength = function(s, k) {
    if (k === 0) return true;
    const n = s.length;
    const cnt = new Int32Array(26);
    const first = new Int32Array(26).fill(-1);
    const last = new Int32Array(26).fill(-1);
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        cnt[c]++;
        if (first[c] === -1) first[c] = i;
        last[c] = i;
    }

    const intervals = [];
    for (let a = 0; a < 26; a++) {
        const i = first[a];
        if (i === -1) continue;
        for (let b = 0; b < 26; b++) {
            const j = last[b];
            if (j === -1 || i > j) continue;
            let total = 0;
            for (let c = 0; c < 26; c++) {
                if (i <= first[c] && last[c] <= j) {
                    total += cnt[c];
                }
            }
            if (total === j - i + 1 && total < n) {
                intervals.push([i, j]);
            }
        }
    }

    intervals.sort((a, b) => a[1] - b[1]);
    let selected = 0;
    let right = -1;
    for (const [l, r] of intervals) {
        if (l > right) {
            selected++;
            right = r;
            if (selected >= k) return true;
        }
    }
    return false;
};
```

### Go

> 源码：[3458 Select K Disjoint Special Substrings.go](./3458%20Select%20K%20Disjoint%20Special%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/select-k-disjoint-special-substrings/description/

import (
	"slices"
	"sort"
)
func maxSubstringLength(s string, k int) bool {
	if k == 0 { // 提前返回
		return true
	}

	// 记录每种字母的出现位置
	pos := [26][]int{}
	for i, b := range s {
		b -= 'a'
		pos[b] = append(pos[b], i)
	}

	// 构建有向图
	g := [26][]int{}
	for i, p := range pos {
		if p == nil {
			continue
		}
		l, r := p[0], p[len(p)-1]
		for j, q := range pos {
			if j == i {
				continue
			}
			k := sort.SearchInts(q, l)
			// [l,r] 包含第 j 个小写字母
			if k < len(q) && q[k] <= r {
				g[i] = append(g[i], j)
			}
		}
	}

	// 遍历有向图
	vis := [26]bool{}
	var l, r int
	var dfs func(int)
	dfs = func(x int) {
		vis[x] = true
		p := pos[x]
		l = min(l, p[0]) // 合并区间
		r = max(r, p[len(p)-1])
		for _, y := range g[x] {
			if !vis[y] {
				dfs(y)
			}
		}
	}

	intervals := [][2]int{}
	for i, p := range pos {
		if p == nil {
			continue
		}
		// 如果要包含第 i 个小写字母，最终得到的区间是什么？
		vis = [26]bool{}
		l, r = len(s), 0
		dfs(i)
		// 不能选整个 s，即区间 [0,n-1]
		if l > 0 || r < len(s)-1 {
			intervals = append(intervals, [2]int{l, r})
		}
	}

	return maxNonoverlapIntervals(intervals) >= k
}

// 435. 无重叠区间
// 直接计算最多能选多少个区间
func maxNonoverlapIntervals(intervals [][2]int) (ans int) {
	slices.SortFunc(intervals, func(a, b [2]int) int { return a[1] - b[1] })
	preR := 0
	for _, p := range intervals {
		if p[0] >= preR {
			ans++
			preR = p[1]
		}
	}
	return
}
```

### Rust

> 源码：[3458 Select K Disjoint Special Substrings.rs](./3458%20Select%20K%20Disjoint%20Special%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/select-k-disjoint-special-substrings/description/

impl Solution {
    pub fn max_substring_length(s: String, k: i32) -> bool {
        if k == 0 {
            return true;
        }
        let n = s.len();
        let mut pos: [Vec<usize>; 26] = std::array::from_fn(|_| Vec::new());
        for (i, &b) in s.as_bytes().iter().enumerate() {
            pos[(b - b'a') as usize].push(i);
        }

        let mut g: [Vec<usize>; 26] = std::array::from_fn(|_| Vec::new());
        for i in 0..26 {
            if pos[i].is_empty() {
                continue;
            }
            let (l, r) = (pos[i][0], *pos[i].last().unwrap());
            for j in 0..26 {
                if j == i || pos[j].is_empty() {
                    continue;
                }
                let idx = pos[j].partition_point(|&x| x < l);
                if idx < pos[j].len() && pos[j][idx] <= r {
                    g[i].push(j);
                }
            }
        }

        fn dfs(
            x: usize,
            pos: &[Vec<usize>; 26],
            g: &[Vec<usize>; 26],
            vis: &mut [bool; 26],
            l: &mut usize,
            r: &mut usize,
        ) {
            vis[x] = true;
            *l = (*l).min(pos[x][0]);
            *r = (*r).max(*pos[x].last().unwrap());
            for &y in &g[x] {
                if !vis[y] {
                    dfs(y, pos, g, vis, l, r);
                }
            }
        }

        let mut intervals = Vec::new();
        for i in 0..26 {
            if pos[i].is_empty() {
                continue;
            }
            let mut vis = [false; 26];
            let (mut l, mut r) = (n, 0usize);
            dfs(i, &pos, &g, &mut vis, &mut l, &mut r);
            if l > 0 || r < n - 1 {
                intervals.push((l, r));
            }
        }

        intervals.sort_unstable_by_key(|x| x.1);
        let mut ans = 0i32;
        let mut pre_r = -1isize;
        for (l, r) in intervals {
            if l as isize > pre_r {
                ans += 1;
                pre_r = r as isize;
            }
        }
        ans >= k
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3458](https://leetcode.cn/problems/select-k-disjoint-special-substrings/description/) · [LeetCode #3458](https://leetcode.com/problems/select-k-disjoint-special-substrings/description/)。
