# [3302. 字典序最小的合法序列 (Find the Lexicographically Smallest Valid Sequence)](https://leetcode.cn/problems/find-the-lexicographically-smallest-valid-sequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-lexicographically-smallest-valid-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/description/) | 源码：[JavaScript](./3302%20Find%20the%20Lexicographically%20Smallest%20Valid%20Sequence.js) · [Go](./3302%20Find%20the%20Lexicographically%20Smallest%20Valid%20Sequence.go) · [Rust](./3302%20Find%20the%20Lexicographically%20Smallest%20Valid%20Sequence.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>word1</code> 和&nbsp;<code>word2</code>&nbsp;。</p>

<p>如果一个字符串&nbsp;<code>x</code>&nbsp;修改&nbsp;<strong>至多</strong>&nbsp;一个字符会变成&nbsp;<code>y</code>&nbsp;，那么我们称它与&nbsp;<code>y</code>&nbsp;<strong>几乎相等</strong>&nbsp;。</p>

<p>如果一个下标序列 <code>seq</code>&nbsp;满足以下条件，我们称它是 <strong>合法的</strong>&nbsp;：</p>

<ul>
	<li>下标序列是&nbsp;<strong>升序 </strong>的<strong>。</strong></li>
	<li>将&nbsp;<code>word1</code>&nbsp;中这些下标对应的字符&nbsp;<strong>按顺序</strong>&nbsp;连接，得到一个与&nbsp;<code>word2</code>&nbsp;<strong>几乎相等</strong>&nbsp;的字符串。</li>
</ul>

<p>请你返回一个长度为&nbsp;<code>word2.length</code>&nbsp;的数组，表示一个 <span data-keyword="lexicographically-smaller-array">字典序最小</span> 的&nbsp;<strong>合法</strong>&nbsp;下标序列。如果不存在这样的序列，请你返回一个 <strong>空</strong>&nbsp;数组。</p>

<p><b>注意</b>&nbsp;，答案数组必须是字典序最小的下标数组，而 <strong>不是</strong>&nbsp;由这些下标连接形成的字符串。<!-- notionvc: 2ff8e782-bd6f-4813-a421-ec25f7e84c1e --></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word1 = "vbcca", word2 = "abc"</span></p>

<p><span class="example-io"><b>输出：</b>[0,1,2]</span></p>

<p><strong>解释：</strong></p>

<p>字典序最小的合法下标序列为&nbsp;<code>[0, 1, 2]</code>&nbsp;：</p>

<ul>
	<li>将&nbsp;<code>word1[0]</code>&nbsp;变为&nbsp;<code>'a'</code>&nbsp;。</li>
	<li><code>word1[1]</code>&nbsp;已经是&nbsp;<code>'b'</code>&nbsp;。</li>
	<li><code>word1[2]</code>&nbsp;已经是&nbsp;<code>'c'</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word1 = "bacdc", word2 = "abc"</span></p>

<p><span class="example-io"><b>输出：</b>[1,2,4]</span></p>

<p><strong>解释：</strong></p>

<p>字典序最小的合法下标序列为&nbsp;<code>[1, 2, 4]</code>&nbsp;：</p>

<ul>
	<li><code>word1[1]</code>&nbsp;已经是&nbsp;<code>'a'</code>&nbsp;。</li>
	<li>将&nbsp;<code>word1[2]</code>&nbsp;变为&nbsp;<code>'b'</code>&nbsp;。</li>
	<li><code>word1[4]</code>&nbsp;已经是&nbsp;<code>'c'</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word1 = "aaaaaa", word2 = "aaabc"</span></p>

<p><span class="example-io"><b>输出：</b>[]</span></p>

<p><b>解释：</b></p>

<p>没有合法的下标序列。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word1 = "abc", word2 = "ab"</span></p>

<p><span class="example-io"><b>输出：</b>[0,1]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word2.length &lt; word1.length &lt;= 3 * 10<sup>5</sup></code></li>
	<li><code>word1</code> 和&nbsp;<code>word2</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> 需在 $\textit{word1}$ 中选出下标序列匹配 $\textit{word2}$，至多改一处，且字典序最小。 $|\textit{word1}| \le 3 \times 10^5$，枚举修改位置再做子序列匹配代价过高。
>
> 字典序最小意味着能匹配则应立刻取更靠左的下标。难点在于：当前失配时，是否应消耗唯一的修改机会。
>
> 为此先从右往左算出 $\textit{suf}[i]$，表示从 $i$ 出发还能匹配 $\textit{word2}$ 的起始位置。从左扫描时，相等则收下标；否则仅当尚未修改且 $\textit{suf}[i+1] \le j+1$ 时才改这一位，保证后缀仍能补齐。

我们先用双指针从右到左预处理出一个后缀数组 $\textit{suf}$，其中 $\textit{suf}[i]$ 表示 $\textit{word2}$ 的一个起始下标，使得 $\textit{word2}[\textit{suf}[i]:]$ 是 $\textit{word1}[i:]$ 的子序列。具体地，我们用指针 $j$ 指向 $\textit{word2}$ 中待匹配的最前一个字符，初始时 $j = n - 1$，并且 $\textit{suf}[m] = n$。从 $i = m - 1$ 开始从右往左遍历 $\textit{word1}$，如果 $j \ge 0$ 且 $\textit{word1}[i] = \textit{word2}[j]$，说明 $\textit{word2}[j]$ 可以被匹配，我们将 $j$ 减一，然后令 $\textit{suf}[i] = j + 1$。

接下来从左到右遍历 $\textit{word1}$，用指针 $j$ 表示当前需要匹配 $\textit{word2}$ 的第 $j$ 个字符（初始时 $j = 0$），用一个变量 $\textit{changed}$ 记录是否已经修改过一个字符。对于每个下标 $i$ 对应的字符 $c$：

- 如果 $c = \textit{word2}[j]$，那么选择下标 $i$ 一定不劣（下标越小，序列字典序越小），直接将 $i$ 加入答案，并将 $j$ 加一；
- 否则，如果我们还没有修改过字符，并且 $\textit{suf}[i+1] \le j + 1$，说明我们可以把 $\textit{word1}[i]$ 修改为 $\textit{word2}[j]$，且剩余的 $\textit{word2}[j+1:]$ 仍然可以在 $\textit{word1}[i+1:]$ 中匹配完成，此时选择下标 $i$，并将 $\textit{changed}$ 置为真。

当 $j = n$ 时，说明我们已经匹配完 $\textit{word2}$，返回答案即可。如果遍历结束后仍未匹配完，返回空数组。

时间复杂度 $O(m + n)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{word1}$ 和 $\textit{word2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Two Pointers

> **Thinking**
>
> We need a subsequence of $\textit{word1}$ that matches $\textit{word2}$ after at most one change, and the index sequence must be lexicographically smallest. With $|\textit{word1}| \le 3 \times 10^5$, trying every change position is too slow.
>
> Smaller indices should be taken whenever they match. The remaining question is whether a mismatch should consume the single allowed change.
>
> A right-to-left scan builds $\textit{suf}[i]$, the earliest position of $\textit{word2}$ still matchable from $i$. Scanning left to right, we take an index on an exact match; otherwise we change only if no change has been used and $\textit{suf}[i+1] \le j+1$, so the suffix can still finish the pattern.

We first use two pointers to preprocess a suffix array $\textit{suf}$ from right to left, where $\textit{suf}[i]$ represents the smallest starting index in $\textit{word2}$ such that $\textit{word2}[\textit{suf}[i]:]$ is a subsequence of $\textit{word1}[i:]$. Specifically, we use a pointer $j$ pointing to the frontmost unmatched character in $\textit{word2}$, initially $j = n - 1$, and set $\textit{suf}[m] = n$. Starting from $i = m - 1$, we traverse $\textit{word1}$ from right to left. If $j \ge 0$ and $\textit{word1}[i] = \textit{word2}[j]$, it means $\textit{word2}[j]$ can be matched, so we decrement $j$ by one, and then set $\textit{suf}[i] = j + 1$.

Next, we traverse $\textit{word1}$ from left to right, using a pointer $j$ to denote the index of the character in $\textit{word2}$ that we currently need to match (initially $j = 0$), and a variable $\textit{changed}$ to record whether we have already modified a character. For each character $c$ at index $i$:

- If $c = \textit{word2}[j]$, choosing index $i$ is always no worse (the smaller the index, the smaller the lexicographical order of the sequence), so we directly add $i$ to the answer and increment $j$ by one;
- Otherwise, if we have not modified a character yet and $\textit{suf}[i+1] \le j + 1$, it means we can modify $\textit{word1}[i]$ to $\textit{word2}[j]$, and the remaining part $\textit{word2}[j+1:]$ can still be matched within $\textit{word1}[i+1:]$. In this case, we choose index $i$ and set $\textit{changed}$ to true.

When $j = n$, we have matched all of $\textit{word2}$ and can return the answer. If the traversal ends without completing the match, we return an empty array.

The time complexity is $O(m + n)$, and the space complexity is $O(m)$, where $m$ and $n$ are the lengths of the strings $\textit{word1}$ and $\textit{word2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word1 与 word2"]) --> A["逆序预处理 suf[i]：从 i 起匹配 word2 后缀的最左位置"]
    A --> B["正序双指针匹配，置修改标记 used = false"]
    B --> C{"word1[i] = word2[j]?"}
    C -->|"是"| D["记录下标 i，j 前进一位"]
    C -->|"否"| E{"未修改过且 suf[i + 1] ≤ j + 1?"}
    E -->|"是"| F["消耗修改机会记录 i，used = true，j 前进"]
    E -->|"否"| B
    D --> B
    F --> B
    B --> Z(["若 j 到达末尾返回下标数组，否则返回空"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3302 Find the Lexicographically Smallest Valid Sequence.js](./3302%20Find%20the%20Lexicographically%20Smallest%20Valid%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {number[]}
 */
function validSequence(word1, word2) {
    const m = word1.length;
    const n = word2.length;
    const suf = new Array(m + 1).fill(0);
    suf[m] = n;
    let j = n - 1;
    for(let i = m - 1; i >= 0; i--){
        if (j >= 0 && word1[i] === word2[j]) {
            j--;
        }
        suf[i] = j + 1;
    }
    const ans = [];
    let changed = false;
    j = 0;
    for(let i = 0; i < m; i++){
        const c = word1[i];
        if (c === word2[j] || !changed && suf[i + 1] <= j + 1) {
            if (c !== word2[j]) {
                changed = true;
            }
            ans.push(i);
            j++;
            if (j === n) {
                return ans;
            }
        }
    }
    return [];
}
```

### Go

> 源码：[3302 Find the Lexicographically Smallest Valid Sequence.go](./3302%20Find%20the%20Lexicographically%20Smallest%20Valid%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/description/

func validSequence(word1 string, word2 string) []int {
	m, n := len(word1), len(word2)

	suf := make([]int, m+1)
	suf[m] = n

	j := n - 1
	for i := m - 1; i >= 0; i-- {
		if j >= 0 && word1[i] == word2[j] {
			j--
		}
		suf[i] = j + 1
	}

	ans := make([]int, 0, n)
	changed := false
	j = 0

	for i := 0; i < m; i++ {
		c := word1[i]
		if c == word2[j] || (!changed && suf[i+1] <= j+1) {
			if c != word2[j] {
				changed = true
			}
			ans = append(ans, i)
			j++

			if j == n {
				return ans
			}
		}
	}

	return []int{}
}
```

### Rust

> 源码：[3302 Find the Lexicographically Smallest Valid Sequence.rs](./3302%20Find%20the%20Lexicographically%20Smallest%20Valid%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/description/

impl Solution {
    pub fn valid_sequence(word1: String, word2: String) -> Vec<i32> {
        let word1_bytes = word1.as_bytes();
        let word2_bytes = word2.as_bytes();
        let mut positions = vec![-1i32; word2_bytes.len()];
        let mut word2_index = word2_bytes.len() as isize - 1;
        let mut word1_index = word1_bytes.len() as isize - 1;
        while word1_index >= 0 && word2_index >= 0 {
            if word1_bytes[word1_index as usize] == word2_bytes[word2_index as usize] {
                positions[word2_index as usize] = word1_index as i32;
                word2_index -= 1;
            }
            word1_index -= 1;
        }
        let mut mismatch_available = true;
        let mut matched_count = 0usize;
        for (index, &byte) in word1_bytes.iter().enumerate() {
            if matched_count == word2_bytes.len() {
                break;
            }
            if byte == word2_bytes[matched_count] {
                positions[matched_count] = index as i32;
                matched_count += 1;
            } else if mismatch_available
                && (matched_count + 1 == word2_bytes.len()
                    || (index as i32) < positions[matched_count + 1])
            {
                mismatch_available = false;
                positions[matched_count] = index as i32;
                matched_count += 1;
            }
        }
        if matched_count == word2_bytes.len() {
            positions
        } else {
            Vec::new()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3302](https://leetcode.cn/problems/find-the-lexicographically-smallest-valid-sequence/description/) · [LeetCode #3302](https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/description/)。
