# [3196. 最大化子数组的总成本 (Maximize Total Cost of Alternating Subarrays)](https://leetcode.cn/problems/maximize-total-cost-of-alternating-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-total-cost-of-alternating-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-total-cost-of-alternating-subarrays/description/) | 源码：[JavaScript](./3196%20Maximize%20Total%20Cost%20of%20Alternating%20Subarrays.js) · [Go](./3196%20Maximize%20Total%20Cost%20of%20Alternating%20Subarrays.go) · [Rust](./3196%20Maximize%20Total%20Cost%20of%20Alternating%20Subarrays.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>子数组 <code>nums[l..r]</code>（其中 <code>0 &lt;= l &lt;= r &lt; n</code>）的 <strong>成本 </strong>定义为：</p>

<p><code>cost(l, r) = nums[l] - nums[l + 1] + ... + nums[r] * (−1)<sup>r − l</sup></code></p>

<p>你的任务是将 <code>nums</code> 分割成若干子数组，使得所有子数组的成本之和 <strong>最大化</strong>，并确保每个元素 <strong>正好 </strong>属于一个子数组。</p>

<p>具体来说，如果 <code>nums</code> 被分割成 <code>k</code> 个子数组，且分割点为索引 <code>i<sub>1</sub>, i<sub>2</sub>, ..., i<sub>k − 1</sub></code>（其中 <code>0 &lt;= i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k - 1</sub> &lt; n - 1</code>），则总成本为：</p>

<p><code>cost(0, i<sub>1</sub>) + cost(i<sub>1</sub> + 1, i<sub>2</sub>) + ... + cost(i<sub>k − 1</sub> + 1, n − 1)</code></p>

<p>返回在最优分割方式下的子数组成本之和的最大值。</p>

<p><strong>注意：</strong>如果 <code>nums</code> 没有被分割，即 <code>k = 1</code>，则总成本即为 <code>cost(0, n - 1)</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>一种总成本最大化的方法是将 <code>[1, -2, 3, 4]</code> 分割成子数组 <code>[1, -2, 3]</code> 和 <code>[4]</code>。总成本为 <code>(1 + 2 + 3) + 4 = 10</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-1,1,-1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>一种总成本最大化的方法是将 <code>[1, -1, 1, -1]</code> 分割成子数组 <code>[1, -1]</code> 和 <code>[1, -1]</code>。总成本为 <code>(1 + 1) + (1 + 1) = 4</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0]</span></p>

<p><strong>输出：</strong> 0</p>

<p><strong>解释：</strong></p>

<p>无法进一步分割数组，因此答案为 0。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>选择整个数组，总成本为 <code>1 + 1 = 2</code>，这是可能的最大成本。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 划分后每段按正负交替计分，段首必须为正。枚举全部切法是指数的。
>
> 当前位置能否取负，只取决于上一个数是否已经取负：取负后下一位必须为正。
>
> 记忆化 $\textit{dfs}(i,j)$： $j=1$ 表示可以取负。始终尝试 $\textit{nums}[i]+\textit{dfs}(i+1,1)$，若允许再与 $-\textit{nums}[i]+\textit{dfs}(i+1,0)$ 取大。

根据题目描述，如果当前数没取反，那么下一个可以取反，也可以不取反；如果当前数取反了，那么下一个只能不取反。

因此，我们定义一个函数 $\textit{dfs}(i, j)$，表示从第 $i$ 个数开始，第 $i$ 个数是否能取反，其中 $j$ 表示第 $i$ 个数是否取反。如果 $j = 0$，表示第 $i$ 个数不能取反，否则可以取反。答案为 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的执行过程如下：

- 如果 $i \geq \textit{len}(\textit{nums})$，表示已经遍历完了数组，返回 $0$；
- 否则，第 $i$ 个数可以不取反，此时答案为 $\textit{nums}[i] + \textit{dfs}(i + 1, 1)$；如果 $j = 1$，表示第 $i$ 个数可以取反，此时答案为 $\max(\textit{dfs}(i + 1, 0) - \textit{nums}[i])$。我们取两者的最大值即可。

为了避免重复计算，我们可以使用记忆化搜索，将已经计算过的结果保存起来。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> A partition scores each piece with alternating signs and a positive first term. All partitions are exponential.
>
> Whether the current value may be negated depends only on whether the previous one already was: a negation forces the next term positive.
>
> Memoize $\textit{dfs}(i,j)$ with $j=1$ meaning a negation is allowed. Always try $\textit{nums}[i]+\textit{dfs}(i+1,1)$, and if allowed also $-\textit{nums}[i]+\textit{dfs}(i+1,0)$.

Based on the problem description, if the current number has not been flipped, then the next one can either be flipped or not flipped; if the current number has been flipped, then the next one can only remain unflipped.

Therefore, we define a function $\textit{dfs}(i, j)$, which represents starting from the $i$-th number, whether the $i$-th number can be flipped, where $j$ indicates whether the $i$-th number is flipped. If $j = 0$, it means the $i$-th number cannot be flipped, otherwise, it can be flipped. The answer is $\textit{dfs}(0, 0)$.

The execution process of the function $\textit{dfs}(i, j)$ is as follows:

- If $i \geq \textit{len}(\textit{nums})$, it means the array has been fully traversed, return $0$;
- Otherwise, the $i$-th number can remain unflipped, in which case the answer is $\textit{nums}[i] + \textit{dfs}(i + 1, 1)$; if $j = 1$, it means the $i$-th number can be flipped, in which case the answer is $\max(\textit{dfs}(i + 1, 0) - \textit{nums}[i])$. We take the maximum of the two.

To avoid repeated calculations, we can use memoization to save the results that have already been computed.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["记忆化 dfs(i, j), j=1 表示可取负"]
    A --> B{"i ≥ n?"}
    B -->|"是"| C(["返回 0"])
    B -->|"否"| D["取正分支: nums[i] + dfs(i + 1, 1)"]
    D --> E{"j = 1?"}
    E -->|"是"| F["与取负分支 -nums[i] + dfs(i + 1, 0) 取大"]
    E -->|"否"| G["缓存 f[i][j] 并返回"]
    F --> G
    G --> Z(["最终返回 dfs(0, 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3196 Maximize Total Cost of Alternating Subarrays.js](./3196%20Maximize%20Total%20Cost%20of%20Alternating%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-total-cost-of-alternating-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumTotalCost(nums) {
    const n = nums.length;
    const f = Array.from({
        length: n
    }, ()=>Array(2).fill(-Infinity));
    const dfs = (i, j)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i][j] !== -Infinity) {
            return f[i][j];
        }
        f[i][j] = nums[i] + dfs(i + 1, 1);
        if (j) {
            f[i][j] = Math.max(f[i][j], -nums[i] + dfs(i + 1, 0));
        }
        return f[i][j];
    };
    return dfs(0, 0);
}
```

### Go

> 源码：[3196 Maximize Total Cost of Alternating Subarrays.go](./3196%20Maximize%20Total%20Cost%20of%20Alternating%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/maximize-total-cost-of-alternating-subarrays/description/

func maximumTotalCost(nums []int) int64 {
	n := len(nums)
	f := make([][2]int64, n)
	for i := range f {
		f[i] = [2]int64{-1e18, -1e18}
	}
	var dfs func(int, int) int64
	dfs = func(i, j int) int64 {
		if i >= n {
			return 0
		}
		if f[i][j] != -1e18 {
			return f[i][j]
		}
		f[i][j] = int64(nums[i]) + dfs(i+1, 1)
		if j > 0 {
			f[i][j] = max(f[i][j], int64(-nums[i])+dfs(i+1, 0))
		}
		return f[i][j]
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[3196 Maximize Total Cost of Alternating Subarrays.rs](./3196%20Maximize%20Total%20Cost%20of%20Alternating%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-total-cost-of-alternating-subarrays/description/

impl Solution {
    pub fn maximum_total_cost(nums: Vec<i32>) -> i64 {
        let mut even_cost = 0;
        let mut odd_cost = i64::MIN / 2;

        for num in nums {
            let num = i64::from(num);
            let new_odd_cost = even_cost.max(odd_cost) + num;
            let new_even_cost = new_odd_cost.max(odd_cost - num);

            (even_cost, odd_cost) = (new_even_cost, new_odd_cost);
        }

        even_cost.max(odd_cost)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3196](https://leetcode.cn/problems/maximize-total-cost-of-alternating-subarrays/description/) · [LeetCode #3196](https://leetcode.com/problems/maximize-total-cost-of-alternating-subarrays/description/)。
