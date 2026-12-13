# [964. 表示数字的最少运算符 (Least Operators to Express Number)](https://leetcode.cn/problems/least-operators-to-express-number/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/least-operators-to-express-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/least-operators-to-express-number/description/) | 源码：[JavaScript](./964%20Least%20Operators%20to%20Express%20Number.js) · [Go](./964%20Least%20Operators%20to%20Express%20Number.go) · [Rust](./964%20Least%20Operators%20to%20Express%20Number.rs)

## 题目描述

<p>给定一个正整数 <code>x</code>，我们将会写出一个形如&nbsp;<code>x (op1) x (op2) x (op3) x ...</code>&nbsp;的表达式，其中每个运算符&nbsp;<code>op1</code>，<code>op2</code>，… 可以是加、减、乘、除（<code>+</code>，<code>-</code>，<code>*</code>，或是&nbsp;<code>/</code>）之一。例如，对于&nbsp;<code>x = 3</code>，我们可以写出表达式&nbsp;<code>3 * 3 / 3 + 3 - 3</code>，该式的值为 3 。</p>

<p>在写这样的表达式时，我们需要遵守下面的惯例：</p>

<ul>
	<li>除运算符（<code>/</code>）返回有理数。</li>
	<li>任何地方都没有括号。</li>
	<li>我们使用通常的操作顺序：乘法和除法发生在加法和减法之前。</li>
	<li>不允许使用一元否定运算符（<code>-</code>）。例如，“<code>x - x</code>” 是一个有效的表达式，因为它只使用减法，但是 “<code>-x + x</code>” 不是，因为它使用了否定运算符。&nbsp;</li>
</ul>

<p>我们希望编写一个能使表达式等于给定的目标值 <code>target</code> 且运算符最少的表达式。返回所用运算符的最少数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>x = 3, target = 19
<strong>输出：</strong>5
<strong>解释：</strong>3 * 3 + 3 * 3 + 3 / 3 。表达式包含 5 个运算符。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>x = 5, target = 501
<strong>输出：</strong>8
<strong>解释：</strong>5 * 5 * 5 * 5 - 5 * 5 * 5 + 5 / 5 。表达式包含 8 个运算符。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>x = 100, target = 100000000
<strong>输出：</strong>3
<strong>解释：</strong>100 * 100 * 100 * 100 。表达式包含 3 个运算符。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= x &lt;= 100</code></li>
	<li><code>1 &lt;= target &lt;= 2 * 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 只用 $x$ 与四则运算凑出 $\textit{target}$，运算符尽量少。 $x^k$ 是自然积木。 $v\le x$ 时用若干个 $x/x$ 加减即可。否则找到最小的 $k$ 使 $x^k\ge v$，在“先凑 $x^{k-1}$ 再补差”与“先凑 $x^k$ 再减去多余”（当多余小于 $v$）之间取优，记忆化搜索。

我们定义一个函数 $\textit{dfs}(v)$，表示用 $x$ 凑成数字 $v$ 所需要的最少运算符数量。那么答案就是 $\textit{dfs}(\textit{target})$。

函数 $\textit{dfs}(v)$ 的执行逻辑如下：

如果 $x \geq v$，那么此时可以用 $v$ 个 $x / x$ 相加来得到 $v$，运算符数量为 $v \times 2 - 1$；也可以用 $x$ 减去 $(x - v)$ 个 $x / x$ 来得到 $v$，运算符数量为 $(x - v) \times 2$。取两者的最小值。

否则，我们从 $k=2$ 开始枚举 $x^k$，找到第一个 $x^k \geq v$ 的 $k$：

- 如果此时 $x^k - v \geq v$，那么只能先得到 $x^{k-1}$，然后再递归计算 $\textit{dfs}(v - x^{k-1})$，此时运算符数量为 $k - 1 + \textit{dfs}(v - x^{k-1})$；
- 如果此时 $x^k - v < v$，那么可以按照上面的方式得到 $v$，此时运算符数量为 $k - 1 + \textit{dfs}(v - x^{k-1})$；也可以先得到 $x^k$，再递归计算 $\textit{dfs}(x^k - v)$，此时运算符数量为 $k + \textit{dfs}(x^k - v)$。取两者的最小值。

为了避免重复计算，我们使用记忆化搜索的方式实现 $\textit{dfs}$ 函数。

时间复杂度 $O(\log_{x}{\textit{target}})$，空间复杂度 $O(\log_{x}{\textit{target}})$。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Build $\textit{target}$ from $x$ and the four operators, using as few operators as possible. Powers $x^k$ are the natural blocks. When $v\le x$, several copies of $x/x$ suffice. Otherwise take the least $k$ with $x^k\ge v$, and choose between finishing from $x^{k-1}$ plus a remainder and (when the overshoot is smaller than $v$) from $x^k$ minus the excess. Memoize the recursion.

We define a function $\textit{dfs}(v)$, which represents the minimum number of operators needed to compose the number $v$ using $x$. Then the answer is $\textit{dfs}(\textit{target})$.

The execution logic of function $\textit{dfs}(v)$ is as follows:

If $x \geq v$, then we can obtain $v$ by adding $v$ instances of $x / x$, with the number of operators being $v \times 2 - 1$; or we can obtain $v$ by subtracting $(x - v)$ instances of $x / x$ from $x$, with the number of operators being $(x - v) \times 2$. We take the minimum of the two.

Otherwise, we enumerate $x^k$ starting from $k=2$ to find the first $k$ where $x^k \geq v$:

- If $x^k - v \geq v$ at this point, then we can only first obtain $x^{k-1}$, then recursively calculate $\textit{dfs}(v - x^{k-1})$. The number of operators in this case is $k - 1 + \textit{dfs}(v - x^{k-1})$;
- If $x^k - v < v$ at this point, then we can obtain $v$ in the above manner, with the number of operators being $k - 1 + \textit{dfs}(v - x^{k-1})$; or we can first obtain $x^k$, then recursively calculate $\textit{dfs}(x^k - v)$, with the number of operators being $k + \textit{dfs}(x^k - v)$. We take the minimum of the two.

To avoid redundant calculations, we implement the $\textit{dfs}$ function using memoization search.

The time complexity is $O(\log_{x}{\textit{target}})$, and the space complexity is $O(\log_{x}{\textit{target}})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入基数 x 与目标 target"]) --> A["记忆化 dfs(v): v 小于 x 时取 2v-1 与 2(x-v) 较小值"]
    A --> B["找到最小幂次 k 使 y = x^k ≥ v"]
    B --> C["方案1: 先凑 x^(k-1) 再递归补余差 v - x^(k-1)"]
    C --> D{"多余部分 y - v 小于 v?"}
    D -->|"是"| E["方案2: 先凑 x^k 再递归减多余 y - v, 取较小值"]
    D -->|"否"| F["仅采用方案1"]
    E --> Z(["缓存并返回 dfs(target)"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[964 Least Operators to Express Number.js](./964%20Least%20Operators%20to%20Express%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/least-operators-to-express-number/description/
 */

/**
 * @param {number} x
 * @param {number} target
 * @return {number}
 */
function leastOpsExpressTarget(x, target) {
    const f = new Map();
    const dfs = (v)=>{
        if (x > v) {
            return Math.min(v * 2 - 1, 2 * (x - v));
        }
        if (f.has(v)) {
            return f.get(v);
        }
        let k = 2;
        let y = x * x;
        while(y < v){
            y *= x;
            ++k;
        }
        let ans = k - 1 + dfs(v - Math.floor(y / x));
        if (y - v < v) {
            ans = Math.min(ans, k + dfs(y - v));
        }
        f.set(v, ans);
        return ans;
    };
    return dfs(target);
}
```

### Go

> 源码：[964 Least Operators to Express Number.go](./964%20Least%20Operators%20to%20Express%20Number.go)

```go
// @desc see:https://leetcode.com/problems/least-operators-to-express-number/description/

func leastOpsExpressTarget(x int, target int) int {
	f := map[int]int{}
	var dfs func(int) int
	dfs = func(v int) int {
		if x > v {
			return min(v*2-1, 2*(x-v))
		}
		if val, ok := f[v]; ok {
			return val
		}
		k := 2
		y := x * x
		for y < v {
			y *= x
			k++
		}
		ans := k - 1 + dfs(v-y/x)
		if y-v < v {
			ans = min(ans, k+dfs(y-v))
		}
		f[v] = ans
		return ans
	}
	return dfs(target)
}
```

### Rust

> 源码：[964 Least Operators to Express Number.rs](./964%20Least%20Operators%20to%20Express%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/least-operators-to-express-number/description/

use std::num::NonZeroU32;

impl Solution {
    pub fn least_ops_express_target(x: i32, target: i32) -> i32 {
        let x = NonZeroU32::new(x.cast_unsigned()).unwrap();
        let mut target = target.cast_unsigned();
        let digit = target % x;
        let mut plus = 2 * digit;
        let mut minus = 2 * (x.get() - digit);
        let mut base = 1;

        loop {
            target /= x;

            if target == 0 {
                break;
            }

            let digit = target % x;
            let digit_2 = x.get() - digit;
            let new_plus = (base * digit + plus).min(base * (digit + 1) + minus);
            let new_minus = (base * digit_2 + plus).min(base * (digit_2 - 1) + minus);

            plus = new_plus;
            minus = new_minus;
            base += 1;
        }

        (plus.min(base + minus) - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #964](https://leetcode.cn/problems/least-operators-to-express-number/description/) · [LeetCode #964](https://leetcode.com/problems/least-operators-to-express-number/description/)。
