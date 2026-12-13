# [2330. 验证回文串 IV (Valid Palindrome IV) 🔒](https://leetcode.cn/problems/valid-palindrome-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-palindrome-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-palindrome-iv/description/) | 源码：[JavaScript](./2330%20Valid%20Palindrome%20IV.js) · [Go](./2330%20Valid%20Palindrome%20IV.go) · [Rust](./2330%20Valid%20Palindrome%20IV.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、仅由小写英文字母组成的字符串 <code>s</code> 。在一步操作中，你可以将 <code>s</code> 中的任一字符更改为其他任何字符。</p>

<p>如果你能在 <strong>恰</strong> 执行一到两步操作后使 <code>s</code> 变成一个回文，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> s = "abcdba"
<strong>输出:</strong> true
<strong>解释:</strong> 能让 s 变成回文，且只用了一步操作的方案如下:
- 将 s[2] 变成 'd' ，得到 s = "abddba" 。
执行一步操作让 s 变成一个回文，所以返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> s = "aa"
<strong>输出:</strong> true
<strong>解释:</strong> 能让 s 变成回文，且只用了两步操作的方案如下:
- 将 s[0] 变成 'b' ，得到 s = "ba" 。
- 将 s[1] 变成 'b' ，得到s = "bb" 。
执行两步操作让 s 变成一个回文，所以返回 true 。 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入:</strong> s = "abcdef"
<strong>输出:</strong> false
<strong>解释:</strong> 不存在能在两步操作以内将 s 变成回文的办法，所以返回 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 至多改两个字符使 $s$ 成回文。 $n \le 10^5$，不能枚举修改位置。一次修改最多修复一对对称位置。
>
> 双指针从两端对进，统计 $s[i] \ne s[j]$ 的对数。不超过两对则可在两次操作内改成回文。

我们可以使用双指针 $i$ 和 $j$，分别指向字符串的头尾，然后向中间移动，统计不同字符的个数，如果不同字符的个数大于 $2$，则返回 $\textit{false}$，否则返回 $\textit{true}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> We may change at most two characters to make a palindrome. $n \le 10^5$, so we cannot try edit positions. One edit fixes at most one mirrored pair.
>
> Two pointers count pairs with $s[i] \ne s[j]$. At most two mismatches can be fixed in two operations.

We can use two pointers $i$ and $j$, pointing to the beginning and end of the string, respectively, and then move towards the center, counting the number of different characters. If the number of different characters is greater than $2$, return $\textit{false}$; otherwise, return $\textit{true}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化双指针 i = 0, j = n - 1, 失配数 cnt = 0"]
    A --> B{"i 小于 j?"}
    B -->|"是"| C{"s[i] ≠ s[j]?"}
    C -->|"是"| D["cnt 加 1"]
    C -->|"否"| E["指针向中间移动 i++, j--"]
    D --> E
    E --> B
    B -->|"否"| Z(["返回 cnt ≤ 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2330 Valid Palindrome IV.js](./2330%20Valid%20Palindrome%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-palindrome-iv/description/
 */

function makePalindrome(s) {
    let cnt = 0;
    let i = 0;
    let j = s.length - 1;
    for(; i < j; ++i, --j){
        if (s[i] != s[j]) {
            ++cnt;
        }
    }
    return cnt <= 2;
}
```

### Go

> 源码：[2330 Valid Palindrome IV.go](./2330%20Valid%20Palindrome%20IV.go)

```go
// @desc see:https://leetcode.com/problems/valid-palindrome-iv/description/

func makePalindrome(s string) bool {
	cnt := 0
	i, j := 0, len(s)-1
	for ; i < j; i, j = i+1, j-1 {
		if s[i] != s[j] {
			cnt++
		}
	}
	return cnt <= 2
}
```

### Rust

> 源码：[2330 Valid Palindrome IV.rs](./2330%20Valid%20Palindrome%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-palindrome-iv/description/

impl Solution {
    pub fn make_palindrome(s: String) -> bool {
        let b = s.as_bytes();
        let mut cnt = 0;
        let mut i = 0;
        let mut j = b.len().saturating_sub(1);
        while i < j {
            if b[i] != b[j] {
                cnt += 1;
            }
            i += 1;
            j -= 1;
        }
        cnt <= 2
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2330](https://leetcode.cn/problems/valid-palindrome-iv/description/) · [LeetCode #2330](https://leetcode.com/problems/valid-palindrome-iv/description/)。
