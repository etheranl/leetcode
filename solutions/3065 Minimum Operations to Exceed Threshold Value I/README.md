# [3065. 超过阈值的最少操作数 I (Minimum Operations to Exceed Threshold Value I)](https://leetcode.cn/problems/minimum-operations-to-exceed-threshold-value-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-exceed-threshold-value-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/description/) | 源码：[JavaScript](./3065%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20I.js) · [Go](./3065%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20I.go) · [Rust](./3065%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20I.rs)

## 题目描述

<p>给你一个下标从 <b>0</b>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>一次操作中，你可以删除 <code>nums</code>&nbsp;中的最小元素。</p>

<p>你需要使数组中的所有元素都大于或等于 <code>k</code>&nbsp;，请你返回需要的 <strong>最少</strong>&nbsp;操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,11,10,1,3], k = 10
<b>输出：</b>3
<b>解释：</b>第一次操作后，nums 变为 [2, 11, 10, 3] 。
第二次操作后，nums 变为 [11, 10, 3] 。
第三次操作后，nums 变为 [11, 10] 。
此时，数组中的所有元素都大于等于 10 ，所以我们停止操作。
使数组中所有元素都大于等于 10 需要的最少操作次数为 3 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,2,4,9], k = 1
<b>输出：</b>0
<b>解释：</b>数组中的所有元素都大于等于 1 ，所以不需要对 nums 做任何操作。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,2,4,9], k = 9
<b>输出：</b>4
<b>解释：</b>nums 中只有一个元素大于等于 9 ，所以需要执行 4 次操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
	<li>输入保证至少有一个满足&nbsp;<code>nums[i] &gt;= k</code>&nbsp;的下标&nbsp;<code>i</code>&nbsp;存在。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 每次删除一个小于 $k$ 的数，问最少几次使所有剩余数 $\ge k$。删除顺序不影响次数。
>
> 答案即小于 $k$ 的元素个数。一遍计数即可。

我们只需要遍历一遍数组，统计小于 $k$ 的元素个数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Traversal and Counting

> **Thinking**
>
> Each operation deletes a value smaller than $k$; we want every remaining value $\ge k$. Order does not change the count.
>
> The answer is the number of elements smaller than $k$, obtained in one pass.

We only need to traverse the array once, counting the number of elements less than $k$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与阈值 k"]) --> A["初始化计数 ans = 0"]
    A --> B["遍历元素 x"]
    B --> C{"x 小于 k?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| E["跳过"]
    D --> F{"遍历完数组?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3065 Minimum Operations to Exceed Threshold Value I.js](./3065%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, k) {
    return nums.filter((x)=>x < k).length;
}
```

### Go

> 源码：[3065 Minimum Operations to Exceed Threshold Value I.go](./3065%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/description/

func minOperations(nums []int, k int) (ans int) {
	for _, x := range nums {
		if x < k {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3065 Minimum Operations to Exceed Threshold Value I.rs](./3065%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        nums.iter().filter(|&&num| num < k).count() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3065](https://leetcode.cn/problems/minimum-operations-to-exceed-threshold-value-i/description/) · [LeetCode #3065](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/description/)。
