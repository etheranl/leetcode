# [4117. 求和操作以后的最小极差 (Minimum Range After Sum Operations)](https://leetcode.cn/problems/minimum-range-after-sum-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-range-after-sum-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-range-after-sum-operations/description/) | 源码：[JavaScript](./4117%20Minimum%20Range%20After%20Sum%20Operations.js) · [Go](./4117%20Minimum%20Range%20After%20Sum%20Operations.go) · [Rust](./4117%20Minimum%20Range%20After%20Sum%20Operations.rs)

## 题目描述

<p>给你三个整数 <code>a</code>、<code>b</code> 和 <code>c</code>。</p>

<p>你可以执行以下操作 <strong>任意</strong> 次（包括零次）：</p>

<ul>
	<li>选择三个整数中的一个，并将其 <strong>替换</strong> 为另外两个整数之和。另外两个整数保持不变。</li>
</ul>

<p>三个整数的 <strong>极差</strong> 定义为 <strong>最大值</strong> 与 <strong>最小值</strong> 之差。</p>

<p>返回执行任意次操作后可以得到的 <strong>最小极差</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = 9, b = 2, c = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>一种得到最小极差的操作序列如下：</p>

<ul>
	<li>将 <code>a</code> 设为 <code>b + c = 2 + 5 = 7</code>。此时三个整数为 <code>a = 7</code>，<code>b = 2</code>，<code>c = 5</code>。</li>
	<li>三个整数的极差为 <code>max(7, 2, 5) - min(7, 2, 5) = 7 - 2 = 5</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = 5, b = 7, c = 6</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>不执行任何操作，三个整数的极差为 <code>max(5, 7, 6) - min(5, 7, 6) = 7 - 5 = 2</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">a = 3, b = 3, c = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>不执行任何操作，三个整数的极差为 <code>max(3, 3, 3) - min(3, 3, 3) = 3 - 3 = 0</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a, b, c &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 每次操作都把一个数换成另外两个正数之和，数值可以继续增大，枚举全部操作序列没有自然的终点。
>
> 极差等于最大值减去最小值。换出来的数不小于留下来的两个数，最小值不会下降，所以极差要变小，只能把最大值降下来。
>
> 将三个数排序后，只有把最大数换成另外两个数之和才可能降低最大值，换完后的极差等于中间那个数。替换最小数或中间数都会抬高最大值，而替换最大数之后再操作也不会得到更小的极差。因此比较原极差和排序后的中间数即可。

我们将 $a$、 $b$、 $c$ 放入 $\textit{nums}$ 并从小到大排序，于是 $\textit{nums}[0]\le\textit{nums}[1]\le\textit{nums}[2]$。

不操作时，极差为 $\textit{nums}[2]-\textit{nums}[0]$。三个数均为正整数，一次操作得到的新数不小于留下来的任意一个，因此最小值不会下降。最小值不下降时，只有把最大数换成另外两个数之和才可能减小极差，新的三个数为 $\textit{nums}[0]$、 $\textit{nums}[1]$、 $\textit{nums}[0]+\textit{nums}[1]$，极差等于 $\textit{nums}[1]$。若这个和仍然不小于原来的最大数，最大值没有下降。此后再操作，新的最大值至少为 $\textit{nums}[0]+\textit{nums}[1]$，极差不会更小。把最小数或中间数换成另外两个数之和，新数大于原来的最大数，极差也不会更小。

因此答案是 $\min(\textit{nums}[2]-\textit{nums}[0], \textit{nums}[1])$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Each operation replaces one integer by the sum of the other two positive integers. The values can keep growing, so enumerating every sequence of operations has no natural stopping point.
>
> The range is the maximum minus the minimum. A replacement is at least as large as either integer that stays, so the minimum never decreases. A smaller range then has to come from a smaller maximum.
>
> After the three integers are sorted, the only replacement that can lower the maximum writes the sum of the other two in its place, and the resulting range is the middle value. Replacing the smallest or the middle value raises the maximum, and further operations after replacing the maximum cannot produce a smaller range. The answer is the smaller of the original range and that middle value.

Store $a$, $b$, and $c$ in $\textit{nums}$ and sort them, so $\textit{nums}[0]\le\textit{nums}[1]\le\textit{nums}[2]$.

With no operation, the range is $\textit{nums}[2]-\textit{nums}[0]$. All three integers are positive. An operation replaces the chosen integer by the sum of the other two, so the new integer is at least as large as either integer that remains, and the minimum never decreases. Once the minimum cannot decrease, the range can shrink only when the maximum is replaced by the sum of the other two. The triple becomes $\textit{nums}[0]$, $\textit{nums}[1]$, and $\textit{nums}[0]+\textit{nums}[1]$, and the range equals $\textit{nums}[1]$. If that sum is still at least the old maximum, the maximum does not fall. Another operation from there makes the new maximum at least $\textit{nums}[0]+\textit{nums}[1]$, so the range is not smaller. Replacing the smallest or the middle integer by the sum of the other two produces a value greater than the old maximum, so that range is not smaller either.

The answer is therefore $\min(\textit{nums}[2]-\textit{nums}[0], \textit{nums}[1])$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三个正整数 a、b、c"]) --> A["放入数组并升序排序得 nums[0] ≤ nums[1] ≤ nums[2]"]
    A --> B["计算原始极差 nums[2] - nums[0]"]
    B --> C["将最大数替换为另外两数之和后新极差恰好为 nums[1]"]
    C --> Z(["返回 min(nums[2] - nums[0], nums[1])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4117 Minimum Range After Sum Operations.js](./4117%20Minimum%20Range%20After%20Sum%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-range-after-sum-operations/description/
 */

/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
function minRange(a, b, c) {
    const nums = [
        a,
        b,
        c
    ].sort((a, b)=>a - b);
    return Math.min(nums[2] - nums[0], nums[1]);
}
```

### Go

> 源码：[4117 Minimum Range After Sum Operations.go](./4117%20Minimum%20Range%20After%20Sum%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/minimum-range-after-sum-operations/description/

func minRange(a int, b int, c int) int {
	nums := []int{a, b, c}
	sort.Ints(nums)
	return min(nums[2]-nums[0], nums[1])
}
```

### Rust

> 源码：[4117 Minimum Range After Sum Operations.rs](./4117%20Minimum%20Range%20After%20Sum%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-range-after-sum-operations/description/

impl Solution {
    pub fn min_range(a: i32, b: i32, c: i32) -> i32 {
        let mut a = a.cast_unsigned();
        let mut b = b.cast_unsigned();
        let mut c = c.cast_unsigned();

        if b < a {
            (a, b) = (b, a);
        }

        if c < b {
            if c < a {
                (a, b, c) = (c, a, b);
            } else {
                (b, c) = (c, b);
            }
        }

        b.min(c - a).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4117](https://leetcode.cn/problems/minimum-range-after-sum-operations/description/) · [LeetCode #4117](https://leetcode.com/problems/minimum-range-after-sum-operations/description/)。
