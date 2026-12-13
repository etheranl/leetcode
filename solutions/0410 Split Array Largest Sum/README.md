# [410. 分割数组的最大值 (Split Array Largest Sum)](https://leetcode.cn/problems/split-array-largest-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/split-array-largest-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-array-largest-sum/description/) | 源码：[JavaScript](./410%20Split%20Array%20Largest%20Sum.js) · [Go](./410%20Split%20Array%20Largest%20Sum.go) · [Rust](./410%20Split%20Array%20Largest%20Sum.rs)

## 题目描述

<p>给定一个非负整数数组 <code>nums</code> 和一个整数&nbsp;<code>k</code> ，你需要将这个数组分成&nbsp;<code>k</code><em>&nbsp;</em>个非空的连续子数组，使得这&nbsp;<code>k</code><em>&nbsp;</em>个子数组各自和的最大值 <strong>最小</strong>。</p>

<p>返回分割后最小的和的最大值。</p>

<p><strong>子数组</strong> 是数组中连续的部分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [7,2,5,10,8], k = 2
<strong>输出：</strong>18
<strong>解释：</strong>
一共有四种方法将 nums 分割为 2 个子数组。 
其中最好的方式是将其分为 [7,2,5] 和 [10,8] 。
因为此时这两个子数组各自的和的最大值为18，在所有情况中最小。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5], k = 2
<strong>输出：</strong>9
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,4,4], k = 3
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= min(50, nums.length)</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 枚举全部分割点组合，段数与长度都会爆炸。观察到：子数组和的上限越大，所需段数越少，可行性关于上限单调。
>
> 对上限 $\textit{mid}$ 二分，贪心从左累加，超过 $\textit{mid}$ 就新开一段，判断段数是否不超过 $k$。左界为 $\max(\textit{nums})$，右界为总和。
>
> 二分找最小可行上限，把组合搜索换成线性校验。

我们注意到，当子数组的和的最大值越大，子数组的个数越少，当存在一个满足条件的子数组和的最大值时，那么比这个最大值更大的子数组和的最大值一定也满足条件。也就是说，我们可以对子数组和的最大值进行二分查找，找到满足条件的最小值。

我们定义二分查找的左边界 $\textit{left} = \max(\textit{nums})$，右边界 $\textit{right} = \textit{sum}(\textit{nums})$，然后对于二分查找的每一步，我们取中间值 $\textit{mid} = \lfloor \frac{\textit{left} + \textit{right}}{2} \rfloor$，然后判断是否存在一个分割方式，使得子数组的和的最大值不超过 $\textit{mid}$，如果存在，则说明 $\textit{mid}$ 可能是满足条件的最小值，因此我们将右边界调整为 $\textit{mid}$，否则我们将左边界调整为 $\textit{mid} + 1$。

我们如何判断是否存在一个分割方式，使得子数组的和的最大值不超过 $\textit{mid}$ 呢？我们可以使用贪心的方法，从左到右遍历数组，将数组中的元素依次加入到子数组中，如果当前子数组的和大于 $\textit{mid}$，则我们将当前元素加入到下一个子数组中。如果我们能够将数组分割成不超过 $k$ 个子数组，且每个子数组的和的最大值不超过 $\textit{mid}$，则说明 $\textit{mid}$ 是满足条件的最小值，否则 $\textit{mid}$ 不是满足条件的最小值。

时间复杂度 $O(n \log m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是数组的长度和数组所有元素的和。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Enumerating every way to place $k-1$ cuts is too large. A larger cap on a subarray sum only makes a feasible split easier, so feasibility is monotone in the cap.
>
> Binary-search the cap $\textit{mid}$. A greedy left-to-right accumulation starts a new piece whenever adding the next value would exceed $\textit{mid}$, and we ask whether at most $k$ pieces suffice. The search range is $[\max(\textit{nums}),\sum \textit{nums}]$.
>
> The minimum feasible cap is the answer; combinatorial search becomes a linear check.

We notice that the larger the maximum sum of the subarrays, the fewer the number of subarrays. When there is a maximum sum of the subarrays that meets the condition, then a larger maximum sum of the subarrays will definitely meet the condition. This means that we can perform a binary search for the maximum sum of the subarrays to find the smallest value that meets the condition.

We define the left boundary of the binary search as $\textit{left} = \max(\textit{nums})$, and the right boundary as $\textit{right} = \textit{sum}(\textit{nums})$. Then for each step of the binary search, we take the middle value $\textit{mid} = \lfloor \frac{\textit{left} + \textit{right}}{2} \rfloor$, and then determine whether there is a way to split the array so that the maximum sum of the subarrays does not exceed $\textit{mid}$. If there is, it means that $\textit{mid}$ might be the smallest value that meets the condition, so we adjust the right boundary to $\textit{mid}$. Otherwise, we adjust the left boundary to $\textit{mid} + 1$.

How do we determine whether there is a way to split the array so that the maximum sum of the subarrays does not exceed $\textit{mid}$? We can use a greedy method, traverse the array from left to right, and add the elements of the array to the subarray one by one. If the current sum of the subarray is greater than $\textit{mid}$, then we add the current element to the next subarray. If we can split the array into no more than $k$ subarrays, and the maximum sum of each subarray does not exceed $\textit{mid}$, then $\textit{mid}$ is the smallest value that meets the condition. Otherwise, $\textit{mid}$ does not meet the condition.

The time complexity is $O(n \log m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the length of the array and the sum of all elements in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与段数上限 k"]) --> A["设二分边界 lo = max(nums), hi = sum(nums)"]
    A --> B{"lo 小于 hi?"}
    B -->|"否"| Z(["返回最小化最大子数组和 lo"])
    B -->|"是"| C["取中点 mid，从左贪心累加并在超 mid 时新开段统计 parts"]
    C --> D{"所需段数 parts ≤ k?"}
    D -->|"是"| E["可行，收缩右界 hi = mid"]
    D -->|"否"| F["不可行，增大左界 lo = mid + 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[410 Split Array Largest Sum.js](./410%20Split%20Array%20Largest%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-array-largest-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var splitArray = function (nums, k) {
  let lo = Math.max(...nums), hi = nums.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let parts = 1, sum = 0;
    for (const num of nums) {
      if (sum + num > mid) {
        parts++;
        sum = 0;
      }
      sum += num;
    }
    if (parts <= k) hi = mid; else lo = mid + 1;
  }
  return lo;
};
```

### Go

> 源码：[410 Split Array Largest Sum.go](./410%20Split%20Array%20Largest%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/split-array-largest-sum/description/

func splitArray(nums []int, k int) int {
	left, right := 0, 0
	for _, x := range nums {
		left = max(left, x)
		right += x
	}
	return left + sort.Search(right-left, func(mx int) bool {
		mx += left
		s, cnt := 1<<30, 0
		for _, x := range nums {
			s += x
			if s > mx {
				s = x
				cnt++
			}
		}
		return cnt <= k
	})
}
```

### Rust

> 源码：[410 Split Array Largest Sum.rs](./410%20Split%20Array%20Largest%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/split-array-largest-sum/description/

impl Solution {
    fn helper(nums: &[i32], m: i32, max_sum: i32) -> bool {
        let mut sum = 0;
        let mut count = 1;

        for &num in nums {
            sum += num;

            if sum > max_sum {
                count += 1;

                if count > m {
                    return false;
                }

                sum = num;
            }
        }

        true
    }

    pub fn split_array(nums: Vec<i32>, m: i32) -> i32 {
        let mut sum = 0;
        let mut max = 0;

        for &num in &nums {
            sum += num;
            max = max.max(num);
        }

        let mut left = ((sum + (m - 1)) / m).max(max);
        let mut right = sum;

        while left != right {
            let middle = i32::midpoint(left, right);

            if Self::helper(&nums, m, middle) {
                right = middle;
            } else {
                left = middle + 1;
            }
        }

        left
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #410](https://leetcode.cn/problems/split-array-largest-sum/description/) · [LeetCode #410](https://leetcode.com/problems/split-array-largest-sum/description/)。
