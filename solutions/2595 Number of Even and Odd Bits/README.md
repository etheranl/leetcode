# [2595. 奇偶位数 (Number of Even and Odd Bits)](https://leetcode.cn/problems/number-of-even-and-odd-bits/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-even-and-odd-bits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-even-and-odd-bits/description/) | 源码：[JavaScript](./2595%20Number%20of%20Even%20and%20Odd%20Bits.js) · [Go](./2595%20Number%20of%20Even%20and%20Odd%20Bits.go) · [Rust](./2595%20Number%20of%20Even%20and%20Odd%20Bits.rs)

## 题目描述

<p>给你一个 <strong>正</strong> 整数 <code>n</code> 。</p>

<p>用 <code>even</code> 表示在 <code>n</code> 的二进制形式（下标从 <strong>0</strong> 开始）中值为 <code>1</code> 的偶数下标的个数。</p>

<p>用 <code>odd</code> 表示在 <code>n</code> 的二进制形式（下标从 <strong>0</strong> 开始）中值为 <code>1</code> 的奇数下标的个数。</p>

<p>请注意，在数字的二进制表示中，位下标的顺序&nbsp;<strong>从右到左</strong>。</p>

<p>返回整数数组<em> </em><code>answer</code><em> </em>，其中<em> </em><code>answer = [even, odd]</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 50</span></p>

<p><span class="example-io"><b>输出：</b>[1,2]</span></p>

<p><strong>解释：</strong></p>

<p>50 的二进制表示是&nbsp;<code>110010</code>。</p>

<p>在下标 1，4，5 对应的值为&nbsp;1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 2</span></p>

<p><span class="example-io"><b>输出：</b>[0,1]</span></p>

<p><strong>解释：</strong></p>

<p>2 的二进制表示是&nbsp;<code>10</code>。</p>

<p>只有下标 1 对应的值为&nbsp;1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n$ 的范围不超过 $10^3$，从低位到高位逐位检查即可。下标奇偶用 $i\oplus 1$ 翻转，该位为 $1$ 则对应计数加一。

我们根据题意，枚举 $n$ 的二进制表示中从低位到高位的每一位，如果该位为 $1$，则根据该位的下标是奇数还是偶数，将对应的计数器加 $1$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为给定的整数。

## Solution Explanation (English)

### Solution 1: Enumerate

> **Thinking**
>
> $n$ is at most $10^3$, so walking bits from low to high is enough. Flip the index with $i\oplus 1$ and increment the matching counter when the bit is set.

According to the problem description, enumerate the binary representation of $n$ from the low bit to the high bit. If the bit is $1$, add $1$ to the corresponding counter according to whether the index of the bit is odd or even.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化 ans=[0,0] 与奇偶标志 i=0"]
    A --> B{"n 大于 0?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C["统计最低位 ans[i] += n & 1"]
    C --> D["n 右移一位并翻转 i ^= 1"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2595 Number of Even and Odd Bits.js](./2595%20Number%20of%20Even%20and%20Odd%20Bits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-even-and-odd-bits/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
function evenOddBit(n) {
    const ans = Array(2).fill(0);
    for(let i = 0; n > 0; n >>= 1, i ^= 1){
        ans[i] += n & 1;
    }
    return ans;
}
```

### Go

> 源码：[2595 Number of Even and Odd Bits.go](./2595%20Number%20of%20Even%20and%20Odd%20Bits.go)

```go
// @desc see:https://leetcode.com/problems/number-of-even-and-odd-bits/description/

func evenOddBit(n int) []int {
	ans := make([]int, 2)
	for i := 0; n != 0; n, i = n>>1, i^1 {
		ans[i] += n & 1
	}
	return ans
}
```

### Rust

> 源码：[2595 Number of Even and Odd Bits.rs](./2595%20Number%20of%20Even%20and%20Odd%20Bits.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-even-and-odd-bits/description/

impl Solution {
    pub fn even_odd_bit(mut n: i32) -> Vec<i32> {
        let mut ans = vec![0; 2];

        let mut i = 0;
        while n != 0 {
            ans[i] += n & 1;

            n >>= 1;
            i ^= 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2595](https://leetcode.cn/problems/number-of-even-and-odd-bits/description/) · [LeetCode #2595](https://leetcode.com/problems/number-of-even-and-odd-bits/description/)。
