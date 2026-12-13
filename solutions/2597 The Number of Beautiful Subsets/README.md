# [2597. 美丽子集的数目 (The Number of Beautiful Subsets)](https://leetcode.cn/problems/the-number-of-beautiful-subsets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`动态规划`、`回溯`、`组合数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/the-number-of-beautiful-subsets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-number-of-beautiful-subsets/description/) | 源码：[JavaScript](./2597%20The%20Number%20of%20Beautiful%20Subsets.js) · [Go](./2597%20The%20Number%20of%20Beautiful%20Subsets.go) · [Rust](./2597%20The%20Number%20of%20Beautiful%20Subsets.rs)

## 题目描述

<p>给你一个由正整数组成的数组 <code>nums</code> 和一个 <strong>正</strong> 整数 <code>k</code> 。</p>

<p>如果 <code>nums</code> 的子集中，任意两个整数的绝对差均不等于 <code>k</code> ，则认为该子数组是一个 <strong>美丽</strong> 子集。</p>

<p>返回数组 <code>nums</code> 中 <strong>非空</strong> 且 <strong>美丽</strong> 的子集数目。</p>

<p><code>nums</code> 的子集定义为：可以经由 <code>nums</code> 删除某些元素（也可能不删除）得到的一个数组。只有在删除元素时选择的索引不同的情况下，两个子集才会被视作是不同的子集。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,6], k = 2
<strong>输出：</strong>4
<strong>解释：</strong>数组 nums 中的美丽子集有：[2], [4], [6], [2, 6] 。
可以证明数组 [2,4,6] 中只存在 4 个美丽子集。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1], k = 1
<strong>输出：</strong>1
<strong>解释：</strong>数组 nums 中的美丽数组有：[1] 。
可以证明数组 [1] 中只存在 1 个美丽子集。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 18</code></li>
	<li><code>1 &lt;= nums[i], k &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 回溯

> **思考**
>
> 子集美丽当且仅当其中任意两数之差的绝对值不为 $k$，空集不计。 $n\le 20$，枚举 $2^n$ 个子集可行。
>
> 回溯时对每个数选择或不选；选 $x$ 当且仅当 $x-k$ 与 $x+k$ 都尚未出现。用计数器维护已选频次，初始答案为 $-1$ 以扣除空集。

我们用哈希表或数组 $\textit{cnt}$ 记录当前已经选择的数字以及它们的个数，用 $\textit{ans}$ 记录美丽子集的数目，初始时 $\textit{ans} = -1$，表示排除空集。

对于数组 $\textit{nums}$ 中的每个数字 $x$，我们有两种选择：

- 不选择 $x$，此时直接递归到下一个数字；
- 选择 $x$，此时需要判断 $x + k$ 和 $x - k$ 是否已经在 $\textit{cnt}$ 中出现过，如果都没有出现过，那么我们就可以选择 $x$，此时我们将 $x$ 的个数加一，然后递归到下一个数字，最后将 $x$ 的个数减一。

最后，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(2^n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting + Backtracking

> **Thinking**
>
> A subset is beautiful when no two values differ by $k$; the empty set is excluded. $n\le 20$, so $2^n$ subsets are enumerable.
>
> Backtrack with take-or-skip. Taking $x$ is allowed only when neither $x-k$ nor $x+k$ is already chosen. A counter stores frequencies; the answer starts at $-1$ to drop the empty set.

We use a hash table or array $\textit{cnt}$ to record the currently selected numbers and their counts, and use $\textit{ans}$ to record the number of beautiful subsets. Initially, $\textit{ans} = -1$ to exclude the empty set.

For each number $x$ in the array $\textit{nums}$, we have two choices:

- Do not select $x$, and directly recurse to the next number;
- Select $x$, and check if $x + k$ and $x - k$ have already appeared in $\textit{cnt}$. If neither has appeared, we can select $x$. In this case, we increment the count of $x$ by one, recurse to the next number, and then decrement the count of $x$ by one.

Finally, we return $\textit{ans}$.

The time complexity is $O(2^n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化频次表 cnt 与 ans = -1"]
    A --> B["调用回溯 dfs(0)"]
    B --> C{"下标 i ≥ n?"}
    C -->|"是"| D["ans += 1 并返回"]
    C -->|"否"| E["递归不选分支 dfs(i + 1)"]
    E --> F{"cnt[x - k]=0 且 cnt[x + k]=0?"}
    F -->|"是"| G["cnt[x] += 1 后递归 dfs(i + 1) 并恢复"]
    F -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2597 The Number of Beautiful Subsets.js](./2597%20The%20Number%20of%20Beautiful%20Subsets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-number-of-beautiful-subsets/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function beautifulSubsets(nums, k) {
    let ans = -1;
    const cnt = new Array(1010).fill(0);
    const n = nums.length;
    const dfs = (i)=>{
        if (i >= n) {
            ++ans;
            return;
        }
        dfs(i + 1);
        const ok1 = nums[i] + k >= 1010 || cnt[nums[i] + k] === 0;
        const ok2 = nums[i] - k < 0 || cnt[nums[i] - k] === 0;
        if (ok1 && ok2) {
            ++cnt[nums[i]];
            dfs(i + 1);
            --cnt[nums[i]];
        }
    };
    dfs(0);
    return ans;
}
```

### Go

> 源码：[2597 The Number of Beautiful Subsets.go](./2597%20The%20Number%20of%20Beautiful%20Subsets.go)

```go
// @desc see:https://leetcode.com/problems/the-number-of-beautiful-subsets/description/

func beautifulSubsets(nums []int, k int) int {
	ans := -1
	n := len(nums)
	cnt := [1010]int{}
	var dfs func(int)
	dfs = func(i int) {
		if i >= n {
			ans++
			return
		}
		dfs(i + 1)
		ok1 := nums[i]+k >= len(cnt) || cnt[nums[i]+k] == 0
		ok2 := nums[i]-k < 0 || cnt[nums[i]-k] == 0
		if ok1 && ok2 {
			cnt[nums[i]]++
			dfs(i + 1)
			cnt[nums[i]]--
		}
	}
	dfs(0)
	return ans
}
```

### Rust

> 源码：[2597 The Number of Beautiful Subsets.rs](./2597%20The%20Number%20of%20Beautiful%20Subsets.rs)

```rust
// @desc see:https://leetcode.com/problems/the-number-of-beautiful-subsets/description/

impl Solution {
    pub fn beautiful_subsets(nums: Vec<i32>, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2597](https://leetcode.cn/problems/the-number-of-beautiful-subsets/description/) · [LeetCode #2597](https://leetcode.com/problems/the-number-of-beautiful-subsets/description/)。
