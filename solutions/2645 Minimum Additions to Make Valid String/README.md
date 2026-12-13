# [2645. 构造有效字符串的最少插入数 (Minimum Additions to Make Valid String)](https://leetcode.cn/problems/minimum-additions-to-make-valid-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-additions-to-make-valid-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-additions-to-make-valid-string/description/) | 源码：[JavaScript](./2645%20Minimum%20Additions%20to%20Make%20Valid%20String.js) · [Go](./2645%20Minimum%20Additions%20to%20Make%20Valid%20String.go) · [Rust](./2645%20Minimum%20Additions%20to%20Make%20Valid%20String.rs)

## 题目描述

<p>给你一个字符串 <code>word</code> ，你可以向其中任何位置插入 "a"、"b" 或 "c" 任意次，返回使 <code>word</code> <strong>有效</strong> 需要插入的最少字母数。</p>

<p>如果字符串可以由 "abc" 串联多次得到，则认为该字符串 <strong>有效</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>word = "b"
<strong>输出：</strong>2
<strong>解释：</strong>在 "b" 之前插入 "a" ，在 "b" 之后插入 "c" 可以得到有效字符串 "<strong>a</strong>b<strong>c</strong>" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>word = "aaa"
<strong>输出：</strong>6
<strong>解释：</strong>在每个 "a" 之后依次插入 "b" 和 "c" 可以得到有效字符串 "a<strong>bc</strong>a<strong>bc</strong>a<strong>bc</strong>" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>word = "abc"
<strong>输出：</strong>0
<strong>解释：</strong>word 已经是有效字符串，不需要进行修改。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 50</code></li>
	<li><code>word</code> 仅由字母 "a"、"b" 和 "c" 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> 目标由若干段 `abc` 拼接而成，只能插入字符。若对分割点做 DP， $n \le 50$ 可行，但匹配具有唯一贪心推进方式。
>
> 用指针在循环串 `abc` 上走：当前字符对不上就视为插入并计一次，对上则消耗 $\textit{word}$ 中一个字符。扫完后若结尾不是 `c`，再补齐剩余字母。

我们定义字符串 $s$ 为 `"abc"`，用指针 $i$ 和 $j$ 分别指向 $s$ 和 $\textit{word}$。

如果 $\textit{word}[j] \neq s[i]$，则需要插入 $s[i]$，我们将答案加 $1$；否则，说明 $\textit{word}[j]$ 可以与 $s[i]$ 匹配，我们将 $j$ 右移一位。

然后，我们将 $i$ 右移一位，即 $i = (i + 1) \bmod 3$。继续上述操作，直到 $j$ 到达字符串 $\textit{word}$ 的末尾。

最后，我们判断 $\textit{word}$ 的最后一个字符是否为 `'b'` 或者 `'a'`，如果是，则需要插入 `'c'` 或者 `'bc'`，我们将答案加 $1$ 或者 $2$ 后返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Two Pointers

> **Thinking**
>
> The target is concatenations of `abc`, and we may only insert. A DP over split points would pass for $n \le 50$, but the match advances greedily.
>
> Walk the repeating pattern `abc`: a mismatch counts as an insertion, a match consumes one character of $\textit{word}$. After the scan, pad with the missing suffix if the last letter is not `c`.

We define the string $s$ as `"abc"`, and use pointers $i$ and $j$ to point to $s$ and $\textit{word}$ respectively.

If $\textit{word}[j] \neq s[i]$, we need to insert $s[i]$, and we add $1$ to the answer; otherwise, it means that $\textit{word}[j]$ can match with $s[i]$, and we move $j$ one step to the right.

Then, we move $i$ one step to the right, i.e., $i = (i + 1) \bmod 3$. We continue the above operations until $j$ reaches the end of the string $\textit{word}$.

Finally, we check whether the last character of $\textit{word}$ is `'b'` or `'a'`. If it is, we need to insert `'c'` or `'bc'`, and we add $1$ or $2$ to the answer and return it.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 word"]) --> A["设循环串 s='abc', 指针 i=0, j=0, ans=0"]
    A --> B{"j 小于 word.length?"}
    B -->|"是"| C{"word[j] 等于 s[i]?"}
    C -->|"是"| D["匹配推进 j += 1"]
    C -->|"否"| E["需插入字符 ans += 1"]
    D --> F["模 3 推进 i = (i + 1) % 3"]
    E --> F
    F --> B
    B -->|"否"| G["按末尾字符补齐 'a'+2 / 'b'+1"]
    G --> Z(["返回最少插入数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2645 Minimum Additions to Make Valid String.js](./2645%20Minimum%20Additions%20to%20Make%20Valid%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-additions-to-make-valid-string/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
function addMinimum(word) {
    const s = 'abc';
    let ans = 0;
    const n = word.length;
    for(let i = 0, j = 0; j < n; i = (i + 1) % 3){
        if (word[j] !== s[i]) {
            ++ans;
        } else {
            ++j;
        }
    }
    if (word[n - 1] === 'b') {
        ++ans;
    } else if (word[n - 1] === 'a') {
        ans += 2;
    }
    return ans;
}
```

### Go

> 源码：[2645 Minimum Additions to Make Valid String.go](./2645%20Minimum%20Additions%20to%20Make%20Valid%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-additions-to-make-valid-string/description/

func addMinimum(word string) (ans int) {
	s := "abc"
	n := len(word)
	for i, j := 0, 0; j < n; i = (i + 1) % 3 {
		if word[j] != s[i] {
			ans++
		} else {
			j++
		}
	}
	if word[n-1] == 'b' {
		ans++
	} else if word[n-1] == 'a' {
		ans += 2
	}
	return
}
```

### Rust

> 源码：[2645 Minimum Additions to Make Valid String.rs](./2645%20Minimum%20Additions%20to%20Make%20Valid%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-additions-to-make-valid-string/description/

impl Solution {
    pub fn add_minimum(word: String) -> i32 {
        let mut prev = b'c';
        let mut result = 0;

        for c in word.bytes() {
            let mut expected = prev + 1;

            if expected == b'd' {
                expected = b'a';
            }

            result += i32::from(c.checked_sub(expected).unwrap_or(c + 3 - expected));
            prev = c;
        }

        result += i32::from(b'c' - prev);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2645](https://leetcode.cn/problems/minimum-additions-to-make-valid-string/description/) · [LeetCode #2645](https://leetcode.com/problems/minimum-additions-to-make-valid-string/description/)。
