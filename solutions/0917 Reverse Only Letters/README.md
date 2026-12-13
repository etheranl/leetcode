# [917. 仅仅反转字母 (Reverse Only Letters)](https://leetcode.cn/problems/reverse-only-letters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-only-letters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-only-letters/description/) | 源码：[JavaScript](./917%20Reverse%20Only%20Letters.js) · [Go](./917%20Reverse%20Only%20Letters.go) · [Rust](./917%20Reverse%20Only%20Letters.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，根据下述规则反转字符串：</p>

<ul>
	<li>所有非英文字母保留在原有位置。</li>
	<li>所有英文字母（小写或大写）位置反转。</li>
</ul>

<p>返回反转后的 <code>s</code><em> 。</em></p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "ab-cd"
<strong>输出：</strong>"dc-ba"
</pre>

<ol>
</ol>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "a-bC-dEf-ghIj"
<strong>输出：</strong>"j-Ih-gfE-dCba"
</pre>

<ol>
</ol>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "Test1ng-Leet=code-Q!"
<strong>输出：</strong>"Qedo1ct-eeLg=ntse-T!"
</pre>

<p>&nbsp;</p>

<p><strong>提示</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由 ASCII 值在范围 <code>[33, 122]</code> 的字符组成</li>
	<li><code>s</code> 不含 <code>'\"'</code> 或 <code>'\\'</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 只反转字母，其他字符留在原位。另开数组收集字母再倒填可行，双指针可一次完成。首尾相向跳过非字母后交换，字符串不可变故先转为数组。

我们用两个指针 $i$ 和 $j$ 分别指向字符串的头部和尾部。当 $i < j$ 时，我们不断地移动 $i$ 和 $j$，直到 $i$ 指向一个英文字母，并且 $j$ 指向一个英文字母，然后交换 $s[i]$ 和 $s[j]$。最后返回字符串即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Only letters reverse; other characters stay. Collecting letters and writing them back works, but two pointers finish it in one pass. Skip non-letters from both ends and swap. The string is immutable, so convert to a list first.

We use two pointers $i$ and $j$ to point to the head and tail of the string respectively. When $i < j$, we continuously move $i$ and $j$ until $i$ points to an English letter and $j$ points to an English letter, then we swap $s[i]$ and $s[j]$. Finally, we return the string.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["转为字符数组, 初始化 i=0, j=n-1"]
    A --> B{"i 小于 j?"}
    B -->|"否"| Z(["拼接字符数组并返回"])
    B -->|"是"| C["i 右移跳过非字母, j 左移跳过非字母"]
    C --> D{"仍满足 i 小于 j?"}
    D -->|"是"| E["交换 cs[i] 与 cs[j], i++, j--"]
    D -->|"否"| Z
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[917 Reverse Only Letters.js](./917%20Reverse%20Only%20Letters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-only-letters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function reverseOnlyLetters(s) {
    const cs = [
        ...s
    ];
    let [i, j] = [
        0,
        cs.length - 1
    ];
    while(i < j){
        while(!/[a-zA-Z]/.test(cs[i]) && i < j){
            i++;
        }
        while(!/[a-zA-Z]/.test(cs[j]) && i < j){
            j--;
        }
        [cs[i], cs[j]] = [
            cs[j],
            cs[i]
        ];
        i++;
        j--;
    }
    return cs.join('');
}
```

### Go

> 源码：[917 Reverse Only Letters.go](./917%20Reverse%20Only%20Letters.go)

```go
// @desc see:https://leetcode.com/problems/reverse-only-letters/description/

func reverseOnlyLetters(s string) string {
	cs := []rune(s)
	i, j := 0, len(s)-1
	for i < j {
		for i < j && !unicode.IsLetter(cs[i]) {
			i++
		}
		for i < j && !unicode.IsLetter(cs[j]) {
			j--
		}
		if i < j {
			cs[i], cs[j] = cs[j], cs[i]
			i++
			j--
		}
	}
	return string(cs)
}
```

### Rust

> 源码：[917 Reverse Only Letters.rs](./917%20Reverse%20Only%20Letters.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-only-letters/description/

impl Solution {
    pub fn reverse_only_letters(s: String) -> String {
        let mut cs: Vec<char> = s.chars().collect();
        let n = cs.len();
        let mut l = 0;
        let mut r = n - 1;
        while l < r {
            if !cs[l].is_ascii_alphabetic() {
                l += 1;
            } else if !cs[r].is_ascii_alphabetic() {
                r -= 1;
            } else {
                cs.swap(l, r);
                l += 1;
                r -= 1;
            }
        }
        cs.iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #917](https://leetcode.cn/problems/reverse-only-letters/description/) · [LeetCode #917](https://leetcode.com/problems/reverse-only-letters/description/)。
