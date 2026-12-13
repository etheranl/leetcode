# [2875. 无限数组的最短子数组 (Minimum Size Subarray in Infinite Array)](https://leetcode.cn/problems/minimum-size-subarray-in-infinite-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-size-subarray-in-infinite-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/description/) | 源码：[JavaScript](./2875%20Minimum%20Size%20Subarray%20in%20Infinite%20Array.js) · [Go](./2875%20Minimum%20Size%20Subarray%20in%20Infinite%20Array.go) · [Rust](./2875%20Minimum%20Size%20Subarray%20in%20Infinite%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>nums</code> 和一个整数 <code>target</code> 。</p>

<p>下标从 <strong>0</strong> 开始的数组 <code>infinite_nums</code> 是通过无限地将 nums 的元素追加到自己之后生成的。</p>

<p>请你从 <code>infinite_nums</code> 中找出满足 <strong>元素和</strong> 等于&nbsp;<code>target</code> 的 <strong>最短</strong> 子数组，并返回该子数组的长度。如果不存在满足条件的子数组，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3], target = 5
<strong>输出：</strong>2
<strong>解释：</strong>在这个例子中 infinite_nums = [1,2,3,1,2,3,1,2,...] 。
区间 [1,2] 内的子数组的元素和等于 target = 5 ，且长度 length = 2 。
可以证明，当元素和等于目标值 target = 5 时，2 是子数组的最短长度。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,2,3], target = 4
<strong>输出：</strong>2
<strong>解释：</strong>在这个例子中 infinite_nums = [1,1,1,2,3,1,1,1,2,3,1,1,...].
区间 [4,5] 内的子数组的元素和等于 target = 4 ，且长度 length = 2 。
可以证明，当元素和等于目标值 target = 4 时，2 是子数组的最短长度。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,6,8], target = 3
<strong>输出：</strong>-1
<strong>解释：</strong>在这个例子中 infinite_nums = [2,4,6,8,2,4,6,8,...] 。
可以证明，不存在元素和等于目标值 target = 3 的子数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= target &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 数组无限拼接，目标和可为若干整圈加上一段最短子数组（或一段补到整圈的最短缺口）。先用整圈个数消化 $\textit{target}$，剩余部分在一轮前缀和上用哈希表查找等于剩余值或等于 $s-$剩余值的最短段。元素不超过 $10^5$ 时前缀和仍会超过 $2^{31}-1$，哈希键要用 64 位整数。32 位键会把相差 $2^{32}$ 的前缀和看成同一个位置，从而返回一段并不存在的子数组。

我们先算出数组 $\textit{nums}$ 的元素总和，记为 $s$。

如果 $\textit{target} \gt s$，那么我们可以将 $\textit{target}$ 减去 $\lfloor \frac{\textit{target}}{s} \rfloor \times s$，这样就可以将 $\textit{target}$ 减小到 $[0, s)$ 的范围内。那么此时子数组的长度为 $a = \lfloor \frac{\textit{target}}{s} \rfloor \times n$，其中 $n$ 是数组 $\textit{nums}$ 的长度。

接下来，我们只需要在数组 $\textit{nums}$ 中，找出长度最短的且元素和等于 $\textit{target}$ 的子数组，或者长度最短的且前缀和加上后缀和等于 $\textit{target}$，即子数组元素和等于 $s - \textit{target}$ 的子数组，记长度为 $b$。我们可以通过前缀和加哈希表的方法，找出这样的子数组。

如果找到了这样的子数组，那么最终的答案就是 $a + b$。否则，答案就是 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> The array repeats forever, so $\textit{target}$ is some number of full cycles plus a shortest leftover (or a shortest wrap that complements a cycle). Strip as many full sums as possible, then on one prefix-sum pass a hash map finds the shortest segment equal to the remainder or to $s$ minus the remainder. A prefix of values up to $10^5$ can exceed $2^{31}-1$, so the map key is a 64-bit integer. A 32-bit key matches sums $2^{32}$ apart and reports a subarray that is not there.

First, we calculate the sum of all elements in the array $\textit{nums}$, denoted as $s$.

If $\textit{target} \gt s$, we can reduce $\textit{target}$ to the range $[0, s)$ by subtracting $\lfloor \frac{\textit{target}}{s} \rfloor \times s$ from it. Then, the length of the subarray is $a = \lfloor \frac{\textit{target}}{s} \rfloor \times n$, where $n$ is the length of the array $\textit{nums}$.

Next, we need to find the shortest subarray in $\textit{nums}$ whose sum equals $\textit{target}$, or the shortest subarray whose prefix sum plus suffix sum equals $s - \textit{target}$. We can use prefix sum and a hash table to find such subarrays.

If we find such a subarray, the final answer is $a + b$. Otherwise, the answer is $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where n is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["计算总和 s 与整圈数 target / s"]
    A --> B{"target % s == 0?"}
    B -->|"是"| Z1(["直接返回整圈总长度"])
    B -->|"否"| C["置 target = target % s"]
    C --> D["单圈累加前缀和并查哈希表 pos"]
    D --> E["匹配和为 target 或 s - target 的最短段"]
    E --> Z2(["加上整圈长度或返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2875 Minimum Size Subarray in Infinite Array.js](./2875%20Minimum%20Size%20Subarray%20in%20Infinite%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function minSizeSubarray(nums, target) {
    const s = nums.reduce((a, b)=>a + b);
    const n = nums.length;
    let a = 0;
    if (target > s) {
        a = n * (target / s | 0);
        target -= (target / s | 0) * s;
    }
    if (target === s) {
        return n;
    }
    const pos = new Map();
    let pre = 0;
    pos.set(0, -1);
    let b = Infinity;
    for(let i = 0; i < n; ++i){
        pre += nums[i];
        if (pos.has(pre - target)) {
            b = Math.min(b, i - pos.get(pre - target));
        }
        if (pos.has(pre - (s - target))) {
            b = Math.min(b, n - (i - pos.get(pre - (s - target))));
        }
        pos.set(pre, i);
    }
    return b === Infinity ? -1 : a + b;
}
```

### Go

> 源码：[2875 Minimum Size Subarray in Infinite Array.go](./2875%20Minimum%20Size%20Subarray%20in%20Infinite%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/description/

func minSizeSubarray(nums []int, target int) int {
	s := 0
	for _, x := range nums {
		s += x
	}
	n := len(nums)
	a := 0
	if target > s {
		a = n * (target / s)
		target -= target / s * s
	}
	if target == s {
		return n
	}
	pos := map[int]int{0: -1}
	pre := 0
	b := 1 << 30
	for i, x := range nums {
		pre += x
		if j, ok := pos[pre-target]; ok {
			b = min(b, i-j)
		}
		if j, ok := pos[pre-(s-target)]; ok {
			b = min(b, n-(i-j))
		}
		pos[pre] = i
	}
	if b == 1<<30 {
		return -1
	}
	return a + b
}
```

### Rust

> 源码：[2875 Minimum Size Subarray in Infinite Array.rs](./2875%20Minimum%20Size%20Subarray%20in%20Infinite%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_size_subarray(nums: Vec<i32>, target: i32) -> i32 {
        let s: i64 = nums.iter().map(|&x| x as i64).sum();
        let n = nums.len() as i64;
        let mut target = target as i64;
        let mut a = 0i64;
        if target > s {
            a = n * (target / s);
            target -= (target / s) * s;
        }
        if target == s {
            return n as i32;
        }
        let mut pos = HashMap::from([(0i64, -1i64)]);
        let mut pre = 0i64;
        let mut b = i64::MAX;
        for (i, &x) in nums.iter().enumerate() {
            let i = i as i64;
            pre += x as i64;
            if let Some(&j) = pos.get(&(pre - target)) {
                b = b.min(i - j);
            }
            if let Some(&j) = pos.get(&(pre - (s - target))) {
                b = b.min(n - (i - j));
            }
            pos.insert(pre, i);
        }
        if b == i64::MAX {
            -1
        } else {
            (a + b) as i32
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2875](https://leetcode.cn/problems/minimum-size-subarray-in-infinite-array/description/) · [LeetCode #2875](https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/description/)。
