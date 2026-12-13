# [3170. 删除星号以后字典序最小的字符串 (Lexicographically Minimum String After Removing Stars)](https://leetcode.cn/problems/lexicographically-minimum-string-after-removing-stars/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`哈希表`、`字符串`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-minimum-string-after-removing-stars/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/description/) | 源码：[JavaScript](./3170%20Lexicographically%20Minimum%20String%20After%20Removing%20Stars.js) · [Go](./3170%20Lexicographically%20Minimum%20String%20After%20Removing%20Stars.go) · [Rust](./3170%20Lexicographically%20Minimum%20String%20After%20Removing%20Stars.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;。它可能包含任意数量的&nbsp;<code>'*'</code>&nbsp;字符。你的任务是删除所有的&nbsp;<code>'*'</code>&nbsp;字符。</p>

<p>当字符串还存在至少一个&nbsp;<code>'*'</code>&nbsp;字符时，你可以执行以下操作：</p>

<ul>
	<li>删除最左边的&nbsp;<code>'*'</code>&nbsp;字符，同时删除该星号字符左边一个字典序 <strong>最小</strong>&nbsp;的字符。如果有多个字典序最小的字符，你可以删除它们中的任意一个。</li>
</ul>

<p>请你返回删除所有&nbsp;<code>'*'</code>&nbsp;字符以后，剩余字符连接而成的 <span data-keyword="lexicographically-smaller-string">字典序最小</span> 的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "aaba*"</span></p>

<p><span class="example-io"><b>输出：</b>"aab"</span></p>

<p><strong>解释：</strong></p>

<p>删除 <code>'*'</code>&nbsp;号和它左边的其中一个&nbsp;<code>'a'</code>&nbsp;字符。如果我们选择删除&nbsp;<code>s[3]</code>&nbsp;，<code>s</code>&nbsp;字典序最小。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abc"</span></p>

<p><span class="example-io"><b>输出：</b>"abc"</span></p>

<p><strong>解释：</strong></p>

<p>字符串中没有&nbsp;<code>'*'</code>&nbsp;字符。<!-- notionvc: ff07e34f-b1d6-41fb-9f83-5d0ba3c1ecde --></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只含有小写英文字母和&nbsp;<code>'*'</code>&nbsp;字符。</li>
	<li>输入保证操作可以删除所有的&nbsp;<code>'*'</code>&nbsp;字符。</li>
</ul>

## 解题思路（中文）

### 方法一：按字符记录下标

> **思考**
>
> 每个 `*` 删除自身以及其左侧字典序最小且最靠右的字母。优先队列可以做，但要同时记下落点以便最后重建。
>
> 按字母分桶存下标，遇到星号时从 `a` 扫到 `z` 弹出该桶最后一个下标，即最小字母的最右出现。
>
> 用 $\textit{rem}$ 标记删除，最后按原序拼接未删字符。每颗星最多看 $26$ 个桶。

我们定义一个数组 $g$，用于记录每个字符的下标列表，定义一个长度为 $n$ 的布尔数组 $\textit{rem}$，用于记录每个字符是否需要删除。

遍历字符串 $s$：

如果当前字符是星号，我们就需要删除它，因此我们将 $\textit{rem}[i]$ 标记为已删除。同时，我们需要删除此时字典序最小且下标最大的字符。我们从小到大遍历 $26$ 个小写字母，如果 $g[a]$ 不为空，我们就删除 $g[a]$ 中的最后一个下标，并将 $\textit{rem}$ 中对应的下标置为已删除。

如果当前字符不是星号，我们就将当前字符的下标加入 $g$ 中。

最后，我们遍历 $s$，将未删除的字符拼接起来即可。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度，而 $|\Sigma|$ 为字符集大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Record Indices by Character

> **Thinking**
>
> Each `*` removes itself and the leftmost-smallest letter to its left (breaking ties by rightmost index). A heap works but must store indices for reconstruction.
>
> Bucket indices by letter. On a star, scan `a`..`z` and pop the last index of the first nonempty bucket — the rightmost copy of the smallest letter.
>
> Mark deletions in $\textit{rem}$ and join unmarked characters in order. Each star inspects at most $26$ buckets.

We define an array $g$ to record the index list of each character, and a boolean array $\textit{rem}$ of length $n$ to record whether each character needs to be deleted.

We traverse the string $s$:

If the current character is an asterisk, we need to delete it, so we mark $\textit{rem}[i]$ as deleted. At the same time, we need to delete the character with the smallest lexicographical order and the largest index at this time. We traverse the 26 lowercase letters in ascending order. If $g[a]$ is not empty, we delete the last index in $g[a]$ and set the corresponding index in $\textit{rem}$ as deleted.

If the current character is not an asterisk, we add the index of the current character to $g$.

Finally, we traverse $s$ and concatenate the undeleted characters.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$, and $|\Sigma|$ is the size of the character set. In this problem, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含星号字符串 s"]) --> A["建 26 字母下标栈数组 g 与删除标记 rem"]
    A --> B{"遍历 s[i]: 是否为 *?"}
    B -->|"否"| C["将下标 i 压入对应字母栈 g[c]"]
    B -->|"是"| D["标记 rem[i]=true 并从 a 到 z 找首个非空桶"]
    D --> E["弹出该桶栈顶下标并标记 rem 为 true"]
    C --> B
    E --> B
    B --> Z(["拼接未标记删除的字符返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3170 Lexicographically Minimum String After Removing Stars.js](./3170%20Lexicographically%20Minimum%20String%20After%20Removing%20Stars.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function clearStars(s) {
    const g = Array.from({
        length: 26
    }, ()=>[]);
    const n = s.length;
    const rem = Array(n).fill(false);
    for(let i = 0; i < n; ++i){
        if (s[i] === '*') {
            rem[i] = true;
            for(let j = 0; j < 26; ++j){
                if (g[j].length) {
                    rem[g[j].pop()] = true;
                    break;
                }
            }
        } else {
            g[s.charCodeAt(i) - 97].push(i);
        }
    }
    return s.split('').filter((_, i)=>!rem[i]).join('');
}
```

### Go

> 源码：[3170 Lexicographically Minimum String After Removing Stars.go](./3170%20Lexicographically%20Minimum%20String%20After%20Removing%20Stars.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/description/

func clearStars(s string) string {
	g := make([][]int, 26)
	n := len(s)
	rem := make([]bool, n)
	for i, c := range s {
		if c == '*' {
			rem[i] = true
			for j := 0; j < 26; j++ {
				if len(g[j]) > 0 {
					rem[g[j][len(g[j])-1]] = true
					g[j] = g[j][:len(g[j])-1]
					break
				}
			}
		} else {
			g[c-'a'] = append(g[c-'a'], i)
		}
	}
	ans := []byte{}
	for i := range s {
		if !rem[i] {
			ans = append(ans, s[i])
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[3170 Lexicographically Minimum String After Removing Stars.rs](./3170%20Lexicographically%20Minimum%20String%20After%20Removing%20Stars.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/description/

impl Solution {
    pub fn clear_stars(s: String) -> String {
        let n = s.len();
        let s_bytes = s.as_bytes();
        let mut g: Vec<Vec<usize>> = vec![vec![]; 26];
        let mut rem = vec![false; n];
        let chars: Vec<char> = s.chars().collect();

        for (i, &ch) in chars.iter().enumerate() {
            if ch == '*' {
                rem[i] = true;
                for j in 0..26 {
                    if let Some(idx) = g[j].pop() {
                        rem[idx] = true;
                        break;
                    }
                }
            } else {
                g[(ch as u8 - b'a') as usize].push(i);
            }
        }

        chars
            .into_iter()
            .enumerate()
            .filter_map(|(i, ch)| if !rem[i] { Some(ch) } else { None })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3170](https://leetcode.cn/problems/lexicographically-minimum-string-after-removing-stars/description/) · [LeetCode #3170](https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/description/)。
