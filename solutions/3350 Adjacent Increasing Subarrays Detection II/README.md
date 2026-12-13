# [3350. 检测相邻递增子数组 II (Adjacent Increasing Subarrays Detection II)](https://leetcode.cn/problems/adjacent-increasing-subarrays-detection-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/adjacent-increasing-subarrays-detection-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/description/) | 源码：[JavaScript](./3350%20Adjacent%20Increasing%20Subarrays%20Detection%20II.js) · [Go](./3350%20Adjacent%20Increasing%20Subarrays%20Detection%20II.go) · [Rust](./3350%20Adjacent%20Increasing%20Subarrays%20Detection%20II.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个整数组成的数组 <code>nums</code> ，请你找出 <code>k</code> 的 <strong>最大值</strong>，使得存在 <strong>两个</strong> <strong>相邻</strong> 且长度为 <code>k</code> 的 <strong>严格递增</strong> <span data-keyword="subarray-nonempty">子数组</span>。具体来说，需要检查是否存在从下标 <code>a</code> 和 <code>b</code> (<code>a &lt; b</code>) 开始的 <strong>两个</strong> 子数组，并满足下述全部条件：</p>

<ul>
	<li>这两个子数组 <code>nums[a..a + k - 1]</code> 和 <code>nums[b..b + k - 1]</code> 都是 <strong>严格递增</strong> 的。</li>
	<li>这两个子数组必须是 <strong>相邻的</strong>，即 <code>b = a + k</code>。</li>
</ul>

<p>返回 <code>k</code> 的 <strong>最大可能 </strong>值。</p>

<p><strong>子数组</strong> 是数组中的一个连续<b> 非空</b> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,5,7,8,9,2,3,4,3,1]</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从下标 2 开始的子数组是 <code>[7, 8, 9]</code>，它是严格递增的。</li>
	<li>从下标 5 开始的子数组是 <code>[2, 3, 4]</code>，它也是严格递增的。</li>
	<li>这两个子数组是相邻的，因此 3 是满足题目条件的 <strong>最大</strong> <code>k</code> 值。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,3,4,4,4,4,5,6,7]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从下标 0 开始的子数组是 <code>[1, 2]</code>，它是严格递增的。</li>
	<li>从下标 2 开始的子数组是 <code>[3, 4]</code>，它也是严格递增的。</li>
	<li>这两个子数组是相邻的，因此 2 是满足题目条件的 <strong>最大</strong> <code>k</code> 值。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 在 I 的判定之外，要求最大的 $k$。 $n \le 2 \times 10^5$，必须在同一次断裂扫描中维护答案。
>
> 候选仍是「单段对半切」与「两段取短」，与 I 相同，只是把判定改成取最大。
>
> 扫描结束时的 $\textit{ans}$ 即为所求 $k$。

我们可以使用一次遍历来计算最大的相邻递增子数组长度 $\textit{ans}$。具体地，我们维护三个变量 $\textit{cur}$ 和 $\textit{pre}$ 分别表示当前递增子数组和上一个递增子数组的长度，而 $\textit{ans}$ 表示最大的相邻递增子数组长度。

每当遇到一个非递增的位置时，我们就更新 $\textit{ans}$，将 $\textit{cur}$ 赋值给 $\textit{pre}$，并将 $\textit{cur}$ 重置为 $0$。更新 $\textit{ans}$ 的公式为 $\textit{ans} = \max(\textit{ans}, \lfloor \frac{\textit{cur}}{2} \rfloor, \min(\textit{pre}, \textit{cur}))$，表示相邻递增子数组要么来自当前递增子数组长度的一半，要么来自前一个递增子数组和当前递增子数组的较小值。

最后我们只需要返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Part I only tested a given $k$; here we need the maximum $k$. With $n \le 2 \times 10^5$ the same break scan must keep the answer.
>
> The candidates remain “split one run in half” and “take the shorter of two neighboring runs”.
>
> The running maximum at the end is the largest feasible $k$.

We can use a single pass to calculate the maximum length of adjacent increasing subarrays $\textit{ans}$. Specifically, we maintain three variables: $\textit{cur}$ and $\textit{pre}$ represent the length of the current increasing subarray and the previous increasing subarray respectively, while $\textit{ans}$ represents the maximum length of adjacent increasing subarrays.

Whenever we encounter a non-increasing position, we update $\textit{ans}$, assign $\textit{cur}$ to $\textit{pre}$, and reset $\textit{cur}$ to $0$. The update formula for $\textit{ans}$ is $\textit{ans} = \max(\textit{ans}, \lfloor \frac{\textit{cur}}{2} \rfloor, \min(\textit{pre}, \textit{cur}))$, meaning the adjacent increasing subarrays come from either half the length of the current increasing subarray, or the smaller value between the previous increasing subarray and the current increasing subarray.

Finally, we just need to return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化最大 k 值 ans = 0，pre = 0，cur = 0"]
    A --> B["遍历数组元素，令当前递增段长 cur 加 1"]
    B --> C{"到达末尾或递增序列中断?"}
    C -->|"是"| D["候选值为单段对半 cur/2 与相邻两段较短者 min(pre, cur)"]
    D --> E["更新 ans 取最大值，重置 pre = cur, cur = 0"]
    E --> B
    C -->|"否"| B
    B --> Z(["扫描结束返回最大长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3350 Adjacent Increasing Subarrays Detection II.js](./3350%20Adjacent%20Increasing%20Subarrays%20Detection%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxIncreasingSubarrays = function (nums) {
    let [ans, pre, cur] = [0, 0, 0];
    const n = nums.length;
    for (let i = 0; i < n; ++i) {
        ++cur;
        if (i === n - 1 || nums[i] >= nums[i + 1]) {
            ans = Math.max(ans, cur >> 1, Math.min(pre, cur));
            [pre, cur] = [cur, 0];
        }
    }
    return ans;
};
```

### Go

> 源码：[3350 Adjacent Increasing Subarrays Detection II.go](./3350%20Adjacent%20Increasing%20Subarrays%20Detection%20II.go)

```go
// @desc see:https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/description/

func maxIncreasingSubarrays(nums []int) (ans int) {
	pre, cur := 0, 0
	for i, x := range nums {
		cur++
		if i == len(nums)-1 || x >= nums[i+1] {
			ans = max(ans, max(cur/2, min(pre, cur)))
			pre, cur = cur, 0
		}
	}
	return
}
```

### Rust

> 源码：[3350 Adjacent Increasing Subarrays Detection II.rs](./3350%20Adjacent%20Increasing%20Subarrays%20Detection%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/description/

impl Solution {
    pub fn max_increasing_subarrays(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let (mut ans, mut pre, mut cur) = (0, 0, 0);

        for i in 0..n {
            cur += 1;
            if i == n - 1 || nums[i] >= nums[i + 1] {
                ans = ans.max(cur / 2).max(pre.min(cur));
                pre = cur;
                cur = 0;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3350](https://leetcode.cn/problems/adjacent-increasing-subarrays-detection-ii/description/) · [LeetCode #3350](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/description/)。
