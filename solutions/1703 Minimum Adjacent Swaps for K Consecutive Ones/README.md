# [1703. 得到连续 K 个 1 的最少相邻交换次数 (Minimum Adjacent Swaps for K Consecutive Ones)](https://leetcode.cn/problems/minimum-adjacent-swaps-for-k-consecutive-ones/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-adjacent-swaps-for-k-consecutive-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/description/) | 源码：[JavaScript](./1703%20Minimum%20Adjacent%20Swaps%20for%20K%20Consecutive%20Ones.js) · [Go](./1703%20Minimum%20Adjacent%20Swaps%20for%20K%20Consecutive%20Ones.go) · [Rust](./1703%20Minimum%20Adjacent%20Swaps%20for%20K%20Consecutive%20Ones.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。 <code>nums</code> 仅包含 <code>0</code> 和 <code>1</code> 。每一次移动，你可以选择 <strong>相邻</strong> 两个数字并将它们交换。</p>

<p>请你返回使 <code>nums</code> 中包含 <code>k</code> 个 <strong>连续 </strong><code>1</code> 的 <strong>最少</strong> 交换次数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,0,0,1,0,1], k = 2
<b>输出：</b>1
<b>解释：</b>在第一次操作时，nums 可以变成 [1,0,0,0,<strong>1</strong>,<strong>1</strong>] 得到连续两个 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,0,0,0,0,0,1,1], k = 3
<b>输出：</b>5
<b>解释：</b>通过 5 次操作，最左边的 1 可以移到右边直到 nums 变为 [0,0,0,0,0,<strong>1</strong>,<strong>1</strong>,<strong>1</strong>] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [1,1,0,1], k = 2
<b>输出：</b>0
<b>解释：</b>nums 已经有连续 2 个 1 了。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code> 要么是 <code>0</code> ，要么是 <code>1</code> 。</li>
	<li><code>1 &lt;= k &lt;= sum(nums)</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 中位数枚举

> **思考**
>
> 相邻交换把 $k$ 个 $1$ 聚到连续区间，等价于把这些 $1$ 的下标搬到长度为 $k$ 的目标区间。若对每个窗口枚举目标位置，复杂度过高， $n\le 10^5$ 需要线性或近似线性做法。
>
> 一次相邻交换只改变下标差 $1$，因此总交换次数等于各 $1$ 下标到目标位置的距离之和。该和在目标取这 $k$ 个下标的中位数时最小。
>
> 将 $1$ 的下标记入 $\textit{arr}$ 并做前缀和。枚举窗口中位数 $\textit{arr}[i]$，用前缀和在 $O(1)$ 内算出左右两侧收到中位数邻域的代价，取最小值。

我们可以将数组 $\textit{nums}$ 中的 $1$ 的下标存入数组 $\textit{arr}$ 中。接下来，我们预处理数组 $\textit{arr}$ 的前缀和数组 $s$，其中 $s[i]$ 表示数组 $\textit{arr}$ 中前 $i$ 个元素的和。

对于长度为 $k$ 的子数组，左侧（包含中位数）的元素个数 $x=\frac{k+1}{2}$，右侧的元素个数为 $y=k-x$。

我们枚举中位数的下标 $i$，其中 $x-1\leq i\leq \textit{len}(\textit{arr})-y$，那么左侧数组的前缀和 $ls=s[i+1]-s[i+1-x]$，右侧数组的前缀和 $rs=s[i+1+y]-s[i+1]$。当前中位数在 $\textit{nums}$ 中的下标为 $j=\textit{arr}[i]$，将左侧 $x$ 个元素移动到 $[j-x+1,..j]$ 所需要的操作次数为 $a=(j+j-x+1)\times\frac{x}{2}-ls$，将右侧 $y$ 个元素移动到 $[j+1,..j+y]$ 所需要的操作次数为 $b=rs-(j+1+j+y)\times\frac{y}{2}$，那么总的操作次数为 $a+b$，我们取所有总的操作次数的最小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别为数组 $\textit{nums}$ 的长度以及数组 $\textit{nums}$ 中 $1$ 的个数。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Median Enumeration

> **Thinking**
>
> Adjacent swaps that gather $k$ ones into a contiguous block are equivalent to moving those ones' indices onto a window of length $k$. Enumerating a target for every window is too slow when $n\le 10^5$.
>
> One adjacent swap changes an index by $1$, so the cost equals the $L_1$ distance from the chosen ones to the target positions. That sum is minimized when the target is the median of the $k$ indices.
>
> Store ones' indices in $\textit{arr}$ and build its prefix sums. Enumerate the window median $\textit{arr}[i]$ and evaluate both sides in $O(1)$ via the prefix sums; keep the minimum.

We can store the indices of $1$s in the array $\textit{nums}$ into an array $\textit{arr}$. Next, we preprocess the prefix sum array $s$ of the array $\textit{arr}$, where $s[i]$ represents the sum of the first $i$ elements in the array $\textit{arr}$.

For a subarray of length $k$, the number of elements on the left (including the median) is $x=\frac{k+1}{2}$, and the number of elements on the right is $y=k-x$.

We enumerate the index $i$ of the median, where $x-1\leq i\leq \textit{len}(\textit{arr})-y$. The prefix sum of the left array is $ls=s[i+1]-s[i+1-x]$, and the prefix sum of the right array is $rs=s[i+1+y]-s[i+1]$. The current median index in $\textit{nums}$ is $j=\textit{arr}[i]$. The number of operations required to move the left $x$ elements to $[j-x+1,..j]$ is $a=(j+j-x+1)\times\frac{x}{2}-ls$, and the number of operations required to move the right $y$ elements to $[j+1,..j+y]$ is $b=rs-(j+1+j+y)\times\frac{y}{2}$. The total number of operations is $a+b$, and we take the minimum of all total operation counts.

The time complexity is $O(n)$, and the space complexity is $O(m)$, where $n$ and $m$ are the length of the array $\textit{nums}$ and the number of $1$s in the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["收集所有 1 的下标至 ones，并构造前缀和 prefixSum"]
    A --> B["以长度为 k 的滑动窗口遍历 ones"]
    B --> C["利用窗口中位数计算聚拢所需的原始下标距离和"]
    C --> D["扣除目标连续位置间的固定偏移量"]
    D --> E["维护最小交换次数 minSwaps"]
    E --> B
    B --> Z(["返回 minSwaps"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1703 Minimum Adjacent Swaps for K Consecutive Ones.js](./1703%20Minimum%20Adjacent%20Swaps%20for%20K%20Consecutive%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minMoves = function(nums, k) {
  const ones = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) ones.push(i);
  }

  const prefixSum = [0];
  for (let i = 0; i < ones.length; i++) {
    prefixSum.push(prefixSum[i] + ones[i]);
  }

  let minSwaps = Infinity;
  for (let i = 0; i <= ones.length - k; i++) {
    const j = i + k - 1;
    const mid = i + Math.floor(k / 2);
    const target = ones[mid];
    const leftCount = mid - i;
    const rightCount = j - mid;
    const leftSum = prefixSum[mid] - prefixSum[i];
    const rightSum = prefixSum[j + 1] - prefixSum[mid + 1];
    const swaps = (target * leftCount - leftSum) + (rightSum - target * rightCount);
    minSwaps = Math.min(minSwaps, swaps);
  }

  const medianAdjust = Math.floor(k / 2) * Math.ceil(k / 2);
  return minSwaps - medianAdjust;
};
```

### Go

> 源码：[1703 Minimum Adjacent Swaps for K Consecutive Ones.go](./1703%20Minimum%20Adjacent%20Swaps%20for%20K%20Consecutive%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/description/

func minMoves(nums []int, k int) int {
	arr := []int{}
	for i, x := range nums {
		if x != 0 {
			arr = append(arr, i)
		}
	}
	s := make([]int, len(arr)+1)
	for i, x := range arr {
		s[i+1] = s[i] + x
	}
	ans := 1 << 60
	x := (k + 1) / 2
	y := k - x
	for i := x - 1; i < len(arr)-y; i++ {
		j := arr[i]
		ls := s[i+1] - s[i+1-x]
		rs := s[i+1+y] - s[i+1]
		a := (j+j-x+1)*x/2 - ls
		b := rs - (j+1+j+y)*y/2
		ans = min(ans, a+b)
	}
	return ans
}
```

### Rust

> 源码：[1703 Minimum Adjacent Swaps for K Consecutive Ones.rs](./1703%20Minimum%20Adjacent%20Swaps%20for%20K%20Consecutive%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/description/

impl Solution {
    fn find_ones(nums: &mut Vec<i32>) {
        let mut ones = 0;
        let mut i = 0;

        while let Some(&num) = nums.get(i) {
            if num != 0 {
                nums[ones] = i as _;
                ones += 1;
            }

            i += 1;
        }

        nums.truncate(ones);
    }

    fn get_cost(window: &[i32]) -> u32 {
        let mut result = 0;
        let middle = window.len() / 2;

        // Left cost.

        let mut iter = window[..=middle].iter().copied().map(i32::cast_unsigned);
        let mut prev = iter.next().unwrap();

        for (cost, position) in (1..).zip(iter) {
            result += cost * (position - prev - 1);
            prev = position;
        }

        // Right cost.

        let mut iter = window[middle..].iter().rev().copied().map(i32::cast_unsigned);
        let mut prev = iter.next().unwrap();

        for (cost, position) in (1..).zip(iter) {
            result += cost * (prev - position - 1);
            prev = position;
        }

        result
    }

    pub fn min_moves(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums;
        let k = k.cast_unsigned() as usize;

        Self::find_ones(&mut nums);

        let mut iter = nums
            .iter()
            .zip(&nums[k / 2..])
            .zip(&nums[k - 1..])
            .map(|((&left, &middle), &right)| ((left.cast_unsigned(), middle.cast_unsigned()), right.cast_unsigned()));

        let mut window = iter.next().unwrap().0;
        let mut cost = Self::get_cost(&nums[..k]);
        let mut min_cost = cost;

        if k & 1 == 0 {
            for new_window in iter {
                cost += new_window.1;
                cost -= window.1 * 2 - window.0;

                window = new_window.0;
                min_cost = min_cost.min(cost);
            }
        } else {
            for new_window in iter {
                cost += new_window.1 - new_window.0.1;
                cost -= window.1 - window.0;

                window = new_window.0;
                min_cost = min_cost.min(cost);
            }
        }

        min_cost as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1703](https://leetcode.cn/problems/minimum-adjacent-swaps-for-k-consecutive-ones/description/) · [LeetCode #1703](https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/description/)。
