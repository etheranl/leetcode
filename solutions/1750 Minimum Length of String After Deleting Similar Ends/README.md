# [1750. 删除字符串两端相同字符后的最短长度 (Minimum Length of String After Deleting Similar Ends)](https://leetcode.cn/problems/minimum-length-of-string-after-deleting-similar-ends/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-length-of-string-after-deleting-similar-ends/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/description/) | 源码：[JavaScript](./1750%20Minimum%20Length%20of%20String%20After%20Deleting%20Similar%20Ends.js) · [Go](./1750%20Minimum%20Length%20of%20String%20After%20Deleting%20Similar%20Ends.go) · [Rust](./1750%20Minimum%20Length%20of%20String%20After%20Deleting%20Similar%20Ends.rs)

## 题目描述

<p>给你一个只包含字符 <code>'a'</code>，<code>'b'</code> 和 <code>'c'</code> 的字符串 <code>s</code> ，你可以执行下面这个操作（5 个步骤）任意次：</p>

<ol>
	<li>选择字符串 <code>s</code> 一个 <strong>非空</strong> 的前缀，这个前缀的所有字符都相同。</li>
	<li>选择字符串 <code>s</code> 一个 <strong>非空</strong> 的后缀，这个后缀的所有字符都相同。</li>
	<li>前缀和后缀在字符串中任意位置都不能有交集。</li>
	<li>前缀和后缀包含的所有字符都要相同。</li>
	<li>同时删除前缀和后缀。</li>
</ol>

<p>请你返回对字符串 <code>s</code> 执行上面操作任意次以后（可能 0 次），能得到的 <strong>最短长度</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "ca"
<b>输出：</b>2
<strong>解释：</strong>你没法删除任何一个字符，所以字符串长度仍然保持不变。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "cabaabac"
<b>输出：</b>0
<b>解释：</b>最优操作序列为：
- 选择前缀 "c" 和后缀 "c" 并删除它们，得到 s = "abaaba" 。
- 选择前缀 "a" 和后缀 "a" 并删除它们，得到 s = "baab" 。
- 选择前缀 "b" 和后缀 "b" 并删除它们，得到 s = "aa" 。
- 选择前缀 "a" 和后缀 "a" 并删除它们，得到 s = "" 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>s = "aabccabba"
<b>输出：</b>3
<b>解释：</b>最优操作序列为：
- 选择前缀 "aa" 和后缀 "a" 并删除它们，得到 s = "bccabb" 。
- 选择前缀 "b" 和后缀 "bb" 并删除它们，得到 s = "cca" 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 10<sup>5</sup></code></li>
	<li><code>s</code> 只包含字符 <code>'a'</code>，<code>'b'</code> 和 <code>'c'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 每次从两端删除相同字符组成的非空前缀与后缀。删除后新的两端若仍相同可继续。双指针向内收即可模拟全过程。
>
> 当两端字符相同且指针尚未交错，把该字符在两侧的整段跳过，再缩进一格。剩余长度 $\max(0,j-i+1)$。

我们定义两个指针 $i$ 和 $j$ 分别指向字符串 $s$ 的头部和尾部，然后向中间移动，直到 $i$ 和 $j$ 指向的字符不相等，此时 $\max(0, j - i + 1)$ 即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two pointers

> **Thinking**
>
> Each move deletes a nonempty prefix and suffix of the same character. Afterward the new ends may match again. Two pointers simulate every deletion.
>
> While the ends share a character and have not crossed, skip the whole run on both sides and step inward. The remainder is $\max(0,j-i+1)$.

We define two pointers $i$ and $j$ to point to the head and tail of the string $s$ respectively, then move them to the middle until the characters pointed to by $i$ and $j$ are not equal, then $\max(0, j - i + 1)$ is the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化双指针 i = 0, j = s.length - 1"]
    A --> B{"i 小于 j 且 s[i] == s[j]?"}
    B -->|"否"| Z(["返回 max(0, j - i + 1)"])
    B -->|"是"| C["左指针 i 向右跳过所有连续相同字符"]
    C --> D["右指针 j 向左跳过所有连续相同字符"]
    D --> E["i 加 1，j 减 1 后继续循环"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1750 Minimum Length of String After Deleting Similar Ends.js](./1750%20Minimum%20Length%20of%20String%20After%20Deleting%20Similar%20Ends.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumLength(s) {
    let i = 0;
    let j = s.length - 1;
    while(i < j && s[i] === s[j]){
        while(i + 1 < j && s[i + 1] === s[i]){
            ++i;
        }
        while(i < j - 1 && s[j - 1] === s[j]){
            --j;
        }
        ++i;
        --j;
    }
    return Math.max(0, j - i + 1);
}
```

### Go

> 源码：[1750 Minimum Length of String After Deleting Similar Ends.go](./1750%20Minimum%20Length%20of%20String%20After%20Deleting%20Similar%20Ends.go)

```go
// @desc see:https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/description/

func minimumLength(s string) int {
	i, j := 0, len(s)-1
	for i < j && s[i] == s[j] {
		for i+1 < j && s[i] == s[i+1] {
			i++
		}
		for i < j-1 && s[j] == s[j-1] {
			j--
		}
		i, j = i+1, j-1
	}
	return max(0, j-i+1)
}
```

### Rust

> 源码：[1750 Minimum Length of String After Deleting Similar Ends.rs](./1750%20Minimum%20Length%20of%20String%20After%20Deleting%20Similar%20Ends.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/description/

impl Solution {
    pub fn minimum_length(s: String) -> i32 {
        let s = s.as_bytes();
        let n = s.len();
        let mut start = 0;
        let mut end = n - 1;
        while start < end && s[start] == s[end] {
            while start + 1 < end && s[start] == s[start + 1] {
                start += 1;
            }
            while start < end - 1 && s[end] == s[end - 1] {
                end -= 1;
            }
            start += 1;
            end -= 1;
        }
        (end as i32 - start as i32 + 1).max(0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1750](https://leetcode.cn/problems/minimum-length-of-string-after-deleting-similar-ends/description/) · [LeetCode #1750](https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/description/)。
