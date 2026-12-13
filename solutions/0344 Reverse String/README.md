# [344. 反转字符串 (Reverse String)](https://leetcode.cn/problems/reverse-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-string/description/) | 源码：[JavaScript](./344%20Reverse%20String.js) · [Go](./344%20Reverse%20String.go) · [Rust](./344%20Reverse%20String.rs)

## 题目描述

<p>编写一个函数，其作用是将输入的字符串反转过来。输入字符串以字符数组 <code>s</code> 的形式给出。</p>

<p>不要给另外的数组分配额外的空间，你必须<strong><a href="https://baike.baidu.com/item/原地算法" target="_blank">原地</a>修改输入数组</strong>、使用 O(1) 的额外空间解决这一问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = ["h","e","l","l","o"]
<strong>输出：</strong>["o","l","l","e","h"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = ["H","a","n","n","a","h"]
<strong>输出：</strong>["h","a","n","n","a","H"]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 都是 <a href="https://baike.baidu.com/item/ASCII" target="_blank">ASCII</a> 码表中的可打印字符</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 原地反转字符数组。额外数组再写回需 $O(n)$ 空间。首尾交换即可。
>
> 双指针 $i,j$ 分别从两端逼近，交换后相向移动直至相遇。一次扫描、常数空间。

我们用两个指针 $i$ 和 $j$，初始时分别指向数组的首尾，每次将 $i$ 和 $j$ 对应的元素交换，然后 $i$ 向后移动， $j$ 向前移动，直到 $i$ 和 $j$ 相遇。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Reverse a character array in place. A second buffer uses $O(n)$ space. Swapping ends is enough.
>
> Two pointers $i,j$ start at the ends, swap, and move inward until they meet. One pass, constant extra space.

We use two pointers $i$ and $j$, initially pointing to the start and end of the array respectively. Each time, we swap the elements at $i$ and $j$, then move $i$ forward and $j$ backward, until $i$ and $j$ meet.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符数组 s"]) --> A["初始化双指针 l = 0, r = s.length - 1"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["原地反转完成"])
    B -->|"是"| C["交换 s[l] 与 s[r], 令 l++, r--"]
    C --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[344 Reverse String.js](./344%20Reverse%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-string/description/
 */

/**
 * @param {character[]} s
 * @return {void} Do not return anything, modify s in-place instead.
 */
var reverseString = function (s) {
  for (let l = 0, r = s.length - 1; l < r; l++, r--) [s[l], s[r]] = [s[r], s[l]];
};
```

### Go

> 源码：[344 Reverse String.go](./344%20Reverse%20String.go)

```go
// @desc see:https://leetcode.com/problems/reverse-string/description/

func reverseString(s []byte) {
	for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
		s[i], s[j] = s[j], s[i]
	}
}
```

### Rust

> 源码：[344 Reverse String.rs](./344%20Reverse%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-string/description/

impl Solution {
    pub fn reverse_string(s: &mut Vec<char>) {
        let mut i = 0;
        let mut j = s.len() - 1;
        while i < j {
            s.swap(i, j);
            i += 1;
            j -= 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #344](https://leetcode.cn/problems/reverse-string/description/) · [LeetCode #344](https://leetcode.com/problems/reverse-string/description/)。
