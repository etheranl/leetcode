# [3301. 高度互不相同的最大塔高和 (Maximize the Total Height of Unique Towers)](https://leetcode.cn/problems/maximize-the-total-height-of-unique-towers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-total-height-of-unique-towers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/description/) | 源码：[JavaScript](./3301%20Maximize%20the%20Total%20Height%20of%20Unique%20Towers.js) · [Go](./3301%20Maximize%20the%20Total%20Height%20of%20Unique%20Towers.go) · [Rust](./3301%20Maximize%20the%20Total%20Height%20of%20Unique%20Towers.rs)

## 题目描述

<p>给你一个数组&nbsp;<code>maximumHeight</code>&nbsp;，其中&nbsp;<code>maximumHeight[i]</code>&nbsp;表示第 <code>i</code>&nbsp;座塔可以达到的 <strong>最大</strong>&nbsp;高度。</p>

<p>你的任务是给每一座塔分别设置一个高度，使得：</p>

<ol>
	<li>第 <code>i</code>&nbsp;座塔的高度是一个正整数，且不超过&nbsp;<code>maximumHeight[i]</code>&nbsp;。</li>
	<li>所有塔的高度互不相同。</li>
</ol>

<p>请你返回设置完所有塔的高度后，可以达到的 <strong>最大</strong>&nbsp;总高度。如果没有合法的设置，返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><b>输入：</b>maximumHeight<span class="example-io"> = [2,3,4,3]</span></p>

<p><span class="example-io"><b>输出：</b>10</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将塔的高度设置为：<code>[1, 2, 4, 3]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><b>输入：</b>maximumHeight<span class="example-io"> = [15,10]</span></p>

<p><span class="example-io"><b>输出：</b>25</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将塔的高度设置为：<code>[15, 10]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><b>输入：</b>maximumHeight<span class="example-io"> = [2,2,1]</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><b>解释：</b></p>

<p>无法设置塔的高度为正整数且高度互不相同。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= maximumHeight.length&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= maximumHeight[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 各塔高度须互不相同且不超过各自上界。 $n \le 10^5$，枚举分配方案不可行。若从矮塔开始占位，高塔可能失去本可使用的较大高度。
>
> 总和最大要求优先把更大的整数分给上界更大的塔。将 $\textit{maximumHeight}$ 降序处理后，用 $mx$ 记录上一座已分配高度。
>
> 当前塔取 $\min(x, mx-1)$：既不超过自身上界，又与已分配高度严格递减。若得到非正值，则无法构造合法方案。

我们可以将塔的最大高度按照从大到小排序，然后从最大高度开始逐个分配高度，用一个变量 $mx$ 记录当前分配的最大高度。

如果当前高度 $x$ 大于 $mx - 1$，则将 $x$ 更新为 $mx - 1$。此时如果 $x$ 小于等于 $0$，说明无法分配高度，直接返回 $-1$。否则，我们将 $x$ 加到答案中，并更新 $mx$ 为 $x$。

最后返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{maximumHeight}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> Heights must be pairwise distinct and within each tower's cap. With $n \le 10^5$, enumerating assignments is infeasible. Filling short towers first can steal large integers that tall towers still need.
>
> To maximize the sum we should assign larger heights to towers with larger caps. After sorting $\textit{maximumHeight}$ descending, $mx$ stores the last assigned height.
>
> The current tower takes $\min(x, mx-1)$: it stays within its cap and strictly below the previous height. A non-positive value means no valid assignment exists.

We can sort the maximum heights of the towers in descending order, then allocate the heights one by one starting from the maximum height. Use a variable $mx$ to record the current maximum allocated height.

If the current height $x$ is greater than $mx - 1$, update $x$ to $mx - 1$. If $x$ is less than or equal to $0$, it means the height cannot be allocated, and we directly return $-1$. Otherwise, we add $x$ to the answer and update $mx$ to $x$.

Finally, return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{maximumHeight}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上界数组 maximumHeight"]) --> A["将 maximumHeight 降序排列，置 mx = +∞, ans = 0"]
    A --> B["遍历每个塔的最大允许高度 x"]
    B --> C["令当前分配高度 h = min(x, mx - 1)"]
    C --> D{"h ≤ 0?"}
    D -->|"是"| Z1(["无法构造互异正高度，返回 -1"])
    D -->|"否"| E["累加 ans += h，更新上界 mx = h"]
    E --> B
    B --> Z2(["遍历完成返回最大总高度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3301 Maximize the Total Height of Unique Towers.js](./3301%20Maximize%20the%20Total%20Height%20of%20Unique%20Towers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/description/
 */

/**
 * @param {number[]} maximumHeight
 * @return {number}
 */
function maximumTotalSum(maximumHeight) {
    maximumHeight.sort((a, b)=>a - b).reverse();
    let ans = 0;
    let mx = Infinity;
    for (let x of maximumHeight){
        x = Math.min(x, mx - 1);
        if (x <= 0) {
            return -1;
        }
        ans += x;
        mx = x;
    }
    return ans;
}
```

### Go

> 源码：[3301 Maximize the Total Height of Unique Towers.go](./3301%20Maximize%20the%20Total%20Height%20of%20Unique%20Towers.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/description/

func maximumTotalSum(maximumHeight []int) int64 {
	slices.SortFunc(maximumHeight, func(a, b int) int { return b - a })
	ans := int64(0)
	mx := 1 << 30
	for _, x := range maximumHeight {
		x = min(x, mx-1)
		if x <= 0 {
			return -1
		}
		ans += int64(x)
		mx = x
	}
	return ans
}
```

### Rust

> 源码：[3301 Maximize the Total Height of Unique Towers.rs](./3301%20Maximize%20the%20Total%20Height%20of%20Unique%20Towers.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/description/

impl Solution {
    pub fn maximum_total_sum(maximum_height: Vec<i32>) -> i64 {
        let mut maximum_height = maximum_height.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        maximum_height.sort_unstable();

        let mut result = 0;
        let mut prev = u32::MAX;

        while let Some(max) = maximum_height.pop() {
            if prev < 2 {
                return -1;
            }

            prev = (prev - 1).min(max);
            result += u64::from(prev);
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3301](https://leetcode.cn/problems/maximize-the-total-height-of-unique-towers/description/) · [LeetCode #3301](https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/description/)。
