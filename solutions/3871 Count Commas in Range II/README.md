# [3871. 统计范围内的逗号 II (Count Commas in Range II)](https://leetcode.cn/problems/count-commas-in-range-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-commas-in-range-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-commas-in-range-ii/description/) | 源码：[JavaScript](./3871%20Count%20Commas%20in%20Range%20II.js) · [Go](./3871%20Count%20Commas%20in%20Range%20II.go) · [Rust](./3871%20Count%20Commas%20in%20Range%20II.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>返回将所有从 <code>[1, n]</code>（包含两端）范围内的整数以<strong>&nbsp;标准&nbsp;</strong>数字格式书写时所用到的&nbsp;<strong>逗号总数</strong>。</p>

<p>在<strong>&nbsp;标准&nbsp;</strong>格式中：</p>

<ul>
	<li>从右边开始，每&nbsp;<strong>三位&nbsp;</strong>数字后插入一个逗号。</li>
	<li>位数&nbsp;<strong>少于四位&nbsp;</strong>的数字不包含逗号。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1002</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>数字 <code>"1,000"</code>、<code>"1,001"</code> 和 <code>"1,002"</code> 每个都包含一个逗号，总计 3 个逗号。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 998</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>从 1 到 998 的所有数字位数都少于四位，因此没有使用逗号。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 同样统计千分位逗号，但 $n \le 10^{15}$，一个数可能有多个逗号。
>
> 每跨过一个 $10^{3t}$ 的门槛，其后每个数都多一个逗号。
>
> 从 $x=1000$ 起每次乘 $1000$，累加 $n-x+1$，直到 $x>n$。
>
> 迭代次数为 $O(\log_{1000} n)$。

根据题目描述，我们可以得到这样的规律：

- 在 [1, 999] 范围内的数字不包含逗号；
- 在 [1,000, 999,999] 范围内的数字包含一个逗号；
- 在 [1,000,000, 999,999,999] 范围内的数字包含两个逗号；
- 依次类推。

因此，我们可以从 $x = 1000$ 开始，每次将 $x$ 乘以 1000，直到 $x$ 大于 $n$。在每次迭代中，会有 $n - x + 1$ 个数字新增包含一个逗号，我们将它们的数量累加到答案中。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> The same comma count, now with $n \le 10^{15}$, so a number may contain several commas.
>
> Each time a threshold $10^{3t}$ is crossed, every later integer gains one more comma.
>
> Start from $x=1000$, multiply by $1000$, and add $n-x+1$ until $x>n$.
>
> The loop runs $O(\log_{1000} n)$ times.

Based on the problem description, we can observe the following pattern:

- Numbers in the range [1, 999] contain no commas;
- Numbers in the range [1,000, 999,999] contain one comma;
- Numbers in the range [1,000,000, 999,999,999] contain two commas;
- And so on.

Therefore, we can start from $x = 1000$ and multiply $x$ by 1000 each time until $x$ exceeds $n$. In each iteration, there are $n - x + 1$ numbers that newly gain one comma, and we accumulate their count into the answer.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n (n ≤ 10^15)"]) --> A["初始化 ans = 0，门槛 x = 1000"]
    A --> B{"x ≤ n?"}
    B -->|"是"| C["从 x 起每数多 1 个逗号: ans += n - x + 1"]
    C --> D["门槛乘 1000: x *= 1000"]
    D --> B
    B -->|"否"| Z(["返回累计逗号总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3871 Count Commas in Range II.js](./3871%20Count%20Commas%20in%20Range%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-commas-in-range-ii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countCommas(n) {
    let ans = 0;
    for(let x = 1000; x <= n; x *= 1000){
        ans += n - x + 1;
    }
    return ans;
}
```

### Go

> 源码：[3871 Count Commas in Range II.go](./3871%20Count%20Commas%20in%20Range%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-commas-in-range-ii/description/

func countCommas(n int64) (ans int64) {
	for x := int64(1000); x <= n; x *= 1000 {
		ans += n - x + 1
	}
	return
}
```

### Rust

> 源码：[3871 Count Commas in Range II.rs](./3871%20Count%20Commas%20in%20Range%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-commas-in-range-ii/description/

impl Solution {
    pub fn count_commas(n: i64) -> i64 {
        let n = n.cast_unsigned();
        let mut result = 0;

        'b_0: {
            'b_1: {
                'b_2: {
                    'b_3: {
                        'b_4: {
                            match n {
                                0..1_000 => break 'b_0,
                                1_000..1_000_000 => break 'b_1,
                                1_000_000..1_000_000_000 => break 'b_2,
                                1_000_000_000..1_000_000_000_000 => break 'b_3,
                                1_000_000_000_000..1_000_000_000_000_000 => break 'b_4,
                                _ => {}
                            }

                            result += n - 999_999_999_999_999;
                        }

                        result += n - 999_999_999_999;
                    }

                    result += n - 999_999_999;
                }

                result += n - 999_999;
            }

            result += n - 999;
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3871](https://leetcode.cn/problems/count-commas-in-range-ii/description/) · [LeetCode #3871](https://leetcode.com/problems/count-commas-in-range-ii/description/)。
