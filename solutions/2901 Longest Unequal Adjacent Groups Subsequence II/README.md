# [2901. 最长相邻不相等子序列 II (Longest Unequal Adjacent Groups Subsequence II)](https://leetcode.cn/problems/longest-unequal-adjacent-groups-subsequence-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-unequal-adjacent-groups-subsequence-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/description/) | 源码：[JavaScript](./2901%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20II.js) · [Go](./2901%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20II.go) · [Rust](./2901%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20II.rs)

## 题目描述

<p>给定一个字符串数组&nbsp;<code>words</code>&nbsp;，和一个数组&nbsp;<code>groups</code>&nbsp;，两个数组长度都是&nbsp;<code>n</code>&nbsp;。</p>

<p>两个长度相等字符串的 <strong>汉明距离</strong>&nbsp;定义为对应位置字符&nbsp;<strong>不同</strong>&nbsp;的数目。</p>

<p>你需要从下标&nbsp;<code>[0, 1, ..., n - 1]</code>&nbsp;中选出一个&nbsp;<strong>最长<span data-keyword="subsequence-array">子序列</span></strong>&nbsp;，将这个子序列记作长度为 <code>k</code> 的&nbsp;<code>[i<sub>0</sub>, i<sub>1</sub>, ..., i<sub>k - 1</sub>]</code>&nbsp;，它需要满足以下条件：</p>

<ul>
	<li><strong>相邻</strong> 下标对应的 <code>groups</code> 值 <strong>不同</strong>。即，对于所有满足&nbsp;<code>0 &lt; j + 1 &lt; k</code>&nbsp;的&nbsp;<code>j</code>&nbsp;都有&nbsp;<code>groups[i<sub>j</sub>] != groups[i<sub>j + 1</sub>]</code>&nbsp;。</li>
	<li>对于所有&nbsp;<code>0 &lt; j + 1 &lt; k</code>&nbsp;的下标&nbsp;<code>j</code>&nbsp;，都满足&nbsp;<code>words[i<sub>j</sub>]</code> 和&nbsp;<code>words[i<sub>j + 1</sub>]</code>&nbsp;的长度 <strong>相等</strong>&nbsp;，且两个字符串之间的 <strong>汉明距离</strong>&nbsp;为 <code>1</code>&nbsp;。</li>
</ul>

<p>请你返回一个字符串数组，它是下标子序列&nbsp;<strong>依次</strong>&nbsp;对应&nbsp;<code>words</code>&nbsp;数组中的字符串连接形成的字符串数组。如果有多个答案，返回任意一个。</p>

<p><strong>子序列</strong>&nbsp;指的是从原数组中删掉一些（也可能一个也不删掉）元素，剩余元素不改变相对位置得到的新的数组。</p>

<p><b>注意：</b><code>words</code>&nbsp;中的字符串长度可能&nbsp;<strong>不相等</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>words = ["bab","dab","cab"], groups = [1,2,2]
<b>输出：</b>["bab","cab"]
<b>解释：</b>一个可行的子序列是 [0,2] 。
- groups[0] != groups[2]
- words[0].length == words[2].length 且它们之间的汉明距离为 1 。
所以一个可行的答案是 [words[0],words[2]] = ["bab","cab"] 。
另一个可行的子序列是 [0,1] 。
- groups[0] != groups[1]
- words[0].length = words[1].length 且它们之间的汉明距离为 1 。
所以另一个可行的答案是 [words[0],words[1]] = ["bab","dab"] 。
符合题意的最长子序列的长度为 2 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>words = ["a","b","c","d"], groups = [1,2,3,4]
<b>输出：</b>["a","b","c","d"]
<b>解释：</b>我们选择子序列 [0,1,2,3] 。
它同时满足两个条件。
所以答案为 [words[0],words[1],words[2],words[3]] = ["a","b","c","d"] 。
它是所有下标子序列里最长且满足所有条件的。
所以它是唯一的答案。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= n == words.length == groups.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>1 &lt;= groups[i] &lt;= n</code></li>
	<li><code>words</code>&nbsp;中的字符串&nbsp;<strong>互不相同</strong>&nbsp;。</li>
	<li><code>words[i]</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 与上一题不同，相邻两项还须长度相同且汉明距离恰为 $1$，贪心按组别交替选取无法保证连通。 $n$ 通常不超过数百，单词长度很短，因此可以接受 $O(n^2L)$ 的转移。
>
> 以 $f[i]$ 表示以 $i$ 结尾的最长长度， $g[i]$ 记录前驱。枚举 $j < i$，仅当组别不同且 $\textit{check}$ 成立时用 $f[j]+1$ 更新。最后从达到全局最大值 $mx$ 的下标沿 $g$ 回溯并反转，即得一条具体子序列。

我们定义 $f[i]$ 表示以第 $i$ 个单词结尾的最长相邻不相等子序列的长度，定义 $g[i]$ 表示以第 $i$ 个单词结尾的最长相邻不相等子序列的前驱下标。初始时 $f[i] = 1$, $g[i] = -1$。

另外，我们定义一个变量 $mx$ 表示最长相邻不相等子序列的长度。

我们枚举 $i$，枚举 $j \in [0, i)$，如果 $\textit{groups}[i] \neq \textit{groups}[j]$ 且 $f[i] \lt f[j] + 1$ 且 $\textit{words}[i]$ 和 $\textit{words}[j]$ 之间的汉明距离为 $1$，则更新 $f[i] = f[j] + 1$， $g[i] = j$，并且更新 $mx = \max(mx, f[i])$。

最后，我们从 $f$ 数组中找到最大值对应的下标 $i$，然后从 $i$ 开始不断往前找，直到找到 $g[i] = -1$，这样就找到了最长相邻不相等子序列。

时间复杂度 $O(n^2L)$，空间复杂度 $O(n)$。其中 $L$ 表示单词的最大长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Unlike the previous problem, adjacent words must also have equal length and Hamming distance exactly $1$, so alternating groups greedily need not be feasible. $n$ is a few hundred and words are short, so $O(n^2L)$ transitions are acceptable.
>
> Let $f[i]$ be the longest length ending at $i$ and $g[i]$ the predecessor. For $j < i$, update with $f[j]+1$ only when the groups differ and $\textit{check}$ holds. Walk $g$ from an index that attains the global maximum $mx$ and reverse to recover one subsequence.

We define $f[i]$ as the length of the longest adjacent non-equal subsequence ending with the $i$-th word, and $g[i]$ as the predecessor index of the longest adjacent non-equal subsequence ending with the $i$-th word. Initially, we set $f[i] = 1$ and $g[i] = -1$.

In addition, we define a variable $mx$ to represent the length of the longest adjacent non-equal subsequence.

We traverse $i$ and $j \in [0, i)$, and if $\textit{groups}[i] \neq \textit{groups}[j]$, $f[i] \lt f[j] + 1$, and the Hamming distance between $\textit{words}[i]$ and $\textit{words}[j]$ is $1$, we update $f[i] = f[j] + 1$, $g[i] = j$, and update $mx = \max(mx, f[i])$.

Finally, we find the index $i$ corresponding to the maximum value in the $f$ array, and then continuously search backwards from $i$ until we find $g[i] = -1$, which gives us the longest adjacent non-equal subsequence.

The time complexity is $O(n^2L)$, and the space complexity is $O(n)$, where $L$ represents the maximum length of a word.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与 groups"]) --> A["初始化 DP f[i]=1 与前驱 g[i]=-1"]
    A --> B["枚举 i 与前方 j 检查合法转移"]
    B --> C{"组别不同且汉明距离为 1?"}
    C -->|"是"| D["若 f[j]+1 更优则更新 f[i] 与 g[i]"]
    C -->|"否"| E["继续枚举下一个前驱 j"]
    D --> E
    E --> F["定位最大 f[i] 下标并沿 g 回溯反转"]
    F --> Z(["返回目标单词序列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2901 Longest Unequal Adjacent Groups Subsequence II.js](./2901%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/description/
 */

/**
 * @param {string[]} words
 * @param {number[]} groups
 * @return {string[]}
 */
function getWordsInLongestSubsequence(words, groups) {
    const n = groups.length;
    const f = Array(n).fill(1);
    const g = Array(n).fill(-1);
    let mx = 1;
    const check = (s, t)=>{
        if (s.length !== t.length) {
            return false;
        }
        let cnt = 0;
        for(let i = 0; i < s.length; ++i){
            if (s[i] !== t[i]) {
                ++cnt;
            }
        }
        return cnt === 1;
    };
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < i; ++j){
            if (groups[i] !== groups[j] && f[i] < f[j] + 1 && check(words[i], words[j])) {
                f[i] = f[j] + 1;
                g[i] = j;
                mx = Math.max(mx, f[i]);
            }
        }
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        if (f[i] === mx) {
            for(let j = i; ~j; j = g[j]){
                ans.push(words[j]);
            }
            break;
        }
    }
    return ans.reverse();
}
```

### Go

> 源码：[2901 Longest Unequal Adjacent Groups Subsequence II.go](./2901%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/description/

func getWordsInLongestSubsequence(words []string, groups []int) []string {
	check := func(s, t string) bool {
		if len(s) != len(t) {
			return false
		}
		cnt := 0
		for i := range s {
			if s[i] != t[i] {
				cnt++
			}
		}
		return cnt == 1
	}
	n := len(groups)
	f := make([]int, n)
	g := make([]int, n)
	for i := range f {
		f[i] = 1
		g[i] = -1
	}
	mx := 1
	for i, x := range groups {
		for j, y := range groups[:i] {
			if x != y && f[i] < f[j]+1 && check(words[i], words[j]) {
				f[i] = f[j] + 1
				g[i] = j
				if mx < f[i] {
					mx = f[i]
				}
			}
		}
	}
	ans := make([]string, 0, mx)
	for i, x := range f {
		if x == mx {
			for j := i; j >= 0; j = g[j] {
				ans = append(ans, words[j])
			}
			break
		}
	}
	slices.Reverse(ans)
	return ans
}
```

### Rust

> 源码：[2901 Longest Unequal Adjacent Groups Subsequence II.rs](./2901%20Longest%20Unequal%20Adjacent%20Groups%20Subsequence%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/description/

impl Solution {
    pub fn get_words_in_longest_subsequence(words: Vec<String>, groups: Vec<i32>) -> Vec<String> {
        fn check(s: &str, t: &str) -> bool {
            s.len() == t.len() && s.chars().zip(t.chars()).filter(|(a, b)| a != b).count() == 1
        }

        let n = groups.len();

        let mut f = vec![1; n];
        let mut g = vec![-1; n];

        let mut mx = 1;

        for i in 0..n {
            let x = groups[i] as usize;
            for j in 0..i {
                let y = groups[j] as usize;
                if x != y && f[i] < f[j] + 1 && check(&words[i], &words[j]) {
                    f[i] = f[j] + 1;
                    g[i] = j as i32;
                    mx = mx.max(f[i]);
                }
            }
        }

        let mut ans = vec![];
        let mut i = n - 1;

        while f[i] != mx {
            i -= 1;
        }

        let mut j = i as i32;
        while j >= 0 {
            ans.push(words[j as usize].clone());
            j = g[j as usize];
        }

        ans.reverse();
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2901](https://leetcode.cn/problems/longest-unequal-adjacent-groups-subsequence-ii/description/) · [LeetCode #2901](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-ii/description/)。
