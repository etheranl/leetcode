# [3137. K 周期字符串需要的最少操作次数 (Minimum Number of Operations to Make Word K-Periodic)](https://leetcode.cn/problems/minimum-number-of-operations-to-make-word-k-periodic/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-make-word-k-periodic/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-make-word-k-periodic/description/) | 源码：[JavaScript](./3137%20Minimum%20Number%20of%20Operations%20to%20Make%20Word%20K-Periodic.js) · [Go](./3137%20Minimum%20Number%20of%20Operations%20to%20Make%20Word%20K-Periodic.go) · [Rust](./3137%20Minimum%20Number%20of%20Operations%20to%20Make%20Word%20K-Periodic.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串 <code>word</code> 和一个整数 <code>k</code> ，其中 <code>k</code> 是 <code>n</code> 的因数。</p>

<p>在一次操作中，你可以选择任意两个下标 <code>i</code> 和 <code>j</code>，其中 <code>0 &lt;= i, j &lt; n</code> ，且这两个下标都可以被 <code>k</code> 整除，然后用从 <code>j</code> 开始的长度为 <code>k</code> 的子串替换从 <code>i</code> 开始的长度为 <code>k</code> 的子串。也就是说，将子串 <code>word[i..i + k - 1]</code> 替换为子串 <code>word[j..j + k - 1]</code> 。</p>

<p>返回使 <code>word</code> 成为 <strong>K 周期字符串</strong> 所需的<strong> 最少</strong> 操作次数。</p>

<p>如果存在某个长度为 <code>k</code> 的字符串 <code>s</code>，使得 <code>word</code> 可以表示为任意次数连接 <code>s</code> ，则称字符串 <code>word</code> 是 <strong>K 周期字符串</strong> 。例如，如果 <code>word == "ababab"</code>，那么 <code>word</code> 就是 <code>s = "ab"</code> 时的 2 周期字符串 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="
    border-color: var(--border-tertiary);
    border-left-width: 2px;
    color: var(--text-secondary);
    font-size: .875rem;
    margin-bottom: 1rem;
    margin-top: 1rem;
    overflow: visible;
    padding-left: 1rem;
">
<p><strong>输入：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
">word = "leetcodeleet", k = 4</span></p>

<p><strong>输出：</strong><span class="example-io" style="
font-family: Menlo,sans-serif;
font-size: 0.85rem;
">1</span></p>

<p><strong>解释：</strong>可以选择 i = 4 和 j = 0 获得一个 4 周期字符串。这次操作后，word 变为 "leetleetleet" 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="
    border-color: var(--border-tertiary);
    border-left-width: 2px;
    color: var(--text-secondary);
    font-size: .875rem;
    margin-bottom: 1rem;
    margin-top: 1rem;
    overflow: visible;
    padding-left: 1rem;
">
<p><strong>输入：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;
">word = "leetcoleet", k = 2</span></p>

<p><strong>输出：</strong>3</p>

<p><strong>解释：</strong>可以执行以下操作获得一个 2 周期字符串。</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" height="146" style="border-collapse:collapse; text-align: center; vertical-align: middle;">
	<tbody>
		<tr>
			<th>i</th>
			<th>j</th>
			<th>word</th>
		</tr>
		<tr>
			<td style="padding: 5px 15px;">0</td>
			<td style="padding: 5px 15px;">2</td>
			<td style="padding: 5px 15px;">etetcoleet</td>
		</tr>
		<tr>
			<td style="padding: 5px 15px;">4</td>
			<td style="padding: 5px 15px;">0</td>
			<td style="padding: 5px 15px;">etetetleet</td>
		</tr>
		<tr>
			<td style="padding: 5px 15px;">6</td>
			<td style="padding: 5px 15px;">0</td>
			<td style="padding: 5px 15px;">etetetetet</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == word.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= word.length</code></li>
	<li><code>k</code> 能整除 <code>word.length</code> 。</li>
	<li><code>word</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 每次把长 $k$ 的一块换成另一块，目标是整串由同一块重复而成。枚举目标块再计算替换次数与块数成正比。
>
> 操作次数等于块数减去保留次数最多的那种块。统计各块出现次数即可，不必真的改写字符串。
>
> 按步长 $k$ 切片后用计数器取最大值，返回 $n/k$ 减去该最大值。

我们可以将字符串 `word` 按照长度为 $k$ 的子串进行分组，然后统计每个子串出现的次数，最后返回 $n/k$ 减去出现次数最多的子串的次数即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Each operation replaces one length-$k$ block by another. The string should become a repetition of a single block. Trying every target block is proportional to the number of blocks.
>
> The operation count is the number of blocks minus the frequency of the most common block. Counting is enough; the string need not be rewritten.
>
> Slice $\textit{word}$ with step $k$, take the maximum count, and return $n/k$ minus that maximum.

We can divide the string $\textit{word}$ into substrings of length $k$, then count the occurrence of each substring, and finally return $n/k$ minus the count of the most frequently occurring substring.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word 与周期 k"]) --> A["按步长 k 切分所有长度为 k 的子串"]
    A --> B["用哈希表 cnt 统计各子串出现次数"]
    B --> C["记录出现最多的子串频次 mx"]
    C --> D["计算需要替换的块数 n/k - mx"]
    D --> Z(["返回最少操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3137 Minimum Number of Operations to Make Word K-Periodic.js](./3137%20Minimum%20Number%20of%20Operations%20to%20Make%20Word%20K-Periodic.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-word-k-periodic/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
function minimumOperationsToMakeKPeriodic(word, k) {
    const cnt = new Map();
    const n = word.length;
    let mx = 0;
    for(let i = 0; i < n; i += k){
        const s = word.slice(i, i + k);
        cnt.set(s, (cnt.get(s) || 0) + 1);
        mx = Math.max(mx, cnt.get(s));
    }
    return Math.floor(n / k) - mx;
}
```

### Go

> 源码：[3137 Minimum Number of Operations to Make Word K-Periodic.go](./3137%20Minimum%20Number%20of%20Operations%20to%20Make%20Word%20K-Periodic.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-word-k-periodic/description/

func minimumOperationsToMakeKPeriodic(word string, k int) int {
	cnt := map[string]int{}
	n := len(word)
	mx := 0
	for i := 0; i < n; i += k {
		s := word[i : i+k]
		cnt[s]++
		mx = max(mx, cnt[s])
	}
	return n/k - mx
}
```

### Rust

> 源码：[3137 Minimum Number of Operations to Make Word K-Periodic.rs](./3137%20Minimum%20Number%20of%20Operations%20to%20Make%20Word%20K-Periodic.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-word-k-periodic/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::num::NonZeroUsize;

impl Solution {
    pub fn minimum_operations_to_make_k_periodic(word: String, k: i32) -> i32 {
        let k = NonZeroUsize::new(k.cast_unsigned() as _).unwrap();
        let mut counts = HashMap::<_, u32>::new();

        word.as_bytes()
            .chunks_exact(k.get())
            .for_each(|chunk| match counts.entry(chunk) {
                Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
                Entry::Vacant(vacant_entry) => {
                    vacant_entry.insert(1);
                }
            });

        ((word.len() / k) as u32 - counts.values().copied().fold(0, u32::max)).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3137](https://leetcode.cn/problems/minimum-number-of-operations-to-make-word-k-periodic/description/) · [LeetCode #3137](https://leetcode.com/problems/minimum-number-of-operations-to-make-word-k-periodic/description/)。
