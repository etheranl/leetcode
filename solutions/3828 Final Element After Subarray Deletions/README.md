# [3828. 删除子数组后的最终元素 (Final Element After Subarray Deletions)](https://leetcode.cn/problems/final-element-after-subarray-deletions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`数组`、`数学`、`博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/final-element-after-subarray-deletions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/final-element-after-subarray-deletions/description/) | 源码：[JavaScript](./3828%20Final%20Element%20After%20Subarray%20Deletions.js) · [Go](./3828%20Final%20Element%20After%20Subarray%20Deletions.go) · [Rust](./3828%20Final%20Element%20After%20Subarray%20Deletions.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>。</p>

<p>有两名玩家，Alice 和 Bob，轮流进行游戏，Alice 先手。</p>

<ul>
	<li>在每一轮中，当前玩家可以选择任意一个<strong>子数组</strong> <code>nums[l..r]</code>，满足 <code>r - l + 1 &lt; m</code>，其中 <code>m</code> 是<strong>&nbsp;当前数组的长度</strong>。</li>
	<li>被选中的<strong>&nbsp;子数组将被移除</strong>，剩余的元素将<strong>连接&nbsp;</strong>起来形成新的数组。</li>
	<li>游戏持续进行，直到<strong>&nbsp;仅剩一个</strong>&nbsp;元素为止。</li>
</ul>

<p>Alice 的目标是<strong>&nbsp;最大化&nbsp;</strong>最终剩下的元素，而 Bob 的目标则是&nbsp;<strong>最小化</strong>&nbsp;它。假设双方都采取最优策略，返回最终剩下的元素的值。</p>

<p><strong>子数组</strong>&nbsp;是数组中连续的且<strong>&nbsp;非空</strong>&nbsp;的一段元素。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,5,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一种有效的最优策略：</p>

<ul>
	<li>Alice 移除<code>[1]</code>，数组变为<code>[5, 2]</code>。</li>
	<li>Bob 移除<code>[5]</code>，数组变为<code>[2]</code>。因此，答案是 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>Alice 移除<code>[3]</code>，数组变为<code>[7]</code>。由于 Bob 无法再进行回合，答案是 7。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 每次删去长度严格小于当前数组长度的子数组，Alice 最大化、Bob 最小化最终剩下的元素。 $n \le 10^5$，博弈树无法展开。
>
> Alice 先手即可一次删掉中间整段，只留下两端之一，故答案至少是两端的较大者。
>
> 中间任一元素，只要不是最后剩下的，Bob 总能在后续轮次把它删掉。因此中间值无法被 Alice 保住。
>
> 双方最优下答案恰为 $\max(\textit{nums}[0],\textit{nums}[n-1])$。

由于 Alice 先手，Alice 可以选择移除除第一个元素和最后一个元素之外的所有元素，那么答案至少为 $\max(\textit{nums}[0], \textit{nums}[n - 1])$。

而对于 $n = 1,2,..n-2$ 的情况，即便 Alice 想要保留这中间的某个元素，Bob 也可以选择移除它，因此答案至多为 $\max(\textit{nums}[0], \textit{nums}[n - 1])$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> Each move deletes a proper subarray. Alice maximizes and Bob minimizes the last remaining value. $n \le 10^5$ makes the game tree impossible.
>
> Alice can delete the entire middle on the first move and leave one endpoint, so the answer is at least the larger endpoint.
>
> Any interior value that is not yet last can still be deleted by Bob later, so Alice cannot lock it in.
>
> With optimal play the result is exactly $\max(\textit{nums}[0],\textit{nums}[n-1])$.

Since Alice goes first, Alice can choose to remove all elements except the first and last elements, so the answer is at least $\max(\textit{nums}[0], \textit{nums}[n - 1])$.

For the cases of elements at indices $1, 2, ..., n-2$ (the middle elements), even if Alice wants to keep any of these middle elements, Bob can choose to remove it, so the answer is at most $\max(\textit{nums}[0], \textit{nums}[n - 1])$.

Therefore, the answer is exactly $\max(\textit{nums}[0], \textit{nums}[n - 1])$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["Alice 先手可一次删至仅剩左端或右端"]
    A --> B["中间任意元素在后续回合均会被 Bob 删去"]
    B --> C["比较数组首元素 nums[0] 与末元素 nums[n-1]"]
    C --> Z(["返回 max(nums[0], nums[n-1])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3828 Final Element After Subarray Deletions.js](./3828%20Final%20Element%20After%20Subarray%20Deletions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/final-element-after-subarray-deletions/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function finalElement(nums) {
    return Math.max(nums.at(0), nums.at(-1));
}
```

### Go

> 源码：[3828 Final Element After Subarray Deletions.go](./3828%20Final%20Element%20After%20Subarray%20Deletions.go)

```go
// @desc see:https://leetcode.com/problems/final-element-after-subarray-deletions/description/

func finalElement(nums []int) int {
	return max(nums[0], nums[len(nums)-1])
}
```

### Rust

> 源码：[3828 Final Element After Subarray Deletions.rs](./3828%20Final%20Element%20After%20Subarray%20Deletions.rs)

```rust
// @desc see:https://leetcode.com/problems/final-element-after-subarray-deletions/description/

impl Solution {
    pub fn final_element(nums: Vec<i32>) -> i32 {
        nums[0].max(*nums.last().unwrap())
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3828](https://leetcode.cn/problems/final-element-after-subarray-deletions/description/) · [LeetCode #3828](https://leetcode.com/problems/final-element-after-subarray-deletions/description/)。
