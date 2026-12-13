# [3471. 找出最大的几近缺失整数 (Find the Largest Almost Missing Integer)](https://leetcode.cn/problems/find-the-largest-almost-missing-integer/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-largest-almost-missing-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-largest-almost-missing-integer/description/) | 源码：[JavaScript](./3471%20Find%20the%20Largest%20Almost%20Missing%20Integer.js) · [Go](./3471%20Find%20the%20Largest%20Almost%20Missing%20Integer.go) · [Rust](./3471%20Find%20the%20Largest%20Almost%20Missing%20Integer.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code> 。</p>

<p>如果整数 <code>x</code>&nbsp;恰好仅出现在&nbsp;<code>nums</code>&nbsp;中的一个大小为 <code>k</code>&nbsp;的子数组中，则认为&nbsp;<code>x</code>&nbsp;是 <code>nums</code>&nbsp;中的几近缺失（<strong>almost missing</strong>）整数。</p>

<p>返回 <code>nums</code> 中 <strong>最大的几近缺失</strong> 整数，如果不存在这样的整数，返回&nbsp;<code>-1</code>&nbsp;。</p>
<strong>子数组</strong> 是数组中的一个连续元素序列。

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,9,2,1,7], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>7</span></p>

<p><b>解释：</b></p>

<ul>
	<li>1 出现在两个大小为 3 的子数组中：<code>[9, 2, 1]</code>、<code>[2, 1, 7]</code></li>
	<li>2 出现在三个大小为&nbsp;3 的子数组中：<code>[3, 9, 2]</code>、<code>[9, 2, 1]</code>、<code>[2, 1, 7]</code></li>
	<li index="2">3 出现在一个大小为 3 的子数组中：<code>[3, 9, 2]</code></li>
	<li index="3">7 出现在一个大小为 3 的子数组中：<code>[2, 1, 7]</code></li>
	<li index="4">9 出现在两个大小为 3 的子数组中：<code>[3, 9, 2]</code>、<code>[9, 2, 1]</code></li>
</ul>

<p>返回 7 ，因为它满足题意的所有整数中最大的那个。</p>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [3,9,7,2,1,7], k = 4</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><b>解释：</b></p>

<ul>
	<li>1 出现在两个大小为 4 的子数组中：<code>[9, 7, 2, 1]</code>、<code>[7, 2, 1, 7]</code></li>
	<li>2 出现在三个大小为 4 的子数组中：<code>[3, 9, 7, 2]</code>、<code>[9, 7, 2, 1]</code>、<code>[7, 2, 1, 7]</code></li>
	<li>3 出现在一个大小为 4 的子数组中：<code>[3, 9, 7, 2]</code></li>
	<li>7 出现在三个大小为 4 的子数组中：<code>[3, 9, 7, 2]</code>、<code>[9, 7, 2, 1]</code>、<code>[7, 2, 1, 7]</code></li>
	<li>9 出现在两个大小为 4 的子数组中：<code>[3, 9, 7, 2]</code>、<code>[9, 7, 2, 1]</code></li>
</ul>

<p>返回 3&nbsp;，因为它满足题意的所有整数中最大的那个。</p>
</div>

<p><b>示例 3：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [0,0], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><b>解释：</b></p>

<p>不存在满足题意的整数。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 50</code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：分情况讨论

> **思考**
>
> 几近缺失整数在全部长度为 $k$ 的窗里恰好出现一次。不同 $k$ 下候选集合不同，统一枚举每个值的出现次数会漏掉窗口覆盖关系。
>
> $k=1$ 时每个元素自成窗口，答案是出现恰好一次的最大值； $k=n$ 时只有一个窗口，答案是全局最大。
>
> $1<k<n$ 时，中间元素至少落在两个窗里，只有两端 $\textit{nums}[0]$、 $\textit{nums}[n-1]$ 可能恰好出现一次。检查它们是否在别处重复，取较大者，否则 $-1$。

如果 $k = 1$，那么数组中每个元素都构成一个大小为 $1$ 的子数组，此时我们只需要统计数组中只出现一次的元素中的最大值即可。

如果 $k = n$，那么整个数组构成一个大小为 $n$ 的子数组，此时我们只需要返回数组中的最大值即可。

如果 $1 < k < n$，只有 $\textit{nums}[0]$ 和 $\textit{nums}[n-1]$ 可能是几近缺失整数，如果它们在数组中的其他位置出现过，那么它们就不是几近缺失整数。因此我们只需要判断 $\textit{nums}[0]$ 和 $\textit{nums}[n-1]$ 是否在数组中的其他位置出现过即可，取其中的最大值返回。

如果不存在几近缺失整数，返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> An almost-missing integer occurs in exactly one window of length $k$. Counting global frequencies ignores how windows overlap.
>
> When $k=1$ every element is a window, so we take the maximum unique value. When $k=n$ there is one window, so we take the global maximum.
>
> When $1<k<n$, interior values sit in at least two windows; only the two ends can occur once. We check that $\textit{nums}[0]$ and $\textit{nums}[n-1]$ do not reappear, and return the larger, or $-1$.

If $k = 1$, then each element in the array forms a subarray of size $1$. In this case, we only need to find the maximum value among the elements that appear exactly once in the array.

If $k = n$, then the entire array forms a subarray of size $n$. In this case, we only need to return the maximum value in the array.

If $1 < k < n$, only $\textit{nums}[0]$ and $\textit{nums}[n-1]$ can be the almost missing integers. If they appear elsewhere in the array, they are not almost missing integers. Therefore, we only need to check if $\textit{nums}[0]$ and $\textit{nums}[n-1]$ appear elsewhere in the array and return the maximum value among them.

If no almost missing integer exists, return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与窗口大小 k"]) --> A{"判断 k 的取值?"}
    A -->|"k == 1"| B["统计频次，返回仅出现 1 次的最大值"]
    A -->|"k == n"| C["唯一窗口含全数组，返回全局最大值"]
    A -->|"1 小于 k 小于 n"| D["仅两端 nums[0] 与 nums[n-1] 可能仅现 1 次"]
    D --> E["检查两端是否在内部重复出现，取合法较大值"]
    B --> Z(["返回答案，无解返回 -1"])
    C --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3471 Find the Largest Almost Missing Integer.js](./3471%20Find%20the%20Largest%20Almost%20Missing%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-largest-almost-missing-integer/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function largestInteger(nums, k) {
    if (k === 1) {
        const cnt = new Map();
        for (const x of nums){
            cnt.set(x, (cnt.get(x) || 0) + 1);
        }
        let ans = -1;
        for (const [x, v] of cnt.entries()){
            if (v === 1 && x > ans) {
                ans = x;
            }
        }
        return ans;
    }
    const n = nums.length;
    if (k === n) {
        return Math.max(...nums);
    }
    const f = (k)=>{
        for(let i = 0; i < n; i++){
            if (i !== k && nums[i] === nums[k]) {
                return -1;
            }
        }
        return nums[k];
    };
    return Math.max(f(0), f(n - 1));
}
```

### Go

> 源码：[3471 Find the Largest Almost Missing Integer.go](./3471%20Find%20the%20Largest%20Almost%20Missing%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/find-the-largest-almost-missing-integer/description/

func largestInteger(nums []int, k int) int {
    if k == 1 {
        cnt := make(map[int]int)
        for _, x := range nums {
            cnt[x]++
        }
        ans := -1
        for x, v := range cnt {
            if v == 1 {
                ans = max(ans, x)
            }
        }
        return ans
    }

    n := len(nums)
    if k == n {
        return slices.Max(nums)
    }

    f := func(k int) int {
        for i, x := range nums {
            if i != k && x == nums[k] {
                return -1
            }
        }
        return nums[k]
    }

    return max(f(0), f(n-1))
}
```

### Rust

> 源码：[3471 Find the Largest Almost Missing Integer.rs](./3471%20Find%20the%20Largest%20Almost%20Missing%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-largest-almost-missing-integer/description/

impl Solution {
    pub fn largest_integer(nums: Vec<i32>, k: i32) -> i32 {
        match *nums {
            [] => -1,
            [x] => x,
            [head, .., tail] => {
                let k = k.cast_unsigned() as usize;
                let mut result = -1;

                if k == nums.len() {
                    for &num in &nums {
                        result = result.max(num);
                    }
                } else {
                    let mut counts = [0_u8; 51];

                    for &num in &nums {
                        counts[num.cast_unsigned() as usize] += 1;
                    }

                    if k == 1 {
                        if let Some(i) = counts.iter().rposition(|&count| count == 1) {
                            result = i as _;
                        }
                    } else {
                        if counts[head.cast_unsigned() as usize] == 1 {
                            result = head;
                        }

                        if counts[tail.cast_unsigned() as usize] == 1 {
                            result = result.max(tail);
                        }
                    }
                }

                result
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3471](https://leetcode.cn/problems/find-the-largest-almost-missing-integer/description/) · [LeetCode #3471](https://leetcode.com/problems/find-the-largest-almost-missing-integer/description/)。
