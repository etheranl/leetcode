# [2220. 转换数字的最少位翻转次数 (Minimum Bit Flips to Convert Number)](https://leetcode.cn/problems/minimum-bit-flips-to-convert-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-bit-flips-to-convert-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-bit-flips-to-convert-number/description/) | 源码：[JavaScript](./2220%20Minimum%20Bit%20Flips%20to%20Convert%20Number.js) · [Go](./2220%20Minimum%20Bit%20Flips%20to%20Convert%20Number.go) · [Rust](./2220%20Minimum%20Bit%20Flips%20to%20Convert%20Number.rs)

## 题目描述

<p>一次 <strong>位翻转</strong>&nbsp;定义为将数字&nbsp;<code>x</code>&nbsp;二进制中的一个位进行 <strong>翻转</strong>&nbsp;操作，即将&nbsp;<code>0</code>&nbsp;变成&nbsp;<code>1</code>&nbsp;，或者将&nbsp;<code>1</code>&nbsp;变成&nbsp;<code>0</code>&nbsp;。</p>

<ul>
	<li>比方说，<code>x = 7</code>&nbsp;，二进制表示为&nbsp;<code>111</code>&nbsp;，我们可以选择任意一个位（包含没有显示的前导 0 ）并进行翻转。比方说我们可以翻转最右边一位得到&nbsp;<code>110</code>&nbsp;，或者翻转右边起第二位得到&nbsp;<code>101</code>&nbsp;，或者翻转右边起第五位（这一位是前导 0 ）得到&nbsp;<code>10111</code>&nbsp;等等。</li>
</ul>

<p>给你两个整数&nbsp;<code>start</code> 和&nbsp;<code>goal</code>&nbsp;，请你返回将&nbsp;<code>start</code>&nbsp;转变成&nbsp;<code>goal</code>&nbsp;的&nbsp;<strong>最少位翻转</strong>&nbsp;次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>start = 10, goal = 7
<b>输出：</b>3
<b>解释：</b>10 和 7 的二进制表示分别为 1010 和 0111 。我们可以通过 3 步将 10 转变成 7 ：
- 翻转右边起第一位得到：101<strong><em>0</em></strong> -&gt; 101<strong><em>1 。</em></strong>
- 翻转右边起第三位：1<strong><em>0</em></strong>11 -&gt; 1<strong><em>1</em></strong>11 。
- 翻转右边起第四位：<strong><em>1</em></strong>111 -&gt; <strong><em>0</em></strong>111 。
我们无法在 3 步内将 10 转变成 7 。所以我们返回 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>start = 3, goal = 4
<b>输出：</b>3
<b>解释：</b>3 和 4 的二进制表示分别为 011 和 100 。我们可以通过 3 步将 3 转变成 4 ：
- 翻转右边起第一位：01<strong><em>1</em></strong> -&gt; 01<em><strong>0 </strong></em>。
- 翻转右边起第二位：0<strong><em>1</em></strong>0 -&gt; 0<strong><em>0</em></strong>0 。
- 翻转右边起第三位：<strong><em>0</em></strong>00 -&gt; <strong><em>1</em></strong>00 。
我们无法在 3 步内将 3 变成 4 。所以我们返回 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= start, goal &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与&nbsp;<a href="https://leetcode.cn/problems/hamming-distance/">461. 汉明距离</a>&nbsp;相同。</p>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 一次翻转改变 $\textit{start}$ 的某一比特，要使它变成 $\textit{goal}$。两个整数至多约 $30$ 位，枚举翻转集合可以，但每位独立：只有 $\textit{start}$ 与 $\textit{goal}$ 不同的位才需要翻。
>
> 异或 $\textit{start} \oplus \textit{goal}$ 恰在这些位上为 $1$，统计二进制中 $1$ 的个数即为最少翻转次数。

根据题目描述，我们只需要计算 $\textit{start} \oplus \textit{goal}$ 的二进制表示中有多少个 1 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是题目中整数的大小。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> Each flip changes one bit of $\textit{start}$ so that it becomes $\textit{goal}$. The integers have only about $30$ bits, but the bits are independent: only positions where $\textit{start}$ and $\textit{goal}$ differ need to flip.
>
> $\textit{start} \oplus \textit{goal}$ has a $1$ exactly on those bits; the pop-count is the minimum number of flips.

According to the problem description, we only need to count the number of 1s in the binary representation of $\textit{start} \oplus \textit{goal}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the size of the integers in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 start 与 goal"]) --> A["计算按位异或 diff = start ^ goal"]
    A --> B["初始化翻转计数 ans = 0"]
    B --> C{"diff ≠ 0?"}
    C -->|"是"| D["通过位运算统计并消除最低位 1，ans 加 1"]
    D --> C
    C -->|"否"| Z(["返回最少翻转次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2220 Minimum Bit Flips to Convert Number.js](./2220%20Minimum%20Bit%20Flips%20to%20Convert%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-bit-flips-to-convert-number/description/
 */

/**
 * @param {number} start
 * @param {number} goal
 * @return {number}
 */
var minBitFlips = function (start, goal) {
    return bitCount(start ^ goal);
};

function bitCount(i) {
    i = i - ((i >>> 1) & 0x55555555);
    i = (i & 0x33333333) + ((i >>> 2) & 0x33333333);
    i = (i + (i >>> 4)) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[2220 Minimum Bit Flips to Convert Number.go](./2220%20Minimum%20Bit%20Flips%20to%20Convert%20Number.go)

```go
// @desc see:https://leetcode.com/problems/minimum-bit-flips-to-convert-number/description/

func minBitFlips(start int, goal int) int {
	return bits.OnesCount(uint(start ^ goal))
}
```

### Rust

> 源码：[2220 Minimum Bit Flips to Convert Number.rs](./2220%20Minimum%20Bit%20Flips%20to%20Convert%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-bit-flips-to-convert-number/description/

impl Solution {
    pub fn min_bit_flips(start: i32, goal: i32) -> i32 {
        (start ^ goal).count_ones() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2220](https://leetcode.cn/problems/minimum-bit-flips-to-convert-number/description/) · [LeetCode #2220](https://leetcode.com/problems/minimum-bit-flips-to-convert-number/description/)。
