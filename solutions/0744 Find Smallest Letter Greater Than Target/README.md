# [744. 寻找比目标字母大的最小字母 (Find Smallest Letter Greater Than Target)](https://leetcode.cn/problems/find-smallest-letter-greater-than-target/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/find-smallest-letter-greater-than-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-smallest-letter-greater-than-target/description/) | 源码：[JavaScript](./744%20Find%20Smallest%20Letter%20Greater%20Than%20Target.js) · [Go](./744%20Find%20Smallest%20Letter%20Greater%20Than%20Target.go) · [Rust](./744%20Find%20Smallest%20Letter%20Greater%20Than%20Target.rs)

## 题目描述

<p>给你一个字符数组 <code>letters</code>，该数组按&nbsp;<strong>非递减顺序&nbsp;</strong>排序，以及一个字符 <code>target</code>。<code>letters</code>&nbsp;里<strong>至少有两个不同</strong>的字符。</p>

<p>返回&nbsp;<code>letters</code>&nbsp;中大于 <code>target</code> 的最小的字符。如果不存在这样的字符，则返回&nbsp;<code>letters</code> 的第一个字符。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong>letters = ['c', 'f', 'j'], target = 'a'
<strong>输出:</strong> 'c'
<strong>解释：</strong>letters 中字典上比 'a' 大的最小字符是 'c'。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> letters = ['c','f','j'], target = 'c'
<strong>输出:</strong> 'f'
<strong>解释：</strong>letters 中字典顺序上大于 'c' 的最小字符是 'f'。</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> letters = ['x','x','y','y'], target = 'z'
<strong>输出:</strong> 'x'
<strong>解释：</strong>letters 中没有一个字符在字典上大于 'z'，所以我们返回 letters[0]。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= letters.length &lt;= 10<sup>4</sup></code></li>
	<li><code>letters[i]</code>&nbsp;是一个小写字母</li>
	<li><code>letters</code> 按<strong>非递减顺序</strong>排序</li>
	<li><code>letters</code> 最少包含两个不同的字母</li>
	<li><code>target</code> 是一个小写字母</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 在非递减的字母数组中找严格大于 $\textit{target}$ 的最小字符，并环形回到开头。 $n\le 10^4$，有序故可二分。
>
> 这是上界查找：第一个大于目标的位置。若该位置等于 $n$，则应取 $\textit{letters}[0]$，对下标取模即可。
>
> 对码值做 $\textit{bisect\_right}$，返回 $\textit{letters}[i\bmod n]$。时间 $O(\log n)$。

由于 $\textit{letters}$ 是按照非递减顺序排序的，所以我们可以使用二分查找来找到大于 $\textit{target}$ 的最小字符。

我们定义二分查找的左边界 $l = 0$，右边界 $r = n$。对于每一次二分查找，我们计算中间位置 $\textit{mid} = (l + r) / 2$，如果 $\textit{letters}[\textit{mid}] > \textit{target}$，则说明我们需要在左半部分继续查找，即 $r = \textit{mid}$；否则我们需要在右半部分继续查找，即 $l = \textit{mid} + 1$。

最后我们返回 $\textit{letters}[l \bmod n]$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是 $\textit{letters}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Among non-decreasing letters, find the smallest one strictly greater than $\textit{target}$, wrapping to the front. The array is sorted, so we binary-search.
>
> That is an upper bound. If it falls at $n$, the answer is $\textit{letters}[0]$—index modulo $n$.
>
> $\textit{bisect\_right}$ on the code points, then $\textit{letters}[i\bmod n]$. $O(\log n)$.

Since $\textit{letters}$ is sorted in non-decreasing order, we can use binary search to find the smallest character that is larger than $\textit{target}$.

We define the left boundary of the binary search as $l = 0$, and the right boundary as $r = n$. For each binary search, we calculate the middle position $\textit{mid} = (l + r) / 2$. If $\textit{letters}[\textit{mid}] > \textit{target}$, it means we need to continue searching in the left half, so we set $r = \textit{mid}$. Otherwise, we need to continue searching in the right half, so we set $l = \textit{mid} + 1$.

Finally, we return $\textit{letters}[l \mod n]$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{letters}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序字母数组与 target"]) --> A["初始化二分边界 l = 0, r = n"]
    A --> B{"l 小于 r?"}
    B -->|"是"| C["取中点 mid 检查 letters[mid] 与 target"]
    C -->|"大于 target"| D["收缩 r = mid"]
    C -->|"≤ target"| E["收缩 l = mid + 1"]
    D --> B
    E --> B
    B -->|"否"| Z(["返回 letters[l % n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[744 Find Smallest Letter Greater Than Target.js](./744%20Find%20Smallest%20Letter%20Greater%20Than%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-smallest-letter-greater-than-target/description/
 */

/**
 * @param {character[]} letters
 * @param {character} target
 * @return {character}
 */
var nextGreatestLetter = function(letters, target) {
  return letters.find(l => l > target) || letters[0];
};
```

### Go

> 源码：[744 Find Smallest Letter Greater Than Target.go](./744%20Find%20Smallest%20Letter%20Greater%20Than%20Target.go)

```go
// @desc see:https://leetcode.com/problems/find-smallest-letter-greater-than-target/description/

func nextGreatestLetter(letters []byte, target byte) byte {
	i := sort.Search(len(letters), func(i int) bool { return letters[i] > target })
	return letters[i%len(letters)]
}
```

### Rust

> 源码：[744 Find Smallest Letter Greater Than Target.rs](./744%20Find%20Smallest%20Letter%20Greater%20Than%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/find-smallest-letter-greater-than-target/description/

impl Solution {
    pub fn next_greatest_letter(letters: Vec<char>, target: char) -> char {
        let mut l = 0;
        let mut r = letters.len();
        while l < r {
            let mid = l + (r - l) / 2;
            if letters[mid] > target {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        letters[l % letters.len()]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #744](https://leetcode.cn/problems/find-smallest-letter-greater-than-target/description/) · [LeetCode #744](https://leetcode.com/problems/find-smallest-letter-greater-than-target/description/)。
