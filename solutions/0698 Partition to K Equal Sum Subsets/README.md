# [698. 划分为k个相等的子集 (Partition to K Equal Sum Subsets)](https://leetcode.cn/problems/partition-to-k-equal-sum-subsets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`记忆化`、`数组`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-to-k-equal-sum-subsets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/description/) | 源码：[JavaScript](./698%20Partition%20to%20K%20Equal%20Sum%20Subsets.js) · [Go](./698%20Partition%20to%20K%20Equal%20Sum%20Subsets.go) · [Rust](./698%20Partition%20to%20K%20Equal%20Sum%20Subsets.rs)

## 题目描述

<p>给定一个整数数组&nbsp;&nbsp;<code>nums</code> 和一个正整数 <code>k</code>，找出是否有可能把这个数组分成 <code>k</code> 个非空子集，其总和都相等。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> nums = [4, 3, 2, 3, 5, 2, 1], k = 4
<strong>输出：</strong> True
<strong>说明：</strong> 有可能将其分成 4 个子集（5），（1,4），（2,3），（2,3）等于总和。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3,4], k = 3
<strong>输出:</strong> false</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= len(nums) &lt;= 16</code></li>
	<li><code>0 &lt; nums[i] &lt; 10000</code></li>
	<li>每个元素的频率在 <code>[1,4]</code> 范围内</li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 剪枝

> **思考**
>
> 划分成 $k$ 个等和子集。总和不能被 $k$ 整除则无解。 $n\le 16$ 时回溯可行，但子集装填顺序会重复。
>
> 目标和为 $s$，数组 $\textit{cur}[0..k)$ 记各桶当前和。数降序放入：超 $s$ 则跳过，相邻桶和相同则跳过以免对称搜索。放完所有数即成功。

根据题意，我们需要将数组 $\textit{nums}$ 划分为 $k$ 个子集，且每个子集的和相等。因此，先累加 $\textit{nums}$ 中所有元素的和，如果不能被 $k$ 整除，说明无法划分为 $k$ 个子集，提前返回 $\textit{false}$。

如果能被 $k$ 整除，不妨将每个子集期望的和记为 $s$，然后创建一个长度为 $k$ 的数组 $\textit{cur}$，表示当前每个子集的和。

对数组 $\textit{nums}$ 进行降序排序（减少搜索次数），然后从第一个元素开始，依次尝试将其加入到 $\textit{cur}$ 的每个子集中。这里如果将 $\textit{nums}[i]$ 加入某个子集 $\textit{cur}[j]$ 后，子集的和超过 $s$，说明无法放入，可以直接跳过；另外，如果 $\textit{cur}[j]$ 与 $\textit{cur}[j - 1]$ 相等，意味着我们在 $\textit{cur}[j - 1]$ 的时候已经完成了搜索，也可以跳过当前的搜索。

如果能将所有元素都加入到 $\textit{cur}$ 中，说明可以划分为 $k$ 个子集，返回 $\textit{true}$。

## Solution Explanation (English)

### Solution 1: DFS + Pruning

> **Thinking**
>
> Partition into $k$ equal-sum subsets. If the total is not divisible by $k$, fail. $n\le 16$ allows DFS if we cut symmetric fillings.
>
> Target $s$, array $\textit{cur}$ holds bucket sums. Place numbers largest-first: skip a bucket that would exceed $s$ or that matches the previous bucket. Success when every number is placed.

According to the problem description, we need to partition the array $\textit{nums}$ into $k$ subsets such that the sum of each subset is equal. Therefore, we first sum all the elements in $\textit{nums}$. If the total sum cannot be divided by $k$, it means we cannot partition the array into $k$ subsets, and we return $\textit{false}$ early.

If the total sum can be divided by $k$, let's denote the expected sum of each subset as $s$. Then, we create an array $\textit{cur}$ of length $k$ to represent the current sum of each subset.

We sort the array $\textit{nums}$ in descending order (to reduce the number of searches), and then start from the first element, trying to add it to each subset in $\textit{cur}$ one by one. If adding $\textit{nums}[i]$ to a subset $\textit{cur}[j]$ makes the subset's sum exceed $s$, it means it cannot be placed in that subset, and we can skip it. Additionally, if $\textit{cur}[j]$ is equal to $\textit{cur}[j - 1]$, it means we have already completed the search for $\textit{cur}[j - 1]$, and we can skip the current search.

If we can add all elements to $\textit{cur}$, it means we can partition the array into $k$ subsets, and we return $\textit{true}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与子集数 k"]) --> A{"总和能被 k 整除?"}
    A -->|"否"| F(["返回 false"])
    A -->|"是"| B["计算桶目标和 s = sum / k，将 nums 降序排序"]
    B --> C{"dfs(i) 已放置所有元素?"}
    C -->|"是"| T(["返回 true"])
    C -->|"否"| D["枚举桶 j：跳过 cur[j] == cur[j-1] 的对称桶"]
    D --> E{"放入后 cur[j] ≤ s 且递归 dfs(i+1) 成功?"}
    E -->|"是"| T
    E -->|"否"| G["回溯撤销当前桶累加，尝试下一桶"]
    G --> D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[698 Partition to K Equal Sum Subsets.js](./698%20Partition%20to%20K%20Equal%20Sum%20Subsets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-to-k-equal-sum-subsets/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
function canPartitionKSubsets(nums, k) {
    const dfs = (i)=>{
        if (i === nums.length) {
            return true;
        }
        for(let j = 0; j < k; j++){
            if (j > 0 && cur[j] === cur[j - 1]) {
                continue;
            }
            cur[j] += nums[i];
            if (cur[j] <= s && dfs(i + 1)) {
                return true;
            }
            cur[j] -= nums[i];
        }
        return false;
    };
    let s = nums.reduce((a, b)=>a + b, 0);
    const mod = s % k;
    if (mod !== 0) {
        return false;
    }
    s = Math.floor(s / k);
    const cur = Array(k).fill(0);
    nums.sort((a, b)=>b - a);
    return dfs(0);
}
```

### Go

> 源码：[698 Partition to K Equal Sum Subsets.go](./698%20Partition%20to%20K%20Equal%20Sum%20Subsets.go)

```go
// @desc see:https://leetcode.com/problems/partition-to-k-equal-sum-subsets/description/

func canPartitionKSubsets(nums []int, k int) bool {
	s := 0
	for _, v := range nums {
		s += v
	}
	if s%k != 0 {
		return false
	}
	s /= k
	cur := make([]int, k)
	n := len(nums)

	var dfs func(int) bool
	dfs = func(i int) bool {
		if i == n {
			return true
		}
		for j := 0; j < k; j++ {
			if j > 0 && cur[j] == cur[j-1] {
				continue
			}
			cur[j] += nums[i]
			if cur[j] <= s && dfs(i+1) {
				return true
			}
			cur[j] -= nums[i]
		}
		return false
	}

	sort.Sort(sort.Reverse(sort.IntSlice(nums)))
	return dfs(0)
}
```

### Rust

> 源码：[698 Partition to K Equal Sum Subsets.rs](./698%20Partition%20to%20K%20Equal%20Sum%20Subsets.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-to-k-equal-sum-subsets/description/

impl Solution {
    fn helper(nums: &mut [i32], candidates: usize, current_target: i32, base_target: i32, count: i32) -> bool {
        if current_target == 0 {
            if count == 1 {
                true
            } else {
                let (&mut first, rest) = nums.split_first_mut().unwrap();
                let rest_len = rest.len();

                Self::helper(rest, rest_len, base_target - first, base_target, count - 1)
            }
        } else if candidates == 0 {
            false
        } else {
            let (&mut first, rest) = nums.split_first_mut().unwrap();

            if first <= current_target && Self::helper(rest, candidates - 1, current_target - first, base_target, count)
            {
                true
            } else {
                nums.swap(0, candidates - 1);

                let result = Self::helper(nums, candidates - 1, current_target, base_target, count);

                nums.swap(0, candidates - 1);

                result
            }
        }
    }

    pub fn can_partition_k_subsets(nums: Vec<i32>, k: i32) -> bool {
        if k == 1 {
            true
        } else {
            let sum = nums.iter().sum::<i32>();

            if sum % k == 0 {
                let target = sum / k;

                if nums.iter().all(|&x| x <= target) {
                    let mut nums = nums;
                    let (&mut first, rest) = nums.split_first_mut().unwrap();
                    let rest_len = rest.len();

                    Self::helper(rest, rest_len, target - first, target, k - 1)
                } else {
                    false
                }
            } else {
                false
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #698](https://leetcode.cn/problems/partition-to-k-equal-sum-subsets/description/) · [LeetCode #698](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/description/)。
