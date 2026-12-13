# [3545. 不同字符数量最多为 K 时的最少删除数 (Minimum Deletions for At Most K Distinct Characters)](https://leetcode.cn/problems/minimum-deletions-for-at-most-k-distinct-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-deletions-for-at-most-k-distinct-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/description/) | 源码：[JavaScript](./3545%20Minimum%20Deletions%20for%20At%20Most%20K%20Distinct%20Characters.js) · [Go](./3545%20Minimum%20Deletions%20for%20At%20Most%20K%20Distinct%20Characters.go) · [Rust](./3545%20Minimum%20Deletions%20for%20At%20Most%20K%20Distinct%20Characters.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>（由小写英文字母组成）和一个整数 <code>k</code>。</p>

<p>你的任务是删除字符串中的一些字符（可以不删除任何字符），使得结果字符串中的&nbsp;<strong>不同字符数量&nbsp;</strong>最多为 <code>k</code>。</p>

<p>返回为达到上述目标所需删除的&nbsp;<strong>最小&nbsp;</strong>字符数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s</code> 有三个不同的字符：<code>'a'</code>、<code>'b'</code> 和 <code>'c'</code>，每个字符的出现频率为 1。</li>
	<li>由于最多只能有 <code>k = 2</code> 个不同字符，需要删除某一个字符的所有出现。</li>
	<li>例如，删除所有 <code>'c'</code> 后，结果字符串中的不同字符数最多为 <code>k</code>。因此，答案是 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabb", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s</code> 有两个不同的字符（<code>'a'</code> 和 <code>'b'</code>），它们的出现频率分别为 2 和 2。</li>
	<li>由于最多可以有 <code>k = 2</code> 个不同字符，不需要删除任何字符。因此，答案是 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "yyyzz", k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s</code> 有两个不同的字符（<code>'y'</code> 和 <code>'z'</code>），它们的出现频率分别为 3 和 2。</li>
	<li>由于最多只能有 <code>k = 1</code> 个不同字符，需要删除某一个字符的所有出现。</li>
	<li>删除所有 <code>'z'</code> 后，结果字符串中的不同字符数最多为 <code>k</code>。因此，答案是 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 16</code></li>
	<li><code>1 &lt;= k &lt;= 16</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：计数 + 贪心

> **思考**
>
> 至多保留 $k$ 种不同字符，删除次数等于丢掉的那些字符的出现次数之和。为使删除最少，应丢掉频次最小的若干种。
>
> 计数后将频次数组排序，累加除最大 $k$ 个以外的值。字符集大小为 $26$，排序可视为常数。

我们可以使用一个数组 $\textit{cnt}$ 来统计每个字符的出现频率。然后我们对这个数组进行排序，最后返回前 $26 - k$ 个元素的和。

时间复杂度 $O(|\Sigma| \log |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $|\Sigma|$ 是字符集的大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Counting + Greedy

> **Thinking**
>
> At most $k$ distinct characters may remain, so deletions equal the total frequency of the discarded kinds. To minimize deletions, drop the rarest kinds.
>
> Count, sort the frequencies, and sum all but the largest $k$. The alphabet size $26$ makes the sort constant-time.

We can use an array $\textit{cnt}$ to count the frequency of each character. Then, we sort this array and return the sum of the first $26 - k$ elements.

The time complexity is $O(|\Sigma| \log |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $|\Sigma|$ is the size of the character set. In this problem, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与上限 k"]) --> A["统计 26 个字母出现频次存入 cnt"]
    A --> B["对频次数组 cnt 从小到大排序"]
    B --> C["累加最小的 26 - k 个字母频次"]
    C --> Z(["返回最少删除字符数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3545 Minimum Deletions for At Most K Distinct Characters.js](./3545%20Minimum%20Deletions%20for%20At%20Most%20K%20Distinct%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function minDeletion(s, k) {
    const cnt = Array(26).fill(0);
    for (const c of s){
        ++cnt[c.charCodeAt(0) - 97];
    }
    cnt.sort((a, b)=>a - b);
    return cnt.slice(0, 26 - k).reduce((a, b)=>a + b, 0);
}
```

### Go

> 源码：[3545 Minimum Deletions for At Most K Distinct Characters.go](./3545%20Minimum%20Deletions%20for%20At%20Most%20K%20Distinct%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/description/

func minDeletion(s string, k int) (ans int) {
	cnt := make([]int, 26)
	for _, c := range s {
		cnt[c-'a']++
	}
	sort.Ints(cnt)
	for i := 0; i+k < len(cnt); i++ {
		ans += cnt[i]
	}
	return
}
```

### Rust

> 源码：[3545 Minimum Deletions for At Most K Distinct Characters.rs](./3545%20Minimum%20Deletions%20for%20At%20Most%20K%20Distinct%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/description/

impl Solution {
    pub fn min_deletion(s: String, k: i32) -> i32 {
        let mut counts = [0_u8; 26];

        for c in s.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        counts
            .select_nth_unstable(26 - k.cast_unsigned() as usize)
            .0
            .iter()
            .fold(0, |sum, &count| sum + i32::from(count))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3545](https://leetcode.cn/problems/minimum-deletions-for-at-most-k-distinct-characters/description/) · [LeetCode #3545](https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/description/)。
