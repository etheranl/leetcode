# [319. 灯泡开关 (Bulb Switcher)](https://leetcode.cn/problems/bulb-switcher/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/bulb-switcher/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bulb-switcher/description/) | 源码：[JavaScript](./319%20Bulb%20Switcher.js) · [Go](./319%20Bulb%20Switcher.go) · [Rust](./319%20Bulb%20Switcher.rs)

## 题目描述

<p>初始时有&nbsp;<code>n</code><em> </em>个灯泡处于关闭状态。第一轮，你将会打开所有灯泡。接下来的第二轮，你将会每两个灯泡关闭第二个。</p>

<p>第三轮，你每三个灯泡就切换第三个灯泡的开关（即，打开变关闭，关闭变打开）。第 <code>i</code> 轮，你每 <code>i</code> 个灯泡就切换第 <code>i</code> 个灯泡的开关。直到第 <code>n</code> 轮，你只需要切换最后一个灯泡的开关。</p>

<p>找出并返回 <code>n</code><em>&nbsp;</em>轮后有多少个亮着的灯泡。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/bulb.jpg" style="width: 421px; height: 321px;" /></p>

<pre>
<strong>输入：</strong>n =<strong> </strong>3
<strong>输出：</strong>1 
<strong>解释：</strong>
初始时, 灯泡状态 <strong>[关闭, 关闭, 关闭]</strong>.
第一轮后, 灯泡状态 <strong>[开启, 开启, 开启]</strong>.
第二轮后, 灯泡状态 <strong>[开启, 关闭, 开启]</strong>.
第三轮后, 灯泡状态 <strong>[开启, 关闭, 关闭]</strong>. 

你应该返回 1，因为只有一个灯泡还亮着。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 0
<strong>输出：</strong>0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 第 $i$ 盏灯被操作的次数等于 $i$ 的因子个数；奇数次则最终亮着。模拟 $n$ 轮开关为 $O(n \log n)$，而 $n$ 可达 $10^9$。
>
> 因子成对出现，仅完全平方数有奇数个因子。 $1\ldots n$ 中平方数的个数为 $\lfloor\sqrt{n}\rfloor$，直接返回该值。

我们不妨将 $n$ 个灯泡编号为 $1, 2, 3, \cdots, n$，那么对于第 $i$ 个灯泡，它会在第 $d$ 轮被操作，当且仅当 $d$ 是 $i$ 的因子。

对于一个数 $i$，它的因子个数是有限的，且因子个数为奇数时，最后的状态是开启的，否则是关闭的。

因此，我们只需要找到 $1$ 到 $n$ 中因子个数为奇数的数的个数即可。

对于一个数 $i$，如果它有因子 $d$，那么它一定有因子 $i/d$，因此因子个数为奇数的数一定是平方数。

举个例子，数字 $12$ 的因子有 $1, 2, 3, 4, 6, 12$，因子个数为 $6$，是偶数；而对于数字 $16$ 这个平方数，因子有 $1, 2, 4, 8, 16$，因子个数为 $5$，是奇数。

因此，我们只需要找到 $1$ 到 $n$ 中有多少个平方数即可，即 $\lfloor \sqrt{n} \rfloor$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Bulb $i$ is toggled once per divisor of $i$ and ends on iff that count is odd. Simulating $n$ rounds is $O(n \log n)$, while $n$ may be $10^9$.
>
> Divisors pair except for perfect squares. The number of squares in $1\ldots n$ is $\lfloor\sqrt{n}\rfloor$, which is the answer.

We can number the $n$ bulbs as $1, 2, 3, \cdots, n$. For the $i$-th bulb, it will be operated in the $d$-th round if and only if $d$ is a factor of $i$.

For a number $i$, the number of its factors is finite. If the number of factors is odd, the final state is on; otherwise, it is off.

Therefore, we only need to find the number of numbers from $1$ to $n$ with an odd number of factors.

For a number $i$, if it has a factor $d$, then it must have a factor $i/d$. Therefore, numbers with an odd number of factors must be perfect squares.

For example, the factors of the number $12$ are $1, 2, 3, 4, 6, 12$, and the number of factors is $6$, which is even. For the perfect square number $16$, the factors are $1, 2, 4, 8, 16$, and the number of factors is $5$, which is odd.

Therefore, we only need to find how many perfect squares there are from $1$ to $n$, which is $\lfloor \sqrt{n} \rfloor$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入灯泡总数 n"]) --> A["第 i 盏灯被切换次数等于其因子个数"]
    A --> B["非平方数因子成对出现, 最终保持熄灭"]
    B --> C["仅完全平方数有奇数个因子最终亮着"]
    C --> Z(["直接返回 floor(sqrt(n))"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[319 Bulb Switcher.js](./319%20Bulb%20Switcher.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bulb-switcher/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var bulbSwitch = function (n) {
  return Math.floor(Math.sqrt(n));
};
```

### Go

> 源码：[319 Bulb Switcher.go](./319%20Bulb%20Switcher.go)

```go
// @desc see:https://leetcode.com/problems/bulb-switcher/description/

func bulbSwitch(n int) int {
	return int(math.Sqrt(float64(n)))
}
```

### Rust

> 源码：[319 Bulb Switcher.rs](./319%20Bulb%20Switcher.rs)

```rust
// @desc see:https://leetcode.com/problems/bulb-switcher/description/

impl Solution {
    pub fn bulb_switch(n: i32) -> i32 {
        n.isqrt()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #319](https://leetcode.cn/problems/bulb-switcher/description/) · [LeetCode #319](https://leetcode.com/problems/bulb-switcher/description/)。
