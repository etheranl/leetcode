# [3880. 两个值之间的最小绝对差值 (Minimum Absolute Difference Between Two Values)](https://leetcode.cn/problems/minimum-absolute-difference-between-two-values/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-absolute-difference-between-two-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-absolute-difference-between-two-values/description/) | 源码：[JavaScript](./3880%20Minimum%20Absolute%20Difference%20Between%20Two%20Values.js) · [Go](./3880%20Minimum%20Absolute%20Difference%20Between%20Two%20Values.go) · [Rust](./3880%20Minimum%20Absolute%20Difference%20Between%20Two%20Values.rs)

## 题目描述

<p>给你一个只包含 0、1 和 2 的整数数组 <code>nums</code>。</p>

<p>如果 <code>nums[i] == 1</code> 且 <code>nums[j] == 2</code>，则称下标对 <code>(i, j)</code> 为 <strong>有效</strong> 的。</p>

<p>请返回所有有效下标对中 <code>i</code> 和 <code>j</code> 之间的 <strong>最小</strong> 绝对差。如果不存在有效下标对，则返回 -1。</p>

<p>下标 <code>i</code> 和 <code>j</code> 之间的绝对差定义为 <code>abs(i - j)</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,0,2,0,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>有效下标对有：</p>

<ul>
	<li>(0, 3)，其绝对差为 <code>abs(0 - 3) = 3</code>。</li>
	<li>(5, 3)，其绝对差为 <code>abs(5 - 3) = 2</code>。</li>
</ul>

<p>因此，结果是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,1,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>数组中不存在有效下标对，因此结果是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 数组仅含 $0,1,2$，求某个 $1$ 与某个 $2$ 下标差的最小值。长度 $\le 100$，一次扫描足够。
>
> 最近的异类下标只可能是上一次出现的 $3-x$。
>
> 记录 $1,2$ 的最近下标，遇到非零则与对方最近下标作差。
>
> 若从未配对成功则 $-1$。

我们用一个长度为 $3$ 的数组 $\textit{last}$ 来记录数字 $0$, $1$ 和 $2$ 最后一次出现的下标。初始时 $\textit{last} = [-(n+1), -(n+1), -(n+1)]$。我们遍历数组 $\textit{nums}$，对于当前遍历到的数字 $x$，如果 $x$ 不等于 $0$，则更新答案 $\textit{ans} = \min(\textit{ans}, i - \textit{last}[3 - x])$，其中 $i$ 是当前遍历到的数字 $x$ 的下标。然后更新 $\textit{last}[x] = i$。

遍历结束后，如果 $\textit{ans}$ 大于数组 $\textit{nums}$ 的长度，则说明不存在有效下标对，返回 -1；否则返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> The array contains only $0,1,2$; we want the minimum index distance between a $1$ and a $2$. Length $\le 100$, one scan.
>
> The closest opposite value is the last occurrence of $3-x$.
>
> Remember the latest indices of $1$ and $2$; on a nonzero, subtract the opposite last index.
>
> If no pair ever formed, return $-1$.

We use an array $\textit{last}$ of length $3$ to record the last occurrence index of digits $0$, $1$, and $2$. Initially, $\textit{last} = [-(n+1), -(n+1), -(n+1)]$. We iterate through the array $\textit{nums}$. For the current number $x$, if $x$ is not equal to $0$, we update the answer $\textit{ans} = \min(\textit{ans}, i - \textit{last}[3 - x])$, where $i$ is the index of the current number $x$. Then we update $\textit{last}[x] = i$.

After the iteration, if $\textit{ans}$ is greater than the length of the array $\textit{nums}$, it means no valid index pair exists, so we return -1; otherwise, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入仅含 0, 1, 2 的数组 nums"]) --> A["初始化最近位置数组 last = [-(n+1), -(n+1), -(n+1)]，ans = n+1"]
    A --> B["顺序遍历下标 i 与元素 x = nums[i]"]
    B --> C{"x 为 1 或 2 (非 0)?"}
    C -->|"是"| D["用 i - last[3 - x] 更新 ans，并置 last[x] = i"]
    C -->|"否"| E["跳过 0"]
    D --> B
    E --> B
    B -->|"遍历完成"| Z(["若 ans 大于 n 返回 -1，否则返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3880 Minimum Absolute Difference Between Two Values.js](./3880%20Minimum%20Absolute%20Difference%20Between%20Two%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-absolute-difference-between-two-values/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minAbsoluteDifference(nums) {
    const n = nums.length;
    let ans = n + 1;
    const last = Array(3).fill(-ans);
    for(let i = 0; i < n; ++i){
        const x = nums[i];
        if (x) {
            ans = Math.min(ans, i - last[3 - x]);
            last[x] = i;
        }
    }
    return ans > n ? -1 : ans;
}
```

### Go

> 源码：[3880 Minimum Absolute Difference Between Two Values.go](./3880%20Minimum%20Absolute%20Difference%20Between%20Two%20Values.go)

```go
// @desc see:https://leetcode.com/problems/minimum-absolute-difference-between-two-values/description/

func minAbsoluteDifference(nums []int) int {
	n := len(nums)
	ans := n + 1

	last := []int{-ans, -ans, -ans}

	for i, x := range nums {
		if x != 0 {
			ans = min(ans, i-last[3-x])
			last[x] = i
		}
	}

	if ans > n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[3880 Minimum Absolute Difference Between Two Values.rs](./3880%20Minimum%20Absolute%20Difference%20Between%20Two%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-absolute-difference-between-two-values/description/

impl Solution {
    pub fn min_absolute_difference(nums: Vec<i32>) -> i32 {
        let mut prev = 0;
        let mut prev_index = 0;
        let mut result = u32::MAX;

        (0_u32..).zip(nums).for_each(|(i, num)| {
            if num != 0 {
                if prev + num == 3 {
                    result = result.min(i - prev_index);
                }

                prev = num;
                prev_index = i;
            }
        });

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3880](https://leetcode.cn/problems/minimum-absolute-difference-between-two-values/description/) · [LeetCode #3880](https://leetcode.com/problems/minimum-absolute-difference-between-two-values/description/)。
