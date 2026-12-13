# [2549. 统计桌面上的不同数字 (Count Distinct Numbers on Board)](https://leetcode.cn/problems/count-distinct-numbers-on-board/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-distinct-numbers-on-board/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-distinct-numbers-on-board/description/) | 源码：[JavaScript](./2549%20Count%20Distinct%20Numbers%20on%20Board.js) · [Go](./2549%20Count%20Distinct%20Numbers%20on%20Board.go) · [Rust](./2549%20Count%20Distinct%20Numbers%20on%20Board.rs)

## 题目描述

<p>给你一个正整数 <code>n</code> ，开始时，它放在桌面上。在 <code>10<sup>9</sup></code> 天内，每天都要执行下述步骤：</p>

<ul>
	<li>对于出现在桌面上的每个数字 <code>x</code> ，找出符合 <code>1 &lt;= i &lt;= n</code> 且满足 <code>x % i == 1</code> 的所有数字 <code>i</code> 。</li>
	<li>然后，将这些数字放在桌面上。</li>
</ul>

<p>返回在 <code>10<sup>9</sup></code> 天之后，出现在桌面上的 <strong>不同</strong> 整数的数目。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>一旦数字放在桌面上，则会一直保留直到结束。</li>
	<li><code>%</code> 表示取余运算。例如，<code>14 % 3</code> 等于 <code>2</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 5
<strong>输出：</strong>4
<strong>解释：</strong>最开始，5 在桌面上。 
第二天，2 和 4 也出现在桌面上，因为 5 % 2 == 1 且 5 % 4 == 1 。 
再过一天 3 也出现在桌面上，因为 4 % 3 == 1 。 
在十亿天结束时，桌面上的不同数字有 2 、3 、4 、5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3 
<strong>输出：</strong>2
<strong>解释：</strong> 
因为 3 % 2 == 1 ，2 也出现在桌面上。 
在十亿天结束时，桌面上的不同数字只有两个：2 和 3 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 每天若 $x$ 在黑板上且 $0<y<x$、 $x\bmod y=1$，则可写入 $y$。从 $n$ 出发， $n\bmod(n-1)=1$（ $n>1$），故 $n-1$ 必然出现，进而 $n-2,\ldots,2$ 都会出现， $1$ 永远写不上去。
>
> 不同数字个数因此为 $n-1$，并在 $n=1$ 时为 $1$。无需模拟过程。

由于每一次对桌面上的数字 $n$ 进行操作，会使得数字 $n-1$ 也出现在桌面上，因此最终桌面上的数字为 $[2,...n]$，共 $n-1$ 个数字。

注意到 $n$ 可能为 $1$，因此需要特判。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Lateral Thinking

> **Thinking**
>
> If $x$ is on the board and $0<y<x$ with $x\bmod y=1$, we may write $y$. For $n>1$, $n\bmod(n-1)=1$, so $n-1$ appears, then $n-2,\ldots,2$; $1$ never does.
>
> The distinct count is therefore $n-1$, or $1$ when $n=1$. The process need not be simulated.

Since every operation on the number $n$ on the desktop will also cause the number $n-1$ to appear on the desktop, the final numbers on the desktop are $[2,...n]$, that is, $n-1$ numbers.

Note that $n$ could be $1$, so it needs to be specially judged.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始正整数 n"]) --> A["分析条件 n mod (n-1) == 1 的递推效应"]
    A --> B{"n 是否等于 1?"}
    B -->|"是"| Z1(["桌面上仅保留数字 1，返回 1"])
    B -->|"否"| C["[2, n] 间所有整数最终均会写入桌面"]
    C --> Z2(["返回不同数字个数 max(1, n - 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2549 Count Distinct Numbers on Board.js](./2549%20Count%20Distinct%20Numbers%20on%20Board.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-distinct-numbers-on-board/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function distinctIntegers(n) {
    return Math.max(1, n - 1);
}
```

### Go

> 源码：[2549 Count Distinct Numbers on Board.go](./2549%20Count%20Distinct%20Numbers%20on%20Board.go)

```go
// @desc see:https://leetcode.com/problems/count-distinct-numbers-on-board/description/

func distinctIntegers(n int) int {
	return max(1, n-1)
}
```

### Rust

> 源码：[2549 Count Distinct Numbers on Board.rs](./2549%20Count%20Distinct%20Numbers%20on%20Board.rs)

```rust
// @desc see:https://leetcode.com/problems/count-distinct-numbers-on-board/description/

impl Solution {
    pub fn distinct_integers(n: i32) -> i32 {
        (1).max(n - 1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2549](https://leetcode.cn/problems/count-distinct-numbers-on-board/description/) · [LeetCode #2549](https://leetcode.com/problems/count-distinct-numbers-on-board/description/)。
