# [680. 验证回文串 II (Valid Palindrome II)](https://leetcode.cn/problems/valid-palindrome-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-palindrome-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-palindrome-ii/description/) | 源码：[JavaScript](./680%20Valid%20Palindrome%20II.js) · [Go](./680%20Valid%20Palindrome%20II.go) · [Rust](./680%20Valid%20Palindrome%20II.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>，<strong>最多</strong> 可以从中删除一个字符。</p>

<p>请你判断 <code>s</code> 是否能成为回文字符串：如果能，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aba"
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abca"
<strong>输出：</strong>true
<strong>解释：</strong>你可以删除字符 'c' 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "abc"
<strong>输出：</strong>false</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 最多删一个字符使串成为回文。枚举删除位置再检查是平方级， $n$ 可达 $10^5$。
>
> 两端指针相遇前若失配，只需再验证「删左」或「删右」两段是否回文。至多一次分歧，整体仍线性。

我们用两个指针分别指向字符串的左右两端，每次判断两个指针指向的字符是否相同，如果不相同，则判断删除左指针对应的字符后字符串是否是回文字符串，或者判断删除右指针对应的字符后字符串是否是回文字符串。如果两个指针指向的字符相同，则将左右指针都往中间移动一位，直到两个指针相遇为止。

如果遍历结束，都没有遇到指针指向的字符不相同的情况，那么字符串本身就是一个回文字符串，返回 `true` 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Delete at most one character to make a palindrome. Trying every deletion is quadratic for $n\le 10^5$.
>
> Two pointers meet a mismatch at most once: check the remaining interval after skipping the left or the right character. The extra scan is still linear.

We use two pointers to point to the left and right ends of the string, respectively. Each time, we check whether the characters pointed to by the two pointers are the same. If they are not the same, we check whether the string is a palindrome after deleting the character corresponding to the left pointer, or we check whether the string is a palindrome after deleting the character corresponding to the right pointer. If the characters pointed to by the two pointers are the same, we move both pointers towards the middle by one position, until the two pointers meet.

If we have not encountered a situation where the characters pointed to by the pointers are different by the end of the traversal, then the string itself is a palindrome, and we return `true`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化双指针 i = 0, j = n - 1"]
    A --> B{"i 小于 j?"}
    B -->|"否"| T(["返回 true"])
    B -->|"是"| C{"s[i] == s[j]?"}
    C -->|"是"| D["i 右移、j 左移继续比较"]
    D --> B
    C -->|"否"| E["检验跳过左位 [i+1,j] 或跳过右位 [i,j-1] 是否回文"]
    E --> Z(["返回两段检验结果的逻辑或"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[680 Valid Palindrome II.js](./680%20Valid%20Palindrome%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-palindrome-ii/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var validPalindrome = function (s) {
    const check = function (i, j) {
        for (; i < j; ++i, --j) {
            if (s[i] !== s[j]) {
                return false;
            }
        }
        return true;
    };
    for (let i = 0, j = s.length - 1; i < j; ++i, --j) {
        if (s[i] !== s[j]) {
            return check(i + 1, j) || check(i, j - 1);
        }
    }
    return true;
};
```

### Go

> 源码：[680 Valid Palindrome II.go](./680%20Valid%20Palindrome%20II.go)

```go
// @desc see:https://leetcode.com/problems/valid-palindrome-ii/description/

func validPalindrome(s string) bool {
	check := func(i, j int) bool {
		for ; i < j; i, j = i+1, j-1 {
			if s[i] != s[j] {
				return false
			}
		}
		return true
	}
	for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
		if s[i] != s[j] {
			return check(i+1, j) || check(i, j-1)
		}
	}
	return true
}
```

### Rust

> 源码：[680 Valid Palindrome II.rs](./680%20Valid%20Palindrome%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-palindrome-ii/description/

impl Solution {
    fn is_palindrome(mut iter: impl DoubleEndedIterator<Item = impl Eq>) -> bool {
        while let (Some(left), Some(right)) = (iter.next(), iter.next_back()) {
            if left != right {
                return false;
            }
        }

        true
    }

    pub fn valid_palindrome(s: String) -> bool {
        let mut iter = s.bytes();

        while let (Some(left), Some(right)) = (iter.next(), iter.next_back()) {
            if left != right {
                let mut iter_2 = iter.clone();

                if let Some(left_2) = iter.next() {
                    return (left_2 == right && Self::is_palindrome(iter))
                        || (iter_2.next_back() == Some(left) && Self::is_palindrome(iter_2));
                }

                break;
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #680](https://leetcode.cn/problems/valid-palindrome-ii/description/) · [LeetCode #680](https://leetcode.com/problems/valid-palindrome-ii/description/)。
