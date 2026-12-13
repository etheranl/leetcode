# [1281. 整数的各位积和之差 (Subtract the Product and Sum of Digits of an Integer)](https://leetcode.cn/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/) | 源码：[JavaScript](./1281%20Subtract%20the%20Product%20and%20Sum%20of%20Digits%20of%20an%20Integer.js) · [Go](./1281%20Subtract%20the%20Product%20and%20Sum%20of%20Digits%20of%20an%20Integer.go) · [Rust](./1281%20Subtract%20the%20Product%20and%20Sum%20of%20Digits%20of%20an%20Integer.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>，请你帮忙计算并返回该整数「各位数字之积」与「各位数字之和」的差。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 234
<strong>输出：</strong>15 
<strong>解释：</strong>
各位数之积 = 2 * 3 * 4 = 24 
各位数之和 = 2 + 3 + 4 = 9 
结果 = 24 - 9 = 15
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 4421
<strong>输出：</strong>21
<strong>解释： 
</strong>各位数之积 = 4 * 4 * 2 * 1 = 32 
各位数之和 = 4 + 4 + 2 + 1 = 11 
结果 = 32 - 11 = 21
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n \le 10^5$，逐位取模即可同时累乘与累加，最后相减。不必转成字符串。循环次数为位数。

我们用两个变量 $x$ 和 $y$ 分别记录各位数之积、各位数之和，初始时 $x=1,y=0$。

当 $n \gt 0$ 时，每次将 $n$ 对 $10$ 取模得到当前位的数字 $v$，并将 $n$ 除以 $10$ 后继续进行下一次循环。在每次循环中，我们更新 $x = x \times v$, $y = y + v$。

最终，我们返回 $x - y$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 是题目给定的整数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n \le 10^5$, so repeated division by $10$ accumulates the digit product and sum; we subtract at the end. No string conversion. The loop runs once per digit.

We use two variables $x$ and $y$ to record the product of the digits and the sum of the digits respectively. At the beginning, $x=1,y=0$.

When $n \gt 0$, each time we take the $\textit{mod}$ of $n$ by $10$ to get the current digit $v$, and continue the next loop by dividing $n$ by $10$. In each loop, we update $x = x \times v$, $y = y + v$.

Finally, we return $x - y$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化积 x = 1, 和 y = 0"]
    A --> B{"n 大于 0?"}
    B -->|"是"| C["取末位 v = n % 10, n = floor(n/10)"]
    C --> D["更新 x = x × v, y = y + v"]
    D --> B
    B -->|"否"| Z(["返回 x - y"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1281 Subtract the Product and Sum of Digits of an Integer.js](./1281%20Subtract%20the%20Product%20and%20Sum%20of%20Digits%20of%20an%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function subtractProductAndSum(n) {
    let [x, y] = [
        1,
        0
    ];
    for(; n > 0; n = Math.floor(n / 10)){
        const v = n % 10;
        x *= v;
        y += v;
    }
    return x - y;
}
```

### Go

> 源码：[1281 Subtract the Product and Sum of Digits of an Integer.go](./1281%20Subtract%20the%20Product%20and%20Sum%20of%20Digits%20of%20an%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/

func subtractProductAndSum(n int) int {
	x, y := 1, 0
	for ; n > 0; n /= 10 {
		v := n % 10
		x *= v
		y += v
	}
	return x - y
}
```

### Rust

> 源码：[1281 Subtract the Product and Sum of Digits of an Integer.rs](./1281%20Subtract%20the%20Product%20and%20Sum%20of%20Digits%20of%20an%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/

impl Solution {
    pub fn subtract_product_and_sum(mut n: i32) -> i32 {
        let mut x = 1;
        let mut y = 0;
        while n != 0 {
            let v = n % 10;
            n /= 10;
            x *= v;
            y += v;
        }
        x - y
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1281](https://leetcode.cn/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/) · [LeetCode #1281](https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/)。
