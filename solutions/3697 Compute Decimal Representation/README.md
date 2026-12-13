# [3697. 计算十进制表示 (Compute Decimal Representation)](https://leetcode.cn/problems/compute-decimal-representation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/compute-decimal-representation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/compute-decimal-representation/description/) | 源码：[JavaScript](./3697%20Compute%20Decimal%20Representation.js) · [Go](./3697%20Compute%20Decimal%20Representation.go) · [Rust](./3697%20Compute%20Decimal%20Representation.rs)

## 题目描述

<p>给你一个&nbsp;<strong>正整数&nbsp;</strong><code>n</code>。</p>

<p>如果一个正整数可以表示为 1 到 9 的单个数字和 10 的非负整数次幂的乘积，则称这个整数是一个&nbsp;<strong>10 进制分量</strong>。例如，500、30 和 7 是&nbsp;<strong>10 进制分量&nbsp;</strong>，而 537、102 和 11 则不是。</p>

<p>请将&nbsp;<code>n</code>&nbsp;表示为若干&nbsp;<strong>仅由&nbsp;</strong>10 进制分量组成的和，且使用的 10 进制分量个数&nbsp;<strong>最少&nbsp;</strong>。</p>

<p>返回一个包含这些&nbsp;<strong>10 进制分量 </strong>的数组，并按分量大小&nbsp;<strong>降序&nbsp;</strong>排列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 537</span></p>

<p><strong>输出：</strong><span class="example-io">[500,30,7]</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将 537 表示为<code>500 + 30 + 7</code>。无法用少于 3 个 10 进制分量表示 537。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 102</span></p>

<p><strong>输出：</strong><span class="example-io">[100,2]</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将 102 表示为<code>100 + 2</code>。102 不是一个 10 进制分量，因此需要 2 个 10 进制分量。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 6</span></p>

<p><strong>输出：</strong><span class="example-io">[6]</span></p>

<p><strong>解释：</strong></p>

<p>6 是一个 10 进制分量。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 把 $n$ 拆成 $d\times 10^p$ 形式的分量并按降序输出。从低位取模即可，零分量不输出。
>
> 维护位权 $p$，每次 $\textit{divmod}$ 得到数字 $v$，若非零则写入 $p\cdot v$，然后 $p\times 10$。
>
> 最后反转列表得到从高位到低位的顺序。

我们可以不断地对 $n$ 进行取模和整除操作，取模得到的值乘以当前的位值 $p$ 就是一个 10 进制分量。如果取模的结果不为 $0$，我们就将这个分量加入答案中。然后我们将 $p$ 乘以 $10$，继续处理下一个位。

最后，我们将答案反转，使其按降序排列。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是输入的正整数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Split $n$ into summands $d\times 10^p$ and emit them in decreasing order. Low-order modulo yields each digit; zeros are omitted.
>
> Keep a place value $p$. Each $\textit{divmod}$ produces a digit $v$; if it is nonzero, append $p\cdot v$, then multiply $p$ by $10$.
>
> Reverse the list so the high place comes first.

We can repeatedly perform modulo and division operations on $n$. Each modulo result multiplied by the current position value $p$ represents a decimal component. If the modulo result is not $0$, we add this component to our answer. Then we multiply $p$ by $10$ and continue processing the next position.

Finally, we reverse the answer to arrange it in descending order.

The time complexity is $O(\log n)$, and the space complexity is $O(\log n)$, where $n$ is the input positive integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化位权 p = 1, 结果数组 ans"]
    A --> B{"n 大于 0?"}
    B -->|"否"| E["反转 ans 为高位到低位"]
    B -->|"是"| C["取末位 v = n % 10, n = floor(n / 10)"]
    C --> D["若 v ≠ 0 追加 p × v, 再令 p = p × 10"]
    D --> B
    E --> Z(["返回十进制分量列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3697 Compute Decimal Representation.js](./3697%20Compute%20Decimal%20Representation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/compute-decimal-representation/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
function decimalRepresentation(n) {
    const ans = [];
    let p = 1;
    while(n){
        const v = n % 10;
        n = n / 10 | 0;
        if (v) {
            ans.push(p * v);
        }
        p *= 10;
    }
    ans.reverse();
    return ans;
}
```

### Go

> 源码：[3697 Compute Decimal Representation.go](./3697%20Compute%20Decimal%20Representation.go)

```go
// @desc see:https://leetcode.com/problems/compute-decimal-representation/description/

func decimalRepresentation(n int) []int {
    ans := []int{}
    p := 1
    for n > 0 {
        v := n % 10
        n /= 10
        if v != 0 {
            ans = append(ans, p*v)
        }
        p *= 10
    }
    slices.Reverse(ans)
    return ans
}
```

### Rust

> 源码：[3697 Compute Decimal Representation.rs](./3697%20Compute%20Decimal%20Representation.rs)

```rust
// @desc see:https://leetcode.com/problems/compute-decimal-representation/description/

impl Solution {
    pub fn decimal_representation(n: i32) -> Vec<i32> {
        let mut n = n.cast_unsigned();
        let mut buffer = [0; 10];
        let mut i = 10;
        let mut base = 1;

        while n != 0 {
            let digit = n % 10;

            n /= 10;

            if digit != 0 {
                i -= 1;
                buffer[i] = (base * digit).cast_signed();
            }

            base = base.wrapping_mul(10);
        }

        buffer[i..].to_vec()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3697](https://leetcode.cn/problems/compute-decimal-representation/description/) · [LeetCode #3697](https://leetcode.com/problems/compute-decimal-representation/description/)。
