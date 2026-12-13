# [4111. 统计一致子数组数目 I (Count Consistent Subarrays I)](https://leetcode.cn/problems/count-consistent-subarrays-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-consistent-subarrays-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-consistent-subarrays-i/description/) | 源码：[JavaScript](./4111%20Count%20Consistent%20Subarrays%20I.js) · [Go](./4111%20Count%20Consistent%20Subarrays%20I.go) · [Rust](./4111%20Count%20Consistent%20Subarrays%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个子数组中所有元素的&nbsp;<strong>按位与&nbsp;</strong>运算结果等于该子数组的&nbsp;<strong>最小值&nbsp;</strong>，则称该子数组为&nbsp;<strong>一致子数组&nbsp;</strong>。</p>

<p>返回 <code>nums</code> 中&nbsp;<strong>一致子数组&nbsp;</strong>的个数。</p>

<p><strong>子数组&nbsp;</strong>是数组中一个连续、非空的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,3,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>以下子数组是一致子数组：</p>

<table style="border: 1px solid black; text-align: center;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">包含的值</th>
			<th style="border: 1px solid black;">按位与</th>
			<th style="border: 1px solid black;">最小值</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..0]</td>
			<td style="border: 1px solid black;">[5]</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..1]</td>
			<td style="border: 1px solid black;">[3]</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[2..2]</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[3..3]</td>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1..2]</td>
			<td style="border: 1px solid black;">[3, 1]</td>
			<td style="border: 1px solid black;">3 & 1 = 1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0..2]</td>
			<td style="border: 1px solid black;">[5, 3, 1]</td>
			<td style="border: 1px solid black;">5 & 3 & 1 = 1</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，一致子数组的个数为 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>对于每个子数组，其按位与运算结果和最小值均等于 1。因此，答案为 6。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>唯一的子数组是 <code>[0]</code>，其按位与运算结果和最小值均为 0。因此，答案为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n$ 不超过 $100$。对每个子数组从头计算按位与与最小值，复杂度是 $O(n^3)$，仍在时限以内。右端点每向右扩一位，整段都会被重新计算。
>
> 子数组 $\textit{nums}[i..j]$ 的按位与与最小值都由 $\textit{nums}[i..j-1]$ 和 $\textit{nums}[j]$ 决定，右移一位时都可以用 $O(1)$ 更新。
>
> 因此固定左端点 $i$，再把右端点 $j$ 从 $i$ 扫到 $n-1$。用 $x$ 记下当前按位与，用 $y$ 记下当前最小值，并在 $x=y$ 时计数。

我们枚举左端点 $i$。令 $x$ 与 $y$ 分别为子数组 $\textit{nums}[i..j]$ 的按位与和最小值，初始时二者都等于 $\textit{nums}[i]$。右端点 $j$ 从 $i$ 走到 $n-1$，每走一步先做 $x \mathrel{\&}= \textit{nums}[j]$，再把 $y$ 更新为 $\min(y,\textit{nums}[j])$。 $x=y$ 时当前子数组一致，答案加一。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $n$ is at most $100$. Recomputing the bitwise AND and the minimum of every subarray from scratch takes $O(n^3)$ time and still fits. Each step that extends the right endpoint repeats that work over the whole segment.
>
> The bitwise AND and the minimum of $\textit{nums}[i..j]$ are determined by $\textit{nums}[i..j-1]$ together with $\textit{nums}[j]$, so each of them updates in $O(1)$ time when the right endpoint moves.
>
> Fix the left endpoint $i$ and scan the right endpoint $j$ from $i$ to $n-1$. Keep the running AND in $x$ and the running minimum in $y$, and count the subarray when $x=y$.

We enumerate the left endpoint $i$. Let $x$ and $y$ be the bitwise AND and the minimum of the subarray $\textit{nums}[i..j]$, both initially equal to $\textit{nums}[i]$. The right endpoint $j$ runs from $i$ to $n-1$. Each step sets $x \mathrel{\&}= \textit{nums}[j]$ and updates $y$ to $\min(y,\textit{nums}[j])$. When $x=y$, the current subarray is consistent and the answer increases by one.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化计数 ans = 0 并枚举左端点 i"]
    A --> B["初始化按位与 x = nums[i] 与最小值 y = nums[i]"]
    B --> C["右端点 j 从 i 扫描至 n - 1"]
    C --> D["增量更新 x &= nums[j] 与 y = min(y, nums[j])"]
    D --> E{"x == y?"}
    E -->|"是"| F["ans 加 1"]
    E -->|"否"| C
    F --> C
    C -->|"内层结束"| A
    A -->|"外层结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4111 Count Consistent Subarrays I.js](./4111%20Count%20Consistent%20Subarrays%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-consistent-subarrays-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countConsistent(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; i++){
        let x = nums[i];
        let y = x;
        for(let j = i; j < n; j++){
            x &= nums[j];
            y = Math.min(y, nums[j]);
            if (x === y) {
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[4111 Count Consistent Subarrays I.go](./4111%20Count%20Consistent%20Subarrays%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-consistent-subarrays-i/description/

func countConsistent(nums []int) int {
	n := len(nums)
	ans := 0
	for i, x := range nums {
		y := x
		for j := i; j < n; j++ {
			x &= nums[j]
			y = min(y, nums[j])
			if x == y {
				ans++
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[4111 Count Consistent Subarrays I.rs](./4111%20Count%20Consistent%20Subarrays%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-consistent-subarrays-i/description/

impl Solution {
    pub fn count_consistent(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0i32;
        for i in 0..n {
            let mut x = nums[i];
            let mut y = x;
            for &v in &nums[i..] {
                x &= v;
                y = y.min(v);
                if x == y {
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4111](https://leetcode.cn/problems/count-consistent-subarrays-i/description/) · [LeetCode #4111](https://leetcode.com/problems/count-consistent-subarrays-i/description/)。
