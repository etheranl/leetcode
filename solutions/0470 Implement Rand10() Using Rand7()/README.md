# [470. 用 Rand7() 实现 Rand10() (Implement Rand10() Using Rand7())](https://leetcode.cn/problems/implement-rand10-using-rand7/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`拒绝采样`、`概率与统计`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/implement-rand10-using-rand7/description/) · [LeetCode 英文题面](https://leetcode.com/problems/implement-rand10-using-rand7/description/) | 源码：[JavaScript](./470%20Implement%20Rand10%28%29%20Using%20Rand7%28%29.js) · [Go](./470%20Implement%20Rand10%28%29%20Using%20Rand7%28%29.go) · [Rust](./470%20Implement%20Rand10%28%29%20Using%20Rand7%28%29.rs)

## 题目描述

<p>给定方法&nbsp;<code>rand7</code>&nbsp;可生成 <code>[1,7]</code> 范围内的均匀随机整数，试写一个方法&nbsp;<code>rand10</code>&nbsp;生成 <code>[1,10]</code> 范围内的均匀随机整数。</p>

<p>你只能调用&nbsp;<code>rand7()</code>&nbsp;且不能调用其他方法。请不要使用系统的&nbsp;<code>Math.random()</code>&nbsp;方法。</p>

<ol>
</ol>

<p>每个测试用例将有一个内部参数 <code>n</code>，即你实现的函数 <code>rand10()</code> 在测试时将被调用的次数。请注意，这不是传递给 <code>rand10()</code> 的参数。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong>1
<strong>输出: </strong>[2]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong>2
<strong>输出: </strong>[2,8]
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入: </strong>3
<strong>输出: </strong>[3,8,10]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶:</strong></p>

<ul>
	<li><code>rand7()</code>调用次数的&nbsp;<a href="https://en.wikipedia.org/wiki/Expected_value" target="_blank">期望值</a>&nbsp;是多少&nbsp;?</li>
	<li>你能否尽量少调用 <code>rand7()</code> ?</li>
</ul>

## 解题思路（中文）

### 方法一：拒绝采样

> **思考**
>
> 用均匀的 $\textit{rand7}$ 造均匀的 $\textit{rand10}$。直接 $\textit{rand7}\bmod 10$ 会偏斜。两次调用可生成 $[1,49]$ 的均匀整数。
>
> 拒绝采样：保留 $[1,40]$，映射为 $x\bmod 10+1$；落在 $41$– $49$ 则重来。 $40$ 能被 $10$ 整除，十个残差各出现四次，因而均匀。
>
> 期望调用次数为常数。拒绝区间保证每个结果概率相同。

我们可以使用拒绝采样的方法实现等概率生成任意区间的随机数。拒绝采样的思路是如果生成的随机数落在我们希望的区间内，那么就返回该随机数，否则会不断生成直到生成一个落在区间内的随机数为止。

对于本题，我们可以通过调用 $\textit{rand7}()$ 两次来实现生成 $[1,10]$ 以内的随机数，具体如下：

我们生成一个大于等于 $1$ 且小于等于 $40$ 的整数 $x$，其中等概率生成的方式为 $x = (\textit{rand7}() - 1) \times 7 + \textit{rand7}()$，然后，我们返回 $x \bmod 10 + 1$ 即可。

期望时间复杂度为 $O(1)$，但是最坏情况下会达到无穷大的时间复杂度。空间复杂度为 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must turn uniform $\textit{rand7}$ into uniform $\textit{rand10}$. $\textit{rand7}\bmod 10$ is biased. Two calls give a uniform integer in $[1,49]$.
>
> Rejection sampling keeps $[1,40]$ and returns $x\bmod 10+1$; values $41$– $49$ retry. $40$ is a multiple of $10$, so each residue appears four times.
>
> The expected number of calls is constant. Rejecting the tail is what keeps every outcome equally likely.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 rand10()"]) --> A["调用两次 rand7() 生成 [1, 49] 均匀数 value"]
    A --> B{"value ≤ 40?"}
    B -->|"否"| A
    B -->|"是"| C["映射为 1 + (value - 1) % 10"]
    C --> Z(["返回 1 到 10 均匀随机数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[470 Implement Rand10() Using Rand7().js](./470%20Implement%20Rand10%28%29%20Using%20Rand7%28%29.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/implement-rand10-using-rand7/description/
 */

/**
 * The rand7() API is already defined for you.
 * var rand7 = function() {}
 * @return {number} a random integer in the range 1 to 7
 */
var rand10 = function () {
  while (true) {
    const value = (rand7() - 1) * 7 + rand7();
    if (value <= 40) return 1 + ((value - 1) % 10);
  }
};
```

### Go

> 源码：[470 Implement Rand10() Using Rand7().go](./470%20Implement%20Rand10%28%29%20Using%20Rand7%28%29.go)

```go
// @desc see:https://leetcode.com/problems/implement-rand10-using-rand7/description/

func rand10() int {
	for {
		i := rand7() - 1
		j := rand7()
		x := i*7 + j
		if x <= 40 {
			return x%10 + 1
		}
	}
}
```

### Rust

> 源码：[470 Implement Rand10() Using Rand7().rs](./470%20Implement%20Rand10%28%29%20Using%20Rand7%28%29.rs)

```rust
// @desc see:https://leetcode.com/problems/implement-rand10-using-rand7/description/

/**
 * The rand7() API is already defined for you.
 * @return a random integer in the range 1 to 7
 * fn rand7() -> i32;
 */

impl Solution {
    pub fn rand10() -> i32 {
        loop {
            let i = rand7() - 1;
            let j = rand7();
            let x = i * 7 + j;
            if x <= 40 {
                return (x % 10) + 1;
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #470](https://leetcode.cn/problems/implement-rand10-using-rand7/description/) · [LeetCode #470](https://leetcode.com/problems/implement-rand10-using-rand7/description/)。
