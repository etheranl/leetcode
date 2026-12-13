# [4121. 使数组中所有元素相等的最小成本 (Minimum Cost to Make All Array Elements Equal)](https://leetcode.cn/problems/minimum-cost-to-make-all-array-elements-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-make-all-array-elements-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/description/) | 源码：[JavaScript](./4121%20Minimum%20Cost%20to%20Make%20All%20Array%20Elements%20Equal.js) · [Go](./4121%20Minimum%20Cost%20to%20Make%20All%20Array%20Elements%20Equal.go) · [Rust](./4121%20Minimum%20Cost%20to%20Make%20All%20Array%20Elements%20Equal.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>你可以从以下操作中 <strong>任意</strong> 选择，执行 <strong>任意</strong> 次，顺序 <strong>任意</strong>。</p>

<ul>
	<li><strong>前缀操作</strong>：选择一个满足 <code>0 &lt; i &lt; n - 1</code> 的下标 <code>i</code>，将下标从 0 到 <code>i - 1</code> 的 <strong>所有</strong> 元素设为 <code>nums[i]</code>。该操作的成本为 <code>i * nums[i]</code>。</li>
	<li><strong>后缀操作</strong>：选择一个满足 <code>0 &lt; i &lt; n - 1</code> 的下标 <code>i</code>，将下标从 <code>i + 1</code> 到 <code>n - 1</code> 的 <strong>所有</strong> 元素设为 <code>nums[i]</code>。该操作的成本为 <code>(n - i - 1) * nums[i]</code>。</li>
</ul>

<p>操作的成本根据 <code>nums[i]</code> 的 <strong>当前</strong> 值计算。所选前缀或后缀中的每个元素都计入成本，即使该元素已经等于 <code>nums[i]</code>。</p>

<p>返回使 <code>nums</code> 中 <strong>所有</strong> 元素都相等所需的 <strong>最小总成本</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>以下是一种达到最小成本的操作序列：</p>

<table style="border: 1px solid black; text-align: center;">
	<thead style="text-align: center;">
		<tr>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">修改后的 nums</th>
			<th style="border: 1px solid black;">成本</th>
		</tr>
	</thead>
	<tbody style="text-align: center;">
		<tr>
			<td style="border: 1px solid black;">[1, 2, 3]</td>
			<td style="border: 1px solid black;">后缀</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1, 2, 2]</td>
			<td style="border: 1px solid black;">(3 - 1 - 1) * 2 = 2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[1, 2, 2]</td>
			<td style="border: 1px solid black;">前缀</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[2, 2, 2]</td>
			<td style="border: 1px solid black;">1 * 2 = 2</td>
		</tr>
	</tbody>
</table>

<p>因此，总成本为 <code>2 + 2 = 4</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,3,3,6,3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>以下是一种达到最小成本的操作序列：</p>

<table style="border: 1px solid black; text-align: center;">
	<thead style="text-align: center;">
		<tr>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">修改后的 nums</th>
			<th style="border: 1px solid black;">成本</th>
		</tr>
	</thead>
	<tbody style="text-align: center;">
		<tr>
			<td style="border: 1px solid black;">[3, 3, 3, 6, 3, 3]</td>
			<td style="border: 1px solid black;">后缀</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[3, 3, 3, 3, 3, 3]</td>
			<td style="border: 1px solid black;">(6 - 2 - 1) * 3 = 9</td>
		</tr>
	</tbody>
</table>

<p>因此，总成本为 9。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,4,4,5,4,4,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">20</span></p>

<p><strong>解释：</strong></p>

<p>以下是一种达到最小成本的操作序列：</p>

<table style="border: 1px solid black; text-align: center;">
	<thead style="text-align: center;">
		<tr>
			<th style="border: 1px solid black;">nums</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">i</th>
			<th style="border: 1px solid black;">修改后的 nums</th>
			<th style="border: 1px solid black;">成本</th>
		</tr>
	</thead>
	<tbody style="text-align: center;">
		<tr>
			<td style="border: 1px solid black;">[3, 4, 4, 5, 4, 4, 3]</td>
			<td style="border: 1px solid black;">前缀</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">[4, 4, 4, 4, 4, 4, 3]</td>
			<td style="border: 1px solid black;">4 * 4 = 16</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[4, 4, 4, 4, 4, 4, 3]</td>
			<td style="border: 1px solid black;">后缀</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">[4, 4, 4, 4, 4, 4, 4]</td>
			<td style="border: 1px solid black;">(7 - 5 - 1) * 4 = 4</td>
		</tr>
	</tbody>
</table>

<p>因此，总成本为 <code>16 + 4 = 20</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> $n$ 达到 $10^5$，操作可以反复执行，枚举操作序列无法通过。前缀操作和后缀操作都只能选下标 $1$ 到 $n-2$，并且一次改掉的是整段前缀或整段后缀。
>
> 操作只会把已经存在的值复制出去，所以最终全数组相等时，这个公共值必须是原数组里某个可操作下标上的值。
>
> 一段连续相等的区间 $[l, r]$ 只要与 $(0, n-1)$ 相交，区间外的位置就可以由这段里的可操作下标覆盖。左侧有 $l$ 个位置，右侧有 $n-r-1$ 个位置，成本是这两侧的长度之和乘上这段的值。
>
> 同一段再缩短，外侧只会更长。于是按相等段扫描，用 $l$ 和 $r$ 记下每段两端，取合法段成本的最小值。

我们用 $l$ 表示当前相等段的起点，初始为 $0$。 $r$ 从左到右扫描 $\textit{nums}$，当前元素记为 $x$。当 $r=n-1$，或 $x\neq\textit{nums}[r+1]$ 时， $[l, r]$ 构成一段连续相等的区间。

这段与开区间 $(0, n-1)$ 相交，也就是 $r>0$ 且 $l<n-1$ 时，区间外共有 $l+n-r-1$ 个位置。 $l>0$ 时，下标 $l$ 上的前缀操作覆盖左侧 $l$ 个位置； $r<n-1$ 时，下标 $r$ 上的后缀操作覆盖右侧 $n-r-1$ 个位置。成本为 $(l+n-r-1)\cdot x$。整段已经覆盖整个数组时，两侧都是空的，成本为 $0$。处理完后把 $l$ 更新为 $r+1$。

答案是所有合法段成本的最小值。同一个值被分成多段时，一次前缀或后缀总会覆盖整侧，扩展其中成本较小的一段已经付过外侧的费用，再拼接另一段不会更低。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> $n$ can be $10^5$, and the operations may be repeated, so searching operation sequences does not fit the limit. A prefix or suffix operation can choose only an index from $1$ to $n-2$, and it rewrites an entire prefix or an entire suffix.
>
> An operation only copies a value that is already present. When every element is equal, that common value must be the original value at some operable index.
>
> A contiguous run $[l, r]$ that overlaps $(0, n-1)$ can cover every outside position from an operable index inside the run. There are $l$ positions on the left and $n-r-1$ on the right, so the cost is that total length times the run's value. A shorter piece of the same run only increases the outside length.
>
> Scan the equal runs with $l$ and $r$, and keep the minimum cost among the runs that overlap an operable index.

Let $l$ be the start of the current equal run, initially $0$. Scan $\textit{nums}$ from left to right with $r$, and let $x$ be the current value. When $r=n-1$, or $x\neq\textit{nums}[r+1]$, the range $[l, r]$ is one contiguous run.

The run overlaps the open interval $(0, n-1)$ when $r>0$ and $l<n-1$. There are then $l+n-r-1$ positions outside the run. If $l>0$, the prefix operation at index $l$ covers the $l$ positions on the left. If $r<n-1$, the suffix operation at index $r$ covers the $n-r-1$ positions on the right. The cost is $(l+n-r-1)\cdot x$. If the run already covers the whole array, both sides are empty and the cost is $0$. After the run is handled, set $l$ to $r+1$.

The answer is the minimum cost over these runs. If the same value is split into several runs, one prefix or suffix still covers a whole side. Extending the cheaper run already pays for every outside position, and joining another run does not lower that cost.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化最小成本 ans = MAX_SAFE_INTEGER 与左端 l = 0"]
    A --> B["右指针 r 遍历数组划分极长连续相等段 [l, r]"]
    B --> C{"当前段与内部下标 (0, n - 1) 相交?"}
    C -->|"是"| D["计算覆写两侧前后缀代价 (l + n - r - 1) × nums[r] 更新 ans"]
    C -->|"否"| E["跳过纯边界单点段"]
    D --> F["重置 l = r + 1"]
    E --> F
    F --> B
    B -->|"遍历完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4121 Minimum Cost to Make All Array Elements Equal.js](./4121%20Minimum%20Cost%20to%20Make%20All%20Array%20Elements%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minCost(nums) {
    const n = nums.length;
    let ans = Number.MAX_SAFE_INTEGER;
    let l = 0;
    for(let r = 0; r < n; r++){
        const x = nums[r];
        if (r === n - 1 || x !== nums[r + 1]) {
            if (r > 0 && l < n - 1) {
                ans = Math.min(ans, (l + n - r - 1) * x);
            }
            l = r + 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[4121 Minimum Cost to Make All Array Elements Equal.go](./4121%20Minimum%20Cost%20to%20Make%20All%20Array%20Elements%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/description/

func minCost(nums []int) int64 {
	n := len(nums)
	ans := int64(math.MaxInt64)
	l := 0
	for r, x := range nums {
		if r == n-1 || x != nums[r+1] {
			if r > 0 && l < n-1 {
				ans = min(ans, int64(l+n-r-1)*int64(x))
			}
			l = r + 1
		}
	}
	return ans
}
```

### Rust

> 源码：[4121 Minimum Cost to Make All Array Elements Equal.rs](./4121%20Minimum%20Cost%20to%20Make%20All%20Array%20Elements%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>) -> i64 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let (&[first, second], rest) = nums.split_first_chunk::<2>().unwrap();
        let mut prev = second;
        let mut length = 1 + u64::from(first == second);
        let mut result = u64::MAX;
        let n = nums.len() as u64;

        for &num in rest {
            if num == prev {
                length += 1;
            } else {
                result = result.min(u64::from(prev) * (n - length));

                prev = num;
                length = 1;
            }
        }

        if length != 1 {
            result = result.min(u64::from(prev) * (n - length));
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4121](https://leetcode.cn/problems/minimum-cost-to-make-all-array-elements-equal/description/) · [LeetCode #4121](https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/description/)。
