# [3773. 最大等长连续字符组 (Maximum Number of Equal Length Runs) 🔒](https://leetcode.cn/problems/maximum-number-of-equal-length-runs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-equal-length-runs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-equal-length-runs/description/) | 源码：[JavaScript](./3773%20Maximum%20Number%20of%20Equal%20Length%20Runs.js) · [Go](./3773%20Maximum%20Number%20of%20Equal%20Length%20Runs.go) · [Rust](./3773%20Maximum%20Number%20of%20Equal%20Length%20Runs.rs)

## 题目描述

<p>给定一个由小写英文字母组成的字符串&nbsp;<code>s</code>。</p>

<p><code>s</code>&nbsp;中的一个 <strong>连续字符组</strong> 是一个由无法再扩展的 <strong>相同</strong> 字符组成的 <strong><span data-keyword="substring-nonempty">子串</span></strong>。例如，<code>"hello"</code>&nbsp;中的连续字符组是&nbsp;<code>"h"</code>，<code>"e"</code>，<code>"ll"</code>&nbsp;和&nbsp;<code>"o"</code>。</p>

<p>你可以 <strong>选择</strong>&nbsp;<code>s</code>&nbsp;中&nbsp;<strong>相同</strong>&nbsp;长度的字符组。</p>

<p>返回一个整数，表示你可以在 <code>s</code> 中选择的最多连续字符组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "hello"</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code>&nbsp;中的连续字符组是&nbsp;<code>"h"</code>，<code>"e"</code>，<code>"ll"</code>&nbsp;和&nbsp;<code>"o"</code>。你可以选择&nbsp;<code>"h"</code>，<code>"e"</code>&nbsp;和&nbsp;<code>"o"</code>&nbsp;因为它们有相同的长度 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "aaabaaa"</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code>&nbsp;中的连续字符组是&nbsp;<code>"aaa"</code>，<code>"b"</code>&nbsp;和&nbsp;<code>"aaa"</code>。你可以选择&nbsp;<code>"aaa"</code>&nbsp;和&nbsp;<code>"aaa"</code>&nbsp;因为它们有相同的长度 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 只能选择同一长度的连续段，答案是出现次数最多的那段长度。一遍 $\textit{groupby}$ 统计各长度出现次数，取最大值。

我们可以用一个哈希表 $\textit{cnt}$ 来记录每个连续字符组长度出现的次数。遍历字符串 $s$，对于每个连续字符组，计算其长度 $m$，并将 $\textit{cnt}[m]$ 加 $1$。最后，答案即为 $\textit{cnt}$ 中的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We may keep only runs of one common length, so the answer is the most frequent run length. One `groupby` pass counts lengths and we take the maximum frequency.

We can use a hash table $\textit{cnt}$ to record the number of occurrences of each run length. We traverse the string $s$, and for each run, we calculate its length $m$ and increment $\textit{cnt}[m]$ by $1$. Finally, the answer is the maximum value in $\textit{cnt}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化哈希表 cnt 与最大组数 ans=0"]
    A --> B{"双指针扫描下一个连续相同字符段 [i, j)?"}
    B -->|"是"| C["计算段长 m = j - i"]
    C --> D["cnt[m] 自增 1 并更新 ans = max(ans, cnt[m])"]
    D --> B
    B -->|"否"| Z(["返回最大组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3773 Maximum Number of Equal Length Runs.js](./3773%20Maximum%20Number%20of%20Equal%20Length%20Runs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-equal-length-runs/description/
 */

function maxSameLengthRuns(s) {
    const cnt = {};
    const n = s.length;
    let ans = 0;
    for(let i = 0; i < n;){
        let j = i + 1;
        while(j < n && s[j] === s[i]){
            ++j;
        }
        const m = j - i;
        cnt[m] = (cnt[m] || 0) + 1;
        ans = Math.max(ans, cnt[m]);
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[3773 Maximum Number of Equal Length Runs.go](./3773%20Maximum%20Number%20of%20Equal%20Length%20Runs.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-equal-length-runs/description/

func maxSameLengthRuns(s string) (ans int) {
	cnt := map[int]int{}
	n := len(s)
	for i := 0; i < n; {
		j := i + 1
		for j < n && s[j] == s[i] {
			j++
		}
		m := j - i
		cnt[m]++
		ans = max(ans, cnt[m])
		i = j
	}
	return
}
```

### Rust

> 源码：[3773 Maximum Number of Equal Length Runs.rs](./3773%20Maximum%20Number%20of%20Equal%20Length%20Runs.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-equal-length-runs/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_same_length_runs(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut cnt: HashMap<usize, i32> = HashMap::new();
        let mut ans = 0;
        let mut i = 0;
        while i < n {
            let mut j = i + 1;
            while j < n && bytes[j] == bytes[i] {
                j += 1;
            }
            let e = cnt.entry(j - i).or_insert(0);
            *e += 1;
            ans = ans.max(*e);
            i = j;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3773](https://leetcode.cn/problems/maximum-number-of-equal-length-runs/description/) · [LeetCode #3773](https://leetcode.com/problems/maximum-number-of-equal-length-runs/description/)。
