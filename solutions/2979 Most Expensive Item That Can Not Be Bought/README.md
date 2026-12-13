# [2979. 最贵的无法购买的商品 (Most Expensive Item That Can Not Be Bought) 🔒](https://leetcode.cn/problems/most-expensive-item-that-can-not-be-bought/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/most-expensive-item-that-can-not-be-bought/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/description/) | 源码：[JavaScript](./2979%20Most%20Expensive%20Item%20That%20Can%20Not%20Be%20Bought.js) · [Go](./2979%20Most%20Expensive%20Item%20That%20Can%20Not%20Be%20Bought.go) · [Rust](./2979%20Most%20Expensive%20Item%20That%20Can%20Not%20Be%20Bought.rs)

## 题目描述

<p>给定两个 <strong>不同的质数</strong>&nbsp;<code>primeOne</code>&nbsp;和&nbsp;<code>primeTwo</code>。</p>

<p>Alice 和 Bob 正在逛市场。该市场有 <strong>无数种&nbsp;</strong>商品，对于 <strong>任何</strong> 正整数 <code>x</code>，都存在一个价格为 <code>x</code> 的物品。Alice 想从市场里买一些东西送给 Bob。她有 <b>无数个</b>&nbsp;面值为 <code>primeOne</code> 和 <code>primeTwo</code> 的硬币。她想知道她 <strong>无法</strong>&nbsp;用她拥有的硬币购买的 <strong>最贵</strong> 商品的价格。</p>

<p>返回 <em>Alice 无法买给&nbsp;Bob 的 <strong>最贵</strong> 商品的价格。</em></p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>primeOne = 2, primeTwo = 5
<b>输出：</b>3
<b>解释：</b>无法购买的商品的价格有 [1,3]。所有价格大于 3 的商品都可以通过组合使用面额为 2 和 5 的硬币购买。
</pre>

<p><b>示例 2:</b></p>

<pre>
<b>输入：</b>primeOne = 5, primeTwo = 7
<b>输出：</b>23
<b>解释：</b>无法购买的商品的价格有 [1,2,3,4,6,8,9,11,13,16,18,23]。所有价格大于 23 的商品都可以购买。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt; primeOne, primeTwo &lt; 10<sup>4</sup></code></li>
	<li><code>primeOne</code>, <code>primeTwo</code>&nbsp;都是质数。</li>
	<li><code>primeOne * primeTwo &lt; 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：Chicken McNugget 定理

> **思考**
>
> 两种面值均为质数因而互质，能表示的金额是非负整数组合 $a\cdot \textit{primeOne}+b\cdot \textit{primeTwo}$。Chicken McNugget 定理给出最大不能表示数为 $ab-a-b$，无需背包。
>
> 直接返回乘积减两质数。

根据 Chicken McNugget 定理，两个互质的正整数 $a$ 和 $b$，最大不能表示的数为 $ab - a - b$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Chicken McNugget Theorem

> **Thinking**
>
> Both denominations are primes, hence coprime; representable amounts are $a\cdot \textit{primeOne}+b\cdot \textit{primeTwo}$. The Chicken McNugget theorem names the largest non-representable integer $ab-a-b$, so a knapsack is unnecessary.
>
> Return the product minus the two primes.

According to the Chicken McNugget Theorem, for two coprime positive integers $a$ and $b$, the largest number that cannot be expressed as a combination of $a$ and $b$ is $ab - a - b$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互质两质数 primeOne 与 primeTwo"]) --> A["应用互质数线性组合的 Chicken McNugget 定理"]
    A --> B["最大无法表示正整数公式为 a×b - a - b"]
    B --> C["计算乘积并减去 primeOne 与 primeTwo"]
    C --> Z(["返回 primeOne×primeTwo - primeOne - primeTwo"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2979 Most Expensive Item That Can Not Be Bought.js](./2979%20Most%20Expensive%20Item%20That%20Can%20Not%20Be%20Bought.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/description/
 */

function mostExpensiveItem(primeOne, primeTwo) {
    return primeOne * primeTwo - primeOne - primeTwo;
}
```

### Go

> 源码：[2979 Most Expensive Item That Can Not Be Bought.go](./2979%20Most%20Expensive%20Item%20That%20Can%20Not%20Be%20Bought.go)

```go
// @desc see:https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/description/

func mostExpensiveItem(primeOne int, primeTwo int) int {
	return primeOne*primeTwo - primeOne - primeTwo
}
```

### Rust

> 源码：[2979 Most Expensive Item That Can Not Be Bought.rs](./2979%20Most%20Expensive%20Item%20That%20Can%20Not%20Be%20Bought.rs)

```rust
// @desc see:https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/description/

impl Solution {
    pub fn most_expensive_item(prime_one: i32, prime_two: i32) -> i32 {
        prime_one * prime_two - prime_one - prime_two
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2979](https://leetcode.cn/problems/most-expensive-item-that-can-not-be-bought/description/) · [LeetCode #2979](https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/description/)。
