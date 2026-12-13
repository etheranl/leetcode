# [3825. 按位与结果非零的最长上升子序列 (Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND)](https://leetcode.cn/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/) | 源码：[JavaScript](./3825%20Longest%20Strictly%20Increasing%20Subsequence%20With%20Non-Zero%20Bitwise%20AND.js) · [Go](./3825%20Longest%20Strictly%20Increasing%20Subsequence%20With%20Non-Zero%20Bitwise%20AND.go) · [Rust](./3825%20Longest%20Strictly%20Increasing%20Subsequence%20With%20Non-Zero%20Bitwise%20AND.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>返回 <code>nums</code> 中按位 <strong>与（AND）</strong> 结果为 <strong>非零</strong> 的 <strong>最长严格递增子序列</strong> 的长度。如果不存在这样的 <strong>子序列</strong>，返回 0。</p>

<p><strong>子序列</strong> 是指从另一个数组中删除一些或不删除元素，且不改变剩余元素顺序而得到的 <strong>非空</strong> 数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,4,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一个最长严格递增子序列是 <code>[5, 7]</code>。按位与的结果是 <code>5 AND 7 = 5</code>，结果为非零。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>最长严格递增子序列是 <code>[2, 3, 6]</code>。按位与的结果是 <code>2 AND 3 AND 6 = 2</code>，结果为非零。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>一个最长严格递增子序列是 <code>[1]</code>。按位与的结果是 1，结果为非零。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 最长递增子序列

> **思考**
>
> 子序列按位与非零且严格递增，求最长。 $n \le 10^5$，普通 LIS 不保证与值。
>
> 与值非零意味着存在某一二进制位，子序列全体在该位为 $1$。
>
> 枚举这一位，筛出该位为 $1$ 的数，再在筛出序列上求 LIS。
>
> 对约 $30$ 位各做一次 $O(n \log n)$ 的 LIS，取最大值。

按位与结果非零意味着子序列中的所有数字在某一位上均为 $1$。我们可以枚举该位，然后在所有在该位上为 $1$ 的数字中寻找最长严格递增子序列，取所有枚举的最大值即为答案。

时间复杂度 $O(n \log n \log M)$，空间复杂度 $O(n)$。其中 $n$ 和 $M$ 分别为数组长度和数组中的最大值。

## Solution Explanation (English)

### Solution 1: Enumeration + Longest Increasing Subsequence

> **Thinking**
>
> We want the longest strictly increasing subsequence whose AND is nonzero. $n \le 10^5$, and a plain LIS ignores the AND.
>
> A nonzero AND means some bit is $1$ in every chosen value.
>
> Enumerate that bit, keep numbers with the bit set, and run LIS on the filtered sequence.
>
> About $30$ bits, each an $O(n \log n)$ LIS, and we take the maximum.

A non-zero bitwise AND result means that all numbers in the subsequence have a $1$ at a certain bit position. We can enumerate that bit position, then find the longest strictly increasing subsequence among all numbers that have a $1$ at that bit position, and take the maximum value across all enumerations as the answer.

The time complexity is $O(n \log n \log M)$, and the space complexity is $O(n)$, where $n$ and $M$ are the length of the array and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["枚举二进制位 b (0 至最高位)"]
    A --> B["筛选出第 b 位为 1 的所有元素"]
    B --> C["用 tails 数组加二分查找求该子序列的 LIS 长度"]
    C --> D["更新全局最长序列长度 ans"]
    D --> A
    A -->|"所有位枚举完成"| Z(["返回最大长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3825 Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND.js](./3825%20Longest%20Strictly%20Increasing%20Subsequence%20With%20Non-Zero%20Bitwise%20AND.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubsequence = function(nums) {
  let mx = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > mx) mx = nums[i];
  }
  if (mx === 0) return 0;
  const bits = 32 - Math.clz32(mx);
  const tails = new Int32Array(nums.length);
  let ans = 0;
  for (let b = 0; b < bits; b++) {
    const mask = 1 << b;
    let len = 0;
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      if ((x & mask) === 0) continue;
      let l = 0, r = len;
      while (l < r) {
        const mid = (l + r) >> 1;
        if (tails[mid] >= x) {
          r = mid;
        } else {
          l = mid + 1;
        }
      }
      tails[l] = x;
      if (l === len) len++;
    }
    if (len > ans) ans = len;
  }
  return ans;
};
```

### Go

> 源码：[3825 Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND.go](./3825%20Longest%20Strictly%20Increasing%20Subsequence%20With%20Non-Zero%20Bitwise%20AND.go)

```go
// @desc see:https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/

func longestSubsequence(nums []int) int {
	ans := 0
	m := bits.Len(uint(slices.Max(nums)))
	for i := 0; i < m; i++ {
		arr := make([]int, 0)
		for _, x := range nums {
			if (x>>i)&1 == 1 {
				arr = append(arr, x)
			}
		}
		ans = max(ans, lis(arr))
	}
	return ans
}

func lis(arr []int) int {
	g := make([]int, 0)
	for _, x := range arr {
		j := sort.SearchInts(g, x)
		if j == len(g) {
			g = append(g, x)
		} else {
			g[j] = x
		}
	}
	return len(g)
}
```

### Rust

> 源码：[3825 Longest Strictly Increasing Subsequence With Non-Zero Bitwise AND.rs](./3825%20Longest%20Strictly%20Increasing%20Subsequence%20With%20Non-Zero%20Bitwise%20AND.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/

impl Solution {
    pub fn longest_subsequence(nums: Vec<i32>) -> i32 {
        let max_val = *nums.iter().max().unwrap_or(&0);
        let m = 32 - (max_val as u32).leading_zeros();
        let mut ans = 0usize;
        for i in 0..m {
            let mut g = Vec::new();
            for &x in &nums {
                if ((x >> i) & 1) == 1 {
                    let j = g.partition_point(|&v| v < x);
                    if j == g.len() {
                        g.push(x);
                    } else {
                        g[j] = x;
                    }
                }
            }
            ans = ans.max(g.len());
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3825](https://leetcode.cn/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/) · [LeetCode #3825](https://leetcode.com/problems/longest-strictly-increasing-subsequence-with-non-zero-bitwise-and/description/)。
