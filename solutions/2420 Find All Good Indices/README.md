# [2420. 找到所有好下标 (Find All Good Indices)](https://leetcode.cn/problems/find-all-good-indices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-good-indices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-good-indices/description/) | 源码：[JavaScript](./2420%20Find%20All%20Good%20Indices.js) · [Go](./2420%20Find%20All%20Good%20Indices.go) · [Rust](./2420%20Find%20All%20Good%20Indices.rs)

## 题目描述

<p>给你一个大小为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个正整数&nbsp;<code>k</code>&nbsp;。</p>

<p>对于&nbsp;<code>k &lt;= i &lt; n - k</code>&nbsp;之间的一个下标&nbsp;<code>i</code>&nbsp;，如果它满足以下条件，我们就称它为一个&nbsp;<strong>好</strong>&nbsp;下标：</p>

<ul>
	<li>下标 <code>i</code> <strong>之前</strong> 的 <code>k</code>&nbsp;个元素是 <strong>非递增的</strong>&nbsp;。</li>
	<li>下标 <code>i</code> <strong>之后</strong>&nbsp;的 <code>k</code>&nbsp;个元素是 <strong>非递减的</strong>&nbsp;。</li>
</ul>

<p>按 <strong>升序</strong>&nbsp;返回所有好下标。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,1,1,3,4,1], k = 2
<b>输出：</b>[2,3]
<b>解释：</b>数组中有两个好下标：
- 下标 2 。子数组 [2,1] 是非递增的，子数组 [1,3] 是非递减的。
- 下标 3 。子数组 [1,1] 是非递增的，子数组 [3,4] 是非递减的。
注意，下标 4 不是好下标，因为 [4,1] 不是非递减的。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,1,2], k = 2
<b>输出：</b>[]
<b>解释：</b>数组中没有好下标。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>3 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= n / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> $n \le 10^5$，对每个下标 $i$ 单独检查左右各 $k$ 个元素是否非增/非减，最坏接近 $O(nk)$。左右条件互不依赖，可预先算出「以 $i-1$ 结尾的非增长度」与「以 $i+1$ 开头的非增长度」。
>
> 从左递推 $\textit{decr}[i]$，从右递推 $\textit{incr}[i]$，再在 $[k,n-k)$ 上判断两端是否都不短于 $k$。注意题设左右都是非递增（右侧为 $\textit{nums}[i+1] \ge \cdots$ 的反向叙述），与代码中两次比较 $\le$ 一致。

我们定义两个数组 $\textit{decr}$ 和 $\textit{incr}$，分别表示从左到右和从右到左的非递增和非递减的最长子数组长度。

遍历数组，更新 $\textit{decr}$ 和 $\textit{incr}$ 数组。

然后顺序遍历下标 $i$（其中 $k\le i \lt n - k$），若 $\textit{decr}[i] \geq k$ 并且 $\textit{incr}[i] \geq k$，则 $i$ 为好下标。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Recursion

> **Thinking**
>
> At $n\le 10^5$, checking $k$ neighbors on each side per index can reach $O(nk)$. The two sides are independent, so precompute the non-increasing run ending at $i-1$ and the one starting at $i+1$.
>
> Fill $\textit{decr}$ left to right and $\textit{incr}$ right to left, then accept $i\in[k,n-k)$ when both runs are at least $k$. Both sides are non-increasing, matching the two $\le$ comparisons in the code.

We define two arrays $\textit{decr}$ and $\textit{incr}$, which represent the longest non-increasing and non-decreasing subarray lengths from left to right and from right to left, respectively.

We traverse the array, updating the $\textit{decr}$ and $\textit{incr}$ arrays.

Then we sequentially traverse the index $i$ (where $k\le i \lt n - k$), if $\textit{decr}[i] \geq k$ and $\textit{incr}[i] \geq k$, then $i$ is a good index.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与参数 k"]) --> A["初始化左右连续长度数组 nonInc 与 nonDec 为 1"]
    A --> B["从左向右递推非增连续长度 nonInc[i]"]
    B --> C["从右向左递推非减连续长度 nonDec[i]"]
    C --> D["遍历下标 i ∈ [k, n - k - 1]"]
    D --> E{"nonInc[i - 1] ≥ k 且 nonDec[i + 1] ≥ k?"}
    E -->|"是"| F["将好下标 i 加入结果列表"]
    E -->|"否"| G["跳过下标 i"]
    F --> Z(["返回所有好下标列表"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2420 Find All Good Indices.js](./2420%20Find%20All%20Good%20Indices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-good-indices/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var goodIndices = function(nums, k) {
  const n = nums.length;
  const nonIncreasing = new Array(n).fill(1);
  const nonDecreasing = new Array(n).fill(1);
  const result = [];

  for (let i = 1; i < n; i++) {
    if (nums[i - 1] >= nums[i]) {
      nonIncreasing[i] = nonIncreasing[i - 1] + 1;
    }
    if (nums[n - i] >= nums[n - i - 1]) {
      nonDecreasing[n - i - 1] = nonDecreasing[n - i] + 1;
    }
  }

  for (let i = k; i < n - k; i++) {
    if (nonIncreasing[i - 1] >= k && nonDecreasing[i + 1] >= k) {
      result.push(i);
    }
  }

  return result;
};
```

### Go

> 源码：[2420 Find All Good Indices.go](./2420%20Find%20All%20Good%20Indices.go)

```go
// @desc see:https://leetcode.com/problems/find-all-good-indices/description/

func goodIndices(nums []int, k int) []int {
	n := len(nums)
	decr := make([]int, n)
	incr := make([]int, n)
	for i := range decr {
		decr[i] = 1
		incr[i] = 1
	}
	for i := 2; i < n; i++ {
		if nums[i-1] <= nums[i-2] {
			decr[i] = decr[i-1] + 1
		}
	}
	for i := n - 3; i >= 0; i-- {
		if nums[i+1] <= nums[i+2] {
			incr[i] = incr[i+1] + 1
		}
	}
	ans := []int{}
	for i := k; i < n-k; i++ {
		if decr[i] >= k && incr[i] >= k {
			ans = append(ans, i)
		}
	}
	return ans
}
```

### Rust

> 源码：[2420 Find All Good Indices.rs](./2420%20Find%20All%20Good%20Indices.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-good-indices/description/

impl Solution {
    pub fn good_indices(nums: Vec<i32>, k: i32) -> Vec<i32> {
        if k == 1 {
            let mut nums = nums;
            let n = nums.len() as i32;

            nums.clear();
            nums.extend(k..n - k);

            return nums;
        }

        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned() as usize;
        let mut left_length = 0;
        let mut left_prev = 0;

        for &num in nums[..k - 1].iter().rev() {
            if num < left_prev {
                break;
            }

            left_prev = num;
            left_length += 1;
        }

        left_prev = nums.get(k.wrapping_sub(2)).copied().unwrap_or(0);

        let mut right_length = 0;
        let mut right_prev = u32::MAX;

        for &num in nums[k + 1..k * 2].iter().rev() {
            if right_prev < num {
                break;
            }

            right_prev = num;
            right_length += 1;
        }

        right_prev = nums[k * 2 - 1];

        (k..)
            .zip(nums[k - 1..].iter().zip(&nums[k * 2..]))
            .filter_map(|(i, (&left_num, &right_num))| {
                left_length = if left_prev < left_num { 1 } else { left_length + 1 };
                left_prev = left_num;
                right_length = if right_num < right_prev { 1 } else { right_length + 1 };
                right_prev = right_num;

                (left_length >= k && right_length >= k).then_some(i as _)
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2420](https://leetcode.cn/problems/find-all-good-indices/description/) · [LeetCode #2420](https://leetcode.com/problems/find-all-good-indices/description/)。
