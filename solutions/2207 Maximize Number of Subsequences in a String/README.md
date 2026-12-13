# [2207. 字符串中最多数目的子序列 (Maximize Number of Subsequences in a String)](https://leetcode.cn/problems/maximize-number-of-subsequences-in-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-number-of-subsequences-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/description/) | 源码：[JavaScript](./2207%20Maximize%20Number%20of%20Subsequences%20in%20a%20String.js) · [Go](./2207%20Maximize%20Number%20of%20Subsequences%20in%20a%20String.go) · [Rust](./2207%20Maximize%20Number%20of%20Subsequences%20in%20a%20String.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>text</code>&nbsp;和另一个下标从 <strong>0</strong>&nbsp;开始且长度为 <code>2</code>&nbsp;的字符串&nbsp;<code>pattern</code>&nbsp;，两者都只包含小写英文字母。</p>

<p>你可以在 <code>text</code>&nbsp;中任意位置插入 <strong>一个</strong> 字符，这个插入的字符必须是&nbsp;<code>pattern[0]</code>&nbsp;<b>或者</b>&nbsp;<code>pattern[1]</code>&nbsp;。注意，这个字符可以插入在 <code>text</code>&nbsp;开头或者结尾的位置。</p>

<p>请你返回插入一个字符后，<code>text</code>&nbsp;中最多包含多少个等于 <code>pattern</code>&nbsp;的 <strong>子序列</strong>&nbsp;。</p>

<p><strong>子序列</strong> 指的是将一个字符串删除若干个字符后（也可以不删除），剩余字符保持原本顺序得到的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>text = "abdcdbc", pattern = "ac"
<b>输出：</b>4
<strong>解释：</strong>
如果我们在 text[1] 和 text[2] 之间添加 pattern[0] = 'a' ，那么我们得到 "ab<em><strong>a</strong></em>dcdbc" 。那么 "ac" 作为子序列出现 4 次。
其他得到 4 个 "ac" 子序列的方案还有 "<em><strong>a</strong></em>abdcdbc" 和 "abd<em><strong>a</strong></em>cdbc" 。
但是，"abdc<em><strong>a</strong></em>dbc" ，"abd<em><strong>c</strong></em>cdbc" 和 "abdcdbc<em><strong>c</strong></em>" 这些字符串虽然是可行的插入方案，但是只出现了 3 次 "ac" 子序列，所以不是最优解。
可以证明插入一个字符后，无法得到超过 4 个 "ac" 子序列。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>text = "aabb", pattern = "ab"
<b>输出：</b>6
<strong>解释：</strong>
可以得到 6 个 "ab" 子序列的部分方案为 "<em><strong>a</strong></em>aabb" ，"aa<em><strong>a</strong></em>bb" 和 "aab<em><strong>b</strong></em>b" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 10<sup>5</sup></code></li>
	<li><code>pattern.length == 2</code></li>
	<li><code>text</code> 和&nbsp;<code>pattern</code>&nbsp;都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历 + 计数

> **思考**
>
> 可在 $\textit{text}$ 任意位置插入一个 $\textit{pattern}$ 中的字符，使作为子序列出现的 $\textit{pattern}$ 尽量多。 $|\textit{text}| \le 10^5$，不能对每个插入位置重新统计子序列个数。
>
> 不插入时，从左扫描即可： $x$ 记下已出现的 $\textit{pattern}[0]$，每遇到 $\textit{pattern}[1]$ 就累加 $x$。插入一次后，新增的子序列只可能来自「多一个前缀字符」或「多一个后缀字符」：插在最前则新增量为现有 $\textit{pattern}[1]$ 的个数，插在最后则新增量为现有 $\textit{pattern}[0]$ 的个数。
>
> 因此一遍扫描同时得到不插入的答案以及 $x$、 $y$，最后再把 $\max(x, y)$ 加上即可。注意两个字符相同时，判断顺序要先结算 $\textit{pattern}[1]$ 再增加 $x$，以免把当前位置与自身配对。

我们可以使用两个变量 $x$ 和 $y$ 分别记录当前字符串中 $\textit{pattern}[0]$ 和 $\textit{pattern}[1]$ 出现的次数。

然后遍历字符串 $\textit{text}$，对于当前遍历到的字符 $c$：

- 如果 $c$ 等于 $\textit{pattern}[1]$，我们将 $y$ 加一，此时之前出现过的所有 $\textit{pattern}[0]$ 都可以和当前的 $c$ 组成一个 $\textit{pattern}$ 子序列，因此答案加上 $x$；
- 如果 $c$ 等于 $\textit{pattern}[0]$，我们将 $x$ 加一。

遍历结束后，由于我们可以插入一个字符，因此，如果我们在字符串开头加上 $\textit{pattern}[0]$，那么可以得到 $y$ 个 $\textit{pattern}$ 子序列；如果我们在字符串结尾加上 $\textit{pattern}[1]$，那么可以得到 $x$ 个 $\textit{pattern}$ 子序列。因此，我们将答案加上 $x$ 和 $y$ 中的较大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{text}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal + Counting

> **Thinking**
>
> We may insert one character of $\textit{pattern}$ anywhere to maximize the number of $\textit{pattern}$ subsequences. $|\textit{text}| \le 10^5$, so recounting after every insertion is impossible.
>
> Without insertion, a left-to-right scan works: $x$ counts $\textit{pattern}[0]$ seen so far, and each $\textit{pattern}[1]$ adds $x$. A single insertion only helps as a new prefix or a new suffix: inserting at the front adds the current number of $\textit{pattern}[1]$, inserting at the end adds the current number of $\textit{pattern}[0]$.
>
> One scan yields the base answer together with $x$ and $y$; then add $\max(x, y)$. When the two characters are equal, count $\textit{pattern}[1]$ before incrementing $x$, so the current position is not paired with itself.

We can use two variables $x$ and $y$ to record the current counts of $\textit{pattern}[0]$ and $\textit{pattern}[1]$ in the string, respectively.

Then, traverse the string $\textit{text}$. For the current character $c$:

- If $c$ equals $\textit{pattern}[1]$, increment $y$ by one. At this point, all previously encountered $\textit{pattern}[0]$ can form a $\textit{pattern}$ subsequence with the current $c$, so add $x$ to the answer.
- If $c$ equals $\textit{pattern}[0]$, increment $x$ by one.

After the traversal, since we can insert one character, if we add $\textit{pattern}[0]$ at the beginning of the string, we can get $y$ $\textit{pattern}$ subsequences. If we add $\textit{pattern}[1]$ at the end of the string, we can get $x$ $\textit{pattern}$ subsequences. Therefore, we add the larger value of $x$ and $y$ to the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{text}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 text 与 pattern"]) --> A["置子序列数 ans = 0，计数 x = 0（p[0]）、y = 0（p[1]）"]
    A --> B["从左到右遍历字符 c"]
    B --> C{"c = pattern[1]?"}
    C -->|"是"| D["y 加 1，ans 累加当前 x"]
    C -->|"否"| E{"c = pattern[0]?"}
    D --> E
    E -->|"是"| F["x 加 1"]
    E -->|"否"| B
    F --> B
    B -->|"遍历结束"| G["ans 加上 max(x, y)"]
    G --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2207 Maximize Number of Subsequences in a String.js](./2207%20Maximize%20Number%20of%20Subsequences%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/description/
 */

/**
 * @param {string} text
 * @param {string} pattern
 * @return {number}
 */
function maximumSubsequenceCount(text, pattern) {
    let ans = 0;
    let [x, y] = [
        0,
        0
    ];
    for (const c of text){
        if (c === pattern[1]) {
            ++y;
            ans += x;
        }
        if (c === pattern[0]) {
            ++x;
        }
    }
    ans += Math.max(x, y);
    return ans;
}
```

### Go

> 源码：[2207 Maximize Number of Subsequences in a String.go](./2207%20Maximize%20Number%20of%20Subsequences%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/description/

func maximumSubsequenceCount(text string, pattern string) (ans int64) {
	x, y := 0, 0
	for _, c := range text {
		if byte(c) == pattern[1] {
			y++
			ans += int64(x)
		}
		if byte(c) == pattern[0] {
			x++
		}
	}
	ans += int64(max(x, y))
	return
}
```

### Rust

> 源码：[2207 Maximize Number of Subsequences in a String.rs](./2207%20Maximize%20Number%20of%20Subsequences%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/description/

impl Solution {
    pub fn maximum_subsequence_count(text: String, pattern: String) -> i64 {
        let [left, right] = pattern.into_bytes().try_into().ok().unwrap();
        let mut left_count = 0_u64;
        let mut right_count = 0_u64;
        let mut result = 0;

        for c in text.into_bytes() {
            result += left_count * u64::from(c == right);
            left_count += u64::from(c == left);
            right_count += u64::from(c == right);
        }

        (result + left_count.max(right_count)) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2207](https://leetcode.cn/problems/maximize-number-of-subsequences-in-a-string/description/) · [LeetCode #2207](https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/description/)。
