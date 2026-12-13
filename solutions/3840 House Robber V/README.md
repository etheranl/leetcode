# [3840. 打家劫舍 V (House Robber V)](https://leetcode.cn/problems/house-robber-v/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/house-robber-v/description/) · [LeetCode 英文题面](https://leetcode.com/problems/house-robber-v/description/) | 源码：[JavaScript](./3840%20House%20Robber%20V.js) · [Go](./3840%20House%20Robber%20V.go) · [Rust](./3840%20House%20Robber%20V.rs)

## 题目描述

<p>你是一名专业小偷，计划偷窃沿街的房屋。每间房屋都藏有一定的现金，并由带有颜色代码的安全系统保护。</p>

<p>给你两个长度为 <code>n</code> 的整数数组 <code>nums</code> 和 <code>colors</code>，其中 <code>nums[i]</code> 是第 <code>i</code> 间房屋中的金额，而 <code>colors[i]</code> 是该房屋的颜色代码。</p>

<p>如果两间 <strong>相邻</strong> 的房屋具有 <strong>相同</strong> 的颜色代码，则你 <strong>不能同时偷窃</strong>&nbsp;它们。</p>

<p>返回你能偷窃到的 <strong>最大</strong> 金额。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,3,5], colors = [1,1,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择第 <code>i = 1</code> 间房屋（金额为 4）和第 <code>i = 3</code> 间房屋（金额为 5），因为它们不相邻。</li>
	<li>因此，偷窃的总金额为 <code>4 + 5 = 9</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2,4], colors = [2,3,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择第 <code>i = 0</code> 间房屋（金额为 3）、第 <code>i = 1</code> 间房屋（金额为 1）和第 <code>i = 3</code> 间房屋（金额为 4）。</li>
	<li>此选择是合法的，因为第 <code>i = 0</code> 和 <code>i = 1</code> 间房屋颜色不同，且第 <code>i = 3</code> 与 <code>i = 1</code> 不相邻。</li>
	<li>因此，偷窃的总金额为 <code>3 + 1 + 4 = 8</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,1,3,9], colors = [1,1,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">22</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择第 <code>i = 0</code> 间房屋（金额为 10）、第 <code>i = 2</code> 间房屋（金额为 3）和第 <code>i = 3</code> 间房屋（金额为 9）。</li>
	<li>此选择是合法的，因为第 <code>i = 0</code> 和 <code>i = 2</code> 间房屋不相邻，且第 <code>i = 2</code> 和 <code>i = 3</code> 间房屋颜色不同。</li>
	<li>因此，偷窃的总金额为 <code>10 + 3 + 9 = 22</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length == colors.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], colors[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 相邻同色房屋不能同时偷，不同色则无此限制。 $n \le 10^5$，需线性 DP。
>
> 标准打家劫舍的「偷/不偷」转移在同色时仍成立，异色时当前房屋可以接在上一间已偷的方案之后。
>
> 用 $f,g$ 分别表示处理到上一间时「不偷当前」「偷当前」的最大金额。同色则 $g$ 只能来自旧 $f$；异色则 $g$ 可来自 $\max(f,g)$。
>
> 滚动两个变量即可，最后取二者最大。

我们定义两个变量 $f$ 和 $g$，其中 $f$ 表示当前房屋不被偷窃时的最大金额，而 $g$ 表示当前房屋被偷窃时的最大金额。初始时 $f = 0$, $g = \textit{nums}[0]$。答案为 $\max(f, g)$。

接下来，我们从第二间房屋开始遍历：

- 如果当前房屋与前一间房屋颜色相同，则 $f$ 的值为 $\max(f, g)$，而 $g$ 的值为 $f + \textit{nums}[i]$。
- 如果当前房屋与前一间房屋颜色不同，则 $f$ 的值为 $\max(f, g)$，而 $g$ 的值为 $\max(f, g) + \textit{nums}[i]$。

最后返回 $\max(f, g)$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是房屋的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Adjacent houses of the same color cannot both be robbed; different colors have no such ban. $n \le 10^5$ needs a linear DP.
>
> The usual rob/skip transition still holds for equal colors; for different colors the current house may follow a robbed previous house.
>
> Let $f,g$ be the best skip/rob amounts after the previous house. Same color: $g$ comes only from old $f$. Different colors: $g$ comes from $\max(f,g)$.
>
> Two rolling variables suffice; the answer is their maximum.

We define two variables $f$ and $g$, where $f$ represents the maximum amount when the current house is not robbed, and $g$ represents the maximum amount when the current house is robbed. Initially, $f = 0$ and $g = \textit{nums}[0]$. The answer is $\max(f, g)$.

Next, we traverse starting from the second house:

- If the current house has the same color as the previous house, then $f$ is updated to $\max(f, g)$, and $g$ is updated to $f + \textit{nums}[i]$.
- If the current house has a different color from the previous house, then $f$ is updated to $\max(f, g)$, and $g$ is updated to $\max(f, g) + \textit{nums}[i]$.

Finally, return $\max(f, g)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of houses.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入金额 nums 与颜色数组 colors"]) --> A["初始化不偷 f = 0 与偷第一间 g = nums[0]"]
    A --> B["从第 1 间向右遍历，暂存上一状态最大金额 mx = max(f, g)"]
    B --> C{"colors[i] 等于 colors[i - 1]?"}
    C -->|"是"| D["同色不可连偷：新 g = 旧 f + nums[i]，新 f = mx"]
    C -->|"否"| E["异色可连偷：新 g = mx + nums[i]，新 f = mx"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回 max(f, g)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3840 House Robber V.js](./3840%20House%20Robber%20V.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/house-robber-v/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} colors
 * @return {number}
 */
function rob(nums, colors) {
    const n = nums.length;
    let f = 0;
    let g = nums[0];
    for(let i = 1; i < n; i++){
        if (colors[i - 1] === colors[i]) {
            [f, g] = [
                Math.max(f, g),
                f + nums[i]
            ];
        } else {
            [f, g] = [
                Math.max(f, g),
                Math.max(f, g) + nums[i]
            ];
        }
    }
    return Math.max(f, g);
}
```

### Go

> 源码：[3840 House Robber V.go](./3840%20House%20Robber%20V.go)

```go
// @desc see:https://leetcode.com/problems/house-robber-v/description/

func rob(nums []int, colors []int) int64 {
	n := len(nums)
	var f int64 = 0
	var g int64 = int64(nums[0])

	for i := 1; i < n; i++ {
		if colors[i-1] == colors[i] {
			f, g = max(f, g), f+int64(nums[i])
		} else {
			f, g = max(f, g), max(f, g)+int64(nums[i])
		}
	}

	return max(f, g)
}
```

### Rust

> 源码：[3840 House Robber V.rs](./3840%20House%20Robber%20V.rs)

```rust
// @desc see:https://leetcode.com/problems/house-robber-v/description/

impl Solution {
    pub fn rob(nums: Vec<i32>, colors: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut f: i64 = 0;
        let mut g: i64 = nums[0] as i64;

        for i in 1..n {
            if colors[i - 1] == colors[i] {
                let gg = f + nums[i] as i64;
                f = f.max(g);
                g = gg;
            } else {
                let gg = f.max(g) + nums[i] as i64;
                f = f.max(g);
                g = gg;
            }
        }

        f.max(g)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3840](https://leetcode.cn/problems/house-robber-v/description/) · [LeetCode #3840](https://leetcode.com/problems/house-robber-v/description/)。
