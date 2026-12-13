# [1663. 具有给定数值的最小字符串 (Smallest String With A Given Numeric Value)](https://leetcode.cn/problems/smallest-string-with-a-given-numeric-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-string-with-a-given-numeric-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/description/) | 源码：[JavaScript](./1663%20Smallest%20String%20With%20A%20Given%20Numeric%20Value.js) · [Go](./1663%20Smallest%20String%20With%20A%20Given%20Numeric%20Value.go) · [Rust](./1663%20Smallest%20String%20With%20A%20Given%20Numeric%20Value.rs)

## 题目描述

<p><strong>小写字符 </strong>的 <strong>数值</strong> 是它在字母表中的位置（从 <code>1</code> 开始），因此 <code>a</code> 的数值为 <code>1</code> ，<code>b</code> 的数值为 <code>2</code> ，<code>c</code> 的数值为 <code>3</code> ，以此类推。</p>

<p>字符串由若干小写字符组成，<strong>字符串的数值</strong> 为各字符的数值之和。例如，字符串 <code>"abe"</code> 的数值等于 <code>1 + 2 + 5 = 8</code> 。</p>

<p>给你两个整数 <code>n</code> 和 <code>k</code> 。返回 <strong>长度</strong> 等于 <code>n</code> 且 <strong>数值</strong> 等于 <code>k</code> 的 <strong>字典序最小</strong> 的字符串。</p>

<p>注意，如果字符串 <code>x</code> 在字典排序中位于 <code>y</code> 之前，就认为 <code>x</code> 字典序比 <code>y</code> 小，有以下两种情况：</p>

<ul>
	<li><code>x</code> 是 <code>y</code> 的一个前缀；</li>
	<li>如果 <code>i</code> 是 <code>x[i] != y[i]</code> 的第一个位置，且 <code>x[i]</code> 在字母表中的位置比 <code>y[i]</code> 靠前。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 27
<strong>输出：</strong>"aay"
<strong>解释：</strong>字符串的数值为 1 + 1 + 25 = 27，它是数值满足要求且长度等于 3 字典序最小的字符串。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 5, k = 73
<strong>输出：</strong>"aaszz"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 10<sup>5</sup></code></li>
	<li><code>n <= k <= 26 * n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 长度为 $n$、数值和为 $k$ 的字典序最小串，应尽量让左边是 `a`、把大字母堆到右侧。 $n$ 达 $10^5$，从右往左贪心填 `z`。
>
> 先全部放 `a`，剩余 $d=k-n$；从末尾只要 $d>25$ 就改成 `z` 并减 $25$，最后把余数加到当前位。

我们先将字符串的每个字符都初始化为 `'a'`，此时剩余的数值为 $d=k-n$。

接着从后往前遍历字符串，每次贪心地将当前位置的字符替换为能够使得剩余的数字最小的字符 `'z'`，直到剩余的数字不超过 $25$。最后将剩余的数字加到我们遍历到的位置上即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Among length-$n$ strings with numeric sum $k$, the lexicographically smallest puts `a`s on the left and large letters on the right. $n$ can be $10^5$, so fill `z` from the tail.
>
> Start with all `a`s and leftover $d=k-n$. While $d>25$, write `z` and subtract $25$; add the remainder to the current position.

First, we initialize each character of the string to `'a'`, leaving a remaining value of $d=k-n$.

Then, we traverse the string from back to front. In each iteration, we greedily replace the current character with the character `'z'` that can minimize the remaining number, until the remaining number does not exceed $25$. Finally, we add the remaining number to the position we have traversed.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与目标数值 k"]) --> A["构造长 n 全 a 字符数组, 余量 d = k - n"]
    A --> B["指针 i 从末尾 n - 1 向左扫描"]
    B --> C{"d 大于 0?"}
    C -->|"是"| D["取增量 add = min(25, d) 加到第 i 位字符"]
    D --> E["更新 d -= add 并 i 减 1"]
    E --> B
    C -->|"否"| Z(["拼接字符数组返回最小字典序串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1663 Smallest String With A Given Numeric Value.js](./1663%20Smallest%20String%20With%20A%20Given%20Numeric%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getSmallestString = function(n, k) {
  const result = new Array(n).fill('a');
  let remainingValue = k - n;

  for (let i = n - 1; i >= 0 && remainingValue > 0; i--) {
    const addValue = Math.min(25, remainingValue);
    result[i] = String.fromCharCode(97 + addValue);
    remainingValue -= addValue;
  }

  return result.join('');
};
```

### Go

> 源码：[1663 Smallest String With A Given Numeric Value.go](./1663%20Smallest%20String%20With%20A%20Given%20Numeric%20Value.go)

```go
// @desc see:https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/description/

func getSmallestString(n int, k int) string {
	ans := make([]byte, n)
	for i := range ans {
		ans[i] = 'a'
	}
	i, d := n-1, k-n
	for ; d > 25; i, d = i-1, d-25 {
		ans[i] = 'z'
	}
	ans[i] += byte(d)
	return string(ans)
}
```

### Rust

> 源码：[1663 Smallest String With A Given Numeric Value.rs](./1663%20Smallest%20String%20With%20A%20Given%20Numeric%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/description/

use std::iter;

impl Solution {
    pub fn get_smallest_string(n: i32, k: i32) -> String {
        let n = n.cast_unsigned();
        let k = k.cast_unsigned();
        let a_count = (26 * n - k) / 25;
        let mut result = Vec::with_capacity(n as _);

        result.extend(iter::repeat_n(b'a', a_count as _));

        if a_count < n {
            let z_count = n - a_count - 1;
            let x = k - a_count - 26 * z_count;

            result.push(b'a' - 1 + (x as u8));
            result.extend(iter::repeat_n(b'z', z_count as _));
        }

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1663](https://leetcode.cn/problems/smallest-string-with-a-given-numeric-value/description/) · [LeetCode #1663](https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/description/)。
