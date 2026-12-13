# [1009. 十进制整数的反码 (Complement of Base 10 Integer)](https://leetcode.cn/problems/complement-of-base-10-integer/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`
>
> [力扣中文题面](https://leetcode.cn/problems/complement-of-base-10-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/complement-of-base-10-integer/description/) | 源码：[JavaScript](./1009%20Complement%20of%20Base%2010%20Integer.js) · [Go](./1009%20Complement%20of%20Base%2010%20Integer.go) · [Rust](./1009%20Complement%20of%20Base%2010%20Integer.rs)

## 题目描述

<p>每个非负整数&nbsp;<code>N</code>&nbsp;都有其二进制表示。例如，&nbsp;<code>5</code>&nbsp;可以被表示为二进制&nbsp;<code>&quot;101&quot;</code>，<code>11</code> 可以用二进制&nbsp;<code>&quot;1011&quot;</code>&nbsp;表示，依此类推。注意，除&nbsp;<code>N = 0</code>&nbsp;外，任何二进制表示中都不含前导零。</p>

<p>二进制的反码表示是将每个&nbsp;<code>1</code>&nbsp;改为&nbsp;<code>0</code>&nbsp;且每个&nbsp;<code>0</code>&nbsp;变为&nbsp;<code>1</code>。例如，二进制数&nbsp;<code>&quot;101&quot;</code>&nbsp;的二进制反码为&nbsp;<code>&quot;010&quot;</code>。</p>

<p>给你一个十进制数&nbsp;<code>N</code>，请你返回其二进制表示的反码所对应的十进制整数。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>5
<strong>输出：</strong>2
<strong>解释：</strong>5 的二进制表示为 &quot;101&quot;，其二进制反码为 &quot;010&quot;，也就是十进制中的 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>7
<strong>输出：</strong>0
<strong>解释：</strong>7 的二进制表示为 &quot;111&quot;，其二进制反码为 &quot;000&quot;，也就是十进制中的 0 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>10
<strong>输出：</strong>5
<strong>解释：</strong>10 的二进制表示为 &quot;1010&quot;，其二进制反码为 &quot;0101&quot;，也就是十进制中的 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>0 &lt;= N &lt; 10^9</code></li>
	<li>本题与 476：<a href="https://leetcode.cn/problems/number-complement/">https://leetcode.cn/problems/number-complement/</a> 相同</li>
</ol>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 写成二进制再按位取反可以得到补数，但 $n$ 可达 $10^9$，且补数不含前导零对应的高位翻转， $n=0$ 还需单独得到 $1$。
>
> 从低到高逐位处理时，只需对 $n$ 中实际出现过的位取反并写入答案，处理完后 $n$ 右移为空即停，自然不会碰到更高的零位。
>
> 用 $i$ 记录当前位数，将 $(n\bmod 2)$ 取反后或入 $\textit{ans}$ 的第 $i$ 位，直到 $n$ 变为 $0$。

我们首先判断 $n$ 是否为 $0$，如果是，则返回 $1$。

接着我们定义两个变量 $\textit{ans}$ 和 $i$，初始化为 $0$。然后我们遍历 $n$，在每次遍历中，我们将 $\textit{ans}$ 的第 $i$ 位设置为 $n$ 的第 $i$ 位取反，然后将 $i$ 加 $1$，并且 $n$ 右移 $1$ 位。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为给定的十进制数。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> Writing the binary form and flipping bits yields the complement, but $n$ can be $10^9$, leading zeros must not be flipped, and $n=0$ is defined to be $1$.
>
> Processing from low to high only inverts bits that actually appear in $n$. When $n$ becomes $0$ we stop, so higher zero bits stay untouched.
>
> Index $i$ marks the current bit; we OR the flipped low bit of $n$ into $\textit{ans}$ and shift $n$ until it vanishes.

First, we check if $n$ is $0$. If it is, we return $1$.

Next, we define two variables $\textit{ans}$ and $i$, both initialized to $0$. Then we iterate through $n$. In each iteration, we set the $i$-th bit of $\textit{ans}$ to the inverse of the $i$-th bit of $n$, increment $i$ by $1$, and right shift $n$ by $1$.

Finally, we return $\textit{ans}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the given decimal number.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A{"n 等于 0?"}
    A -->|"是"| B(["返回 1"])
    A -->|"否"| C["初始化 ans = 0, 位偏移 i = 0"]
    C --> D{"n 不等于 0?"}
    D -->|"否"| Z(["返回 ans"])
    D -->|"是"| E["取低位翻转 ((n & 1) ^ 1) 左移 i 位或入 ans"]
    E --> F["n 右移 1 位且 i++"]
    F --> D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1009 Complement of Base 10 Integer.js](./1009%20Complement%20of%20Base%2010%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/complement-of-base-10-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function bitwiseComplement(n) {
    if (n === 0) {
        return 1;
    }
    let ans = 0;
    for(let i = 0; n; n >>= 1){
        ans |= (n & 1 ^ 1) << i++;
    }
    return ans;
}
```

### Go

> 源码：[1009 Complement of Base 10 Integer.go](./1009%20Complement%20of%20Base%2010%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/complement-of-base-10-integer/description/

func bitwiseComplement(n int) (ans int) {
	if n == 0 {
		return 1
	}
	for i := 0; n != 0; n >>= 1 {
		ans |= (n&1 ^ 1) << i
		i++
	}
	return
}
```

### Rust

> 源码：[1009 Complement of Base 10 Integer.rs](./1009%20Complement%20of%20Base%2010%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/complement-of-base-10-integer/description/

impl Solution {
    pub fn bitwise_complement(mut n: i32) -> i32 {
        if n == 0 {
            return 1;
        }
        let mut ans = 0;
        let mut i = 0;
        while n != 0 {
            ans |= ((n & 1) ^ 1) << i;
            n >>= 1;
            i += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1009](https://leetcode.cn/problems/complement-of-base-10-integer/description/) · [LeetCode #1009](https://leetcode.com/problems/complement-of-base-10-integer/description/)。
