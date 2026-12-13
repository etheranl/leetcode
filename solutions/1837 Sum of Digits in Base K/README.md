# [1837. K 进制表示下的各位数字总和 (Sum of Digits in Base K)](https://leetcode.cn/problems/sum-of-digits-in-base-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-digits-in-base-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-digits-in-base-k/description/) | 源码：[JavaScript](./1837%20Sum%20of%20Digits%20in%20Base%20K.js) · [Go](./1837%20Sum%20of%20Digits%20in%20Base%20K.go) · [Rust](./1837%20Sum%20of%20Digits%20in%20Base%20K.rs)

## 题目描述

<p>给你一个整数 <code>n</code>（<code>10</code> 进制）和一个基数 <code>k</code> ，请你将 <code>n</code> 从 <code>10</code> 进制表示转换为 <code>k</code> 进制表示，计算并返回转换后各位数字的 <strong>总和</strong> 。</p>

<p>转换后，各位数字应当视作是 <code>10</code> 进制数字，且它们的总和也应当按 <code>10</code> 进制表示返回。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 34, k = 6
<strong>输出：</strong>9
<strong>解释：</strong>34 (10 进制) 在 6 进制下表示为 54 。5 + 4 = 9 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 10, k = 10
<strong>输出：</strong>1
<strong>解释：</strong>n 本身就是 10 进制。 1 + 0 = 1 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 100</code></li>
	<li><code>2 <= k <= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 求 $n$ 在 $k$ 进制下各位数字之和。不必先转成字符串。
>
> 反复取 $n\bmod k$ 并整除 $k$，把余数累加直到 $n=0$，即按位展开。

我们将 $n$ 除 $k$ 取余，直至为 $0$，余数相加即可得到结果。

时间复杂度 $O(\log_{k}n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> We need the sum of digits of $n$ in base $k$. Materializing the digit string is unnecessary.
>
> Repeatedly add $n\bmod k$ and replace $n$ by $n/k$ until $n=0$. That is the base-$k$ expansion.

We divide $n$ by $k$ and take the remainder until it is $0$. The sum of the remainders gives the result.

The time complexity is $O(\log_{k}n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与进制 k, 初始化 ans = 0"]) --> A{"n 大于 0?"}
    A -->|"是"| B["累加当前最低位 ans += n % k"]
    B --> C["整除降位 n = floor(n / k)"]
    C --> A
    A -->|"否"| Z(["返回各位数字总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1837 Sum of Digits in Base K.js](./1837%20Sum%20of%20Digits%20in%20Base%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-digits-in-base-k/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var sumBase = function (n, k) {
    let ans = 0;
    while (n) {
        ans += n % k;
        n = Math.floor(n / k);
    }
    return ans;
};
```

### Go

> 源码：[1837 Sum of Digits in Base K.go](./1837%20Sum%20of%20Digits%20in%20Base%20K.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-digits-in-base-k/description/

func sumBase(n int, k int) (ans int) {
	for n > 0 {
		ans += n % k
		n /= k
	}
	return
}
```

### Rust

> 源码：[1837 Sum of Digits in Base K.rs](./1837%20Sum%20of%20Digits%20in%20Base%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-digits-in-base-k/description/

impl Solution {
    pub fn sum_base(mut n: i32, k: i32) -> i32 {
        let mut ans = 0;
        while n != 0 {
            ans += n % k;
            n /= k;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1837](https://leetcode.cn/problems/sum-of-digits-in-base-k/description/) · [LeetCode #1837](https://leetcode.com/problems/sum-of-digits-in-base-k/description/)。
