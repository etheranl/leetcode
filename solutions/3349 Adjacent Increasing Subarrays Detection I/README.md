# [3349. 检测相邻递增子数组 I (Adjacent Increasing Subarrays Detection I)](https://leetcode.cn/problems/adjacent-increasing-subarrays-detection-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/adjacent-increasing-subarrays-detection-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-i/description/) | 源码：[JavaScript](./3349%20Adjacent%20Increasing%20Subarrays%20Detection%20I.js) · [Go](./3349%20Adjacent%20Increasing%20Subarrays%20Detection%20I.go) · [Rust](./3349%20Adjacent%20Increasing%20Subarrays%20Detection%20I.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个整数组成的数组 <code>nums</code> 和一个整数 <code>k</code>，请你确定是否存在 <strong>两个</strong> <strong>相邻</strong> 且长度为 <code>k</code> 的 <strong>严格递增</strong> 子数组。具体来说，需要检查是否存在从下标 <code>a</code> 和 <code>b</code> (<code>a &lt; b</code>) 开始的 <strong>两个</strong> 子数组，并满足下述全部条件：</p>

<ul>
	<li>这两个子数组 <code>nums[a..a + k - 1]</code> 和 <code>nums[b..b + k - 1]</code> 都是 <strong>严格递增</strong> 的。</li>
	<li>这两个子数组必须是 <strong>相邻的</strong>，即 <code>b = a + k</code>。</li>
</ul>

<p>如果可以找到这样的 <strong>两个</strong> 子数组，请返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p><strong>子数组</strong> 是数组中的一个连续<b> 非空</b> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,5,7,8,9,2,3,4,3,1], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从下标 <code>2</code> 开始的子数组为 <code>[7, 8, 9]</code>，它是严格递增的。</li>
	<li>从下标 <code>5</code> 开始的子数组为 <code>[2, 3, 4]</code>，它也是严格递增的。</li>
	<li>两个子数组是相邻的，因此结果为 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,3,4,4,4,4,5,6,7], k = 5</span></p>

<p><strong>输出：</strong><span class="example-io">false</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= 2 * k &lt;= nums.length</code></li>
	<li><code>-1000 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 要判断是否存在两个相邻、长度均为 $k$ 的严格递增段。 $n \le 100$，枚举起点可行，一次扫描也能直接得到最大可行 $k$。
>
> 相邻两段要么来自同一段递增被从中切开（长度为 $\lfloor \textit{cur}/2 \rfloor$），要么来自两段紧邻递增的较短者 $\min(\textit{pre},\textit{cur})$。
>
> 在递增断裂处更新这两种候选，最后看最大值是否至少为 $k$。

根据题目描述，我们只需要找到最大的相邻递增子数组长度 $mx$，如果 $mx \ge k$，则说明存在两个相邻且长度为 $k$ 的严格递增子数组。

我们可以使用一次遍历来计算 $mx$。具体来说，我们维护三个变量，其中 $\textit{cur}$ 和 $\textit{pre}$ 分别表示当前递增子数组的长度和前一个递增子数组的长度，而 $mx$ 表示最大的相邻递增子数组长度。

每当遇到一个非递增的位置时，我们就更新 $mx$，并将 $\textit{cur}$ 赋值给 $\textit{pre}$，然后将 $\textit{cur}$ 重置为 $0$，其中 $mx$ 的更新方式为 $mx = \max(mx, \lfloor \frac{\textit{cur}}{2} \rfloor, \min(\textit{pre}, \textit{cur}))$，即相邻递增子数组来自于当前递增子数组的一半长度，或者前一个递增子数组和当前递增子数组的较小值。

最后，我们只需要判断 $mx$ 是否大于等于 $k$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> We ask whether two adjacent strictly increasing segments of length $k$ exist. With $n \le 100$ we could try every start; one pass also yields the largest feasible $k$.
>
> The two segments either split one long increasing run ($\lfloor \textit{cur}/2 \rfloor$) or sit on two neighboring runs ($\min(\textit{pre},\textit{cur})$).
>
> At each break we update both candidates and finally test whether the maximum is at least $k$.

According to the problem description, we only need to find the maximum length of adjacent increasing subarrays $mx$. If $mx \ge k$, then there exist two adjacent strictly increasing subarrays of length $k$.

We can use a single pass to calculate $mx$. Specifically, we maintain three variables: $\textit{cur}$ and $\textit{pre}$ represent the length of the current increasing subarray and the previous increasing subarray respectively, while $mx$ represents the maximum length of adjacent increasing subarrays.

Whenever we encounter a non-increasing position, we update $mx$, assign $\textit{cur}$ to $\textit{pre}$, and reset $\textit{cur}$ to $0$. The update formula for $mx$ is $mx = \max(mx, \lfloor \frac{\textit{cur}}{2} \rfloor, \min(\textit{pre}, \textit{cur}))$, meaning the adjacent increasing subarrays come from either half the length of the current increasing subarray, or the smaller value between the previous increasing subarray and the current increasing subarray.

Finally, we just need to check whether $mx$ is greater than or equal to $k$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与长度 k"]) --> A["初始化 mx = 0, pre = 0, cur = 0"]
    A --> B["遍历下标 i = 0..n-1，当前递增段长 cur 加 1"]
    B --> C{"到达末尾或 nums[i] ≥ nums[i + 1]?"}
    C -->|"是"| D["更新 mx = max(mx, cur / 2 下取整, min(pre, cur))"]
    D --> E["置 pre = cur，cur 归零"]
    E --> B
    C -->|"否"| B
    B --> Z(["判断 mx ≥ k 返回布尔值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3349 Adjacent Increasing Subarrays Detection I.js](./3349%20Adjacent%20Increasing%20Subarrays%20Detection%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/adjacent-increasing-subarrays-detection-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var hasIncreasingSubarrays = function (nums, k) {
    const n = nums.length;
    let [mx, pre, cur] = [0, 0, 0];
    for (let i = 0; i < n; ++i) {
        ++cur;
        if (i === n - 1 || nums[i] >= nums[i + 1]) {
            mx = Math.max(mx, cur >> 1, Math.min(pre, cur));
            pre = cur;
            cur = 0;
        }
    }
    return mx >= k;
};
```

### Go

> 源码：[3349 Adjacent Increasing Subarrays Detection I.go](./3349%20Adjacent%20Increasing%20Subarrays%20Detection%20I.go)

```go
// @desc see:https://leetcode.com/problems/adjacent-increasing-subarrays-detection-i/description/

func hasIncreasingSubarrays(nums []int, k int) bool {
	mx, pre, cur := 0, 0, 0
	for i, x := range nums {
		cur++
		if i == len(nums)-1 || x >= nums[i+1] {
			mx = max(mx, max(cur/2, min(pre, cur)))
			pre, cur = cur, 0
		}
	}
	return mx >= k
}
```

### Rust

> 源码：[3349 Adjacent Increasing Subarrays Detection I.rs](./3349%20Adjacent%20Increasing%20Subarrays%20Detection%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/adjacent-increasing-subarrays-detection-i/description/

impl Solution {
    pub fn has_increasing_subarrays(nums: Vec<i32>, k: i32) -> bool {
        let n = nums.len();
        let (mut mx, mut pre, mut cur) = (0, 0, 0);

        for i in 0..n {
            cur += 1;
            if i == n - 1 || nums[i] >= nums[i + 1] {
                mx = mx.max(cur / 2).max(pre.min(cur));
                pre = cur;
                cur = 0;
            }
        }

        mx >= k
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3349](https://leetcode.cn/problems/adjacent-increasing-subarrays-detection-i/description/) · [LeetCode #3349](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-i/description/)。
