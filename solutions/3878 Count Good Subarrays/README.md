# [3878. 统计好子数组 (Count Good Subarrays)](https://leetcode.cn/problems/count-good-subarrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`位运算`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/count-good-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-good-subarrays/description/) | 源码：[JavaScript](./3878%20Count%20Good%20Subarrays.js) · [Go](./3878%20Count%20Good%20Subarrays.go) · [Rust](./3878%20Count%20Good%20Subarrays.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个 <strong>子数组</strong> 中所有元素的 <strong>按位或</strong>&nbsp;等于该子数组中&nbsp;<strong>至少出现一次</strong>&nbsp;的元素，则称其为 <strong>好</strong> 子数组。</p>

<p>返回 <code>nums</code> 中好子数组的数量。</p>

<p><strong>子数组</strong> 是数组中一段连续的 <strong>非空</strong> 元素序列。</p>

<p>这里，两个整数 <code>a</code> 和 <code>b</code> 的按位或表示为 <code>a | b</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的子数组有：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">按位或</th>
			<th style="border: 1px solid black;">存在于子数组中</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[4]</code></td>
			<td style="border: 1px solid black;"><code>4 = 4</code></td>
			<td style="border: 1px solid black;">是</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2]</code></td>
			<td style="border: 1px solid black;"><code>2 = 2</code></td>
			<td style="border: 1px solid black;">是</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[3]</code></td>
			<td style="border: 1px solid black;"><code>3 = 3</code></td>
			<td style="border: 1px solid black;">是</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[4, 2]</code></td>
			<td style="border: 1px solid black;"><code>4 | 2 = 6</code></td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[2, 3]</code></td>
			<td style="border: 1px solid black;"><code>2 | 3 = 3</code></td>
			<td style="border: 1px solid black;">是</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;"><code>[4, 2, 3]</code></td>
			<td style="border: 1px solid black;"><code>4 | 2 | 3 = 7</code></td>
			<td style="border: 1px solid black;">否</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>nums</code> 的好子数组是 <code>[4]</code>、<code>[2]</code>、<code>[3]</code> 和 <code>[2, 3]</code>。所以答案为 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中任何包含 3 的子数组的按位或都等于 3，只包含 1 的子数组的按位或都等于 1。</p>

<p>在这两种情况下，结果都存在于子数组中，因此所有子数组都是好子数组，答案为 6。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈 + 枚举贡献

> **思考**
>
> 好子数组的按位或等于其中某个元素。 $n \le 10^5$，不能枚举区间。
>
> 若或值等于 $\textit{nums}[i]$，则区间内每个数都是 $\textit{nums}[i]$ 的位子集，且该区间须包含 $i$。可用 $i$ 作为「或值贡献者」。
>
> 单调栈找出 $i$ 向左、向右能延伸到的最远边界，使中间元素均为 $\textit{nums}[i]$ 的子集。贡献为 $(i-l[i])\cdot(r[i]-i)$。
>
> 每个元素作为或值被恰好统计在以其为「栈意义下控制者」的区间内。

我们可以枚举每个元素 $\textit{nums}[i]$ 作为子数组的按位或结果，统计有多少子数组的按位或恰好等于 $\textit{nums}[i]$。

若一个子数组的按位或为 $\textit{nums}[i]$，则该子数组中的所有元素都必须满足：

$$
\textit{nums}[k] \mid \textit{nums}[i] = \textit{nums}[i]
$$

即子数组中的所有元素必须是 $\textit{nums}[i]$ 的子集。我们可以使用单调栈来找到每个元素 $\textit{nums}[i]$ 的左边界 $l[i]$ 和右边界 $r[i]$，使得在区间 $(l[i], r[i])$ 内的元素都满足上述条件，且 $\textit{nums}[l[i]]$ 和 $\textit{nums}[r[i]]$ 不满足上述条件。则以 $\textit{nums}[i]$ 作为按位或结果的子数组数量为 $(i - l[i]) \cdot (r[i] - i)$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack + Contribution Enumeration

> **Thinking**
>
> A good subarray's OR equals some element inside it. $n \le 10^5$ forbids enumerating intervals.
>
> If the OR equals $\textit{nums}[i]$, every value in the interval is a bit-subset of $\textit{nums}[i]$ and the interval contains $i$. Treat $i$ as the OR witness.
>
> Monotonic stacks find the farthest left and right bounds where interior values remain subsets of $\textit{nums}[i]$. The contribution is $(i-l[i])\cdot(r[i]-i)$.
>
> Each element is counted on the intervals for which it is the stack-wise controller of the OR.

We can enumerate each element $\textit{nums}[i]$ as the bitwise OR result of a subarray, and count how many subarrays have a bitwise OR exactly equal to $\textit{nums}[i]$.

If the bitwise OR of a subarray is $\textit{nums}[i]$, then every element in the subarray must satisfy:

$$
\textit{nums}[k] \mid \textit{nums}[i] = \textit{nums}[i]
$$

That is, every element in the subarray must be a subset of $\textit{nums}[i]$ (in terms of bits). We can use a monotonic stack to find the left boundary $l[i]$ and right boundary $r[i]$ for each element $\textit{nums}[i]$, such that all elements in the interval $(l[i], r[i])$ satisfy the above condition, while $\textit{nums}[l[i]]$ and $\textit{nums}[r[i]]$ do not. The number of subarrays with $\textit{nums}[i]$ as the bitwise OR result is then $(i - l[i]) \cdot (r[i] - i)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["用单调栈求左侧最近非子集或更大去重边界 l[i]"]
    A --> B["同理用单调栈求右侧最远位子集边界 r[i]"]
    B --> C["确保区间内元素均为 nums[i] 的按位子集"]
    C --> D["累加每个贡献者 nums[i] 的区间数 (i - l[i]) × (r[i] - i)"]
    D --> Z(["返回好子数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3878 Count Good Subarrays.js](./3878%20Count%20Good%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-good-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countGoodSubarrays(nums) {
    const n = nums.length;
    const l = new Array(n).fill(-1);
    const stk = [];
    for(let i = 0; i < n; i++){
        const x = nums[i];
        while(stk.length && nums[stk[stk.length - 1]] < x && (nums[stk[stk.length - 1]] | x) === x){
            stk.pop();
        }
        l[i] = stk.length ? stk[stk.length - 1] : -1;
        stk.push(i);
    }
    const r = new Array(n).fill(n);
    stk.length = 0;
    for(let i = n - 1; i >= 0; i--){
        while(stk.length && (nums[stk[stk.length - 1]] | nums[i]) === nums[i]){
            stk.pop();
        }
        r[i] = stk.length ? stk[stk.length - 1] : n;
        stk.push(i);
    }
    let ans = 0;
    for(let i = 0; i < n; i++){
        ans += (i - l[i]) * (r[i] - i);
    }
    return ans;
}
```

### Go

> 源码：[3878 Count Good Subarrays.go](./3878%20Count%20Good%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/count-good-subarrays/description/

func countGoodSubarrays(nums []int) int64 {
	n := len(nums)

	l := make([]int, n)
	for i := range l {
		l[i] = -1
	}
	stk := []int{}

	for i, x := range nums {
		for len(stk) > 0 && nums[stk[len(stk)-1]] < x &&
			(nums[stk[len(stk)-1]]|x) == x {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			l[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}

	r := make([]int, n)
	for i := range r {
		r[i] = n
	}
	stk = stk[:0]

	for i := n - 1; i >= 0; i-- {
		for len(stk) > 0 &&
			(nums[stk[len(stk)-1]]|nums[i]) == nums[i] {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			r[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}

	var ans int64
	for i := 0; i < n; i++ {
		ans += int64(i-l[i]) * int64(r[i]-i)
	}
	return ans
}
```

### Rust

> 源码：[3878 Count Good Subarrays.rs](./3878%20Count%20Good%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-good-subarrays/description/

impl Solution {
    pub fn count_good_subarrays(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut l = vec![-1isize; n];
        let mut stk: Vec<usize> = Vec::with_capacity(n);

        for (i, &x) in nums.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if nums[top] < x && (nums[top] | x) == x {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                l[i] = top as isize;
            }
            stk.push(i);
        }

        let mut r = vec![n; n];
        stk.clear();
        for i in (0..n).rev() {
            while let Some(&top) = stk.last() {
                if (nums[top] | nums[i]) == nums[i] {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                r[i] = top;
            }
            stk.push(i);
        }

        let mut ans = 0i64;
        for i in 0..n {
            ans += (i as isize - l[i]) as i64 * (r[i] - i) as i64;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3878](https://leetcode.cn/problems/count-good-subarrays/description/) · [LeetCode #3878](https://leetcode.com/problems/count-good-subarrays/description/)。
