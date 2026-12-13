# [2294. 划分数组使最大差为 K (Partition Array Such That Maximum Difference Is K)](https://leetcode.cn/problems/partition-array-such-that-maximum-difference-is-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-array-such-that-maximum-difference-is-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/description/) | 源码：[JavaScript](./2294%20Partition%20Array%20Such%20That%20Maximum%20Difference%20Is%20K.js) · [Go](./2294%20Partition%20Array%20Such%20That%20Maximum%20Difference%20Is%20K.go) · [Rust](./2294%20Partition%20Array%20Such%20That%20Maximum%20Difference%20Is%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。你可以将 <code>nums</code> 划分成一个或多个 <strong>子序列</strong> ，使 <code>nums</code> 中的每个元素都 <strong>恰好</strong> 出现在一个子序列中。</p>

<p>在满足每个子序列中最大值和最小值之间的差值最多为 <code>k</code> 的前提下，返回需要划分的 <strong>最少</strong> 子序列数目。</p>

<p><strong>子序列</strong> 本质是一个序列，可以通过删除另一个序列中的某些元素（或者不删除）但不改变剩下元素的顺序得到。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,6,1,2,5], k = 2
<strong>输出：</strong>2
<strong>解释：</strong>
可以将 nums 划分为两个子序列 [3,1,2] 和 [6,5] 。
第一个子序列中最大值和最小值的差值是 3 - 1 = 2 。
第二个子序列中最大值和最小值的差值是 6 - 5 = 1 。
由于创建了两个子序列，返回 2 。可以证明需要划分的最少子序列数目就是 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3], k = 1
<strong>输出：</strong>2
<strong>解释：</strong>
可以将 nums 划分为两个子序列 [1,2] 和 [3] 。
第一个子序列中最大值和最小值的差值是 2 - 1 = 1 。
第二个子序列中最大值和最小值的差值是 3 - 3 = 0 。
由于创建了两个子序列，返回 2 。注意，另一种最优解法是将 nums 划分成子序列 [1] 和 [2,3] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,4,5], k = 0
<strong>输出：</strong>3
<strong>解释：</strong>
可以将 nums 划分为三个子序列 [2,2]、[4] 和 [5] 。
第一个子序列中最大值和最小值的差值是 2 - 2 = 0 。
第二个子序列中最大值和最小值的差值是 4 - 4 = 0 。
第三个子序列中最大值和最小值的差值是 5 - 5 = 0 。
由于创建了三个子序列，返回 3 。可以证明需要划分的最少子序列数目就是 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 划分的是子序列而非子数组，同一段只需 $\max-\min\le k$。 $n \le 10^5$，应先排序：相邻值最容易放在同一段。一段从当前最小值 $a$ 开始，遇到 $b-a>k$ 就必须新开一段并把 $a$ 换成 $b$。
>
> 排序后一遍扫描，初始段数为 $1$。段数最少，因为每段都尽量向右延伸。

题目要求划分子序列，而不是子数组，因此子序列中的元素可以不连续。我们可以将数组 $\textit{nums}$ 排序，假设当前子序列的第一个元素为 $a$，则子序列中的最大值和最小值的差值不会超过 $k$。因此我们可以遍历数组 $\textit{nums}$，如果当前元素 $b$ 与 $a$ 的差值大于 $k$，则更新 $a$ 为 $b$，并将子序列数目加 1。遍历结束后，即可得到最少子序列数目，注意初始时子序列数目为 $1$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> We partition into subsequences, not subarrays; a group is valid iff $\max-\min\le k$. $n \le 10^5$, so sort first: nearby values belong together. A group starts at the current minimum $a$ and a new group begins when $b-a>k$.
>
> One scan after sorting, starting from one group, uses as few groups as possible because each group extends as far as it can.

The problem requires dividing into subsequences, not subarrays, so the elements in a subsequence can be non-continuous. We can sort the array $\textit{nums}$. Assuming the first element of the current subsequence is $a$, the difference between the maximum and minimum values in the subsequence will not exceed $k$. Therefore, we can iterate through the array $\textit{nums}$. If the difference between the current element $b$ and $a$ is greater than $k$, then update $a$ to $b$ and increase the number of subsequences by 1. After the iteration, we can obtain the minimum number of subsequences, noting that the initial number of subsequences is $1$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与差值上限 k"]) --> A["将数组 nums 升序排序"]
    A --> B["设首段最小值 a = nums[0]，段数 ans = 1"]
    B --> C["顺序扫描元素 b"]
    C --> D{"b - a 大于 k?"}
    D -->|"是"| E["新开分段：令 a = b 且 ans 加一"]
    D -->|"否"| C
    E --> C
    C -->|"扫描完成"| Z(["返回最少子序列数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2294 Partition Array Such That Maximum Difference Is K.js](./2294%20Partition%20Array%20Such%20That%20Maximum%20Difference%20Is%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function partitionArray(nums, k) {
    nums.sort((a, b)=>a - b);
    let ans = 1;
    let a = nums[0];
    for (const b of nums){
        if (b - a > k) {
            a = b;
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2294 Partition Array Such That Maximum Difference Is K.go](./2294%20Partition%20Array%20Such%20That%20Maximum%20Difference%20Is%20K.go)

```go
// @desc see:https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/description/

func partitionArray(nums []int, k int) int {
	sort.Ints(nums)
	ans, a := 1, nums[0]
	for _, b := range nums {
		if b-a > k {
			a = b
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[2294 Partition Array Such That Maximum Difference Is K.rs](./2294%20Partition%20Array%20Such%20That%20Maximum%20Difference%20Is%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/description/

impl Solution {
    pub fn partition_array(mut nums: Vec<i32>, k: i32) -> i32 {
        nums.sort();
        let mut ans = 1;
        let mut a = nums[0];

        for &b in nums.iter() {
            if b - a > k {
                a = b;
                ans += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2294](https://leetcode.cn/problems/partition-array-such-that-maximum-difference-is-k/description/) · [LeetCode #2294](https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/description/)。
