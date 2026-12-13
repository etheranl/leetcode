# [1071. 字符串的最大公因子 (Greatest Common Divisor of Strings)](https://leetcode.cn/problems/greatest-common-divisor-of-strings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`最大公约数`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/greatest-common-divisor-of-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/greatest-common-divisor-of-strings/description/) | 源码：[JavaScript](./1071%20Greatest%20Common%20Divisor%20of%20Strings.js) · [Go](./1071%20Greatest%20Common%20Divisor%20of%20Strings.go) · [Rust](./1071%20Greatest%20Common%20Divisor%20of%20Strings.rs)

## 题目描述

<p>对于字符串&nbsp;<code>s</code> 和&nbsp;<code>t</code>，只有在&nbsp;<code>s = t + t + t + ... + t + t</code>（<code>t</code> 自身连接 1 次或多次）时，我们才认定&nbsp;“<code>t</code> 能除尽 <code>s</code>”。</p>

<p>给定两个字符串&nbsp;<code>str1</code>&nbsp;和&nbsp;<code>str2</code>&nbsp;。返回 <em>最长字符串&nbsp;<code>x</code>，要求满足&nbsp;<code>x</code> 能除尽 <code>str1</code> 且 <code>x</code> 能除尽 <code>str2</code></em> 。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>str1 = "ABCABC", str2 = "ABC"</span></p>

<p><span class="example-io"><b>输出：</b>"ABC"</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>str1 = "ABABAB", str2 = "ABAB"</span></p>

<p><span class="example-io"><b>输出：</b>"AB"</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>str1 = "LEET", str2 = "CODE"</span></p>

<p><span class="example-io"><b>输出：</b>""</span></p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>str1 = "AAAAAB", str2 = "AAA"</span></p>

<p><span class="example-io"><b>输出：</b>""</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= str1.length, str2.length &lt;= 1000</code></li>
	<li><code>str1</code>&nbsp;和&nbsp;<code>str2</code>&nbsp;由大写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 公因子串必须能整段重复拼出两个原串，长度必为两串长度的公约数。从较短长度向下枚举前缀，拼回去检查即可， $m,n\le 1000$。
>
> 对每个候选 $t=\textit{str1}[:i]$，反复拼接直到长度达到目标串，再比较是否相等。
>
> 第一个同时覆盖两串的 $t$ 就是最长公因子；若都不行则返回空串。

从较短串的长度开始向下枚举候选前缀 $t$，检查将 $t$ 重复拼接后能否分别得到 $\textit{str1}$ 和 $\textit{str2}$。第一个满足条件的 $t$ 即为最长公因子串。

时间复杂度 $O((m + n) \min(m, n))$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别为两个字符串的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A common divisor string must tile both inputs, so its length divides both lengths. Trying prefixes from the shorter length downward is enough for $m,n\le 1000$.
>
> Each candidate $t=\textit{str1}[:i]$ is repeated until it matches the target length and compared.
>
> The first $t$ that tiles both strings is the longest; otherwise the answer is empty.

Enumerate candidate prefixes $t$ from the shorter string length downward, and check whether repeating $t$ can produce $\textit{str1}$ and $\textit{str2}$. The first valid $t$ is the longest gcd string.

The time complexity is $O((m + n) \min(m, n))$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the lengths of the two strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 str1 与 str2"]) --> A{"str1 + str2 == str2 + str1?"}
    A -->|"否"| B(["不存在公因子，返回空串"])
    A -->|"是"| C["从较短串长度向下枚举候选长度 i"]
    C --> D{"i 同时整除 str1 与 str2 长度?"}
    D -->|"是"| Z(["返回 str1[0..i - 1]（最大公因子）"])
    D -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1071 Greatest Common Divisor of Strings.js](./1071%20Greatest%20Common%20Divisor%20of%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/greatest-common-divisor-of-strings/description/
 */

/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var gcdOfStrings = function(str1, str2) {
  if (str1 + str2 !== str2 + str1) return '';

  for (let i = str2.length; i >= 0; i--) {
    if (str1.length % i === 0 && str2.length % i === 0) {
      return str1.substring(0, i);
    }
  }
};
```

### Go

> 源码：[1071 Greatest Common Divisor of Strings.go](./1071%20Greatest%20Common%20Divisor%20of%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/greatest-common-divisor-of-strings/description/

func gcdOfStrings(str1 string, str2 string) string {
	if str1+str2 != str2+str1 {
		return ""
	}
	n := gcd(len(str1), len(str2))
	return str1[:n]
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[1071 Greatest Common Divisor of Strings.rs](./1071%20Greatest%20Common%20Divisor%20of%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/greatest-common-divisor-of-strings/description/

impl Solution {
    pub fn gcd_of_strings(str1: String, str2: String) -> String {
        if str1.clone() + &str2 != str2.clone() + &str1 {
            return String::from("");
        }
        fn gcd(a: usize, b: usize) -> usize {
            if b == 0 {
                return a;
            }
            gcd(b, a % b)
        }

        let (m, n) = (str1.len().max(str2.len()), str1.len().min(str2.len()));
        str1[..gcd(m, n)].to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1071](https://leetcode.cn/problems/greatest-common-divisor-of-strings/description/) · [LeetCode #1071](https://leetcode.com/problems/greatest-common-divisor-of-strings/description/)。
