# [191. 位1的个数 (Number of 1 Bits)](https://leetcode.cn/problems/number-of-1-bits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`分治`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-1-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-1-bits/description/) | 源码：[JavaScript](./191%20Number%20of%201%20Bits.js) · [Go](./191%20Number%20of%201%20Bits.go) · [Rust](./191%20Number%20of%201%20Bits.rs)

## 题目描述

<p>给定一个正整数 <code>n</code>，编写一个函数，获取一个正整数的二进制形式并返回其二进制表达式中 <span data-keyword="set-bit">设置位</span> 的个数（也被称为<a href="https://baike.baidu.com/item/%E6%B1%89%E6%98%8E%E9%87%8D%E9%87%8F" target="_blank">汉明重量</a>）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 11
<strong>输出：</strong>3
<strong>解释：</strong>输入的二进制串 <code><strong>1011</strong>&nbsp;中，共有 3 个设置位。</code>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 128
<strong>输出：</strong>1
<strong>解释：</strong>输入的二进制串 <strong>10000000</strong>&nbsp;中，共有 1 个设置位。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2147483645
<strong>输出：</strong>30
<strong>解释：</strong>输入的二进制串 <strong>1111111111111111111111111111101</strong> 中，共有 30 个设置位。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

<ul>
</ul>

<p>&nbsp;</p>

<p><strong>进阶</strong>：</p>

<ul>
	<li>如果多次调用这个函数，你将如何优化你的算法？</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 统计二进制中 $1$ 的个数。逐位检查要看满 $32$ 位。 $n\mathbin{\&}(n-1)$ 会清掉最低的 $1$，循环次数等于 $1$ 的个数，比固定 $32$ 次更省。

利用 `n & (n - 1)` 消除 `n` 中最后一位 1 这一特点，优化过程：

```txt
HAMMING-WEIGHT(n)
    r = 0
    while n != 0
        n &= n - 1
        r += 1
    r
```

以 5 为例，演示推演过程：

```txt
[0, 1, 0, 1] // 5
[0, 1, 0, 0] // 5 - 1 = 4
[0, 1, 0, 0] // 5 & 4 = 4

[0, 1, 0, 0] // 4
[0, 0, 1, 1] // 4 - 1 = 3
[0, 0, 0, 0] // 4 & 3 = 0
```

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count set bits. Checking every bit always looks at $32$ positions. $n\mathbin{\&}(n-1)$ clears the lowest $1$, so the loop runs once per set bit.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无符号整数 n"]) --> A["初始化计数器 count = 0"]
    A --> B{"n 是否不等于 0?"}
    B -->|"否"| Z(["返回 1 的个数 count"])
    B -->|"是"| C["执行 n &= n - 1 消去最低位 1"]
    C --> D["计数器 count 加 1"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[191 Number of 1 Bits.js](./191%20Number%20of%201%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-1-bits/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var hammingWeight = function (n) {
  let count = 0;
  while (n) {
    n &= n - 1;
    count++;
  }
  return count;
};
```

### Go

> 源码：[191 Number of 1 Bits.go](./191%20Number%20of%201%20Bits.go)

```go
// @desc see:https://leetcode.com/problems/number-of-1-bits/description/

func hammingWeight(num uint32) int {
	ans := 0
	for num != 0 {
		num &= num - 1
		ans++
	}
	return ans
}
```

### Rust

> 源码：[191 Number of 1 Bits.rs](./191%20Number%20of%201%20Bits.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-1-bits/description/

impl Solution {
    pub fn hammingWeight(n: u32) -> i32 {
        n.count_ones() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #191](https://leetcode.cn/problems/number-of-1-bits/description/) · [LeetCode #191](https://leetcode.com/problems/number-of-1-bits/description/)。
