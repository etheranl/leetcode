# [3827. 统计单比特整数 (Count Monobit Integers)](https://leetcode.cn/problems/count-monobit-integers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-monobit-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-monobit-integers/description/) | 源码：[JavaScript](./3827%20Count%20Monobit%20Integers.js) · [Go](./3827%20Count%20Monobit%20Integers.go) · [Rust](./3827%20Count%20Monobit%20Integers.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>。</p>

<p>如果一个整数的二进制表示中所有位都相同，则称其为<strong>&nbsp;单比特数</strong>（<strong>Monobit</strong>）。</p>

<p>返回范围<code>[0, n]</code>（包括两端）内<strong>&nbsp;单比特数&nbsp;</strong>的个数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>范围<code>[0, 1]</code>内的整数对应的二进制表示为<code>"0"</code>和<code>"1"</code>。</li>
	<li>每个表示都由相同的位组成，因此答案是2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>范围<code>[0, 4]</code>内的整数对应的二进制表示为<code>"0"</code>、<code>"1"</code>、<code>"10"</code>、<code>"11"</code>和<code>"100"</code>。</li>
	<li>只有<code>0</code>、<code>1</code>和<code>3</code>满足单比特条件。因此答案是3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 单比特数的二进制位全部相同，即 $0$ 或形如 $2^{t}-1$ 的数。 $n \le 1000$，枚举 $[0,n]$ 并检查亦可，但本质只需生成这类数。
>
> 从 $1$ 起每次在更高位加一个 $1$，得到 $1,3,7,\ldots$，直到超过 $n$。
>
> 再计入 $0$，即得 $[0,n]$ 内的个数。
>
> 循环次数为 $O(\log n)$。

根据题目描述，单比特整数，要么是 $0$，要么其二进制表示中所有位都是 $1$。

因此，我们首先将 $0$ 计入答案中，然后从 $1$ 开始，依次生成二进制表示中所有位都是 $1$ 的整数，直到该整数大于 $n$ 为止。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A monobit integer has all bits equal: $0$ or a number of the form $2^{t}-1$. $n \le 1000$ allows scanning $[0,n]$, but it is enough to generate these values.
>
> Start from $1$ and repeatedly add the next higher $1$-bit, producing $1,3,7,\ldots$ until the value exceeds $n$.
>
> Counting $0$ as well gives the size of the range.
>
> The loop runs $O(\log n)$ times.

According to the problem description, a Monobit integer is either $0$, or its binary representation consists of all $1$s.

Therefore, we first include $0$ in the answer, then starting from $1$, we sequentially generate integers whose binary representations consist of all $1$s, until the integer exceeds $n$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上限整数 n"]) --> A["计入 0：初始化答案 ans = 1，全 1 数 x = 1"]
    A --> B{"当前全 1 数 x ≤ n?"}
    B -->|"是"| C["答案 ans 加一，并生成下一个全 1 数 x = 2x + 1"]
    C --> B
    B -->|"否"| Z(["返回单比特整数个数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3827 Count Monobit Integers.js](./3827%20Count%20Monobit%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-monobit-integers/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countMonobit(n) {
    let ans = 1;
    for(let i = 1, x = 1; x <= n; ++i){
        ++ans;
        x += 1 << i;
    }
    return ans;
}
```

### Go

> 源码：[3827 Count Monobit Integers.go](./3827%20Count%20Monobit%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/count-monobit-integers/description/

func countMonobit(n int) (ans int) {
	ans = 1
	for i, x := 1, 1; x <= n; i++ {
		ans++
		x += (1 << i)
	}
	return
}
```

### Rust

> 源码：[3827 Count Monobit Integers.rs](./3827%20Count%20Monobit%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-monobit-integers/description/

impl Solution {
    pub fn count_monobit(n: i32) -> i32 {
        32 - (n.cast_unsigned() + 1).leading_zeros().cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3827](https://leetcode.cn/problems/count-monobit-integers/description/) · [LeetCode #3827](https://leetcode.com/problems/count-monobit-integers/description/)。
