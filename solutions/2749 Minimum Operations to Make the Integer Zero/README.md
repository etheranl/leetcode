# [2749. 得到整数零需要执行的最少操作数 (Minimum Operations to Make the Integer Zero)](https://leetcode.cn/problems/minimum-operations-to-make-the-integer-zero/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`脑筋急转弯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-the-integer-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-the-integer-zero/description/) | 源码：[JavaScript](./2749%20Minimum%20Operations%20to%20Make%20the%20Integer%20Zero.js) · [Go](./2749%20Minimum%20Operations%20to%20Make%20the%20Integer%20Zero.go) · [Rust](./2749%20Minimum%20Operations%20to%20Make%20the%20Integer%20Zero.rs)

## 题目描述

<p>给你两个整数：<code>num1</code> 和 <code>num2</code> 。</p>

<p>在一步操作中，你需要从范围&nbsp;<code>[0, 60]</code> 中选出一个整数 <code>i</code> ，并从 <code>num1</code> 减去 <code>2<sup>i</sup> + num2</code> 。</p>

<p>请你计算，要想使 <code>num1</code> 等于 <code>0</code> 需要执行的最少操作数，并以整数形式返回。</p>

<p>如果无法使 <code>num1</code> 等于 <code>0</code> ，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num1 = 3, num2 = -2
<strong>输出：</strong>3
<strong>解释：</strong>可以执行下述步骤使 3 等于 0 ：
- 选择 i = 2 ，并从 3 减去 2<sup>2</sup> + (-2) ，num1 = 3 - (4 + (-2)) = 1 。
- 选择 i = 2 ，并从 1 减去 2<sup>2</sup> + (-2) ，num1 = 1 - (4 + (-2)) = -1 。
- 选择 i = 0 ，并从 -1 减去 2<sup>0</sup>&nbsp;+ (-2) ，num1 = (-1) - (1 + (-2)) = 0 。
可以证明 3 是需要执行的最少操作数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num1 = 5, num2 = 7
<strong>输出：</strong>-1
<strong>解释：</strong>可以证明，执行操作无法使 5 等于 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num1 &lt;= 10<sup>9</sup></code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= num2 &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 每次从 $\textit{num1}$ 减去 $2^i+\textit{num2}$，求最少次数使结果为 $0$。 $i$ 的范围大，搜索减数序列不可行。
>
> 若恰做 $k$ 次，则 $x=\textit{num1}-k\cdot \textit{num2}$ 必须能写成 $k$ 个二的幂之和，即 $x\ge k$ 且 $x$ 的二进制中 $1$ 的个数不超过 $k$。 $k$ 从 $1$ 递增，一旦 $x<0$ 即可停止。

如果我们操作了 $k$ 次，那么问题实际上就变成了：判断 $\textit{num1} - k \times \textit{num2}$ 能否拆分成 $k$ 个 $2^i$ 之和。

我们不妨假设 $x = \textit{num1} - k \times \textit{num2}$，接下来分类讨论：

- 如果 $x \lt 0$，那么 $x$ 无法拆分成 $k$ 个 $2^i$ 之和，因为 $2^i \gt 0$，显然无解；
- 如果 $x$ 的二进制表示中 $1$ 的个数大于 $k$，此时也是无解；
- 否则，对于当前 $k$，一定存在一个拆分方案。

因此，我们从 $1$ 开始枚举 $k$，一旦找到一个满足条件的 $k$，就可以直接返回答案。

时间复杂度 $O(\log x)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Each step subtracts $2^i+\textit{num2}$ from $\textit{num1}$; we want the fewest steps that reach $0$. The exponent range is large, so searching the sequence of $i$ is impossible.
>
> After exactly $k$ operations, $x=\textit{num1}-k\cdot \textit{num2}$ must be a sum of $k$ powers of two, i.e. $x\ge k$ and the popcount of $x$ is at most $k$. Increase $k$ from $1$ and stop once $x$ becomes negative.

If we operate $k$ times, then the problem essentially becomes: determining whether $\textit{num1} - k \times \textit{num2}$ can be split into the sum of $k$ $2^i$s.

Let's assume $x = \textit{num1} - k \times \textit{num2}$. Next, we discuss in categories:

- If $x < 0$, then $x$ cannot be split into the sum of $k$ $2^i$s, because $2^i > 0$, which obviously has no solution;
- If the number of $1$s in the binary representation of $x$ is greater than $k$, there is also no solution in this case;
- Otherwise, for the current $k$, there must exist a splitting scheme.

Therefore, we start enumerating $k$ from $1$. Once we find a $k$ that meets the condition, we can directly return the answer.

The time complexity is $O(\log x)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 num1 与 num2"]) --> A["枚举操作次数 k = 1, 2, 3..."]
    A --> B["计算剩余目标和 x = num1 - k × num2"]
    B --> C{"x 小于 0?"}
    C -->|"是"| Z1(["无解，跳出并返回 -1"])
    C -->|"否"| D{"popcount(x) ≤ k 且 k ≤ x?"}
    D -->|"是"| Z2(["返回最少操作次数 k"])
    D -->|"否"| A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2749 Minimum Operations to Make the Integer Zero.js](./2749%20Minimum%20Operations%20to%20Make%20the%20Integer%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-integer-zero/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
function makeTheIntegerZero(num1, num2) {
    for(let k = 1;; ++k){
        let x = num1 - k * num2;
        if (x < 0) {
            break;
        }
        if (x.toString(2).replace(/0/g, '').length <= k && k <= x) {
            return k;
        }
    }
    return -1;
}
```

### Go

> 源码：[2749 Minimum Operations to Make the Integer Zero.go](./2749%20Minimum%20Operations%20to%20Make%20the%20Integer%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-integer-zero/description/

func makeTheIntegerZero(num1 int, num2 int) int {
	for k := 1; ; k++ {
		x := num1 - k*num2
		if x < 0 {
			break
		}
		if bits.OnesCount(uint(x)) <= k && k <= x {
			return k
		}
	}
	return -1
}
```

### Rust

> 源码：[2749 Minimum Operations to Make the Integer Zero.rs](./2749%20Minimum%20Operations%20to%20Make%20the%20Integer%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-integer-zero/description/

impl Solution {
    pub fn make_the_integer_zero(num1: i32, num2: i32) -> i32 {
        let num1 = num1 as i64;
        let num2 = num2 as i64;
        for k in 1.. {
            let x = num1 - k * num2;
            if x < 0 {
                break;
            }
            if (x.count_ones() as i64) <= k && k <= x {
                return k as i32;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2749](https://leetcode.cn/problems/minimum-operations-to-make-the-integer-zero/description/) · [LeetCode #2749](https://leetcode.com/problems/minimum-operations-to-make-the-integer-zero/description/)。
