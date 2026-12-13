# [1359. 有效的快递序列数目 (Count All Valid Pickup and Delivery Options)](https://leetcode.cn/problems/count-all-valid-pickup-and-delivery-options/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-all-valid-pickup-and-delivery-options/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/description/) | 源码：[JavaScript](./1359%20Count%20All%20Valid%20Pickup%20and%20Delivery%20Options.js) · [Go](./1359%20Count%20All%20Valid%20Pickup%20and%20Delivery%20Options.go) · [Rust](./1359%20Count%20All%20Valid%20Pickup%20and%20Delivery%20Options.rs)

## 题目描述

<p>给你&nbsp;<code>n</code>&nbsp;笔订单，每笔订单都需要快递服务。</p>

<p>计算所有有效的 取货 / 交付 可能的顺序，使 delivery(i) 总是在 pickup(i) 之后。</p>

<p>由于答案可能很大，请返回答案对 10^9 + 7 取余的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>1
<strong>解释：</strong>只有一种序列 (P1, D1)，物品 1 的配送服务（D1）在物品 1 的收件服务（P1）后。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>6
<strong>解释：</strong>所有可能的序列包括：
(P1,P2,D1,D2)，(P1,P2,D2,D1)，(P1,D1,P2,D2)，(P2,P1,D1,D2)，(P2,P1,D2,D1) 和 (P2,D2,P1,D1)。
(P1,D2,P2,D1) 是一个无效的序列，因为物品 2 的收件服务（P2）不应在物品 2 的配送服务（D2）之后。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>90
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> $n$ 个订单，每个有取件、送达且取件必须在送达前，求排列数。 $n \le 500$，不能枚举 $(2n)!$ 再过滤。第 $i$ 个订单的送达可当作当前序列的最后一次送达，其取件可插在前 $2i-1$ 个空隙之一，并与前 $i-1$ 个订单的方案相乘，再乘上选择哪一单放最后的 $i$ 种。滚动 $f \leftarrow f \cdot i \cdot (2i-1)$ 并对模取余。

我们定义 $f[i]$ 表示 $i$ 个订单的所有有效的收件/配送序列的数目。初始时 $f[1] = 1$。

我们可以选择这 $i$ 个订单中的任意一个作为最后一个配送的订单 $D_i$，那么它的收件订单 $P_i$ 可以在之前 $2 \times i - 1$ 的任意一个位置，剩下的 $i - 1$ 个订单的配送/收件序列数目为 $f[i - 1]$，所以 $f[i]$ 可以表示为：

$$
f[i] = i \times (2 \times i - 1) \times f[i - 1]
$$

最终的答案即为 $f[n]$。

我们注意到 $f[i]$ 的值只与 $f[i - 1]$ 有关，所以可以用一个变量代替数组，降低空间复杂度。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为订单数目。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each of $n$ orders has a pickup before its delivery. $n \le 500$ forbids listing $(2n)!$ sequences. Treat the last delivery as belonging to some order $i$: its pickup may sit in any of the previous $2i-1$ slots, times the ways to arrange the other $i-1$ orders, times $i$ choices for which order is last. Rolling $f \leftarrow f \cdot i \cdot (2i-1)$ modulo the prime is enough.

We define $f[i]$ as the number of all valid pickup/delivery sequences for $i$ orders. Initially, $f[1] = 1$.

We can choose any of these $i$ orders as the last delivery order $D_i$, then its pickup order $P_i$ can be at any position in the previous $2 \times i - 1$, and the number of pickup/delivery sequences for the remaining $i - 1$ orders is $f[i - 1]$, so $f[i]$ can be expressed as:

$$
f[i] = i \times (2 \times i - 1) \times f[i - 1]
$$

The final answer is $f[n]$.

We notice that the value of $f[i]$ is only related to $f[i - 1]$, so we can use a variable instead of an array to reduce the space complexity.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of orders.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入订单数量 n"]) --> A["初始化结果 result = 1, 模数 MOD = 1e9+7"]
    A --> B["循环 i 从 1 到 n"]
    B --> C["第 i 单配送放最后, 取件有 2i-1 个空隙且有 i 种选法"]
    C --> D["状态转移 result = result * i * (2i - 1) % MOD"]
    D --> Z(["返回有效序列总数 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1359 Count All Valid Pickup and Delivery Options.js](./1359%20Count%20All%20Valid%20Pickup%20and%20Delivery%20Options.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countOrders(n) {
  const MOD = 1e9 + 7;
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result = (result * (2 * i - 1) * i) % MOD;
  }

  return result;
}
```

### Go

> 源码：[1359 Count All Valid Pickup and Delivery Options.go](./1359%20Count%20All%20Valid%20Pickup%20and%20Delivery%20Options.go)

```go
// @desc see:https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/description/

func countOrders(n int) int {
	const mod = 1e9 + 7
	f := 1
	for i := 2; i <= n; i++ {
		f = f * i * (2*i - 1) % mod
	}
	return f
}
```

### Rust

> 源码：[1359 Count All Valid Pickup and Delivery Options.rs](./1359%20Count%20All%20Valid%20Pickup%20and%20Delivery%20Options.rs)

```rust
// @desc see:https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/description/

const MOD: i64 = (1e9 as i64) + 7;

impl Solution {
    #[allow(dead_code)]
    pub fn count_orders(n: i32) -> i32 {
        let mut f = 1;
        for i in 2..=n as i64 {
            f = (i * (2 * i - 1) * f) % MOD;
        }
        f as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1359](https://leetcode.cn/problems/count-all-valid-pickup-and-delivery-options/description/) · [LeetCode #1359](https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/description/)。
