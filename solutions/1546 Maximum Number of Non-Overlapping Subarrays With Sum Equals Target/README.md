# [1546. 和为目标值且不重叠的非空子数组的最大数目 (Maximum Number of Non-Overlapping Subarrays With Sum Equals Target)](https://leetcode.cn/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/description/) | 源码：[JavaScript](./1546%20Maximum%20Number%20of%20Non-Overlapping%20Subarrays%20With%20Sum%20Equals%20Target.js) · [Go](./1546%20Maximum%20Number%20of%20Non-Overlapping%20Subarrays%20With%20Sum%20Equals%20Target.go) · [Rust](./1546%20Maximum%20Number%20of%20Non-Overlapping%20Subarrays%20With%20Sum%20Equals%20Target.rs)

## 题目描述

<p>给你一个数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>target</code>&nbsp;。</p>

<p>请你返回&nbsp;<strong>非空不重叠</strong>&nbsp;子数组的最大数目，且每个子数组中数字和都为 <code>target</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,1,1,1], target = 2
<strong>输出：</strong>2
<strong>解释：</strong>总共有 2 个不重叠子数组（加粗数字表示） [<strong>1,1</strong>,1,<strong>1,1</strong>] ，它们的和为目标值 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [-1,3,5,1,4,2,-9], target = 6
<strong>输出：</strong>2
<strong>解释：</strong>总共有 3 个子数组和为 6 。
([5,1], [4,2], [3,5,1,4,2,-9]) 但只有前 2 个是不重叠的。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [-2,6,6,3,5,4,1,2,8], target = 10
<strong>输出：</strong>3
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>nums = [0,0,0], target = 0
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;=&nbsp;10^5</code></li>
	<li><code>-10^4 &lt;= nums[i] &lt;=&nbsp;10^4</code></li>
	<li><code>0 &lt;= target &lt;= 10^6</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 前缀和 + 哈希表

> **思考**
>
> 选出尽量多段互不重叠、和为 $\textit{target}$ 的子数组。 $n\le 10^5$，区间 DP 不可行。若两段相交，留下更靠左结束的那段不会减少后续可选数量。
>
> 从左到右用前缀和哈希表找最早结束的和为 $\textit{target}$ 的段，计入答案后从下一段重新开始。贪心保证每段都尽量短、尽早结束，从而给后面留下更多空间。

我们遍历数组 $\textit{nums}$，利用前缀和 + 哈希表的方法，寻找和为 $\textit{target}$ 的子数组，若找到，则答案加一，然后我们将前缀和置为 $0$，继续遍历数组 $\textit{nums}$，直到遍历完整个数组。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Prefix Sum + Hash Table

> **Thinking**
>
> Select as many non-overlapping subarrays of sum $\textit{target}$ as possible. $n\le 10^5$ rules out interval DP. When two candidates overlap, keeping the one that ends further left never hurts later choices.
>
> Scan with a prefix-sum set, take the earliest subarray that hits $\textit{target}$, then restart after it. The greedy always finishes a piece as soon as possible and leaves more room to the right.

We traverse the array $\textit{nums}$, using the method of prefix sum + hash table, to find subarrays with a sum of $\textit{target}$. If found, we increment the answer by one, then we set the prefix sum to $0$ and continue to traverse the array $\textit{nums}$ until the entire array is traversed.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["初始化 ans = 0，前缀和 s = 0，集合 vis = {0}"]
    A --> B["遍历元素 x，累加 s += x"]
    B --> C{"vis 中存在 s - target?"}
    C -->|"是"| D["ans 加 1，重置 s = 0 且 vis = {0}"]
    C -->|"否"| E["将 s 加入 vis"]
    D -->|"继续下一元素"| B
    E -->|"继续下一元素"| B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1546 Maximum Number of Non-Overlapping Subarrays With Sum Equals Target.js](./1546%20Maximum%20Number%20of%20Non-Overlapping%20Subarrays%20With%20Sum%20Equals%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function maxNonOverlapping(nums, target) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let s = 0;
        const vis = new Set();
        vis.add(0);
        for(; i < n; ++i){
            s += nums[i];
            if (vis.has(s - target)) {
                ++ans;
                break;
            }
            vis.add(s);
        }
    }
    return ans;
}
```

### Go

> 源码：[1546 Maximum Number of Non-Overlapping Subarrays With Sum Equals Target.go](./1546%20Maximum%20Number%20of%20Non-Overlapping%20Subarrays%20With%20Sum%20Equals%20Target.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/description/

func maxNonOverlapping(nums []int, target int) (ans int) {
	n := len(nums)
	for i := 0; i < n; i++ {
		s := 0
		vis := map[int]bool{0: true}
		for ; i < n; i++ {
			s += nums[i]
			if vis[s-target] {
				ans++
				break
			}
			vis[s] = true
		}
	}
	return
}
```

### Rust

> 源码：[1546 Maximum Number of Non-Overlapping Subarrays With Sum Equals Target.rs](./1546%20Maximum%20Number%20of%20Non-Overlapping%20Subarrays%20With%20Sum%20Equals%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/description/

use std::collections::HashSet;

impl Solution {
    pub fn max_non_overlapping(nums: Vec<i32>, target: i32) -> i32 {
        let mut iter = nums.iter().copied();
        let mut set = HashSet::new();
        let mut result = 0;

        'outer: while let Some(mut sum) = iter.next() {
            set.insert(0);

            while !set.contains(&(sum - target)) {
                set.insert(sum);

                if let Some(num) = iter.next() {
                    sum += num;
                } else {
                    break 'outer;
                }
            }

            result += 1;
            set.clear();
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1546](https://leetcode.cn/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/description/) · [LeetCode #1546](https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/description/)。
