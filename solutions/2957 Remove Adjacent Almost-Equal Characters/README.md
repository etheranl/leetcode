# [2957. 消除相邻近似相等字符 (Remove Adjacent Almost-Equal Characters)](https://leetcode.cn/problems/remove-adjacent-almost-equal-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-adjacent-almost-equal-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-adjacent-almost-equal-characters/description/) | 源码：[JavaScript](./2957%20Remove%20Adjacent%20Almost-Equal%20Characters.js) · [Go](./2957%20Remove%20Adjacent%20Almost-Equal%20Characters.go) · [Rust](./2957%20Remove%20Adjacent%20Almost-Equal%20Characters.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>word</code>&nbsp;。</p>

<p>一次操作中，你可以选择&nbsp;<code>word</code>&nbsp;中任意一个下标 <code>i</code>&nbsp;，将&nbsp;<code>word[i]</code> 修改成任意一个小写英文字母。</p>

<p>请你返回消除 <code>word</code>&nbsp;中所有相邻 <strong>近似相等</strong>&nbsp;字符的 <strong>最少</strong>&nbsp;操作次数。</p>

<p>两个字符&nbsp;<code>a</code> 和&nbsp;<code>b</code>&nbsp;如果满足&nbsp;<code>a == b</code>&nbsp;或者&nbsp;<code>a</code> 和&nbsp;<code>b</code>&nbsp;在字母表中是相邻的，那么我们称它们是 <strong>近似相等</strong>&nbsp;字符。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>word = "aaaaa"
<b>输出：</b>2
<b>解释：</b>我们将 word 变为 "a<em><strong>c</strong></em>a<em><strong>c</strong></em>a" ，该字符串没有相邻近似相等字符。
消除 word 中所有相邻近似相等字符最少需要 2 次操作。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>word = "abddez"
<b>输出：</b>2
<b>解释：</b>我们将 word 变为 "<em><strong>y</strong></em>bd<em><strong>o</strong></em>ez" ，该字符串没有相邻近似相等字符。
消除 word 中所有相邻近似相等字符最少需要 2 次操作。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>word = "zyxyxyz"
<b>输出：</b>3
<b>解释：</b>我们将 word 变为 "z<em><strong>a</strong></em>x<em><strong>a</strong></em>x<em><strong>a</strong></em>z" ，该字符串没有相邻近似相等字符。
消除 word 中所有相邻近似相等字符最少需要 3 次操作
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 100</code></li>
	<li><code>word</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 相邻字母码差小于 $2$ 则须改其中一个。改当前位后，它与下一位的冲突被隔开，故贪心改 $\textit{word}[i]$ 并跳过 $i+1$ 不会更差。 $n \le 100$，从下标 $1$ 扫描即可。
>
> 无需真正改写字符，只累计次数。

我们从下标 $1$ 开始遍历字符串 $\textit{word}$，如果 $\textit{word}[i]$ 和 $\textit{word}[i - 1]$ 相邻近似相等，那么我们就贪心地将 $\textit{word}[i]$ 替换成一个与 $\textit{word}[i - 1]$ 和 $\textit{word}[i + 1]$ 都不相等的字符（可以不执行替换操作，记录操作次数即可）。然后，我们跳过 $\textit{word}[i + 1]$，继续遍历字符串 $\textit{word}$。

最后，我们返回记录的操作次数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Adjacent letters whose codes differ by less than $2$ force a change. Changing the current index isolates it from the next, so incrementing at $i$ and skipping $i+1$ is optimal. $n \le 100$; start at index $1$.
>
> The string need not be rewritten; only the count matters.

We start traversing the string `word` from index $1$. If `word[i]` and `word[i - 1]` are approximately equal, we greedily replace `word[i]` with a character that is not equal to both `word[i - 1]` and `word[i + 1]` (we can choose not to perform the replacement operation, just record the number of operations). Then, we skip `word[i + 1]` and continue to traverse the string `word`.

Finally, we return the recorded number of operations.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["初始化 ans=0，下标 i=1"]
    A --> B{"i 小于 word.length?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C{"abs(word[i] - word[i-1]) 小于 2?"}
    C -->|"是"| D["贪心修改 word[i]：ans++，i 跳两步"]
    C -->|"否"| E["i 步进 1"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2957 Remove Adjacent Almost-Equal Characters.js](./2957%20Remove%20Adjacent%20Almost-Equal%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-adjacent-almost-equal-characters/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function removeAlmostEqualCharacters(word) {
    let ans = 0;
    for(let i = 1; i < word.length; ++i){
        if (Math.abs(word.charCodeAt(i) - word.charCodeAt(i - 1)) < 2) {
            ++ans;
            ++i;
        }
    }
    return ans;
}
```

### Go

> 源码：[2957 Remove Adjacent Almost-Equal Characters.go](./2957%20Remove%20Adjacent%20Almost-Equal%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/remove-adjacent-almost-equal-characters/description/

func removeAlmostEqualCharacters(word string) (ans int) {
	for i := 1; i < len(word); i++ {
		if abs(int(word[i])-int(word[i-1])) < 2 {
			ans++
			i++
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2957 Remove Adjacent Almost-Equal Characters.rs](./2957%20Remove%20Adjacent%20Almost-Equal%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-adjacent-almost-equal-characters/description/

impl Solution {
    pub fn remove_almost_equal_characters(word: String) -> i32 {
        let mut prev = 0;
        let mut result = 0;

        for c in word.bytes() {
            prev = if (c + 1).wrapping_sub(prev) < 3 {
                result += 1;

                0
            } else {
                c
            };
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2957](https://leetcode.cn/problems/remove-adjacent-almost-equal-characters/description/) · [LeetCode #2957](https://leetcode.com/problems/remove-adjacent-almost-equal-characters/description/)。
