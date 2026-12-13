# [2587. 重排数组以得到最大前缀分数 (Rearrange Array to Maximize Prefix Score)](https://leetcode.cn/problems/rearrange-array-to-maximize-prefix-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-array-to-maximize-prefix-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/description/) | 源码：[JavaScript](./2587%20Rearrange%20Array%20to%20Maximize%20Prefix%20Score.js) · [Go](./2587%20Rearrange%20Array%20to%20Maximize%20Prefix%20Score.go) · [Rust](./2587%20Rearrange%20Array%20to%20Maximize%20Prefix%20Score.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。你可以将 <code>nums</code> 中的元素按 <strong>任意顺序</strong> 重排（包括给定顺序）。</p>

<p>令 <code>prefix</code> 为一个数组，它包含了 <code>nums</code> 重新排列后的前缀和。换句话说，<code>prefix[i]</code> 是 <code>nums</code> 重新排列后下标从 <code>0</code> 到 <code>i</code> 的元素之和。<code>nums</code> 的 <strong>分数</strong> 是 <code>prefix</code> 数组中正整数的个数。</p>

<p>返回可以得到的最大分数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [2,-1,0,1,-3,3,-3]
<strong>输出：</strong>6
<strong>解释：</strong>数组重排为 nums = [2,3,1,-1,-3,0,-3] 。
prefix = [2,5,6,5,2,2,-1] ，分数为 6 。
可以证明 6 是能够得到的最大分数。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [-2,-3,0]
<strong>输出：</strong>0
<strong>解释：</strong>不管怎么重排数组得到的分数都是 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>6</sup> &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 重排数组，使严格为正的前缀和尽量多。正数应尽早出现，负数尽量靠后，故降序排列。
>
> 累加前缀，一旦和落入非正，后面只会更小，此前的个数即为答案；全程为正则答案是 $n$。

要使得前缀和数组中正整数的个数最多，就要使得前缀和数组中的元素尽可能大，即尽可能多的正整数相加。因此，我们可以将数组 $\textit{nums}$ 降序排序，然后遍历数组，维护前缀和 $s$，如果 $s \leq 0$，则说明当前位置以及之后的位置都不可能再有正整数，因此直接返回当前位置即可。

否则，遍历结束后，返回数组长度。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Permute the array to maximize how many prefix sums are strictly positive. Positive values should come first, so sort descending.
>
> Accumulate the prefix; once it becomes non-positive, later prefixes only shrink, and the count so far is the answer. If it never drops, the answer is $n$.

To maximize the number of positive integers in the prefix sum array, we need to make the elements in the prefix sum array as large as possible, that is, to add as many positive integers as possible. Therefore, we can sort the array $\textit{nums}$ in descending order, then traverse the array, maintaining the prefix sum $s$. If $s \leq 0$, it means that there can be no more positive integers in the current position and the positions after it, so we can directly return the current position.

Otherwise, after the traversal, we return the length of the array.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["将数组 nums 按降序排序使正数居前"]
    A --> B["初始化前缀和 s=0，下标 i=0"]
    B --> C{"下标 i 小于数组长度 n?"}
    C -->|"是"| D["累加当前元素：s += nums[i]"]
    D --> E{"前缀和 s ≤ 0?"}
    E -->|"是"| Z1(["此后前缀和均非正，返回计数 i"])
    E -->|"否"| F["下标 i 加 1 继续累加"]
    F --> C
    C -->|"否"| Z2(["所有前缀均大于 0，返回长度 n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2587 Rearrange Array to Maximize Prefix Score.js](./2587%20Rearrange%20Array%20to%20Maximize%20Prefix%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxScore(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let s = 0;
    for(let i = 0; i < n; ++i){
        s += nums[n - i - 1];
        if (s <= 0) {
            return i;
        }
    }
    return n;
}
```

### Go

> 源码：[2587 Rearrange Array to Maximize Prefix Score.go](./2587%20Rearrange%20Array%20to%20Maximize%20Prefix%20Score.go)

```go
// @desc see:https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/description/

func maxScore(nums []int) int {
	sort.Ints(nums)
	n := len(nums)
	s := 0
	for i := range nums {
		s += nums[n-i-1]
		if s <= 0 {
			return i
		}
	}
	return n
}
```

### Rust

> 源码：[2587 Rearrange Array to Maximize Prefix Score.rs](./2587%20Rearrange%20Array%20to%20Maximize%20Prefix%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/description/

impl Solution {
    pub fn max_score(mut nums: Vec<i32>) -> i32 {
        nums.sort_by(|a, b| b.cmp(a));
        let mut s: i64 = 0;
        for (i, &x) in nums.iter().enumerate() {
            s += x as i64;
            if s <= 0 {
                return i as i32;
            }
        }
        nums.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2587](https://leetcode.cn/problems/rearrange-array-to-maximize-prefix-score/description/) · [LeetCode #2587](https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/description/)。
