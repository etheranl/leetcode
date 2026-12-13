# [805. 数组的均值分割 (Split Array With Same Average)](https://leetcode.cn/problems/split-array-with-same-average/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`数学`、`动态规划`、`位掩码`、`中途相遇`
>
> [力扣中文题面](https://leetcode.cn/problems/split-array-with-same-average/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-array-with-same-average/description/) | 源码：[JavaScript](./805%20Split%20Array%20With%20Same%20Average.js) · [Go](./805%20Split%20Array%20With%20Same%20Average.go) · [Rust](./805%20Split%20Array%20With%20Same%20Average.rs)

## 题目描述

<p>给定你一个整数数组<meta charset="UTF-8" />&nbsp;<code>nums</code></p>

<p>我们要将<meta charset="UTF-8" />&nbsp;<code>nums</code>&nbsp;数组中的每个元素移动到&nbsp;<code>A</code>&nbsp;数组 或者&nbsp;<code>B</code>&nbsp;数组中，使得&nbsp;<code>A</code>&nbsp;数组和<meta charset="UTF-8" />&nbsp;<code>B</code>&nbsp;数组不为空，并且<meta charset="UTF-8" />&nbsp;<code>average(A) == average(B)</code>&nbsp;。</p>

<p>如果可以完成则返回<code>true</code>&nbsp;， 否则返回 <code>false</code>&nbsp;&nbsp;。</p>

<p><strong>注意：</strong>对于数组<meta charset="UTF-8" />&nbsp;<code>arr</code>&nbsp;, <meta charset="UTF-8" />&nbsp;<code>average(arr)</code>&nbsp;是<meta charset="UTF-8" />&nbsp;<code>arr</code>&nbsp;的所有元素的和除以<meta charset="UTF-8" />&nbsp;<code>arr</code>&nbsp;长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3,4,5,6,7,8]
<strong>输出:</strong> true
<strong>解释: </strong>我们可以将数组分割为 [1,4,5,8] 和 [2,3,6,7], 他们的平均值都是4.5。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [3,1]
<strong>输出:</strong> false
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 30</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：折半查找 + 二进制枚举

> **思考**
>
> 将数组分成两个非空子集且平均值相等，等价于存在大小为 $k$ 的子集其和为 $k\cdot \textit{avg}$。 $n\le 30$ 时 $2^n$ 枚举偏慢，但折半后每半约 $15$ 个数，二进制枚举可接受。
>
> 先把每个数变为 $n\cdot a_i-S$，则目标转化为「存在非空真子集其和为 $0$」。左半子集和放入集合，右半枚举时若自身为 $0$ 或相反数已在左半出现（且不是全集对全集），即可判定。

根据题目要求，要判断是否可以将数组 $\textit{nums}$ 划分为两个子数组 $A$ 和 $B$，使得两个子数组的平均值相等。

我们记数组 $\textit{nums}$ 的和为 $s$，元素个数为 $n$。子数组 $A$ 的和以及个数分别为 $s_1$ 和 $k$，那么子数组 $B$ 的和为 $s_2 = s - s_1$，个数为 $n - k$，即：

$$
\frac{s_1}{k} = \frac{s_2}{n - k} = \frac{s-s_1}{n-k}
$$

整理可得：

$$
s_1 \times (n-k) = (s-s_1) \times k
$$

化简可得：

$$
\frac{s_1}{k} = \frac{s}{n}
$$

也就是说，要我们找出一个子数组 $A$，使得其平均值等于数组 $\textit{nums}$ 的平均值。我们考虑将数组 $\textit{nums}$ 每个元素都减去数组 $\textit{nums}$ 的平均值，这样问题就转化为了在数组 $\textit{nums}$ 中找出一个子数组，使得其和为 $0$。

但是，数组 $\textit{nums}$ 的平均值可能不是整数，浮点数计算可能存在精度问题，我们不妨将数组 $\textit{nums}$ 中的每个元素都乘以 $n$，即 $\textit{nums}[i] \leftarrow \textit{nums}[i] \times n$，上述式子就变成：

$$
\frac{s_1\times n}{k} = s
$$

此时我们将数组 $\textit{nums}$ 中每个元素都减去整数 $s$，题目就转化为：在数组 $\textit{nums}$ 中找出一个子数组 $A$，使得其和为 $0$。

数组 $\textit{nums}$ 的长度范围为 $[1, 30]$，如果我们使用暴力枚举子数组的方法，时间复杂度为 $O(2^n)$，会超时。我们可以使用折半查找的方法，将时间复杂度降低到 $O(2^{n/2})$。

我们将数组 $\textit{nums}$ 分成左右两部分，那么子数组 $A$ 可能存在三种情况：

1. 子数组 $A$ 完全在数组 $\textit{nums}$ 的左半部分；
2. 子数组 $A$ 完全在数组 $\textit{nums}$ 的右半部分；
3. 子数组 $A$ 一部分在数组 $\textit{nums}$ 的左半部分，一部分在数组 $\textit{nums}$ 的右半部分。

我们可以使用二进制枚举的方法，先枚举左半部分所有子数组的和，如果存在一个子数组和为 $0$，直接返回 `true`，否则我们将其存入哈希表 $\textit{vis}$ 中；然后枚举右半部分所有子数组的和，如果存在一个子数组和为 $0$，直接返回 `true`，否则我们判断此时哈希表 $\textit{vis}$ 中是否存在该和的相反数，如果存在，直接返回 `true`。

需要注意的是，我们不能同时全选左半部分和右半部分，因为这样会导致子数组 $B$ 为空，这是不符合题意的。在实现上，我们只需要考虑数组的 $n-1$ 个数。

时间复杂度 $O(n 2^{\frac{n}{2}})$，空间复杂度 $O(2^{\frac{n}{2}})$。

## Solution Explanation (English)

### Solution 1: Binary Search + Binary Enumeration

> **Thinking**
>
> A split with equal averages is a nonempty proper subset whose average matches the rest. $n\le 30$ makes a full $2^n$ scan heavy, but each half has about $15$ numbers, so meet-in-the-middle is fine.
>
> Replace $a_i$ by $n\cdot a_i-S$ so we only need a nonempty proper subset summing to $0$. Store left-half sums; a right-half sum of $0$, or a complementary sum already seen (excluding the full/full pair), is a yes.

According to the problem requirements, we need to determine if the array $\textit{nums}$ can be divided into two subarrays $A$ and $B$ such that the average values of the two subarrays are equal.

Let the sum of the array $\textit{nums}$ be $s$, and the number of elements be $n$. The sum and number of elements of subarray $A$ are $s_1$ and $k$, respectively. Then the sum of subarray $B$ is $s_2 = s - s_1$, and the number of elements is $n - k$. Thus:

$$
\frac{s_1}{k} = \frac{s_2}{n - k} = \frac{s-s_1}{n-k}
$$

Rearranging, we get:

$$
s_1 \times (n-k) = (s-s_1) \times k
$$

Simplifying, we get:

$$
\frac{s_1}{k} = \frac{s}{n}
$$

This means we need to find a subarray $A$ such that its average value equals the average value of the array $\textit{nums}$. We consider subtracting the average value of the array $\textit{nums}$ from each element of the array $\textit{nums}$, transforming the problem into finding a subarray in the array $\textit{nums}$ whose sum is $0$.

However, the average value of the array $\textit{nums}$ may not be an integer, and floating-point calculations may have precision issues. We can multiply each element of the array $\textit{nums}$ by $n$, i.e., $\textit{nums}[i] \leftarrow \textit{nums}[i] \times n$. The above equation becomes:

$$
\frac{s_1\times n}{k} = s
$$

Now, we subtract the integer $s$ from each element of the array $\textit{nums}$, transforming the problem into finding a subarray $A$ in the array $\textit{nums}$ whose sum is $0$.

The length of the array $\textit{nums}$ ranges from $[1, 30]$. If we use brute force to enumerate subarrays, the time complexity is $O(2^n)$, which will time out. We can use binary search to reduce the time complexity to $O(2^{n/2})$.

We divide the array $\textit{nums}$ into left and right parts. The subarray $A$ can exist in three cases:

1. Subarray $A$ is entirely in the left part of the array $\textit{nums}$;
2. Subarray $A$ is entirely in the right part of the array $\textit{nums}$;
3. Subarray $A$ is partially in the left part and partially in the right part of the array $\textit{nums}$.

We can use binary enumeration to first enumerate the sums of all subarrays in the left part. If there is a subarray with a sum of $0$, we return `true` immediately. Otherwise, we store the sums in a hash table $\textit{vis}$. Then we enumerate the sums of all subarrays in the right part. If there is a subarray with a sum of $0$, we return `true` immediately. Otherwise, we check if the hash table $\textit{vis}$ contains the opposite of the current sum. If it does, we return `true`.

Note that we cannot select all elements from both the left and right parts simultaneously, as this would leave subarray $B$ empty, which does not meet the problem requirements. In implementation, we only need to consider $n-1$ elements of the array.

The time complexity is $O(n 2^{\frac{n}{2}})$, and the space complexity is $O(2^{\frac{n}{2}})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["将各数映射为 n×nums[i] - sum，目标和化为 0"]
    A --> B["将数组拆为左半与右半两部分"]
    B --> C["二进制枚举左半非空子集和并存入 leftSet"]
    C --> D{"leftSet 中已包含 0?"}
    D -->|"是"| Z1(["返回 true"])
    D -->|"否"| E["二进制枚举右半非空子集和 rsum"]
    E --> F{"rsum == 0 或 -rsum 在 leftSet (非全集对全集)?"}
    F -->|"是"| Z1
    F -->|"否"| Z2(["无合法子集对，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[805 Split Array With Same Average.js](./805%20Split%20Array%20With%20Same%20Average.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-array-with-same-average/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var splitArraySameAverage = function(nums) {
  if (nums.length <= 1) return false;
  const sum = nums.reduce((acc, num) => acc + num, 0);
  const dp = Array(Math.floor(nums.length / 2) + 1).fill().map(() => new Set());
  dp[0].add(0);

  for (const num of nums) {
    for (let size = Math.min(Math.floor(nums.length / 2), dp.length - 1); size > 0; size--) {
      for (const prevSum of dp[size - 1]) {
        dp[size].add(prevSum + num);
      }
    }
  }

  for (let size = 1; size <= Math.floor(nums.length / 2); size++) {
    const targetSum = sum * size / nums.length;

    if (targetSum % 1 === 0 && dp[size].has(targetSum)) {
      return true;
    }
  }

  return false;
};
```

### Go

> 源码：[805 Split Array With Same Average.go](./805%20Split%20Array%20With%20Same%20Average.go)

```go
// @desc see:https://leetcode.com/problems/split-array-with-same-average/description/

func splitArraySameAverage(nums []int) bool {
	n := len(nums)
	if n == 1 {
		return false
	}
	s := 0
	for _, v := range nums {
		s += v
	}
	for i, v := range nums {
		nums[i] = v*n - s
	}
	m := n >> 1
	vis := map[int]bool{}
	for i := 1; i < 1<<m; i++ {
		t := 0
		for j, v := range nums[:m] {
			if (i >> j & 1) == 1 {
				t += v
			}
		}
		if t == 0 {
			return true
		}
		vis[t] = true
	}
	for i := 1; i < 1<<(n-m); i++ {
		t := 0
		for j, v := range nums[m:] {
			if (i >> j & 1) == 1 {
				t += v
			}
		}
		if t == 0 || (i != (1<<(n-m))-1 && vis[-t]) {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[805 Split Array With Same Average.rs](./805%20Split%20Array%20With%20Same%20Average.rs)

```rust
// @desc see:https://leetcode.com/problems/split-array-with-same-average/description/

use std::collections::HashSet;

impl Solution {
    fn helper(nums: &[u32], sum: u32, count: u16, target: u32, cache: &mut HashSet<u64>) -> bool {
        // Invariant: `nums.iter().sum() == sum`.
        // Invariant: `0 <= count <= nums.len()`.
        // Invariant: `0 <= target <= sum`.

        if count == 0 {
            target == 0
        } else if count == nums.len() as u16 {
            target == sum
        } else {
            let key = ((nums.len() as u64) << 48) | (u64::from(count) << 32) | u64::from(target);

            if cache.contains(&key) {
                false
            } else {
                let (&first, nums) = nums.split_first().unwrap();
                let sum = sum - first;

                let result = first <= target
                    && (Self::helper(nums, sum, count - 1, target - first, cache)
                        || (target <= sum && Self::helper(nums, sum, count, target, cache)));

                if !result {
                    cache.insert(key);
                }

                result
            }
        }
    }

    pub fn split_array_same_average(nums: Vec<i32>) -> bool {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        nums.sort_unstable();

        let n = nums.len() as u32;
        let sum = nums.iter().sum::<u32>();
        let mut cache = HashSet::new();

        for count in 1..=n / 2 {
            let denominator = sum * count;

            if denominator.is_multiple_of(n) && Self::helper(&nums, sum, count as _, denominator / n, &mut cache) {
                return true;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #805](https://leetcode.cn/problems/split-array-with-same-average/description/) · [LeetCode #805](https://leetcode.com/problems/split-array-with-same-average/description/)。
