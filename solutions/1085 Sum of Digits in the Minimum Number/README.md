# [1085. 最小元素各数位之和 (Sum of Digits in the Minimum Number) 🔒](https://leetcode.cn/problems/sum-of-digits-in-the-minimum-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-digits-in-the-minimum-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-digits-in-the-minimum-number/description/) | 源码：[JavaScript](./1085%20Sum%20of%20Digits%20in%20the%20Minimum%20Number.js) · [Go](./1085%20Sum%20of%20Digits%20in%20the%20Minimum%20Number.go) · [Rust](./1085%20Sum%20of%20Digits%20in%20the%20Minimum%20Number.rs)

## 题目描述

<p>给你一个正整数的数组 <code>A</code>。</p>

<p>然后计算 <code>S</code>，使其等于数组 <code>A</code> 当中最小的那个元素各个数位上数字之和。</p>

<p>最后，假如 <code>S</code> 所得计算结果是 <strong>奇数 </strong>，返回 0 ；否则请返回 1。</p>

<p> </p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>[34,23,1,24,75,33,54,8]
<strong>输出：</strong>0
<strong>解释：</strong>
最小元素为 1 ，该元素各个数位上的数字之和 S = 1 ，是奇数所以答案为 0 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>[99,77,33,66,55]
<strong>输出：</strong>1
<strong>解释：</strong>
最小元素为 33 ，该元素各个数位上的数字之和 S = 3 + 3 = 6 ，是偶数所以答案为 1 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= A.length <= 100</code></li>
	<li><code>1 <= A[i] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 只需最小值的数位和的奇偶：和为偶数返回 $1$，奇数返回 $0$。先线性找最小，再按位取模累加。
>
> 数位和 $s$ 的最低位即奇偶， $s\&1$ 为 $1$ 时返回 $0$，因此答案为 $s\&1\oplus 1$。
>
> 不必把数字转成字符串。

我们先找到数组中的最小值，记为 $x$。然后计算 $x$ 的各个数位上的数字之和，记为 $s$。最后判断 $s$ 是否为奇数，若是则返回 $0$，否则返回 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Only the parity of the digit sum of the minimum matters: even yields $1$, odd yields $0$. Find the minimum, then peel digits.
>
> The low bit of $s$ is the parity; we return $s\&1\oplus 1$.
>
> No string conversion is required.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历数组求得最小值 x"]
    A --> B["循环取 x % 10 累加各数位之和 s"]
    B --> C{"数位和 s 为偶数?"}
    C -->|"是"| D(["返回 1"])
    C -->|"否"| E(["返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1085 Sum of Digits in the Minimum Number.js](./1085%20Sum%20of%20Digits%20in%20the%20Minimum%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-digits-in-the-minimum-number/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfDigits = function(nums) {
  const digitSum = Math.min(...nums)
    .toString()
    .split('')
    .reduce((sum, digit) => sum + parseInt(digit), 0);

  return digitSum % 2 === 0 ? 1 : 0;
};
```

### Go

> 源码：[1085 Sum of Digits in the Minimum Number.go](./1085%20Sum%20of%20Digits%20in%20the%20Minimum%20Number.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-digits-in-the-minimum-number/description/

func sumOfDigits(nums []int) int {
	s := 0
	for x := slices.Min(nums); x > 0; x /= 10 {
		s += x % 10
	}
	return s&1 ^ 1
}
```

### Rust

> 源码：[1085 Sum of Digits in the Minimum Number.rs](./1085%20Sum%20of%20Digits%20in%20the%20Minimum%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-digits-in-the-minimum-number/description/

use std::i32;

impl Solution {
    pub fn sum_of_digits(a: Vec<i32>) -> i32 {
        let mut min = i32::MAX;
        for x in a {
            min = i32::min(x, min);
        }
        let mut sum = 0;
        while min > 0 {
            sum += min % 10;
            min /= 10;
        }
        if sum % 2 == 0 {
            1
        } else {
            0
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1085](https://leetcode.cn/problems/sum-of-digits-in-the-minimum-number/description/) · [LeetCode #1085](https://leetcode.com/problems/sum-of-digits-in-the-minimum-number/description/)。
