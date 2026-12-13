# [1716. 计算力扣银行的钱 (Calculate Money in Leetcode Bank)](https://leetcode.cn/problems/calculate-money-in-leetcode-bank/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/calculate-money-in-leetcode-bank/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculate-money-in-leetcode-bank/description/) | 源码：[JavaScript](./1716%20Calculate%20Money%20in%20Leetcode%20Bank.js) · [Go](./1716%20Calculate%20Money%20in%20Leetcode%20Bank.go) · [Rust](./1716%20Calculate%20Money%20in%20Leetcode%20Bank.rs)

## 题目描述

<p>Hercy 想要为购买第一辆车存钱。他 <strong>每天</strong> 都往力扣银行里存钱。</p>

<p>最开始，他在周一的时候存入 <code>1</code> 块钱。从周二到周日，他每天都比前一天多存入 <code>1</code> 块钱。在接下来每一个周一，他都会比 <strong>前一个周一</strong> 多存入 <code>1</code> 块钱。<span style=""> </span></p>

<p>给你 <code>n</code> ，请你返回在第 <code>n</code> 天结束的时候他在力扣银行总共存了多少块钱。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>n = 4
<b>输出：</b>10
<b>解释：</b>第 4 天后，总额为 1 + 2 + 3 + 4 = 10 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 10
<b>输出：</b>37
<b>解释：</b>第 10 天后，总额为 (1 + 2 + 3 + 4 + 5 + 6 + 7) + (2 + 3 + 4) = 37 。注意到第二个星期一，Hercy 存入 2 块钱。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>n = 20
<b>输出：</b>96
<b>解释：</b>第 20 天后，总额为 (1 + 2 + 3 + 4 + 5 + 6 + 7) + (2 + 3 + 4 + 5 + 6 + 7 + 8) + (3 + 4 + 5 + 6 + 7 + 8) = 96 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 第 $k$ 周每天比上一周多存 $1$，完整周与零头都是等差数列。 $n\le 1000$ 虽可逐日累加，闭式求和更直接。
>
> $k=\lfloor n/7\rfloor$ 个完整周的首周和为 $28$，公差 $7$；余下 $b=n\bmod 7$ 天从 $k+1$ 起连续递增。
>
> 两段分别用等差求和公式，相加即总存款。

根据题目描述，每周的存款情况如下：

```
第 1 周：1, 2, 3, 4, 5, 6, 7
第 2 周：2, 3, 4, 5, 6, 7, 8
第 3 周：3, 4, 5, 6, 7, 8, 9
...
第 k 周：k, k+1, k+2, k+3, k+4, k+5, k+6
```

存款天数为 $n$，那么完整的周数为 $k = \lfloor n / 7 \rfloor$，剩余天数为 $b = n \mod 7$。

完整的 $k$ 周的存款总额，可以通过等差数列求和公式计算：

$$
S_1 = \frac{k}{2} \times (28 + 28 + 7 \times (k - 1))
$$

剩余的 $b$ 天的存款总额，同样可以通过等差数列求和公式计算：

$$
S_2 = \frac{b}{2} \times (k + 1 + k + 1 + b - 1)
$$

最终的总存款金额为 $S = S_1 + S_2$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Math

> **Thinking**
>
> Week $k$ deposits one more each day than the previous week. Full weeks and the leftover days are arithmetic series. $n\le 1000$ allows a loop, but a closed form is immediate.
>
> There are $k=\lfloor n/7\rfloor$ full weeks starting from sum $28$ with difference $7$, and $b=n\bmod 7$ leftover days starting at $k+1$.
>
> Sum both arithmetic series.

According to the problem description, the deposit situation for each week is as follows:

```bash
Week 1: 1, 2, 3, 4, 5, 6, 7
Week 2: 2, 3, 4, 5, 6, 7, 8
Week 3: 3, 4, 5, 6, 7, 8, 9
...
Week k: k, k+1, k+2, k+3, k+4, k+5, k+6
```

Given $n$ days of deposits, the number of complete weeks is $k = \lfloor n / 7 \rfloor$, and the remaining days is $b = n \mod 7$.

The total deposit for the complete $k$ weeks can be calculated using the arithmetic sequence sum formula:

$$
S_1 = \frac{k}{2} \times (28 + 28 + 7 \times (k - 1))
$$

The total deposit for the remaining $b$ days can also be calculated using the arithmetic sequence sum formula:

$$
S_2 = \frac{b}{2} \times (k + 1 + k + 1 + b - 1)
$$

The final total deposit amount is $S = S_1 + S_2$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入总天数 n"]) --> A["计算完整周数 k = floor(n / 7) 与余数 b = n mod 7"]
    A --> B["等差求和计算 k 个完整周存款 s1（首周 28，公差 7）"]
    B --> C["等差求和计算最后 b 天存款 s2（首日 k + 1，公差 1）"]
    C --> Z(["返回 s1 + s2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1716 Calculate Money in Leetcode Bank.js](./1716%20Calculate%20Money%20in%20Leetcode%20Bank.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/calculate-money-in-leetcode-bank/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function totalMoney(n) {
    const k = n / 7 | 0;
    const b = n % 7;
    const s1 = (28 + 28 + 7 * (k - 1)) * k / 2 | 0;
    const s2 = (k + 1 + k + 1 + b - 1) * b / 2 | 0;
    return s1 + s2;
}
```

### Go

> 源码：[1716 Calculate Money in Leetcode Bank.go](./1716%20Calculate%20Money%20in%20Leetcode%20Bank.go)

```go
// @desc see:https://leetcode.com/problems/calculate-money-in-leetcode-bank/description/

func totalMoney(n int) int {
	k, b := n/7, n%7
	s1 := (28 + 28 + 7*(k-1)) * k / 2
	s2 := (k + 1 + k + 1 + b - 1) * b / 2
	return s1 + s2
}
```

### Rust

> 源码：[1716 Calculate Money in Leetcode Bank.rs](./1716%20Calculate%20Money%20in%20Leetcode%20Bank.rs)

```rust
// @desc see:https://leetcode.com/problems/calculate-money-in-leetcode-bank/description/

impl Solution {
    pub fn total_money(n: i32) -> i32 {
        let n = n.cast_unsigned();
        let weeks = n / 7;
        let days = n % 7;

        ((weeks * (7 * weeks + 2 * days + 49) + days * days + days) / 2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1716](https://leetcode.cn/problems/calculate-money-in-leetcode-bank/description/) · [LeetCode #1716](https://leetcode.com/problems/calculate-money-in-leetcode-bank/description/)。
