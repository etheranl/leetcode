# [1903. 字符串中的最大奇数 (Largest Odd Number in String)](https://leetcode.cn/problems/largest-odd-number-in-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-odd-number-in-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-odd-number-in-string/description/) | 源码：[JavaScript](./1903%20Largest%20Odd%20Number%20in%20String.js) · [Go](./1903%20Largest%20Odd%20Number%20in%20String.go) · [Rust](./1903%20Largest%20Odd%20Number%20in%20String.rs)

## 题目描述

<p>给你一个字符串 <code>num</code> ，表示一个大整数。请你在字符串 <code>num</code> 的所有 <strong>非空子字符串</strong> 中找出 <strong>值最大的奇数</strong> ，并以字符串形式返回。如果不存在奇数，则返回一个空字符串<em> </em><code>""</code><em> </em>。</p>

<p><strong>子字符串</strong> 是字符串中的一个连续的字符序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = "52"
<strong>输出：</strong>"5"
<strong>解释：</strong>非空子字符串仅有 "5"、"2" 和 "52" 。"5" 是其中唯一的奇数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = "4206"
<strong>输出：</strong>""
<strong>解释：</strong>在 "4206" 中不存在奇数。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num = "35427"
<strong>输出：</strong>"35427"
<strong>解释：</strong>"35427" 本身就是一个奇数。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= num.length <= 10<sup>5</sup></code></li>
	<li><code>num</code> 仅由数字组成且不含前导零</li>
</ul>

## 解题思路（中文）

### 方法一：逆序遍历

> **思考**
>
> 数值上最大的奇子串必是原串的某个前缀，且该前缀应以奇数结尾。 $n\le 10^5$，不能把所有前缀转成整数再比较。
>
> 从右向左扫描即可：第一个奇数数字使以其为结尾的前缀同时满足“奇数”与“最长”，因而也最大。
>
> 若不存在奇数位，则答案为空串。整段扫描一次，额外空间为常数。

我们可以从后往前遍历字符串，找到第一个奇数，然后返回从开头到该奇数的子字符串即可。如果不存在奇数，则返回空字符串。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $\textit{num}$ 的长度。

## Solution Explanation (English)

### Solution 1: Reverse Traversal

> **Thinking**
>
> The largest odd number as a substring must be a prefix of $\textit{num}$ that ends on an odd digit. Converting every prefix to an integer is unnecessary and $n\le 10^5$ forbids heavy arithmetic.
>
> A right-to-left scan finds the first odd digit; the prefix ending there is both odd and longest, hence largest.
>
> If no odd digit exists the answer is empty. One pass and constant extra space suffice.

We can traverse the string from the end to the beginning, find the first odd number, and then return the substring from the beginning to this odd number. If there is no odd number, return an empty string.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 num"]) --> A["指针 i 从末尾 num.length-1 开始向左扫描"]
    A --> B{"i ≥ 0?"}
    B -->|"否"| Z(["无奇数位，返回空字符串"])
    B -->|"是"| C{"num[i] 为奇数?"}
    C -->|"是"| D(["返回前缀子串 num[0..i]"])
    C -->|"否"| E["指针左移 i--"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1903 Largest Odd Number in String.js](./1903%20Largest%20Odd%20Number%20in%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-odd-number-in-string/description/
 */

/**
 * @param {string} num
 * @return {string}
 */
var largestOddNumber = function (num) {
    for (let i = num.length - 1; ~i; --i) {
        if (Number(num[i]) & 1) {
            return num.slice(0, i + 1);
        }
    }
    return '';
};
```

### Go

> 源码：[1903 Largest Odd Number in String.go](./1903%20Largest%20Odd%20Number%20in%20String.go)

```go
// @desc see:https://leetcode.com/problems/largest-odd-number-in-string/description/

func largestOddNumber(num string) string {
	for i := len(num) - 1; i >= 0; i-- {
		c := num[i] - '0'
		if (c & 1) == 1 {
			return num[:i+1]
		}
	}
	return ""
}
```

### Rust

> 源码：[1903 Largest Odd Number in String.rs](./1903%20Largest%20Odd%20Number%20in%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-odd-number-in-string/description/

impl Solution {
    pub fn largest_odd_number(num: String) -> String {
        let mut num = num;
        let length = num.bytes().rposition(|c| c & 1 != 0).map_or(0, |i| i + 1);

        num.truncate(length);

        num
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1903](https://leetcode.cn/problems/largest-odd-number-in-string/description/) · [LeetCode #1903](https://leetcode.com/problems/largest-odd-number-in-string/description/)。
