# [3945. 计算数字频率得分 (Digit Frequency Score)](https://leetcode.cn/problems/digit-frequency-score/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/digit-frequency-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/digit-frequency-score/description/) | 源码：[JavaScript](./3945%20Digit%20Frequency%20Score.js) · [Go](./3945%20Digit%20Frequency%20Score.go) · [Rust](./3945%20Digit%20Frequency%20Score.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p><code>n</code> 的<strong>&nbsp;得分&nbsp;</strong>定义为：对所有&nbsp;<strong>不同</strong>&nbsp;数字 <code>d</code>，计算 <code>d * freq(d)</code> 的总和，其中 <code>freq(d)</code> 表示数字 <code>d</code> 在 <code>n</code> 中出现的次数。</p>

<p>返回一个整数，表示 <code>n</code> 的得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 122</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数字 1 出现 1 次，贡献为 <code>1 * 1 = 1</code>。</li>
	<li>数字 2 出现 2 次，贡献为 <code>2 * 2 = 4</code>。</li>
	<li>因此，<code>n</code> 的得分为 <code>1 + 4 = 5</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 101</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数字 0 出现 1 次，贡献为 <code>0 * 1 = 0</code>。</li>
	<li>数字 1 出现 2 次，贡献为 <code>1 * 2 = 2</code>。</li>
	<li>因此，<code>n</code> 的得分为 2。</li>
</ul>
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
> 题面将得分定义为各位数字之和。不断对 $10$ 取模并整除，累加余数即可，直至 $n$ 变为 $0$。
>
> 位数为 $O(\log n)$，无需转字符串。

题目相当于求一个数的各个位数字之和。我们可以通过不断取模和除以 10 来获取每一位的数字，并累加到答案中。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $\log n$ 是数字 $n$ 的位数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The score is the sum of decimal digits. Repeatedly take $n\bmod 10$ and divide by $10$ until $n$ becomes $0$.
>
> That is $O(\log n)$ and needs no string conversion.

The problem is equivalent to finding the sum of each digit of a number. We can obtain each digit by repeatedly taking the modulus and dividing by 10, and accumulate the result.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $\log n$ is the number of digits in $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["初始化各位数字和 ans = 0"]
    A --> B{"n 是否大于 0?"}
    B -->|"是"| C["取末位 n % 10 累加至 ans 并令 n = ⌊n / 10⌋"]
    C --> B
    B -->|"否"| Z(["返回频率得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3945 Digit Frequency Score.js](./3945%20Digit%20Frequency%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/digit-frequency-score/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function digitFrequencyScore(n) {
    let ans = 0;
    for(; n; n = Math.floor(n / 10)){
        ans += n % 10;
    }
    return ans;
}
```

### Go

> 源码：[3945 Digit Frequency Score.go](./3945%20Digit%20Frequency%20Score.go)

```go
// @desc see:https://leetcode.com/problems/digit-frequency-score/description/

func digitFrequencyScore(n int) (ans int) {
	for ; n > 0; n /= 10 {
		ans += n % 10
	}
	return
}
```

### Rust

> 源码：[3945 Digit Frequency Score.rs](./3945%20Digit%20Frequency%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/digit-frequency-score/description/

impl Solution {
    pub fn digit_frequency_score(n: i32) -> i32 {
        let mut n = n.cast_unsigned();
        let mut result = 0;

        while n != 0 {
            result += n % 10;
            n /= 10;
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3945](https://leetcode.cn/problems/digit-frequency-score/description/) · [LeetCode #3945](https://leetcode.com/problems/digit-frequency-score/description/)。
