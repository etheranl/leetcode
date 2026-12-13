# [1838. 最高频元素的频数 (Frequency of the Most Frequent Element)](https://leetcode.cn/problems/frequency-of-the-most-frequent-element/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`前缀和`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/frequency-of-the-most-frequent-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/frequency-of-the-most-frequent-element/description/) | 源码：[JavaScript](./1838%20Frequency%20of%20the%20Most%20Frequent%20Element.js) · [Go](./1838%20Frequency%20of%20the%20Most%20Frequent%20Element.go) · [Rust](./1838%20Frequency%20of%20the%20Most%20Frequent%20Element.rs)

## 题目描述

<p>元素的 <strong>频数</strong> 是该元素在一个数组中出现的次数。</p>

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。在一步操作中，你可以选择 <code>nums</code> 的一个下标，并将该下标对应元素的值增加 <code>1</code> 。</p>

<p>执行最多 <code>k</code> 次操作后，返回数组中最高频元素的 <strong>最大可能频数</strong> <em>。</em></p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,4], k = 5
<strong>输出：</strong>3<strong>
解释：</strong>对第一个元素执行 3 次递增操作，对第二个元素执 2 次递增操作，此时 nums = [4,4,4] 。
4 是数组中最高频元素，频数是 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,4,8,13], k = 5
<strong>输出：</strong>2
<strong>解释：</strong>存在多种最优解决方案：
- 对第一个元素执行 3 次递增操作，此时 nums = [4,4,8,13] 。4 是数组中最高频元素，频数是 2 。
- 对第二个元素执行 4 次递增操作，此时 nums = [1,8,8,13] 。8 是数组中最高频元素，频数是 2 。
- 对第三个元素执行 5 次递增操作，此时 nums = [1,4,13,13] 。13 是数组中最高频元素，频数是 2 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,9,6], k = 2
<strong>输出：</strong>1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= 10<sup>5</sup></code></li>
	<li><code>1 <= k <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 前缀和 + 二分查找

> **思考**
>
> 每次把一个元素加一，最多 $k$ 次，求能达到的最大频数。目标值一定是原数组中的某个数，且操作对象应是不大于它的一段连续数。若枚举右端再暴力找左端， $n\le 10^5$ 会超时。
>
> 排序后，长度 $m$ 可行则更短也可行，可二分频数。前缀和判断长为 $m$ 的窗口把全部元素抬到右端值的花费是否不超过 $k$。

根据题目描述，我们可以得出三个结论：

1. 经过若干次操作后，数组中最高频元素一定是原数组中的某个元素。为什么呢？我们不妨假设操作的若干个元素分别为 $a_1, a_2, \cdots, a_m$，其中最大值为 $a_m$，这几个元素都变成了同一个值 $x$，其中 $x \geq a_m$，那么也一定可以将这些元素全部变成 $a_m$，这样操作次数不会增加。
1. 操作的若干个元素一定是排序后的数组的一段连续子数组。
1. 如果一个频数 $m$ 满足条件，那么所有 $m' \lt m$ 也满足条件。这启发我们可以考虑使用二分查找，找到最大的满足条件的频数。

因此，我们可以对数组 $\textit{nums}$ 进行排序，然后计算排序后的数组的前缀和数组 $s$，其中 $s[i]$ 表示前 $i$ 个元素的和。

接下来，我们定义二分查找的左边界 $l=1$，右边界 $r=n$。每一次二分查找，我们取中间值 $m=(l+r+1)/2$，然后检查是否存在一个长度为 $m$ 的连续子数组，使得这个子数组中的元素都可以变成数组中的某个元素，且操作次数不超过 $k$。如果存在这样的子数组，那么我们就可以将左边界 $l$ 更新为 $m$，否则将右边界 $r$ 更新为 $m-1$。

最后返回左边界 $l$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Prefix Sum + Binary Search

> **Thinking**
>
> We may increment elements at most $k$ times and want the highest achievable frequency. The target must be some original value, and the raised elements form a contiguous prefix of the sorted array. Brute-forcing every right endpoint is too slow for $n\le 10^5$.
>
> After sorting, feasibility is monotone in the window length, so we binary-search the frequency. Prefix sums test whether some window of that length can be raised to its rightmost value with cost at most $k$.

According to the problem description, we can draw three conclusions:

1. After several operations, the element with the highest frequency in the array must be an element in the original array. Why? Suppose the elements operated are $a_1, a_2, \cdots, a_m$, where the maximum is $a_m$. These elements have all been changed to the same value $x$, where $x \geq a_m$. Then we can also change these elements all to $a_m$, and the number of operations will not increase.
2. The elements operated must be a continuous subarray in the sorted array.
3. If a frequency $m$ satisfies the condition, then all $m' < m$ also satisfy the condition. This inspires us to consider using binary search to find the maximum frequency that satisfies the condition.

Therefore, we can sort the array $\textit{nums}$ and then calculate the prefix sum array $s$ of the sorted array, where $s[i]$ represents the sum of the first $i$ elements.

Next, we define the left boundary of the binary search as $l = 1$, and the right boundary as $r = n$. For each binary search, we take the middle value $m = (l + r + 1) / 2$, and then check whether there exists a continuous subarray of length $m$ such that all elements in the subarray can be changed to an element in the array, and the number of operations does not exceed $k$. If such a subarray exists, we can update the left boundary $l$ to $m$, otherwise update the right boundary $r$ to $m - 1$.

Finally, return the left boundary $l$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["nums 升序排序并构建前缀和 s"]) --> A["在 [1, n] 二分目标频数 mid"]
    A --> B["检查是否存在长为 mid 的窗口操作和 ≤ k"]
    B --> C{"存在合法窗口?"}
    C -->|"是"| D["尝试更大频数 l = mid"]
    C -->|"否"| E["缩小上界 r = mid - 1"]
    D --> A
    E --> A
    A -->|"二分收敛"| Z(["返回最大可行频数 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1838 Frequency of the Most Frequent Element.js](./1838%20Frequency%20of%20the%20Most%20Frequent%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/frequency-of-the-most-frequent-element/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxFrequency(nums, k) {
    const n = nums.length;
    nums.sort((a, b)=>a - b);
    const s = Array(n + 1).fill(0);
    for(let i = 1; i <= n; ++i){
        s[i] = s[i - 1] + nums[i - 1];
    }
    let [l, r] = [
        1,
        n
    ];
    const check = (m)=>{
        for(let i = m; i <= n; ++i){
            if (nums[i - 1] * m - (s[i] - s[i - m]) <= k) {
                return true;
            }
        }
        return false;
    };
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[1838 Frequency of the Most Frequent Element.go](./1838%20Frequency%20of%20the%20Most%20Frequent%20Element.go)

```go
// @desc see:https://leetcode.com/problems/frequency-of-the-most-frequent-element/description/

func maxFrequency(nums []int, k int) int {
	n := len(nums)
	sort.Ints(nums)
	s := make([]int, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	check := func(m int) bool {
		for i := m; i <= n; i++ {
			if nums[i-1]*m-(s[i]-s[i-m]) <= k {
				return true
			}
		}
		return false
	}
	l, r := 1, n
	for l < r {
		mid := (l + r + 1) >> 1
		if check(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}
	return l
}
```

### Rust

> 源码：[1838 Frequency of the Most Frequent Element.rs](./1838%20Frequency%20of%20the%20Most%20Frequent%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/frequency-of-the-most-frequent-element/description/

impl Solution {
    pub fn max_frequency(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums;

        nums.sort_unstable();

        let mut start = 0_usize;
        let mut sum = 0;
        let mut result = 0;

        for (i, num) in (1..).zip(&nums) {
            sum += num;

            while num * (i - start) as i32 - sum > k {
                sum -= nums[start];
                start += 1;
            }

            result = result.max(i - start);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1838](https://leetcode.cn/problems/frequency-of-the-most-frequent-element/description/) · [LeetCode #1838](https://leetcode.com/problems/frequency-of-the-most-frequent-element/description/)。
