# [2811. 判断是否能拆分数组 (Check if it is Possible to Split Array)](https://leetcode.cn/problems/check-if-it-is-possible-to-split-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-it-is-possible-to-split-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-it-is-possible-to-split-array/description/) | 源码：[JavaScript](./2811%20Check%20if%20it%20is%20Possible%20to%20Split%20Array.js) · [Go](./2811%20Check%20if%20it%20is%20Possible%20to%20Split%20Array.go) · [Rust](./2811%20Check%20if%20it%20is%20Possible%20to%20Split%20Array.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的数组 <code>nums</code> 和一个整数 <code>m</code> 。请你判断能否执行一系列操作，将数组拆分成 <code>n</code> 个 <strong>非空 </strong>数组。</p>

<p>一个数组被称为 <strong>好</strong> 的，如果：</p>

<ul>
	<li>子数组的长度为 1 ，或者</li>
	<li>子数组元素之和 <strong>大于或等于</strong>&nbsp; <code>m</code> 。</li>
</ul>

<p>在每一步操作中，你可以选择一个 <strong>长度至少为 2</strong> 的现有数组（之前步骤的结果） 并将其拆分成 <strong>2</strong> 个子数组，而得到的 <strong>每个</strong> 子数组都需要是好的。</p>

<p>如果你可以将给定数组拆分成 <code>n</code> 个满足要求的数组，返回 <code>true</code><em> </em>；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2, 2, 1], m = 4</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>[2, 2, 1]</code> <span class="example-io">切分为</span> <code>[2, 2]</code> 和&nbsp;<code>[1]</code>。数组 <code>[1]</code> 的长度为 1，数组 <code>[2, 2]</code> 的元素之和等于 <code>4 &gt;= m</code>，所以两者都是好的数组。</li>
	<li>将 <code>[2, 2]</code> <span class="example-io">切分为</span> <code>[2]</code> 和&nbsp;<code>[2]</code>。两个数组的长度都是 1，所以都是好的数组。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [2, 1, 3], m = 5</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>第一步必须是以下之一：</p>

<ul>
	<li>将&nbsp;<code>[2, 1, 3]</code> <span class="example-io">切分为</span> <code>[2, 1]</code> 和&nbsp;<code>[3]</code>。数组&nbsp;<code>[2, 1]</code> 既不是长度为 1，也没有大于或等于 <code>m</code> 的元素和。</li>
	<li>将 <code>[2, 1, 3]</code> <span class="example-io">切分为</span> <code>[2]</code> 和 <code>[1, 3]</code>。数组&nbsp;<code>[1, 3]</code> 既不是长度为 1，也没有大于或等于 <code>m</code> 的元素和。</li>
</ul>

<p>因此，由于这两个操作都无效（它们没有将数组分成两个好的数组），因此我们无法将 <code>nums</code> 分成 <code>n</code> 个大小为 1 的数组。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">nums = [2, 3, 3, 2, 3], m = 6</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><span class="example-io">将&nbsp;<code>[2, 3, 3, 2, 3]</code>&nbsp;切分为&nbsp;<code>[2]</code> 和&nbsp;<code>[3, 3, 2, 3]</code>。</span></li>
	<li><span class="example-io">将 <code>[3, 3, 2, 3]</code> 切分为 <code>[3, 3, 2]</code> 和 <code>[3]</code>。</span></li>
	<li><span class="example-io">将 <code>[3, 3, 2]</code> 切分为 <code>[3, 3]</code> 和 <code>[2]</code>。</span></li>
	<li><span class="example-io">将 <code>[3, 3]</code> 切分为 <code>[3]</code> 和 <code>[3]</code>。</span></li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= m &lt;= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每次拆分要求切出的两段要么长度为 $1$，要么元素和至少为 $m$。区间状态有 $O(n^2)$ 个，可以记忆化。预处理前缀和后， $\textit{dfs}(i,j)$ 枚举切点 $k$，检查左右段是否合法并递归两端。

我们先预处理得到前缀和数组 $s$，其中 $s[i]$ 表示数组 $\textit{nums}$ 的前 $i$ 个元素之和。

接下来，我们设计一个函数 $\textit{dfs}(i, j)$，表示对于数组 $\textit{nums}$ 的下标范围 $[i, j]$，是否存在一种满足条件的拆分方法。如果存在，返回 `true`，否则返回 `false`。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

如果 $i = j$，那么只有一个元素，不需要拆分，返回 `true`；

否则，我们枚举拆分点 $k$，其中 $k \in [i, j]$，如果满足以下条件，那么就可以拆分成 $nums[i,.. k]$ 和 $nums[k + 1,.. j]$ 两个子数组：

- 子数组 $\textit{nums}[i,..k]$ 只有一个元素，或者子数组 $\textit{nums}[i,..k]$ 的元素之和大于等于 $m$；
- 子数组 $\textit{nums}[k + 1,..j]$ 只有一个元素，或者子数组 $\textit{nums}[k + 1,..j]$ 的元素之和大于等于 $m$；
- $\textit{dfs}(i, k)$ 和 $\textit{dfs}(k + 1, j)$ 都为 `true`。

为了避免重复计算，我们使用记忆化搜索的方法，用一个二维数组 $f$ 记录所有的 $\textit{dfs}(i, j)$ 的返回值，其中 $f[i][j]$ 表示 $\textit{dfs}(i, j)$ 的返回值。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Each split requires both sides to have length $1$ or sum at least $m$. There are $O(n^2)$ intervals, so memoization is viable. With prefix sums, $\textit{dfs}(i,j)$ tries every cut $k$, checks the two sides, and recurses.

First, we preprocess to get the prefix sum array $s$, where $s[i]$ represents the sum of the first $i$ elements of the array $\textit{nums}$.

Next, we design a function $\textit{dfs}(i, j)$, which represents whether there is a way to split the index range $[i, j]$ of the array $\textit{nums}$ that meets the conditions. If it exists, return `true`, otherwise return `false`.

The calculation process of the function $\textit{dfs}(i, j)$ is as follows:

If $i = j$, then there is only one element, no need to split, return `true`;

Otherwise, we enumerate the split point $k$, where $k \in [i, j]$, if the following conditions are met, then it can be split into two subarrays $nums[i,.. k]$ and $nums[k + 1,.. j]$:

- The subarray $\textit{nums}[i,..k]$ has only one element, or the sum of the elements of the subarray $\textit{nums}[i,..k]$ is greater than or equal to $m$;
- The subarray $\textit{nums}[k + 1,..j]$ has only one element, or the sum of the elements of the subarray $\textit{nums}[k + 1,..j]$ is greater than or equal to $m$;
- Both $\textit{dfs}(i, k)$ and $\textit{dfs}(k + 1, j)$ are `true`.

To avoid repeated calculations, we use the method of memoization search, and use a two-dimensional array $f$ to record all the return values of $\textit{dfs}(i, j)$, where $f[i][j]$ represents the return value of $\textit{dfs}(i, j)$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与阈值 m"]) --> A["预处理前缀和数组 s"]
    A --> B["调用记忆化搜索 dfs(0, n-1)"]
    B --> C{"区间长度 i == j?"}
    C -->|"是"| D(["单元素返回 true"])
    C -->|"否"| E["枚举分割点 k，校验左右段长度或和 ≥ m"]
    E --> F["若两端均合法则递归 dfs(i,k) 与 dfs(k+1,j)"]
    F --> Z(["缓存 f[i][j] 并返回结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2811 Check if it is Possible to Split Array.js](./2811%20Check%20if%20it%20is%20Possible%20to%20Split%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-it-is-possible-to-split-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} m
 * @return {boolean}
 */
function canSplitArray(nums, m) {
    const n = nums.length;
    const s = new Array(n + 1).fill(0);
    for(let i = 1; i <= n; ++i){
        s[i] = s[i - 1] + nums[i - 1];
    }
    const f = Array(n).fill(0).map(()=>Array(n).fill(-1));
    const dfs = (i, j)=>{
        if (i === j) {
            return true;
        }
        if (f[i][j] !== -1) {
            return f[i][j] === 1;
        }
        for(let k = i; k < j; ++k){
            const a = k === i || s[k + 1] - s[i] >= m;
            const b = k === j - 1 || s[j + 1] - s[k + 1] >= m;
            if (a && b && dfs(i, k) && dfs(k + 1, j)) {
                f[i][j] = 1;
                return true;
            }
        }
        f[i][j] = 0;
        return false;
    };
    return dfs(0, n - 1);
}
```

### Go

> 源码：[2811 Check if it is Possible to Split Array.go](./2811%20Check%20if%20it%20is%20Possible%20to%20Split%20Array.go)

```go
// @desc see:https://leetcode.com/problems/check-if-it-is-possible-to-split-array/description/

func canSplitArray(nums []int, m int) bool {
	n := len(nums)
	f := make([][]int, n)
	s := make([]int, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	for i := range f {
		f[i] = make([]int, n)
	}
	var dfs func(i, j int) bool
	dfs = func(i, j int) bool {
		if i == j {
			return true
		}
		if f[i][j] != 0 {
			return f[i][j] == 1
		}
		for k := i; k < j; k++ {
			a := k == i || s[k+1]-s[i] >= m
			b := k == j-1 || s[j+1]-s[k+1] >= m
			if a && b && dfs(i, k) && dfs(k+1, j) {
				f[i][j] = 1
				return true
			}
		}
		f[i][j] = -1
		return false
	}
	return dfs(0, n-1)
}
```

### Rust

> 源码：[2811 Check if it is Possible to Split Array.rs](./2811%20Check%20if%20it%20is%20Possible%20to%20Split%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-it-is-possible-to-split-array/description/

impl Solution {
    pub fn can_split_array(nums: Vec<i32>, m: i32) -> bool {
        let n = nums.len();
        if n <= 2 {
            return true;
        }
        for i in 1..n {
            if nums[i - 1] + nums[i] >= m {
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
- 题目来源：[力扣中文 #2811](https://leetcode.cn/problems/check-if-it-is-possible-to-split-array/description/) · [LeetCode #2811](https://leetcode.com/problems/check-if-it-is-possible-to-split-array/description/)。
