# [1880. 检查某单词是否等于两单词之和 (Check if Word Equals Summation of Two Words)](https://leetcode.cn/problems/check-if-word-equals-summation-of-two-words/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-word-equals-summation-of-two-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/description/) | 源码：[JavaScript](./1880%20Check%20if%20Word%20Equals%20Summation%20of%20Two%20Words.js) · [Go](./1880%20Check%20if%20Word%20Equals%20Summation%20of%20Two%20Words.go) · [Rust](./1880%20Check%20if%20Word%20Equals%20Summation%20of%20Two%20Words.rs)

## 题目描述

<p>字母的 <strong>字母值</strong> 取决于字母在字母表中的位置，<strong>从 0 开始</strong> 计数。即，<code>'a' -&gt; 0</code>、<code>'b' -&gt; 1</code>、<code>'c' -&gt; 2</code>，以此类推。</p>

<p>对某个由小写字母组成的字符串 <code>s</code> 而言，其 <strong>数值</strong> 就等于将 <code>s</code> 中每个字母的 <strong>字母值</strong> 按顺序 <strong>连接</strong> 并 <strong>转换</strong> 成对应整数。</p>

<ul>
	<li>例如，<code>s = "acb"</code> ，依次连接每个字母的字母值可以得到 <code>"021"</code> ，转换为整数得到 <code>21</code> 。</li>
</ul>

<p>给你三个字符串 <code>firstWord</code>、<code>secondWord</code> 和 <code>targetWord</code> ，每个字符串都由从 <code>'a'</code> 到 <code>'j'</code> （<strong>含 </strong><code>'a'</code> 和 <code>'j'</code><strong> </strong>）的小写英文字母组成。</p>

<p>如果 <code>firstWord</code><em> </em>和<em> </em><code>secondWord</code> 的 <strong>数值之和</strong> 等于<em> </em><code>targetWord</code><em> </em>的数值，返回 <code>true</code> ；否则，返回<em> </em><code>false</code><em> </em>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>firstWord = "acb", secondWord = "cba", targetWord = "cdb"
<strong>输出：</strong>true
<strong>解释：</strong>
firstWord 的数值为 "acb" -&gt; "021" -&gt; 21
secondWord 的数值为 "cba" -&gt; "210" -&gt; 210
targetWord 的数值为 "cdb" -&gt; "231" -&gt; 231
由于 21 + 210 == 231 ，返回 true
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>firstWord = "aaa", secondWord = "a", targetWord = "aab"
<strong>输出：</strong>false
<strong>解释：</strong>
firstWord 的数值为 "aaa" -&gt; "000" -&gt; 0
secondWord 的数值为 "a" -&gt; "0" -&gt; 0
targetWord 的数值为 "aab" -&gt; "001" -&gt; 1
由于 0 + 0 != 1 ，返回 false</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>firstWord = "aaa", secondWord = "a", targetWord = "aaaa"
<strong>输出：</strong>true
<strong>解释：</strong>
firstWord 的数值为 "aaa" -&gt; "000" -&gt; 0
secondWord 的数值为 "a" -&gt; "0" -&gt; 0
targetWord 的数值为 "aaaa" -&gt; "0000" -&gt; 0
由于 0 + 0 == 0 ，返回 true
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= firstWord.length, </code><code>secondWord.length, </code><code>targetWord.length &lt;= 8</code></li>
	<li><code>firstWord</code>、<code>secondWord</code> 和 <code>targetWord</code> 仅由从 <code>'a'</code> 到 <code>'j'</code> （<strong>含 </strong><code>'a'</code> 和 <code>'j'</code><strong> </strong>）的小写英文字母组成<strong>。</strong></li>
</ul>

## 解题思路（中文）

### 方法一：字符串转数字

> **思考**
>
> 把字母 $a\ldots j$ 看成数字 $0\ldots 9$，判断两词数值之和是否等于第三词。数值由字母顺序拼接而成，不必借助额外映射表。
>
> 函数 $f$ 按十进制累加 $\textit{ord}(c)-\textit{ord}('a')$，再比较 $f(\textit{first})+f(\textit{second})$ 与 $f(\textit{target})$。

我们定义一个函数 $f(s)$，用来计算字符串 $s$ 的数值。对于字符串 $s$ 中的每个字符 $c$，我们将其转换为对应的数字 $x$，然后将 $x$ 依次连接起来，最后转换为整数。

最后，我们只需要判断 $f(\textit{firstWord}) + f(\textit{secondWord})$ 是否等于 $f(\textit{targetWord})$ 即可。

时间复杂度 $O(L)$，空间复杂度 $O(1)$。其中 $L$ 为题目中所有字符串的长度之和。

## Solution Explanation (English)

### Solution 1: String to Number

> **Thinking**
>
> Letters $a\ldots j$ are digits $0\ldots 9$; we test whether two word-values sum to the third. The value is the concatenation of those digits.
>
> $f$ accumulates $\textit{ord}(c)-\textit{ord}('a')$ in base $10$. Compare $f(\textit{first})+f(\textit{second})$ with $f(\textit{target})$.

We define a function $f(s)$ to calculate the numerical value of the string $s$. For each character $c$ in the string $s$, we convert it to the corresponding number $x$, then concatenate $x$ sequentially, and finally convert it to an integer.

Finally, we just need to check whether $f(\textit{firstWord}) + f(\textit{secondWord})$ equals $f(\textit{targetWord})$.

The time complexity is $O(L)$, and the space complexity is $O(1)$, where $L$ is the sum of the lengths of all strings in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["定义 f(s) 将字符映射为 0..9 十进制数值"]) --> A["计算 a = f(firstWord)"]
    A --> B["计算 b = f(secondWord)"]
    B --> C["计算 t = f(targetWord)"]
    C --> D{"a + b = t?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1880 Check if Word Equals Summation of Two Words.js](./1880%20Check%20if%20Word%20Equals%20Summation%20of%20Two%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/description/
 */

/**
 * @param {string} firstWord
 * @param {string} secondWord
 * @param {string} targetWord
 * @return {boolean}
 */
var isSumEqual = function (firstWord, secondWord, targetWord) {
    const f = s => {
        let ans = 0;
        for (const c of s) {
            ans = ans * 10 + c.charCodeAt(0) - 97;
        }
        return ans;
    };
    return f(firstWord) + f(secondWord) == f(targetWord);
};
```

### Go

> 源码：[1880 Check if Word Equals Summation of Two Words.go](./1880%20Check%20if%20Word%20Equals%20Summation%20of%20Two%20Words.go)

```go
// @desc see:https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/description/

func isSumEqual(firstWord string, secondWord string, targetWord string) bool {
	f := func(s string) (ans int) {
		for _, c := range s {
			ans = ans*10 + int(c-'a')
		}
		return
	}
	return f(firstWord)+f(secondWord) == f(targetWord)
}
```

### Rust

> 源码：[1880 Check if Word Equals Summation of Two Words.rs](./1880%20Check%20if%20Word%20Equals%20Summation%20of%20Two%20Words.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/description/

impl Solution {
    pub fn is_sum_equal(first_word: String, second_word: String, target_word: String) -> bool {
        fn f(s: &str) -> i64 {
            let mut ans = 0;
            let a = 'a' as i64;
            for c in s.chars() {
                let x = c as i64 - a;
                ans = ans * 10 + x;
            }
            ans
        }
        f(&first_word) + f(&second_word) == f(&target_word)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1880](https://leetcode.cn/problems/check-if-word-equals-summation-of-two-words/description/) · [LeetCode #1880](https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/description/)。
