# [461. 汉明距离 (Hamming Distance)](https://leetcode.cn/problems/hamming-distance/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/hamming-distance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/hamming-distance/description/) | 源码：[JavaScript](./461%20Hamming%20Distance.js) · [Go](./461%20Hamming%20Distance.go) · [Rust](./461%20Hamming%20Distance.rs)

## 题目描述

<p>两个整数之间的 <a href="https://baike.baidu.com/item/%E6%B1%89%E6%98%8E%E8%B7%9D%E7%A6%BB">汉明距离</a> 指的是这两个数字对应二进制位不同的位置的数目。</p>

<p>给你两个整数 <code>x</code> 和 <code>y</code>，计算并返回它们之间的汉明距离。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>x = 1, y = 4
<strong>输出：</strong>2
<strong>解释：</strong>
1   (0 0 0 1)
4   (0 1 0 0)
       ↑   ↑
上面的箭头指出了对应二进制位不同的位置。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>x = 3, y = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;=&nbsp;x, y &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与&nbsp;<a href="https://leetcode.cn/problems/minimum-bit-flips-to-convert-number/">2220. 转换数字的最少位翻转次数</a>&nbsp;相同。</p>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 汉明距离是二进制不同位的个数。逐位比较需要循环 $32$ 次。
>
> $x\oplus y$ 的 $1$ 位恰是不同位，对其做 $\textit{bit\_count}$ 即可。
>
> 异或把比较收成一次字运算，再数 $1$ 的硬件指令或循环均可。

我们将 $x$ 和 $y$ 按位异或，得到的结果中的 $1$ 的个数就是汉明距离。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Hamming distance is the number of differing bits. Comparing bit by bit needs a $32$-step loop.
>
> The $1$-bits of $x\oplus y$ are exactly those positions; $\textit{bit\_count}$ returns their number.
>
> XOR folds the comparison into one word operation; popcount is then a hardware instruction or a short loop.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 x 与 y"]) --> A["按位异或得差异位掩码 diff = x ^ y"]
    A --> B["初始化计数器 count = 0"]
    B --> C{"diff ≠ 0?"}
    C -->|"是"| D["消除最低位 1 令 diff &= diff - 1 且 count 加 1"]
    C -->|"否"| Z(["返回汉明距离 count"])
    D --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[461 Hamming Distance.js](./461%20Hamming%20Distance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/hamming-distance/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var hammingDistance = function (x, y) {
  let count = 0;
  for (let diff = x ^ y; diff; diff &= diff - 1) count++;
  return count;
};
```

### Go

> 源码：[461 Hamming Distance.go](./461%20Hamming%20Distance.go)

```go
// @desc see:https://leetcode.com/problems/hamming-distance/description/

func hammingDistance(x int, y int) int {
	return bits.OnesCount(uint(x ^ y))
}
```

### Rust

> 源码：[461 Hamming Distance.rs](./461%20Hamming%20Distance.rs)

```rust
// @desc see:https://leetcode.com/problems/hamming-distance/description/

impl Solution {
    pub fn hamming_distance(x: i32, y: i32) -> i32 {
        (x ^ y).count_ones() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #461](https://leetcode.cn/problems/hamming-distance/description/) · [LeetCode #461](https://leetcode.com/problems/hamming-distance/description/)。
