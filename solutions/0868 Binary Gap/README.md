# [868. 二进制间距 (Binary Gap)](https://leetcode.cn/problems/binary-gap/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-gap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-gap/description/) | 源码：[JavaScript](./868%20Binary%20Gap.js) · [Go](./868%20Binary%20Gap.go) · [Rust](./868%20Binary%20Gap.rs)

## 题目描述

<p>给定一个正整数 <code>n</code>，找到并返回 <code>n</code> 的二进制表示中两个 <strong>相邻</strong> 1 之间的<strong> 最长距离 </strong>。如果不存在两个相邻的 1，返回 <code>0</code> 。</p>

<p>如果只有 <code>0</code> 将两个 <code>1</code> 分隔开（可能不存在 <code>0</code> ），则认为这两个 1 彼此 <strong>相邻</strong> 。两个 <code>1</code> 之间的距离是它们的二进制表示中位置的绝对差。例如，<code>"1001"</code> 中的两个 <code>1</code> 的距离为 3 。</p>

<p>&nbsp;</p>

<ul>
</ul>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 22
<strong>输出：</strong>2
<strong>解释：</strong>22 的二进制是 "10110" 。
在 22 的二进制表示中，有三个 1，组成两对相邻的 1 。
第一对相邻的 1 中，两个 1 之间的距离为 2 。
第二对相邻的 1 中，两个 1 之间的距离为 1 。
答案取两个距离之中最大的，也就是 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 8
<strong>输出：</strong>0
<strong>解释：</strong>8 的二进制是 "1000" 。
在 8 的二进制表示中没有相邻的两个 1，所以返回 0 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 5
<strong>输出：</strong>2
<strong>解释：</strong>5 的二进制是 "101" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 求二进制中两个相邻 $1$ 的最大距离。 $n\le 10^9$，移位扫描全部比特即可，不必转成字符串。
>
> 记下上一个 $1$ 的位次，再遇到 $1$ 时用间距更新答案。没有两个 $1$ 则间距保持为 $0$。

我们用两个指针 $\textit{pre}$ 和 $\textit{cur}$ 分别表示上一个和当前的 $1$ 的位置，初始时 $\textit{pre} = 100$, $\textit{cur} = 0$，然后遍历 $n$ 的二进制表示，当遇到 $1$ 时，计算当前位置和上一个 $1$ 的位置之间的距离，并更新答案。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是题目给定的整数。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> We want the largest distance between adjacent ones in the binary form. $n\le 10^9$, so a bit scan is enough; no string conversion.
>
> Remember the previous $1$’s index and update the gap when the next $1$ appears. If there are fewer than two ones, the answer stays $0$.

We use two pointers $\textit{pre}$ and $\textit{cur}$ to represent the positions of the previous and current $1$ bits, respectively. Initially, $\textit{pre} = 100$ and $\textit{cur} = 0$. Then, we traverse the binary representation of $n$. When we encounter a $1$, we calculate the distance between the current position and the previous $1$ position and update the answer.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n，设 pre = 100, cur = 0, ans = 0"]) --> A{"n 大于 0?"}
    A -->|"否"| Z(["返回最大相邻间距 ans"])
    A -->|"是"| B{"最低位 (n & 1) == 1?"}
    B -->|"是"| C["更新 ans = max(ans, cur - pre)，令 pre = cur"]
    B -->|"否"| D["右移 n 一位并 cur++"]
    C --> D
    D --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[868 Binary Gap.js](./868%20Binary%20Gap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-gap/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var binaryGap = function (n) {
    let ans = 0;
    for (let pre = 100, cur = 0; n; n >>= 1) {
        if (n & 1) {
            ans = Math.max(ans, cur - pre);
            pre = cur;
        }
        ++cur;
    }
    return ans;
};
```

### Go

> 源码：[868 Binary Gap.go](./868%20Binary%20Gap.go)

```go
// @desc see:https://leetcode.com/problems/binary-gap/description/

func binaryGap(n int) (ans int) {
	for pre, cur := 100, 0; n != 0; n >>= 1 {
		if n&1 == 1 {
			ans = max(ans, cur-pre)
			pre = cur
		}
		cur++
	}
	return
}
```

### Rust

> 源码：[868 Binary Gap.rs](./868%20Binary%20Gap.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-gap/description/

impl Solution {
    pub fn binary_gap(mut n: i32) -> i32 {
        let mut ans = 0;
        let mut pre = 100;
        let mut cur = 0;
        while n != 0 {
            if n % 2 == 1 {
                ans = ans.max(cur - pre);
                pre = cur;
            }
            cur += 1;
            n >>= 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #868](https://leetcode.cn/problems/binary-gap/description/) · [LeetCode #868](https://leetcode.com/problems/binary-gap/description/)。
