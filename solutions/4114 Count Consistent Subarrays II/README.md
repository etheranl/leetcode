# [4114. 统计一致子数组数目 II (Count Consistent Subarrays II)](https://leetcode.cn/problems/count-consistent-subarrays-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-consistent-subarrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-consistent-subarrays-ii/description/) | 源码：[JavaScript](./4114%20Count%20Consistent%20Subarrays%20II.js) · [Go](./4114%20Count%20Consistent%20Subarrays%20II.go) · [Rust](./4114%20Count%20Consistent%20Subarrays%20II.rs)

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
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> $n$ 达到 $2\times 10^5$，逐个枚举子数组并比较按位与与最小值，复杂度至少是 $O(n^2)$，无法通过。
>
> 按位与是每个元素的子掩码，因此不会大于最小值。二者相等，当且仅当区间中每个值都按位包含这个最小值。每个一致子数组的最小值都有唯一的最右下标。
>
> 按位包含可以传递：若 $a$ 包含 $b$ 且 $b$ 包含 $c$，则 $a$ 包含 $c$。位置 $i$ 向左延伸到最近一个不包含 $\textit{nums}[i]$ 的下标为止，向右则停在下一个相等值或不包含 $\textit{nums}[i]$ 的下标之前。
>
> 两次单调栈按这个顺序弹出已被当前值按位包含的下标，得到左右边界。每个下标进出栈一次，贡献是两端可选位置个数的乘积。

若 $(a \mathrel{\&} b)=b$，称 $a$ 按位包含 $b$，此时 $a\ge b$。子数组的按位与是每个元素的子掩码，因而不会大于最小值。按位与等于最小值，当且仅当区间中每个元素都按位包含该最小值。

我们把每个一致子数组记在它的最小值最靠右的位置 $i$ 上，并令 $x=\textit{nums}[i]$。

从左向右扫描，用栈保存下标。栈顶按位包含 $x$ 时持续弹出，再把 $i$ 入栈。弹出后若栈不空，栈顶就是 $\textit{left}[i]$，即 $i$ 左侧最近一个不按位包含 $x$ 的下标；栈空则 $\textit{left}[i]=-1$。按位包含可以传递，被更早弹出的下标不会挡住更右侧的元素，因此 $(\textit{left}[i], i)$ 中每个值都按位包含 $x$。

再从右向左扫描。栈顶不等于 $x$ 且按位包含 $x$ 时持续弹出。栈空则令 $\textit{right}=n$，否则令 $\textit{right}$ 为栈顶，然后把 $i$ 入栈。 $\textit{right}$ 是 $i$ 右侧最近一个等于 $x$ 或不按位包含 $x$ 的下标。于是 $(i, \textit{right})$ 中每个值都按位包含 $x$，并且都不等于 $x$。

左端点可以取 $(\textit{left}[i], i]$ 中的任意下标，右端点可以取 $[i, \textit{right})$ 中的任意下标，共 $(i-\textit{left}[i])\times(\textit{right}-i)$ 个子数组。这些子数组中每个元素都按位包含 $x$，最小值与按位与都等于 $x$，并且 $i$ 是该最小值的最右位置。把这份贡献加入答案。

每个下标在两次扫描中各进出栈至多一次。时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> $n$ reaches $2\times 10^5$. Enumerating every subarray and comparing its bitwise AND with its minimum takes at least $O(n^2)$ time, which is too slow.
>
> The bitwise AND is a submask of every element, so it cannot exceed the minimum. The two are equal exactly when every value contains every bit of the minimum. Each consistent subarray has one rightmost index of that minimum.
>
> Bit containment is transitive: if $a$ contains every bit of $b$ and $b$ contains every bit of $c$, then $a$ contains every bit of $c$. From index $i$, the range extends left up to the nearest value that misses a bit of $\textit{nums}[i]$, and stops on the right before the next equal value or the next value that misses a bit of $\textit{nums}[i]$.
>
> Two monotonic stacks pop indexes whose values contain every bit of the current value, and those pops produce the two boundaries. Each index enters and leaves a stack once. Its contribution is the product of the choices for the two endpoints.

If $(a \mathrel{\&} b)=b$, say that $a$ contains every bit of $b$. Then $a\ge b$. The bitwise AND of a subarray is a submask of every element, so it cannot exceed the minimum. The AND equals the minimum exactly when every element contains every bit of that minimum.

Attribute each consistent subarray to the rightmost index $i$ of its minimum, and let $x=\textit{nums}[i]$.

Scan from left to right and keep indexes on a stack. Pop while the top contains every bit of $x$, then push $i$. If the stack is not empty after the pops, its top is $\textit{left}[i]$, the nearest index to the left of $i$ whose value misses a bit of $x$. If the stack is empty, $\textit{left}[i]=-1$. Bit containment is transitive, so an index popped earlier cannot block a later element. Every value in $(\textit{left}[i], i)$ therefore contains every bit of $x$.

Scan from right to left. Pop while the top is not equal to $x$ and still contains every bit of $x$. If the stack is empty, set $\textit{right}=n$; otherwise set $\textit{right}$ to the top, then push $i$. $\textit{right}$ is the nearest index to the right that equals $x$ or misses a bit of $x$. Every value in $(i, \textit{right})$ contains every bit of $x$ and differs from $x$.

The left endpoint may be any index in $(\textit{left}[i], i]$, and the right endpoint may be any index in $[i, \textit{right})$. There are $(i-\textit{left}[i])\times(\textit{right}-i)$ such subarrays. Every element contains every bit of $x$, so both the minimum and the bitwise AND equal $x$, and $i$ is the rightmost position of that minimum. Add this contribution to the answer.

Each index is pushed and popped at most once in each scan. The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模数组 nums"]) --> A["初始化单调栈 stk 与左边界数组 left"]
    A --> B["从左到右维护栈顶为当前元素 x 的真子掩码边界"]
    B --> C["弹出满足 (nums[top] & x) == x 的栈顶以确定 left[i]"]
    C --> D["同理确定各元素作为最右最小值的右边界 right[i]"]
    D --> E["对每个位置 i 累加合法一致子数组数 (i-left[i])×(right[i]-i)"]
    E --> Z(["返回一致子数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4114 Count Consistent Subarrays II.js](./4114%20Count%20Consistent%20Subarrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-consistent-subarrays-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countConsistent(nums) {
    const n = nums.length;
    const left = new Array(n).fill(-1);
    const stk = [];
    for(let i = 0; i < n; i++){
        const x = nums[i];
        while(stk.length && (nums[stk[stk.length - 1]] & x) === x){
            stk.pop();
        }
        if (stk.length) {
            left[i] = stk[stk.length - 1];
        }
        stk.push(i);
    }
    stk.length = 0;
    let ans = 0;
    for(let i = n - 1; i >= 0; i--){
        const x = nums[i];
        while(stk.length && nums[stk[stk.length - 1]] !== x && (nums[stk[stk.length - 1]] & x) === x){
            stk.pop();
        }
        const right = stk.length ? stk[stk.length - 1] : n;
        stk.push(i);
        ans += (i - left[i]) * (right - i);
    }
    return ans;
}
```

### Go

> 源码：[4114 Count Consistent Subarrays II.go](./4114%20Count%20Consistent%20Subarrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-consistent-subarrays-ii/description/

func countConsistent(nums []int) int64 {
	n := len(nums)
	left := make([]int, n)
	for i := range left {
		left[i] = -1
	}
	stk := []int{}
	for i, x := range nums {
		for len(stk) > 0 && nums[stk[len(stk)-1]]&x == x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}

	stk = []int{}
	var ans int64
	for i := n - 1; i >= 0; i-- {
		x := nums[i]
		for len(stk) > 0 && nums[stk[len(stk)-1]] != x && nums[stk[len(stk)-1]]&x == x {
			stk = stk[:len(stk)-1]
		}
		right := n
		if len(stk) > 0 {
			right = stk[len(stk)-1]
		}
		stk = append(stk, i)
		ans += int64(i-left[i]) * int64(right-i)
	}
	return ans
}
```

### Rust

> 源码：[4114 Count Consistent Subarrays II.rs](./4114%20Count%20Consistent%20Subarrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-consistent-subarrays-ii/description/

impl Solution {
    pub fn count_consistent(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut left = vec![-1isize; n];
        let mut stk: Vec<usize> = Vec::new();
        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if (nums[top] & x) == x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                left[i] = top as isize;
            }
            stk.push(i);
        }

        stk.clear();
        let mut ans = 0i64;
        for i in (0..n).rev() {
            let x = nums[i];
            while let Some(&top) = stk.last() {
                if nums[top] != x && (nums[top] & x) == x {
                    stk.pop();
                } else {
                    break;
                }
            }
            let right = stk.last().copied().unwrap_or(n) as isize;
            stk.push(i);
            ans += (i as isize - left[i]) as i64 * (right - i as isize) as i64;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4114](https://leetcode.cn/problems/count-consistent-subarrays-ii/description/) · [LeetCode #4114](https://leetcode.com/problems/count-consistent-subarrays-ii/description/)。
