# [3501. 操作后最大活跃区段数 II (Maximize Active Section with Trade II)](https://leetcode.cn/problems/maximize-active-section-with-trade-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`字符串`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-active-section-with-trade-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-active-section-with-trade-ii/description/) | 源码：[JavaScript](./3501%20Maximize%20Active%20Section%20with%20Trade%20II.js) · [Go](./3501%20Maximize%20Active%20Section%20with%20Trade%20II.go) · [Rust](./3501%20Maximize%20Active%20Section%20with%20Trade%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的二进制字符串 <code>s</code>&nbsp;，其中：</p>

<ul>
	<li><code>'1'</code> 表示一个 <strong>活跃</strong> 区段。</li>
	<li><code>'0'</code> 表示一个 <strong>非活跃</strong> 区段。</li>
</ul>

<p>你最多可以进行一次 <strong>操作</strong>&nbsp;来最大化 <code>s</code> 中活跃区段的数量。在一次操作中，你可以：</p>

<ul>
	<li>将一个被 <code>'0'</code> 包围的连续 <code>'1'</code> 区块转换为全 <code>'0'</code>。</li>
	<li>然后，将一个被 <code>'1'</code> 包围的连续 <code>'0'</code> 区块转换为全 <code>'1'</code>。</li>
</ul>

<p>此外，你还有一个 <strong>二维数组</strong> <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code> 表示子字符串 <code>s[l<sub>i</sub>...r<sub>i</sub>]</code>。</p>

<p>对于每个查询，确定在对子字符串 <code>s[l<sub>i</sub>...r<sub>i</sub>]</code> 进行最优操作后，字符串 <code>s</code> 中 <strong>可能的最大</strong> 活跃区段数。</p>

<p>返回一个数组 <code>answer</code>，其中 <code>answer[i]</code> 是&nbsp;<code>queries[i]</code> 的结果。</p>

<p><strong>注意</strong></p>

<ul>
	<li>对于每个查询，仅对 <code>s[l<sub>i</sub>...r<sub>i</sub>]</code> 处理时，将其看作是在两端都加上一个 <code>'1'</code> 后的字符串，形成 <code>t = '1' + s[l<sub>i</sub>...r<sub>i</sub>] + '1'</code>。这些额外的 <code>'1'</code> 不会对最终的活跃区段数有贡献。</li>
	<li>各个查询相互独立。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "01", queries = [[0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1]</span></p>

<p><strong>解释：</strong></p>

<p>因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数是 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "0100", queries = [[0,3],[0,2],[1,3],[2,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,3,1,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p>查询 <code>[0, 3]</code> → 子字符串 <code>"0100"</code> → 变为 <code>"101001"</code><br />
	选择 <code>"0100"</code>，<code>"0100"</code> → <code>"0000"</code> → <code>"1111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"1111"</code>。最大活跃区段数为 4。</p>
	</li>
	<li>
	<p>查询 <code>[0, 2]</code> → 子字符串 <code>"010"</code> → 变为 <code>"10101"</code><br />
	选择 <code>"010"</code>，<code>"010"</code> → <code>"000"</code> → <code>"111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"1110"</code>。最大活跃区段数为 3。</p>
	</li>
	<li>
	<p>查询 <code>[1, 3]</code> → 子字符串 <code>"100"</code> → 变为 <code>"11001"</code><br />
	因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数为 1。</p>
	</li>
	<li>
	<p>查询 <code>[2, 3]</code> → 子字符串 <code>"00"</code> → 变为 <code>"1001"</code><br />
	因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数为 1。</p>
	</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1000100", queries = [[1,5],[0,6],[0,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[6,7,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p>查询 <code>[1, 5]</code> → 子字符串 <code>"00010"</code> → 变为 <code>"1000101"</code><br />
	选择 <code>"00010"</code>，<code>"00010"</code> → <code>"00000"</code> → <code>"11111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"1111110"</code>。最大活跃区段数为 6。</p>
	</li>
	<li>
	<p>查询 <code>[0, 6]</code> → 子字符串 <code>"1000100"</code> → 变为 <code>"110001001"</code><br />
	选择 <code>"000100"</code>，<code>"000100"</code> → <code>"000000"</code> → <code>"111111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"1111111"</code>。最大活跃区段数为 7。</p>
	</li>
	<li>
	<p>查询 <code>[0, 4]</code> → 子字符串 <code>"10001"</code> → 变为 <code>"1100011"</code><br />
	因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数为 2。</p>
	</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "01010", queries = [[0,3],[1,4],[1,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,4,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p>查询 <code>[0, 3]</code> → 子字符串 <code>"0101"</code> → 变为 <code>"101011"</code><br />
	选择 <code>"010"</code>，<code>"010"</code> → <code>"000"</code> → <code>"111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"11110"</code>。最大活跃区段数为 4。</p>
	</li>
	<li>
	<p>查询 <code>[1, 4]</code> → 子字符串 <code>"1010"</code> → 变为 <code>"110101"</code><br />
	选择 <code>"010"</code>，<code>"010"</code> → <code>"000"</code> → <code>"111"</code>。<br />
	最终字符串（去掉添加的 <code>'1'</code>）为 <code>"01111"</code>。最大活跃区段数为 4。</p>
	</li>
	<li>
	<p>查询 <code>[1, 3]</code> → 子字符串 <code>"101"</code> → 变为 <code>"11011"</code><br />
	因为没有被 <code>'0'</code> 包围的 <code>'1'</code> 区块，所以没有有效的操作可以进行。最大活跃区段数为 2。</p>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 只有 <code>'0'</code> 或 <code>'1'</code>。</li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：ST 表

> **思考**
>
> 每次查询若扫描区间内全部 `'0'` 段再配对，总时间与 $q \cdot n$ 同阶，而 $n$、 $q$ 均可达 $10^5$。一次合法操作的净收益恰为两段被 `'1'` 隔开的连续 `'0'` 长度之和，查询答案等于整串中 `'1'` 的个数加上该区间内的最大收益。
>
> 完全落入区间的相邻段对可用 ST 表在 $O(1)$ 内取最大和；落在端点的残段只需与相邻完整段或彼此配对。为此先记录每段 $(\textit{start},\textit{len})$，再对相邻段长之和建稀疏表，每个查询作常数次比较即可。

一次合法操作的本质是：选中两段被 `'1'` 隔开的连续 `'0'`，先把中间的 `'1'` 变成 `'0'`，再把合并后的 `'0'` 段变成 `'1'`。净收益等于这两段 `'0'` 的长度之和，原有 `'1'` 的数量不变。因此每个查询的答案等于整串中 `'1'` 的个数，再加上该查询范围内一次操作能得到的最大收益。

查询 $[l, r]$ 只允许在 $s[l..r]$ 上操作，并且把子串看成 $t = \texttt{'1'} + s[l..r] + \texttt{'1'}$。因此：

- 完全落在区间内部的相邻 `'0'` 段对都可以作为候选，收益为两段长度之和；
- 若 $s[l]$ 或 $s[r]$ 落在某段 `'0'` 中间，则该段落在查询范围内的后缀 / 前缀也可以参与配对。

预处理时，将所有 `'0'` 段记录为 $(\textit{start}, \textit{len})$，并对相邻两段长度之和建立 ST 表。对每个查询：

1. 用 ST 表查询完全落在区间内部的相邻段对的最大和；
2. 再考虑左边界残段与下一段、右边界残段与上一段，以及左右残段恰好夹着一段 `'1'` 的情况。

取上述收益的最大值加到全局 `'1'` 的个数上即可。若无法操作，收益为 $0$。

时间复杂度 $O(n \log n + q)$，空间复杂度 $O(n \log n)$。其中 $n$ 是字符串长度， $q$ 是查询个数。

## Solution Explanation (English)

### Solution 1: Sparse Table

> **Thinking**
>
> Scanning every `'0'` run inside a query is $\Theta(q \cdot n)$ in the worst case, and both $n$ and $q$ can be $10^5$. A legal trade’s net gain is the sum of two `'0'` runs separated by `'1'`s, so the answer is the global number of `'1'`s plus the best gain inside the query.
>
> Adjacent pairs that lie wholly inside the interval can be queried in $O(1)$ with a sparse table on the sums of neighboring run lengths. Residual runs that straddle $l$ or $r$ pair with the next full run or with each other. After storing each run as $(\textit{start},\textit{len})$, each query needs only a constant number of comparisons.

A valid trade picks two consecutive `'0'` runs separated by `'1'`s, flips the `'1'`s to `'0'`s, then flips the merged `'0'` run back to `'1'`s. The net gain is the sum of the two `'0'` run lengths, and the original number of `'1'`s stays the same. Thus the answer for each query is the total number of `'1'`s in $s$, plus the maximum gain obtainable inside that query range.

Query $[l, r]$ may only operate on $s[l..r]$, treated as $t = \texttt{'1'} + s[l..r] + \texttt{'1'}$. Therefore:

- Any pair of adjacent `'0'` runs completely inside the range is a candidate, with gain equal to the sum of their lengths;
- If $s[l]$ or $s[r]$ lies in the middle of a `'0'` run, the suffix / prefix of that run inside the query range can also be paired.

We record every `'0'` run as $(\textit{start}, \textit{len})$ and build a sparse table on the sums of adjacent runs. For each query:

1. Query the sparse table for the maximum adjacent-run sum fully inside the range;
2. Also consider the leftover left run with the next run, the leftover right run with the previous run, and the special case where the two leftovers enclose a single `'1'` run.

Add the best gain to the global `'1'` count. If no trade is possible, the gain is $0$.

The time complexity is $O(n \log n + q)$, and the space complexity is $O(n \log n)$, where $n$ is the length of $s$ and $q$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与 queries"]) --> A["统计 s 中 1 的总数 active"]
    A --> B["提取各连续 0 段位置与长度"]
    B --> C["对相邻 0 段长度和建 ST 表"]
    C --> D["查询区间完整段对 ST 最值"]
    D --> E["补充计算端点残段配对收益"]
    E --> Z(["返回 active 加最大收益"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3501 Maximize Active Section with Trade II.js](./3501%20Maximize%20Active%20Section%20with%20Trade%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-active-section-with-trade-ii/description/
 */

/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var maxActiveSectionsAfterTrade = function (s, queries) {
    const n = s.length;
    let active = 0;
    for (let i = 0; i < n; ++i) {
        if (s[i] === '1') {
            active++;
        }
    }
    if (s.indexOf('0') < 0) {
        return Array(queries.length).fill(active);
    }

    const zeros = [];
    const idx = Array(n).fill(0);
    for (let i = 0; i < n; ++i) {
        if (s[i] === '0') {
            if (i > 0 && s[i - 1] === '0') {
                zeros[zeros.length - 1][1]++;
            } else {
                zeros.push([i, 1]);
            }
        }
        idx[i] = zeros.length - 1;
    }

    const m = zeros.length - 1;
    let K = 0;
    for (let x = m; x > 0; x >>= 1) {
        K++;
    }
    const rows = Math.max(K, 1);
    const cols = Math.max(m, 0);
    const st = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (let i = 0; i < m; ++i) {
        st[0][i] = zeros[i][1] + zeros[i + 1][1];
    }
    for (let k = 1; k < K; ++k) {
        for (let i = 0; i + (1 << k) <= m; ++i) {
            st[k][i] = Math.max(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
        }
    }
    const query = (l, r) => {
        if (l > r || m <= 0) {
            return 0;
        }
        let k = 0;
        for (let x = r - l + 1; x > 1; x >>= 1) {
            k++;
        }
        return Math.max(st[k][l], st[k][r - (1 << k) + 1]);
    };

    const ans = [];
    for (const q of queries) {
        const L = q[0];
        const R = q[1];
        const iL = idx[L];
        const iR = idx[R];
        let cntL = -1;
        let cntR = -1;
        if (iL >= 0) {
            cntL = zeros[iL][1] - (L - zeros[iL][0]);
        }
        if (iR >= 0) {
            cntR = R - zeros[iR][0] + 1;
        }
        const start = iL + 1;
        let end = iR;
        if (s[R] === '0') {
            end--;
        }
        let best = active;
        if (start < end) {
            best = Math.max(best, active + query(start, end - 1));
        }
        if (s[L] === '0' && s[R] === '0' && iL + 1 === iR) {
            best = Math.max(best, active + cntL + cntR);
        }
        const add = s[R] === '1' ? 1 : 0;
        if (s[L] === '0' && iL + 1 < iR + add) {
            best = Math.max(best, active + cntL + zeros[iL + 1][1]);
        }
        if (s[R] === '0' && iL < iR - 1) {
            best = Math.max(best, active + cntR + zeros[iR - 1][1]);
        }
        ans.push(best);
    }
    return ans;
};
```

### Go

> 源码：[3501 Maximize Active Section with Trade II.go](./3501%20Maximize%20Active%20Section%20with%20Trade%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximize-active-section-with-trade-ii/description/

func maxActiveSectionsAfterTrade(s string, queries [][]int) []int {
	n := len(s)
	active := 0
	for i := 0; i < n; i++ {
		if s[i] == '1' {
			active++
		}
	}
	if strings.IndexByte(s, '0') < 0 {
		ans := make([]int, len(queries))
		for i := range ans {
			ans[i] = active
		}
		return ans
	}

	zeros := make([][2]int, 0, n)
	idx := make([]int, n)
	for i := 0; i < n; i++ {
		if s[i] == '0' {
			if i > 0 && s[i-1] == '0' {
				zeros[len(zeros)-1][1]++
			} else {
				zeros = append(zeros, [2]int{i, 1})
			}
		}
		idx[i] = len(zeros) - 1
	}

	m := len(zeros) - 1
	K := 0
	if m > 0 {
		K = bits.Len(uint(m))
	}
	st := make([][]int, max(K, 1))
	for k := range st {
		st[k] = make([]int, max(m, 0))
	}
	for i := 0; i < m; i++ {
		st[0][i] = zeros[i][1] + zeros[i+1][1]
	}
	for k := 1; k < K; k++ {
		for i := 0; i+(1<<k) <= m; i++ {
			st[k][i] = max(st[k-1][i], st[k-1][i+(1<<(k-1))])
		}
	}

	query := func(l, r int) int {
		if l > r || m <= 0 {
			return 0
		}
		k := bits.Len(uint(r-l+1)) - 1
		return max(st[k][l], st[k][r-(1<<k)+1])
	}

	ans := make([]int, 0, len(queries))
	for _, q := range queries {
		L, R := q[0], q[1]
		iL, iR := idx[L], idx[R]
		cntL, cntR := -1, -1
		if iL >= 0 {
			cntL = zeros[iL][1] - (L - zeros[iL][0])
		}
		if iR >= 0 {
			cntR = R - zeros[iR][0] + 1
		}
		start := iL + 1
		end := iR
		if s[R] == '0' {
			end--
		}
		best := active
		if start < end {
			best = max(best, active+query(start, end-1))
		}
		if s[L] == '0' && s[R] == '0' && iL+1 == iR {
			best = max(best, active+cntL+cntR)
		}
		add := 0
		if s[R] == '1' {
			add = 1
		}
		if s[L] == '0' && iL+1 < iR+add {
			best = max(best, active+cntL+zeros[iL+1][1])
		}
		if s[R] == '0' && iL < iR-1 {
			best = max(best, active+cntR+zeros[iR-1][1])
		}
		ans = append(ans, best)
	}
	return ans
}
```

### Rust

> 源码：[3501 Maximize Active Section with Trade II.rs](./3501%20Maximize%20Active%20Section%20with%20Trade%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-active-section-with-trade-ii/description/

impl Solution {
    pub fn max_active_sections_after_trade(s: String, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let bytes = s.as_bytes();
        let length = bytes.len();
        let total_ones = bytes.iter().filter(|byte| **byte == b'1').count() as i32;
        if !bytes.contains(&b'0') {
            return vec![total_ones; queries.len()];
        }
        let mut zero_blocks: Vec<(usize, usize)> = Vec::new();
        let mut zero_block_at_position = Vec::with_capacity(length);
        for index in 0..length {
            if bytes[index] == b'0' {
                if index > 0 && bytes[index - 1] == b'0' {
                    zero_blocks.last_mut().unwrap().1 += 1;
                } else {
                    zero_blocks.push((index, 1usize));
                }
            }
            zero_block_at_position.push(zero_blocks.len() as isize - 1);
        }
        let zero_block_count = zero_blocks.len();
        let adjacent_pair_count = zero_block_count.saturating_sub(1);
        let sparse_level_count = if adjacent_pair_count == 0 {
            0
        } else {
            usize::BITS as usize - adjacent_pair_count.leading_zeros() as usize
        };
        let mut sparse_table = vec![0; adjacent_pair_count * sparse_level_count];
        for pair_index in 0..adjacent_pair_count {
            sparse_table[pair_index] =
                (zero_blocks[pair_index].1 + zero_blocks[pair_index + 1].1) as i32;
        }
        for level in 1..sparse_level_count {
            let half_span = 1usize << (level - 1);
            let span = 1usize << level;
            for start in 0..=adjacent_pair_count - span {
                sparse_table[level * adjacent_pair_count + start] = sparse_table
                    [(level - 1) * adjacent_pair_count + start]
                    .max(sparse_table[(level - 1) * adjacent_pair_count + start + half_span]);
            }
        }
        let max_pair_sum = |left_pair: usize, right_pair: usize| -> i32 {
            let right_pair = right_pair.min(adjacent_pair_count - 1);
            if left_pair > right_pair {
                return 0;
            }
            let level =
                usize::BITS as usize - (right_pair - left_pair + 1).leading_zeros() as usize - 1;
            let span = 1usize << level;
            sparse_table[level * adjacent_pair_count + left_pair]
                .max(sparse_table[level * adjacent_pair_count + right_pair - span + 1])
        };
        queries
            .into_iter()
            .map(|query| {
                let left = query[0] as usize;
                let right = query[1] as usize;
                let left_block_index = zero_block_at_position[left];
                let right_block_index = zero_block_at_position[right];
                let left_zero_count = if left_block_index == -1 {
                    -1
                } else {
                    let block_index = left_block_index as usize;
                    zero_blocks[block_index].1 as i32 - (left - zero_blocks[block_index].0) as i32
                };
                let right_zero_count = if right_block_index == -1 {
                    -1
                } else {
                    let block_index = right_block_index as usize;
                    (right - zero_blocks[block_index].0 + 1) as i32
                };
                let first_internal_pair = left_block_index + 1;
                let last_internal_pair = (if bytes[right] == b'1' {
                    right_block_index
                } else {
                    right_block_index - 1
                }) - 1;
                let last_full_zero_block = if bytes[right] == b'1' {
                    right_block_index
                } else {
                    right_block_index - 1
                };
                let mut best_total = total_ones;
                if bytes[left] == b'0'
                    && bytes[right] == b'0'
                    && left_block_index + 1 == right_block_index
                {
                    best_total = best_total.max(total_ones + left_zero_count + right_zero_count);
                } else if first_internal_pair <= last_internal_pair {
                    best_total = best_total.max(
                        total_ones
                            + max_pair_sum(
                                first_internal_pair as usize,
                                last_internal_pair as usize,
                            ),
                    );
                }
                if bytes[left] == b'0' && left_block_index + 1 <= last_full_zero_block {
                    best_total = best_total.max(
                        total_ones
                            + left_zero_count
                            + zero_blocks[(left_block_index + 1) as usize].1 as i32,
                    );
                }
                if bytes[right] == b'0' && left_block_index < right_block_index - 1 {
                    best_total = best_total.max(
                        total_ones
                            + right_zero_count
                            + zero_blocks[(right_block_index - 1) as usize].1 as i32,
                    );
                }
                best_total
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3501](https://leetcode.cn/problems/maximize-active-section-with-trade-ii/description/) · [LeetCode #3501](https://leetcode.com/problems/maximize-active-section-with-trade-ii/description/)。
