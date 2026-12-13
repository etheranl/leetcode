# [2870. 使数组为空的最少操作次数 (Minimum Number of Operations to Make Array Empty)](https://leetcode.cn/problems/minimum-number-of-operations-to-make-array-empty/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-make-array-empty/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/description/) | 源码：[JavaScript](./2870%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Empty.js) · [Go](./2870%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Empty.go) · [Rust](./2870%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Empty.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的正整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>你可以对数组执行以下两种操作 <strong>任意次</strong>&nbsp;：</p>

<ul>
	<li>从数组中选择 <strong>两个</strong>&nbsp;值 <strong>相等</strong>&nbsp;的元素，并将它们从数组中 <strong>删除</strong>&nbsp;。</li>
	<li>从数组中选择 <strong>三个</strong>&nbsp;值 <strong>相等</strong>&nbsp;的元素，并将它们从数组中 <strong>删除</strong>&nbsp;。</li>
</ul>

<p>请你返回使数组为空的 <strong>最少</strong>&nbsp;操作次数，如果无法达成，请返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,3,2,2,4,2,3,4]
<b>输出：</b>4
<b>解释：</b>我们可以执行以下操作使数组为空：
- 对下标为 0 和 3 的元素执行第一种操作，得到 nums = [3,3,2,4,2,3,4] 。
- 对下标为 2 和 4 的元素执行第一种操作，得到 nums = [3,3,4,3,4] 。
- 对下标为 0 ，1 和 3 的元素执行第二种操作，得到 nums = [4,4] 。
- 对下标为 0 和 1 的元素执行第一种操作，得到 nums = [] 。
至少需要 4 步操作使数组为空。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,2,2,3,3]
<b>输出：</b>-1
<b>解释：</b>无法使数组为空。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 贪心

> **思考**
>
> 每次删除 $2$ 或 $3$ 个相同元素。对每种值的次数 $c$，若 $c=1$ 则不可能删完；否则最少次数为 $\lceil c/3\rceil$，即 $(c+2)//3$。

我们用一个哈希表 $\textit{count}$ 统计数组中每个元素出现的次数，然后遍历哈希表，对于每个元素 $x$，如果 $x$ 出现的次数为 $c$，那么我们可以进行 $\lfloor \frac{c+2}{3} \rfloor$ 次操作，将 $x$ 删除，最后我们返回所有元素的操作次数之和即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Greedy

> **Thinking**
>
> Each move deletes two or three equal values. If any frequency is $1$, the array cannot be emptied; otherwise the fewest moves for count $c$ is $\lceil c/3\rceil$, written $(c+2)//3$.

We use a hash table $\textit{count}$ to count the number of occurrences of each element in the array. Then we traverse the hash table. For each element $x$, if it appears $c$ times, we can perform $\lfloor \frac{c+2}{3} \rfloor$ operations to delete $x$. Finally, we return the sum of the number of operations for all elements.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["用哈希表 count 统计每种元素的出现次数"]
    A --> B["遍历每个频次 c"]
    B --> C{"频次 c 小于 2?"}
    C -->|"是"| D(["无法删除单个元素，返回 -1"])
    C -->|"否"| E["贪心 3 个一组，累加 floor((c + 2) / 3) 到 ans"]
    E --> B
    B -->|"遍历结束"| Z(["全部处理完毕返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2870 Minimum Number of Operations to Make Array Empty.js](./2870%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Empty.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const count = new Map();
    for (const num of nums){
        count.set(num, (count.get(num) ?? 0) + 1);
    }
    let ans = 0;
    for (const [_, c] of count){
        if (c < 2) {
            return -1;
        }
        ans += (c + 2) / 3 | 0;
    }
    return ans;
}
```

### Go

> 源码：[2870 Minimum Number of Operations to Make Array Empty.go](./2870%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Empty.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/description/

func minOperations(nums []int) (ans int) {
	count := map[int]int{}
	for _, num := range nums {
		count[num]++
	}
	for _, c := range count {
		if c < 2 {
			return -1
		}
		ans += (c + 2) / 3
	}
	return
}
```

### Rust

> 源码：[2870 Minimum Number of Operations to Make Array Empty.rs](./2870%20Minimum%20Number%20of%20Operations%20to%20Make%20Array%20Empty.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut counts = HashMap::<_, u32>::new();

        for num in nums {
            counts.entry(num).and_modify(|count| *count += 1).or_insert(1);
        }

        let mut result = 0;

        for &value in counts.values() {
            if value == 1 {
                return -1;
            }

            result += value.div_ceil(3);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2870](https://leetcode.cn/problems/minimum-number-of-operations-to-make-array-empty/description/) · [LeetCode #2870](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/description/)。
