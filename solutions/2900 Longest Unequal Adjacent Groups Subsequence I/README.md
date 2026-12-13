# [2900. 最长相邻不相等子序列 I (Longest Unequal Adjacent Groups Subsequence I)](https://leetcode.cn/problems/longest-unequal-adjacent-groups-subsequence-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-unequal-adjacent-groups-subsequence-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/description/) | 源码：[JavaScript](./2900%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20I.js) · [Go](./2900%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20I.go) · [Rust](./2900%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20I.rs)

## 题目描述

<p>给定一个字符串数组&nbsp;<code>words</code>&nbsp;，和一个&nbsp;<strong>二进制</strong>&nbsp;数组&nbsp;<code>groups</code>&nbsp;，两个数组长度都是&nbsp;<code>n</code>&nbsp;。</p>

<p>如果&nbsp;<code>words</code>&nbsp;的一个 <span data-keyword="subsequence-array">子序列</span> 是交替的，那么对于序列中的任意两个连续字符串，它们在&nbsp;<code>groups</code>&nbsp;中相同索引的对应元素是 <strong>不同</strong> 的（也就是说，不能有连续的 0 或 1），</p>

<p>你需要从&nbsp;<code>words</code>&nbsp;中选出&nbsp;<strong>最长交替<span data-keyword="subsequence-array">子序列</span></strong>。</p>

<p>返回选出的子序列。如果有多个答案，返回 <strong>任意</strong> 一个。</p>

<p><b>注意：</b><code>words</code>&nbsp;中的元素是不同的&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>words = ["e","a","b"], groups = [0,0,1]
<b>输出：</b>["e","b"]
<strong>解释：</strong>一个可行的子序列是 [0,2] ，因为 groups[0] != groups[2] 。
所以一个可行的答案是 [words[0],words[2]] = ["e","b"] 。
另一个可行的子序列是 [1,2] ，因为 groups[1] != groups[2] 。
得到答案为 [words[1],words[2]] = ["a","b"] 。
这也是一个可行的答案。
符合题意的最长子序列的长度为 2 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>words = ["a","b","c","d"], groups = [1,0,1,1]
<b>输出：</b>["a","b","c"]
<b>解释：</b>一个可行的子序列为 [0,1,2] 因为 groups[0] != groups[1] 且 groups[1] != groups[2] 。
所以一个可行的答案是 [words[0],words[1],words[2]] = ["a","b","c"] 。
另一个可行的子序列为 [0,1,3] 因为 groups[0] != groups[1] 且 groups[1] != groups[3] 。
得到答案为 [words[0],words[1],words[3]] = ["a","b","d"] 。
这也是一个可行的答案。
符合题意的最长子序列的长度为 3 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == words.length == groups.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>groups[i]</code>&nbsp;是&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>。</li>
	<li><code>words</code>&nbsp;中的字符串 <strong>互不相同</strong>&nbsp;。</li>
	<li><code>words[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 一次遍历

> **思考**
>
> $n \le 100$，按子序列定义枚举或用 $O(n^2)$ 动态规划均可得到最长长度。注意到 $\textit{groups}$ 仅取 $0$ 或 $1$，相邻项合法当且仅当组别翻转，因此任意一组连续相同组别中至多保留一个下标。
>
> 保留每一段的第一个下标即可：它既能与上一段衔接，又不缩短后续可选长度。题目允许任意一个最长子序列，故无需在同组内再比较 $\textit{words}$。一次从左到右扫描即可构造答案。

我们可以遍历数组 $\textit{groups}$，对于当前遍历到的下标 $i$，如果 $i=0$ 或者 $\textit{groups}[i] \neq \textit{groups}[i - 1]$，我们就将 $\textit{words}[i]$ 加入答案数组中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{groups}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> $n \le 100$ allows enumerating subsequences or an $O(n^2)$ DP for the longest length. $\textit{groups}$ is binary, so two adjacent picks are valid only when the group flips; at most one index from each run of equal groups is useful.
>
> Keeping the first index of every run both connects to the previous run and does not shorten later choices. Any longest subsequence is accepted, so there is no need to compare $\textit{words}$ inside a run. A single left-to-right scan builds the answer.

We can traverse the array $\textit{groups}$, and for the current index $i$, if $i=0$ or $\textit{groups}[i] \neq \textit{groups}[i - 1]$, we add $\textit{words}[i]$ to the answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{groups}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与 groups"]) --> A["初始化结果列表 ans"]
    A --> B["从左向右遍历下标 i"]
    B --> C{"i == 0 或组别翻转?"}
    C -->|"是"| D["将 words[i] 加入 ans"]
    C -->|"否"| E["跳过同组连续元素"]
    D --> F{"遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最长子序列 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2900 Longest Unequal Adjacent Groups Subsequence I.js](./2900%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/description/
 */

/**
 * @param {string[]} words
 * @param {number[]} groups
 * @return {string[]}
 */
function getLongestSubsequence(words, groups) {
    const ans = [];
    for(let i = 0; i < groups.length; ++i){
        if (i === 0 || groups[i] !== groups[i - 1]) {
            ans.push(words[i]);
        }
    }
    return ans;
}
```

### Go

> 源码：[2900 Longest Unequal Adjacent Groups Subsequence I.go](./2900%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20I.go)

```go
// @desc see:https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/description/

func getLongestSubsequence(words []string, groups []int) (ans []string) {
	for i, x := range groups {
		if i == 0 || x != groups[i-1] {
			ans = append(ans, words[i])
		}
	}
	return
}
```

### Rust

> 源码：[2900 Longest Unequal Adjacent Groups Subsequence I.rs](./2900%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/description/

impl Solution {
    pub fn get_longest_subsequence(words: Vec<String>, groups: Vec<i32>) -> Vec<String> {
        let mut ans = Vec::new();
        for (i, &g) in groups.iter().enumerate() {
            if i == 0 || g != groups[i - 1] {
                ans.push(words[i].clone());
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2900](https://leetcode.cn/problems/longest-unequal-adjacent-groups-subsequence-i/description/) · [LeetCode #2900](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/description/)。
