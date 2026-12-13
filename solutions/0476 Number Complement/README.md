# [476. 数字的补数 (Number Complement)](https://leetcode.cn/problems/number-complement/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/number-complement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-complement/description/) | 源码：[JavaScript](./476%20Number%20Complement.js) · [Go](./476%20Number%20Complement.go) · [Rust](./476%20Number%20Complement.rs)

## 题目描述

<p>对整数的二进制表示取反（<code>0</code> 变 <code>1</code> ，<code>1</code> 变 <code>0</code>）后，再转换为十进制表示，可以得到这个整数的补数。</p>

<ul>
	<li>例如，整数 <code>5</code> 的二进制表示是 <code>"101"</code> ，取反后得到 <code>"010"</code> ，再转回十进制表示得到补数 <code>2</code> 。</li>
</ul>

<p>给你一个整数 <code>num</code> ，输出它的补数。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = 5
<strong>输出：</strong>2
<strong>解释：</strong>5 的二进制表示为 101（没有前导零位），其补数为 010。所以你需要输出 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = 1
<strong>输出：</strong>0
<strong>解释：</strong>1 的二进制表示为 1（没有前导零位），其补数为 0。所以你需要输出 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt; 2<sup>31</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与 1009 <a href="https://leetcode.cn/problems/complement-of-base-10-integer/">https://leetcode.cn/problems/complement-of-base-10-integer/</a> 相同</p>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 补数是在不含前导零的二进制长度内按位取反。直接取反会连高位的 $0$ 一起翻成 $1$。
>
> 用 $2^{\textit{bit\_length}}-1$ 做掩码，与原数异或，只翻转有效位。
>
> 掩码长度恰好等于最高位 $1$ 的位置，前导零不会进入结果。

根据题目描述，我们可以通过异或运算来实现取反的操作，步骤如下：

我们首先找到 $\textit{num}$ 的二进制表示中最高位的 $1$，位置记为 $k$。

然后，构造一个二进制数，第 $k$ 位为 $0$，其余低位为 $1$，即 $2^k - 1$；

最后，将 $\textit{num}$ 与上述构造的二进制数进行异或运算，即可得到答案。

时间复杂度 $O(\log \textit{num})$，空间复杂度 $O(1)$。其中 $\textit{num}$ 为输入的整数。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> The complement flips bits inside the binary representation without leading zeros. A raw bitwise not would turn those high zeros into ones.
>
> XOR with the mask $2^{\textit{bit\_length}}-1$ flips only the significant bits.
>
> The mask is exactly as wide as the highest $1$, so leading zeros never appear.

According to the problem description, we can use XOR operation to implement the flipping operation, the steps are as follows:

First, we find the highest bit of $1$ in the binary representation of $\textit{num}$, and the position is denoted as $k$.

Then, we construct a binary number, where the $k$-th bit is $0$ and the rest of the lower bits are $1$, which is $2^k - 1$;

Finally, we perform XOR operation on $\textit{num}$ and the constructed binary number to get the answer.

The time complexity is $O(\log \textit{num})$, and the space complexity is $O(1)$, where $\textit{num}$ is the input integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A["初始化掩码幂次 mask = 1"]
    A --> B{"mask ≤ num?"}
    B -->|"是"| C["令 mask 乘 2 向高位扩展"]
    B -->|"否"| D["mask - 1 即为全 1 有效位掩码"]
    C --> B
    D --> E["计算补数 mask - 1 - num"]
    E --> Z(["返回补数结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[476 Number Complement.js](./476%20Number%20Complement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-complement/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
var findComplement = function (num) {
  let mask = 1;
  while (mask <= num) mask *= 2;
  return mask - 1 - num;
};
```

### Go

> 源码：[476 Number Complement.go](./476%20Number%20Complement.go)

```go
// @desc see:https://leetcode.com/problems/number-complement/description/

func findComplement(num int) int {
	return num ^ ((1 << bits.Len(uint(num))) - 1)
}
```

### Rust

> 源码：[476 Number Complement.rs](./476%20Number%20Complement.rs)

```rust
// @desc see:https://leetcode.com/problems/number-complement/description/

impl Solution {
    pub fn find_complement(num: i32) -> i32 {
        let mask = (1_i32 << (32 - num.leading_zeros())).wrapping_sub(1);

        !num & mask
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #476](https://leetcode.cn/problems/number-complement/description/) · [LeetCode #476](https://leetcode.com/problems/number-complement/description/)。
