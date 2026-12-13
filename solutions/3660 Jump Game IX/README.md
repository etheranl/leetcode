# [3660. 跳跃游戏 IX (Jump Game IX)](https://leetcode.cn/problems/jump-game-ix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/jump-game-ix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jump-game-ix/description/) | 源码：[JavaScript](./3660%20Jump%20Game%20IX.js) · [Go](./3660%20Jump%20Game%20IX.go) · [Rust](./3660%20Jump%20Game%20IX.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>从任意下标&nbsp;<code>i</code> 出发，你可以根据以下规则跳跃到另一个下标&nbsp;<code>j</code>：</p>

<ul>
	<li>仅当 <code>nums[j] &lt; nums[i]</code> 时，才允许跳跃到下标&nbsp;<code>j</code>，其中 <code>j &gt; i</code>。</li>
	<li>仅当 <code>nums[j] &gt; nums[i]</code> 时，才允许跳跃到下标&nbsp;<code>j</code>，其中 <code>j &lt; i</code>。</li>
</ul>

<p>对于每个下标&nbsp;<code>i</code>，找出从 <code>i</code> 出发且可以跳跃&nbsp;<strong>任意&nbsp;</strong>次，能够到达&nbsp;<code>nums</code> 中的&nbsp;<strong>最大值 </strong>是多少。</p>

<p>返回一个数组 <code>ans</code>，其中 <code>ans[i]</code> 是从下标&nbsp;<code>i</code> 出发可以到达的<strong>最大值</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,1,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">[2,2,3]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>对于 <code>i = 0</code>：没有跳跃方案可以获得更大的值。</li>
	<li>对于 <code>i = 1</code>：跳到 <code>j = 0</code>，因为 <code>nums[j] = 2</code> 大于 <code>nums[i]</code>。</li>
	<li>对于 <code>i = 2</code>：由于 <code>nums[2] = 3</code> 是 <code>nums</code> 中的最大值，没有跳跃方案可以获得更大的值。</li>
</ul>

<p>因此，<code>ans = [2, 2, 3]</code>。</p>

<ul>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,3,1]</span></p>

<p><strong>输出:</strong> <span class="example-io">[3,3,3]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>对于 <code>i = 0</code>：向后跳到 <code>j = 2</code>，因为 <code>nums[j] = 1</code> 小于 <code>nums[i] = 2</code>，然后从 <code>i = 2</code> 跳到 <code>j = 1</code>，因为 <code>nums[j] = 3</code> 大于 <code>nums[2]</code>。</li>
	<li>对于 <code>i = 1</code>：由于 <code>nums[1] = 3</code> 是 <code>nums</code> 中的最大值，没有跳跃方案可以获得更大的值。</li>
	<li>对于 <code>i = 2</code>：跳到 <code>j = 1</code>，因为 <code>nums[j] = 3</code> 大于 <code>nums[2] = 1</code>。</li>
</ul>

<p>因此，<code>ans = [3, 3, 3]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 从 $i$ 出发按规则跳跃，求能到达的最大值。直接模拟每点的跳跃链为平方级。
>
> 前缀最大值 $\textit{preMax}[i]$ 是向左能「抬升」到的上界；右侧最小值 $\textit{sufMin}$ 决定能否跨过 $i$ 继续向右。
>
> 从右往左：若 $\textit{preMax}[i]>\textit{sufMin}$，则 $i$ 能走到 $i+1$ 所能到的值，故 $\textit{ans}[i]=\textit{ans}[i+1]$；否则停留在 $\textit{preMax}[i]$。再更新 $\textit{sufMin}$。

如果 $i = n - 1$，那么它可以跳到 $\textit{nums}$ 中的最大值，因此 $\textit{ans}[i] = \max(\textit{nums})$。对于其他位置 $i$，我们可以通过维护一个前缀最大值数组和一个后缀最小值变量来计算。

具体步骤如下：

1. 创建一个数组 $\textit{preMax}$，其中 $\textit{preMax}[i]$ 表示从左到右遍历时 $[0, i]$ 区间内的最大值。
2. 创建一个变量 $\textit{sufMin}$，表示从右到左遍历时，当前元素右侧的最小值。初始时 $\textit{sufMin} = \infty$。
3. 首先预处理 $\textit{preMax}$ 数组。
4. 接下来，从右到左遍历数组，对于每个位置 $i$，如果 $\textit{preMax}[i] > \textit{sufMin}$，说明可以从 $i$ 跳到 $\textit{preMax}$ 所在的位置，再跳到 $\textit{sufMin}$ 所在的位置，最后跳到 $i + 1$。因此在 $i + 1$ 能跳到的数，在 $i$ 也能跳到，因此 $\textit{ans}[i] = \textit{ans}[i + 1]$；否则更新为 $\textit{preMax}[i]$。然后更新 $\textit{sufMin}$。
5. 最后返回结果数组 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> From each $i$, jump by the stated rule and report the largest reachable value. Simulating every chain is quadratic.
>
> The prefix maximum $\textit{preMax}[i]$ is the lift available to the left; the suffix minimum $\textit{sufMin}$ decides whether $i$ can step past itself to the right.
>
> Scanning right to left, if $\textit{preMax}[i]>\textit{sufMin}$ then $i$ reaches whatever $i+1$ reaches, so $\textit{ans}[i]=\textit{ans}[i+1]$; otherwise the answer is $\textit{preMax}[i]$. Then update $\textit{sufMin}$.

If $i = n - 1$, then it can jump to the maximum value in $\textit{nums}$, so $\textit{ans}[i] = \max(\textit{nums})$. For other positions $i$, we can calculate by maintaining a prefix maximum array and a suffix minimum variable.

The specific steps are as follows:

1. Create an array $\textit{preMax}$, where $\textit{preMax}[i]$ represents the maximum value in the interval $[0, i]$ when traversing from left to right.
2. Create a variable $\textit{sufMin}$, which represents the minimum value to the right of the current element when traversing from right to left. Initially $\textit{sufMin} = \infty$.
3. First preprocess the $\textit{preMax}$ array.
4. Next, traverse the array from right to left. For each position $i$, if $\textit{preMax}[i] > \textit{sufMin}$, it means we can jump from $i$ to the position where $\textit{preMax}$ is located, then jump to the position where $\textit{sufMin}$ is located, and finally jump to $i + 1$. Therefore, the numbers that can be reached from $i + 1$ can also be reached from $i$, so $\textit{ans}[i] = \textit{ans}[i + 1]$; otherwise update to $\textit{preMax}[i]$. Then update $\textit{sufMin}$.
5. Finally return the result array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从左到右预处理前缀最大值 preMax"]
    A --> B["初始化后缀最小值 sufMin = +∞"]
    B --> C["从右往左枚举 i = n - 1 到 0"]
    C --> D{"preMax[i] 大于 sufMin?"}
    D -->|"是"| E["可跨向右侧, ans[i] = ans[i + 1]"]
    D -->|"否"| F["止步当前块, ans[i] = preMax[i]"]
    E --> G["更新 sufMin = min(sufMin, nums[i])"]
    F --> G
    G --> Z(["遍历完成后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3660 Jump Game IX.js](./3660%20Jump%20Game%20IX.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jump-game-ix/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function maxValue(nums) {
    const n = nums.length;
    const ans = Array(n).fill(0);
    const preMax = Array(n).fill(nums[0]);
    for(let i = 1; i < n; i++){
        preMax[i] = Math.max(preMax[i - 1], nums[i]);
    }
    let sufMin = 1 << 30;
    for(let i = n - 1; i >= 0; i--){
        ans[i] = preMax[i] > sufMin ? ans[i + 1] : preMax[i];
        sufMin = Math.min(sufMin, nums[i]);
    }
    return ans;
}
```

### Go

> 源码：[3660 Jump Game IX.go](./3660%20Jump%20Game%20IX.go)

```go
// @desc see:https://leetcode.com/problems/jump-game-ix/description/

func maxValue(nums []int) []int {
	n := len(nums)
	ans := make([]int, n)
	preMax := make([]int, n)
	preMax[0] = nums[0]
	for i := 1; i < n; i++ {
		preMax[i] = max(preMax[i-1], nums[i])
	}
	sufMin := 1 << 30
	for i := n - 1; i >= 0; i-- {
		if preMax[i] > sufMin {
			ans[i] = ans[i+1]
		} else {
			ans[i] = preMax[i]
		}
		sufMin = min(sufMin, nums[i])
	}
	return ans
}
```

### Rust

> 源码：[3660 Jump Game IX.rs](./3660%20Jump%20Game%20IX.rs)

```rust
// @desc see:https://leetcode.com/problems/jump-game-ix/description/

impl Solution {
    pub fn max_value(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut ans = vec![0; n];
        let mut pre_max = vec![nums[0]; n];

        for i in 1..n {
            pre_max[i] = pre_max[i - 1].max(nums[i]);
        }

        let mut suf_min = i32::MAX;

        for i in (0..n).rev() {
            ans[i] = if i == n - 1 || pre_max[i] <= suf_min {
                pre_max[i]
            } else {
                ans[i + 1]
            };
            suf_min = suf_min.min(nums[i]);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3660](https://leetcode.cn/problems/jump-game-ix/description/) · [LeetCode #3660](https://leetcode.com/problems/jump-game-ix/description/)。
