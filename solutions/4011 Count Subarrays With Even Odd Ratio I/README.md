# [4011. 按奇偶比统计子数组 I (Count Subarrays With Even Odd Ratio I)](https://leetcode.cn/problems/count-subarrays-with-even-odd-ratio-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`分治`、`前缀和`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-even-odd-ratio-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/description/) | 源码：[JavaScript](./4011%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20I.js) · [Go](./4011%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20I.go) · [Rust](./4011%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，以及两个整数 <code>a</code> 和 <code>b</code>。</p>

<p>对于一个<strong>&nbsp;子数组&nbsp;</strong>，定义：</p>

<ul>
	<li><code>x</code> 表示其中偶数元素的数量。</li>
	<li><code>y</code> 表示其中奇数元素的数量。</li>
</ul>

<p>子数组中偶数与奇数的比例定义为 <code>x / y</code>，其中该比例按照精确的有理数值进行比较。</p>

<p>如果一个子数组满足以下条件，则称其为<strong>&nbsp;有效子数组&nbsp;</strong>：</p>

<ul>
	<li><code>y &gt; 0</code>，并且</li>
	<li><code>x / y &lt;= a / b</code>。</li>
</ul>

<p>返回 <code>nums</code> 中有效子数组的数量。</p>

<p><strong>子数组</strong>&nbsp;是数组中一个连续的&nbsp;<strong>非空</strong>&nbsp;元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,2], a = 3, b = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>以下子数组是有效的：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">偶数数量</th>
			<th style="border: 1px solid black;">奇数数量</th>
			<th style="border: 1px solid black;">比例</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..0]</code></td>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>0 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..1]</code></td>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>1 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..2]</code></td>
			<td style="border: 1px solid black;"><code>[1, 2, 1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>1 / 2</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..3]</code></td>
			<td style="border: 1px solid black;"><code>[1, 2, 1, 2]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>2 / 2</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[1..2]</code></td>
			<td style="border: 1px solid black;"><code>[2, 1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>1 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[2..2]</code></td>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>0 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[2..3]</code></td>
			<td style="border: 1px solid black;"><code>[1, 2]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>1 / 1</code></td>
		</tr>
	</tbody>
</table>

<p>因此，有效子数组的数量为 7。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,1], a = 2, b = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>以下子数组是有效的：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">元素</th>
			<th style="border: 1px solid black;">偶数数量</th>
			<th style="border: 1px solid black;">奇数数量</th>
			<th style="border: 1px solid black;">比例</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[0..2]</code></td>
			<td style="border: 1px solid black;"><code>[2,2,1]</code></td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>2 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[1..2]</code></td>
			<td style="border: 1px solid black;"><code>[2,1]</code></td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>1 / 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>nums[2..2]</code></td>
			<td style="border: 1px solid black;"><code>[1]</code></td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>0 / 1</code></td>
		</tr>
	</tbody>
</table>

<p>因此，有效子数组的数量为 3。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,2], a = 1, b = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>每个子数组中的奇数数量都为 0，因此没有子数组满足条件。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= a, b &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举子数组

> **思考**
>
> $n\le 1000$，子数组个数为 $O(n^2)$，枚举左右端点可以承受。
>
> 固定左端再向右扩展时，用一个计数器维护奇数个数 $y$，偶数个数即为长度减 $y$。条件 $\frac{x}{y}\le\frac{a}{b}$ 只在 $y>0$ 时有意义，与代码中的实数比较一致； $y=0$ 的子数组直接跳过。
>
> 无需前缀和或树状数组，双重循环即可统计。

我们枚举子数组的左端点 $i$，然后向右扩展右端点 $j$，同时维护子数组中奇数的个数 $y$，那么偶数的个数为 $x = j - i + 1 - y$。

如果 $y > 0$ 且 $\frac{x}{y} \le \frac{a}{b}$，那么该子数组是有效子数组。为了避免浮点数运算带来的精度问题，我们可以将条件转化为等价的整数比较 $x \times b \le y \times a$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumerate Subarrays

> **Thinking**
>
> For $n\le 1000$ there are $O(n^2)$ subarrays, so enumerating both endpoints is acceptable.
>
> With the left end fixed we extend the right end, counting odd entries $y$; the even count is the length minus $y$. The test $\frac{x}{y}\le\frac{a}{b}$ is meaningful only for $y>0$, matching the floating-point comparison in the code, and subarrays with $y=0$ are skipped.
>
> Prefix sums and Fenwick trees are unnecessary; the double loop already counts every valid subarray.

We enumerate the left endpoint $i$ of the subarray, then extend the right endpoint $j$ to the right while maintaining the count of odd numbers $y$ in the subarray. The count of even numbers is then $x = j - i + 1 - y$.

If $y > 0$ and $\frac{x}{y} \le \frac{a}{b}$, the subarray is valid. To avoid precision issues from floating-point arithmetic, we can transform the condition into the equivalent integer comparison $x \times b \le y \times a$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标比值 a, b"]) --> A["外层循环枚举子数组左端点 i"]
    A --> B["初始化奇数计数 y=0, 内层右扩 j"]
    B --> C["更新 y 与偶数个数 x = j - i + 1 - y"]
    C --> D{"y 大于 0 且 x*b ≤ y*a?"}
    D -->|"是"| E["合法子数组计数 ans 加 1"]
    D -->|"否"| F{"右端点 j 是否到达末尾?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回满足条件子数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4011 Count Subarrays With Even Odd Ratio I.js](./4011%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function countRatioSubarrays(nums, a, b) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; i++){
        let y = 0;
        for(let j = i; j < n; j++){
            y += nums[j] % 2;
            const x = j - i + 1 - y;
            if (y > 0 && x * b <= y * a) {
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[4011 Count Subarrays With Even Odd Ratio I.go](./4011%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/description/

func countRatioSubarrays(nums []int, a int, b int) int {
	n := len(nums)
	var ans int64 = 0

	for i := 0; i < n; i++ {
		y := 0

		for j := i; j < n; j++ {
			y += nums[j] % 2
			x := j - i + 1 - y

			if y > 0 && int64(x)*int64(b) <= int64(y)*int64(a) {
				ans++
			}
		}
	}

	return int(ans)
}
```

### Rust

> 源码：[4011 Count Subarrays With Even Odd Ratio I.rs](./4011%20Count%20Subarrays%20With%20Even%20Odd%20Ratio%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/description/

impl Solution {
    pub fn count_ratio_subarrays(nums: Vec<i32>, a: i32, b: i32) -> i32 {
        let n = nums.len();
        let mut ans = 0i64;
        let (a, b) = (a as i64, b as i64);

        for i in 0..n {
            let mut y = 0i64;
            for j in i..n {
                y += (nums[j] & 1) as i64;
                let x = (j - i + 1) as i64 - y;
                if y > 0 && x * b <= y * a {
                    ans += 1;
                }
            }
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4011](https://leetcode.cn/problems/count-subarrays-with-even-odd-ratio-i/description/) · [LeetCode #4011](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/description/)。
