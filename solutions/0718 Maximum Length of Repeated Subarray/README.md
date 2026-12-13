# [718. 最长重复子数组 (Maximum Length of Repeated Subarray)](https://leetcode.cn/problems/maximum-length-of-repeated-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`滑动窗口`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-length-of-repeated-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-length-of-repeated-subarray/description/) | 源码：[JavaScript](./718%20Maximum%20Length%20of%20Repeated%20Subarray.js) · [Go](./718%20Maximum%20Length%20of%20Repeated%20Subarray.go) · [Rust](./718%20Maximum%20Length%20of%20Repeated%20Subarray.rs)

## 题目描述

<p>给两个整数数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;，返回 <em>两个数组中 <strong>公共的</strong> 、长度最长的子数组的长度&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,3,2,1], nums2 = [3,2,1,4,7]
<strong>输出：</strong>3
<strong>解释：</strong>长度最长的公共子数组是 [3,2,1] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [0,0,0,0,0], nums2 = [0,0,0,0,0]
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 求两个数组的最长公共连续子数组。长度均为 $1000$，枚举起点再匹配最坏 $O(n^3)$，不能接受；公共子序列的 DP 也不要求连续。
>
> 连续意味着只有在两端字符相等时，长度才能由「去掉末元后的公共后缀」加一得到，否则这段后缀长度为 $0$。
>
> 令 $f[i][j]$ 为以 $\textit{nums1}[i-1]$、 $\textit{nums2}[j-1]$ 结尾的公共后缀长，相等则 $f[i-1][j-1]+1$，否则为 $0$。遍历取全局最大。时间 $O(mn)$。

我们定义 $f[i][j]$ 表示以 $\textit{nums1}[i - 1]$ 和 $\textit{nums2}[j - 1]$ 结尾的最长公共子数组的长度，那么我们可以得到状态转移方程：

$$
f[i][j]=
\begin{cases}
0, & \textit{nums1}[i - 1] \neq \textit{nums2}[j - 1] \\
f[i - 1][j - 1] + 1, & \textit{nums1}[i - 1] = \textit{nums2}[j - 1]
\end{cases}
$$

最终的答案即为所有 $f[i][j]$ 中的最大值。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find the longest common contiguous subarray. Lengths are $1000$, so matching from every pair of starts is too slow, and LCS DP does not enforce contiguity.
>
> Contiguity means a suffix grows only when the current pair matches: it is one plus the suffix of the prefixes, otherwise zero.
>
> Let $f[i][j]$ be the common suffix ending at $\textit{nums1}[i-1]$ and $\textit{nums2}[j-1]$. Take the global maximum. Time $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["初始化 DP 表 f 与最大长度 ans = 0"]
    A --> B["双层遍历 i = 1..m, j = 1..n"]
    B --> C{"nums1[i-1] 等于 nums2[j-1]?"}
    C -->|"是"| D["f[i][j] = f[i-1][j-1] + 1 并更新 ans"]
    C -->|"否"| E["置 f[i][j] = 0"]
    D --> B
    E --> B
    B --> Z(["返回全局最大长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[718 Maximum Length of Repeated Subarray.js](./718%20Maximum%20Length%20of%20Repeated%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-length-of-repeated-subarray/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findLength = function (nums1, nums2) {
    const m = nums1.length;
    const n = nums2.length;
    const f = Array.from({ length: m + 1 }, _ => new Array(n + 1).fill(0));
    let ans = 0;
    for (let i = 1; i <= m; ++i) {
        for (let j = 1; j <= n; ++j) {
            if (nums1[i - 1] == nums2[j - 1]) {
                f[i][j] = f[i - 1][j - 1] + 1;
                ans = Math.max(ans, f[i][j]);
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[718 Maximum Length of Repeated Subarray.go](./718%20Maximum%20Length%20of%20Repeated%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/maximum-length-of-repeated-subarray/description/

func findLength(nums1 []int, nums2 []int) (ans int) {
	m, n := len(nums1), len(nums2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if nums1[i-1] == nums2[j-1] {
				f[i][j] = f[i-1][j-1] + 1
				if ans < f[i][j] {
					ans = f[i][j]
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[718 Maximum Length of Repeated Subarray.rs](./718%20Maximum%20Length%20of%20Repeated%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-length-of-repeated-subarray/description/

use std::collections::HashMap;

const D: u64 = 101;
const MODULUS: u64 = 91_320_515_216_383_913;

impl Solution {
    fn exp_mod(base: u64, exponent: usize, modulus: u64) -> u64 {
        // This algorithm has linear time complexity to avoid overflowing.

        let mut result = 1;

        for _ in 0..exponent {
            result = (result * base) % modulus;
        }

        result
    }

    fn rolling_hash<'a>(nums: &'a [u32], length: usize, h: u64, mut f: impl FnMut(u64, &'a [u32]) -> bool) -> bool {
        let (left, right) = nums.split_at(length);
        let mut hash = 0;

        for &num in left {
            hash = (hash * D + u64::from(num)) % MODULUS;
        }

        if f(hash, left) {
            return true;
        }

        for (i, (&old, &new)) in (1..).zip(nums.iter().zip(right)) {
            let old = u64::from(old);
            let new = u64::from(new);

            hash = (D * (hash + (MODULUS - (h * old) % MODULUS)) + new) % MODULUS;

            if f(hash, &nums[i..i + length]) {
                return true;
            }
        }

        false
    }

    fn check<'a>(
        nums1: &'a [u32],
        nums2: &'a [u32],
        length: usize,
        buckets_buffer: &mut HashMap<u64, Vec<&'a [u32]>>,
        bucket_pool: &mut Vec<Vec<&'a [u32]>>,
    ) -> bool {
        let h = Self::exp_mod(D, length - 1, MODULUS);

        Self::rolling_hash(nums1, length, h, |hash, slice| {
            buckets_buffer
                .entry(hash)
                .and_modify(|v| v.push(slice))
                .or_insert_with(|| {
                    bucket_pool.pop().map_or_else(
                        || vec![slice],
                        |mut v| {
                            v.push(slice);

                            v
                        },
                    )
                });

            false
        });

        let result = Self::rolling_hash(nums2, length, h, |hash, slice| {
            buckets_buffer.get(&hash).is_some_and(|v| v.contains(&slice))
        });

        for (_, mut bucket) in buckets_buffer.drain() {
            bucket.clear();
            bucket_pool.push(bucket);
        }

        result
    }

    pub fn find_length(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let nums1 = nums1.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let nums2 = nums2.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        let (nums1, nums2) = if nums2.len() < nums1.len() {
            (nums2, nums1)
        } else {
            (nums1, nums2)
        };

        let mut left = 1;
        let mut right = nums1.len() + 1;
        let mut buckets_buffer = HashMap::with_capacity(nums1.len());
        let mut bucket_pool = Vec::with_capacity(nums1.len());

        while left < right {
            let middle = usize::midpoint(left, right);

            if Self::check(&nums1, &nums2, middle, &mut buckets_buffer, &mut bucket_pool) {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        (left - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #718](https://leetcode.cn/problems/maximum-length-of-repeated-subarray/description/) · [LeetCode #718](https://leetcode.com/problems/maximum-length-of-repeated-subarray/description/)。
