# [3810. 变成目标数组的最少操作次数 (Minimum Operations to Reach Target Array)](https://leetcode.cn/problems/minimum-operations-to-reach-target-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-reach-target-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-reach-target-array/description/) | 源码：[JavaScript](./3810%20Minimum%20Operations%20to%20Reach%20Target%20Array.js) · [Go](./3810%20Minimum%20Operations%20to%20Reach%20Target%20Array.go) · [Rust](./3810%20Minimum%20Operations%20to%20Reach%20Target%20Array.rs)

## 题目描述

<p>给你两个长度为 <code>n</code> 的整数数组 <code>nums</code> 和 <code>target</code>，其中 <code>nums[i]</code> 是下标&nbsp;<code>i</code> 处的当前值，而 <code>target[i]</code> 是下标&nbsp;<code>i</code> 处的期望值。</p>

<p>你可以执行以下操作任意次数（包括零次）：</p>

<ul>
	<li>选择一个整数值 <code>x</code></li>
	<li>找到所有 <strong>极大连续段</strong>，使得 <code>nums[i] == x</code>（如果一个段在保持所有值等于 <code>x</code> 的情况下无法向左或向右延伸，则该段是 <strong>极大</strong> 的）</li>
	<li>对于每个这样的段 <code>[l, r]</code>，<strong>同时&nbsp;</strong>进行更新：
	<ul>
		<li><code>nums[l] = target[l], nums[l + 1] = target[l + 1], ..., nums[r] = target[r]</code></li>
	</ul>
	</li>
</ul>

<p>返回使 <code>nums</code> 等于 <code>target</code> 所需的 <strong>最小</strong> 操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], target = [2,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>x = 1</code>：极大段 <code>[0, 0]</code> 被更新 -&gt; nums 变为 <code>[2, 2, 3]</code></li>
	<li>选择 <code>x = 2</code>：极大段 <code>[0, 1]</code> 被更新（<code>nums[0]</code> 保持为 2，<code>nums[1]</code> 变为 1） -&gt; <code>nums</code> 变为 <code>[2, 1, 3]</code></li>
	<li>因此，将 <code>nums</code> 转换为 <code>target</code> 需要 2 次操作。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,1,4], target = [5,1,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>x = 4</code>：极大段 <code>[0, 0]</code> 和 <code>[2, 2]</code> 被更新（<code>nums[2]</code> 保持为 4） -&gt; <code>nums</code> 变为 <code>[5, 1, 4]</code></li>
	<li>因此，将 <code>nums</code> 转换为 <code>target</code> 需要 1 次操作。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,3,7], target = [5,5,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>x = 7</code>：极大段 <code>[0, 0]</code> 和 <code>[2, 2]</code> 被更新 -&gt; <code>nums</code> 变为 <code>[5, 3, 9]</code></li>
	<li>选择 <code>x = 3</code>：极大段 <code>[1, 1]</code> 被更新 -&gt; <code>nums</code> 变为 <code>[5, 5, 9]</code></li>
	<li>因此，将 <code>nums</code> 转换为 <code>target</code> 需要 2 次操作。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length == target.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], target[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 一次操作会把某个值 $x$ 的全部极大连续段同时改成 $\textit{target}$ 对应位置。 $n \le 10^5$，模拟每次改写会反复扫描。
>
> 值为 $x$ 的所有段在同一次操作中一起被替换，故每个仍不等于目标的 $x$ 只需操作一次，与段数无关。
>
> 已相等的位置不必计入。答案即「存在失配」的不同 $\textit{nums}[i]$ 个数。
>
> 用集合收集失配处的原值，其大小即为最少操作次数。

根据题目描述，我们只需要统计 $\textit{nums}[i] \ne \textit{target}[i]$ 的不同 $\textit{nums}[i]$ 的个数即可。因此，我们可以使用哈希表来存储这些不同的 $\textit{nums}[i]$，最后返回哈希表的大小即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> One operation replaces every maximal run of a value $x$ with the corresponding $\textit{target}$ entries. $n \le 10^5$, so simulating rewrites would rescan the array.
>
> All runs of $x$ change together, so each mismatched $x$ needs one operation regardless of how many runs it has.
>
> Already matching positions do not count. The answer is the number of distinct $\textit{nums}[i]$ that still differ from the target.
>
> A set of those original values has size equal to the minimum number of operations.

According to the problem description, we only need to count the number of distinct $\textit{nums}[i]$ where $\textit{nums}[i] \ne \textit{target}[i]$. Therefore, we can use a hash table to store these distinct $\textit{nums}[i]$ and finally return the size of the hash table.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标数组 target"]) --> A["初始化空哈希集合 st"]
    A --> B["遍历下标 i = 0 至 n - 1"]
    B --> C{"nums[i] ≠ target[i]?"}
    C -->|"是"| D["将 nums[i] 加入集合 st"]
    C -->|"否"| B
    D --> B
    B -->|"遍历完成"| Z(["返回集合大小 st.size"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3810 Minimum Operations to Reach Target Array.js](./3810%20Minimum%20Operations%20to%20Reach%20Target%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-reach-target-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
function minOperations(nums, target) {
    const s = new Set();
    for(let i = 0; i < nums.length; i++){
        if (nums[i] !== target[i]) {
            s.add(nums[i]);
        }
    }
    return s.size;
}
```

### Go

> 源码：[3810 Minimum Operations to Reach Target Array.go](./3810%20Minimum%20Operations%20to%20Reach%20Target%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-reach-target-array/description/

func minOperations(nums []int, target []int) int {
	s := make(map[int]struct{})
	for i := 0; i < len(nums); i++ {
		if nums[i] != target[i] {
			s[nums[i]] = struct{}{}
		}
	}
	return len(s)
}
```

### Rust

> 源码：[3810 Minimum Operations to Reach Target Array.rs](./3810%20Minimum%20Operations%20to%20Reach%20Target%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-reach-target-array/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_operations(nums: Vec<i32>, target: Vec<i32>) -> i32 {
        let iter = nums.iter().zip(&target);
        let mut set = HashSet::with_capacity(iter.len());

        set.extend(
            nums.iter()
                .zip(&target)
                .filter_map(|(&num, &target)| (num != target).then_some(num)),
        );

        set.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3810](https://leetcode.cn/problems/minimum-operations-to-reach-target-array/description/) · [LeetCode #3810](https://leetcode.com/problems/minimum-operations-to-reach-target-array/description/)。
