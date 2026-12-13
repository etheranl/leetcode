# [3010. 将数组分成最小总代价的子数组 I (Divide an Array Into Subarrays With Minimum Cost I)](https://leetcode.cn/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/) | 源码：[JavaScript](./3010%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20I.js) · [Go](./3010%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20I.go) · [Rust](./3010%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20I.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>一个数组的 <strong>代价</strong>&nbsp;是它的 <strong>第一个</strong>&nbsp;元素。比方说，<code>[1,2,3]</code>&nbsp;的代价是&nbsp;<code>1</code>&nbsp;，<code>[3,4,1]</code>&nbsp;的代价是&nbsp;<code>3</code>&nbsp;。</p>

<p>你需要将&nbsp;<code>nums</code>&nbsp;分成&nbsp;<code>3</code>&nbsp;个&nbsp;<strong>连续且没有交集</strong>&nbsp;的子数组。</p>

<p>请你返回这些<span data-keyword="subarray">子数组</span>的 <strong>最小</strong>&nbsp;代价&nbsp;<b>总和</b>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,12]
<b>输出：</b>6
<b>解释：</b>最佳分割成 3 个子数组的方案是：[1] ，[2] 和 [3,12] ，总代价为 1 + 2 + 3 = 6 。
其他得到 3 个子数组的方案是：
- [1] ，[2,3] 和 [12] ，总代价是 1 + 2 + 12 = 15 。
- [1,2] ，[3] 和 [12] ，总代价是 1 + 3 + 12 = 16 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [5,4,3]
<b>输出：</b>12
<b>解释：</b>最佳分割成 3 个子数组的方案是：[5] ，[4] 和 [3] ，总代价为 5 + 4 + 3 = 12 。
12 是所有分割方案里的最小总代价。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [10,3,1,1]
<b>输出：</b>12
<b>解释：</b>最佳分割成 3 个子数组的方案是：[10,3] ，[1] 和 [1] ，总代价为 10 + 1 + 1 = 12 。
12 是所有分割方案里的最小总代价。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历找最小值和次小值

> **思考**
>
> $n \le 50$，分成三段，代价为各段首元素之和。第一段的首元素固定为 $\textit{nums}[0]$。
>
> 其余两个首元素来自下标 $[1,n)$，且互不相同。要使和最小，应取该区间的最小与次小值。
>
> 一遍扫描维护最小、次小即可，无需真正切分数组。

我们记数组 $\textit{nums}$ 的第一个元素为 $a$，其余元素中最小的元素为 $b$，次小的元素为 $c$，那么答案就是 $a+b+c$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traverse to Find the Smallest and Second Smallest Values

> **Thinking**
>
> $n \le 50$ and we split into three subarrays whose cost is the sum of their first elements. The first of those is always $\textit{nums}[0]$.
>
> The other two starts are distinct elements from indices $[1,n)$. The minimum sum uses the smallest and second-smallest values there.
>
> A single scan that tracks those two values is enough; we never materialize the cuts.

We set the first element of the array $\textit{nums}$ as $a$, the smallest element among the remaining elements as $b$, and the second smallest element as $c$. The answer is $a+b+c$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["固定首段开头 a = nums[0]，初始化 b=100、c=100"]
    A --> B["遍历 nums[1..n-1] 中每个元素 x"]
    B --> C{"x 小于 b?"}
    C -->|"是"| D["更新 c=b、b=x"]
    C -->|"否"| E{"x 小于 c?"}
    E -->|"是"| F["更新 c=x"]
    E -->|"否"| G{"遍历完剩余元素?"}
    D --> G
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回最小总代价 a+b+c"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3010 Divide an Array Into Subarrays With Minimum Cost I.js](./3010%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumCost(nums) {
    let [a, b, c] = [
        nums[0],
        100,
        100
    ];
    for (const x of nums.slice(1)){
        if (x < b) {
            [b, c] = [
                x,
                b
            ];
        } else if (x < c) {
            c = x;
        }
    }
    return a + b + c;
}
```

### Go

> 源码：[3010 Divide an Array Into Subarrays With Minimum Cost I.go](./3010%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20I.go)

```go
// @desc see:https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/

func minimumCost(nums []int) int {
	a, b, c := nums[0], 100, 100
	for _, x := range nums[1:] {
		if x < b {
			b, c = x, b
		} else if x < c {
			c = x
		}
	}
	return a + b + c
}
```

### Rust

> 源码：[3010 Divide an Array Into Subarrays With Minimum Cost I.rs](./3010%20Divide%20an%20Array%20Into%20Subarrays%20With%20Minimum%20Cost%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/

impl Solution {
    pub fn minimum_cost(nums: Vec<i32>) -> i32 {
        let a: i32 = nums[0];
        let mut b: i32 = i32::MAX;
        let mut c: i32 = i32::MAX;

        for &x in nums.iter().skip(1) {
            if x < b {
                c = b;
                b = x;
            } else if x < c {
                c = x;
            }
        }

        a + b + c
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3010](https://leetcode.cn/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/) · [LeetCode #3010](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/)。
