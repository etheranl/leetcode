# [3723. 数位平方和的最大值 (Maximize Sum of Squares of Digits)](https://leetcode.cn/problems/maximize-sum-of-squares-of-digits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-sum-of-squares-of-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-sum-of-squares-of-digits/description/) | 源码：[JavaScript](./3723%20Maximize%20Sum%20of%20Squares%20of%20Digits.js) · [Go](./3723%20Maximize%20Sum%20of%20Squares%20of%20Digits.go) · [Rust](./3723%20Maximize%20Sum%20of%20Squares%20of%20Digits.rs)

## 题目描述

<p>给你两个&nbsp;<strong>正&nbsp;</strong>整数 <code>num</code> 和 <code>sum</code>。</p>

<p>如果一个正整数 <code>n</code> 满足以下两个条件，则称其为 <strong>好整数</strong>&nbsp;：</p>

<ul>
	<li><code>n</code> 的位数 <strong>恰好</strong> 为 <code>num</code>。</li>
	<li><code>n</code> 的各位数字之和 <strong>恰好</strong>&nbsp;为 <code>sum</code>。</li>
</ul>

<p>一个 <strong>好整数</strong>&nbsp;<code>n</code> 的 <strong>分数&nbsp;</strong>定义为 <code>n</code> 的各位数字的平方和。</p>

<p>返回一个 <strong>字符串</strong>&nbsp;，表示能获得 <strong>最大</strong><strong>分数&nbsp;</strong>的<b> </b><strong>好整数</strong>&nbsp;<code>n</code>。如果有多个可能的整数，返回&nbsp;<strong>最大&nbsp;</strong>的那个。如果不存在这样的整数，返回一个空字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">num = 2, sum = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">"30"</span></p>

<p><strong>解释:</strong></p>

<p>有 3 个好整数：12、21 和 30。</p>

<ul>
	<li>12 的分数是 <code>1<sup>2</sup> + 2<sup>2</sup> = 5</code>。</li>
	<li>21 的分数是 <code>2<sup>2</sup> + 1<sup>2</sup> = 5</code>。</li>
	<li>30 的分数是 <code>3<sup>2</sup> + 0<sup>2</sup> = 9</code>。</li>
</ul>

<p>最大分数是 9，由好整数 30 获得。因此，答案是 <code>"30"</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">num = 2, sum = 17</span></p>

<p><strong>输出:</strong> <span class="example-io">"98"</span></p>

<p><strong>解释:</strong></p>

<p>有两个好整数：89 和 98。</p>

<ul>
	<li>89 的分数是 <code>8<sup>2</sup> + 9<sup>2</sup> = 145</code>。</li>
	<li>98 的分数是 <code>9<sup>2</sup> + 8<sup>2</sup> = 145</code>。</li>
</ul>

<p>最大分数是 145。获得此分数的最大好整数是 98。因此，答案是 <code>"98"</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">num = 1, sum = 10</span></p>

<p><strong>输出:</strong> <span class="example-io">""</span></p>

<p><strong>解释:</strong></p>

<p>不存在恰好有 1 位数字且各位数字之和为 10 的整数。因此，答案是 <code>""</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= sum &lt;= 2 * 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 直接枚举所有恰好 $\textit{num}$ 位、数位和为 $\textit{sum}$ 的整数并比较分数，在 $\textit{num}$ 达到 $2\times 10^5$ 时无法完成。候选规模随位数指数增长，而平方和仍与数字的分布有关，比较本身成为瓶颈。由于平方在非负整数上是凸函数，总和固定时数字越集中平方和越大，最优的数字多重集只能是尽可能多的 $9$ 再加上至多一个余数。我们把这些较大的数字从高位写起：平方和不变，同时在所有同分整数中取到数值最大者，因此答案可以按这一顺序直接拼成字符串。

如果 $\textit{num} \times 9 < \textit{sum}$，则不存在符合要求的好整数，返回空字符串。

否则，我们可以尽可能多地使用数字 $9$ 来组成好整数，因为 $9$ 的平方最大，可以使分数最大化。具体地，我们计算 $\textit{sum}$ 中包含多少个 $9$，记为 $k$，以及剩余的部分 $s = \textit{sum} - 9 \times k$。然后，我们构造好整数的前 $k$ 位为 $9$，如果 $s > 0$，则在后面添加一位数字 $s$，最后用 $0$ 补齐到总共 $\textit{num}$ 位。

时间复杂度 $O(\textit{num})$，空间复杂度 $O(\textit{num})$。其中 $\textit{num}$ 是好整数的位数。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Enumerating every $\textit{num}$-digit integer whose digits sum to $\textit{sum}$ and then comparing scores cannot finish when $\textit{num}$ reaches $2\times 10^5$. The candidate set grows exponentially with the length, and the score still depends on how the digits are spread out, so the comparison itself is the bottleneck. Squaring is convex on the non-negative integers, so a fixed sum produces a larger sum of squares when the digits are concentrated; the optimal multiset is therefore as many $9$s as possible plus at most one remainder. Writing those larger digits from the high end leaves the score unchanged and selects the numerically largest integer among ties, which is why the answer is assembled directly in that order.

If $\textit{num} \times 9 < \textit{sum}$, then there is no valid good integer, so we return an empty string.

Otherwise, we can use as many digits $9$ as possible to form the good integer, since $9^2$ is the largest and will maximize the score. Specifically, we calculate how many $9$s are contained in $\textit{sum}$, denoted as $k$, and the remaining part $s = \textit{sum} - 9 \times k$. Then, we construct the good integer with the first $k$ digits as $9$. If $s > 0$, we append a digit $s$ at the end, and finally pad with $0$s to reach a total of $\textit{num}$ digits.

The time complexity is $O(\textit{num})$, and the space complexity is $O(\textit{num})$, where $\textit{num}$ is the number of digits in the good integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入位数 num 与数位和 sum"]) --> A{"num * 9 小于 sum?"}
    A -->|"是"| B(["无法构造，返回空串"])
    A -->|"否"| C["计算 9 的个数 k = sum / 9 与余数 s = sum % 9"]
    C --> D["高位依次填入 k 个 9 与余数 s（若 s 大于 0）"]
    D --> E["剩余低位全部补 0 至总长 num"]
    E --> Z(["返回构造的最大数字串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3723 Maximize Sum of Squares of Digits.js](./3723%20Maximize%20Sum%20of%20Squares%20of%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-sum-of-squares-of-digits/description/
 */

/**
 * @param {number} num
 * @param {number} sum
 * @return {string}
 */
var maxSumOfSquares = function (num, sum) {
    if (num * 9 < sum) {
        return '';
    }
    const k = Math.floor(sum / 9);
    const s = sum % 9;
    let ans = '9'.repeat(k);
    if (s > 0) {
        ans += String.fromCharCode('0'.charCodeAt(0) + s);
    }
    if (ans.length < num) {
        ans += '0'.repeat(num - ans.length);
    }
    return ans;
};
```

### Go

> 源码：[3723 Maximize Sum of Squares of Digits.go](./3723%20Maximize%20Sum%20of%20Squares%20of%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/maximize-sum-of-squares-of-digits/description/

func maxSumOfSquares(num int, sum int) string {
	if num*9 < sum {
		return ""
	}

	k, s := sum/9, sum%9
	ans := strings.Repeat("9", k)
	if s > 0 {
		ans += string('0' + byte(s))
	}
	if len(ans) < num {
		ans += strings.Repeat("0", num-len(ans))
	}

	return ans
}
```

### Rust

> 源码：[3723 Maximize Sum of Squares of Digits.rs](./3723%20Maximize%20Sum%20of%20Squares%20of%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-sum-of-squares-of-digits/description/

impl Solution {
    pub fn max_sum_of_squares(num: i32, sum: i32) -> String {
        if num * 9 < sum {
            return String::new();
        }
        let k = sum / 9;
        let s = sum % 9;
        let mut ans = "9".repeat(k as usize);
        if s > 0 {
            ans.push((b'0' + s as u8) as char);
        }
        if ans.len() < num as usize {
            ans.push_str(&"0".repeat(num as usize - ans.len()));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3723](https://leetcode.cn/problems/maximize-sum-of-squares-of-digits/description/) · [LeetCode #3723](https://leetcode.com/problems/maximize-sum-of-squares-of-digits/description/)。
