# [2860. 让所有学生保持开心的分组方法数 (Happy Students)](https://leetcode.cn/problems/happy-students/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/happy-students/description/) · [LeetCode 英文题面](https://leetcode.com/problems/happy-students/description/) | 源码：[JavaScript](./2860%20Happy%20Students.js) · [Go](./2860%20Happy%20Students.go) · [Rust](./2860%20Happy%20Students.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的整数数组 <code>nums</code> ，其中 <code>n</code> 是班级中学生的总数。班主任希望能够在让所有学生保持开心的情况下选出一组学生：</p>

<p>如果能够满足下述两个条件之一，则认为第 <code>i</code> 位学生将会保持开心：</p>

<ul>
	<li>这位学生被选中，并且被选中的学生人数 <strong>严格大于</strong> <code>nums[i]</code> 。</li>
	<li>这位学生没有被选中，并且被选中的学生人数 <strong>严格小于</strong> <code>nums[i]</code> 。</li>
</ul>

<p>返回能够满足让所有学生保持开心的分组方法的数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1]
<strong>输出：</strong>2
<strong>解释：</strong>
有两种可行的方法：
班主任没有选中学生。
班主任选中所有学生形成一组。 
如果班主任仅选中一个学生来完成分组，那么两个学生都无法保持开心。因此，仅存在两种可行的方法。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [6,0,3,3,6,7,2,7]
<strong>输出：</strong>3
<strong>解释：</strong>
存在三种可行的方法：
班主任选中下标为 1 的学生形成一组。
班主任选中下标为 1、2、3、6 的学生形成一组。
班主任选中所有学生形成一组。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 枚举

> **思考**
>
> 选出 $k$ 人当且仅当被选者都满足 $\textit{nums}[i]<k$ 且落选者都满足 $\textit{nums}[i]>k$；若有人恰好等于 $k$ 则无方案。排序后被选者必是前 $k$ 个，枚举 $k\in[0,n]$ 并检查分界两侧即可。

假设选出了 $k$ 个学生，那么以下情况成立：

- 如果 $\textit{nums}[i] = k$，那么不存在分组方法；
- 如果 $\textit{nums}[i] \gt k$，那么学生 $i$ 不被选中；
- 如果 $\textit{nums}[i] \lt k$，那么学生 $i$ 被选中。

因此，被选中的学生一定是排序后的 $\textit{nums}$ 数组中的前 $k$ 个元素。

我们在 $[0,..n]$ 范围内枚举 $k$，对于当前选出的学生人数 $i$，我们可以得到组内最大的学生编号 $i-1$，数字为 $\textit{nums}[i-1]$。如果 $i \gt 0$ 并且 $\textit{nums}[i-1] \ge i$，那么不存在分组方法；如果 $i \lt n$ 并且 $\textit{nums}[i] \le i$，那么不存在分组方法。否则，存在分组方法，答案加一。

枚举结束后，返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Sorting + Enumeration

> **Thinking**
>
> A group of size $k$ exists only if every selected student has $\textit{nums}[i]<k$ and every unselected one has $\textit{nums}[i]>k$; a value equal to $k$ forbids that $k$. After sorting, the selected students are a prefix, so we test each $k\in[0,n]$ at the cut.

Assume that $k$ students are selected, then the following conditions hold:

- If $\textit{nums}[i] = k$, then there is no grouping method;
- If $\textit{nums}[i] > k$, then student $i$ is not selected;
- If $\textit{nums}[i] < k$, then student $i$ is selected.

Therefore, the selected students must be the first $k$ elements in the sorted $\textit{nums}$ array.

We enumerate $k$ in the range $[0,..n]$. For the current number of selected students $i$, we can get the maximum student number in the group $i-1$, which is $\textit{nums}[i-1]$. If $i > 0$ and $\textit{nums}[i-1] \ge i$, then there is no grouping method; if $i < n$ and $\textit{nums}[i] \le i$, then there is no grouping method. Otherwise, there is a grouping method, and the answer is increased by one.

After the enumeration ends, return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["对 nums 升序排序，ans = 0"]
    A --> B["枚举选中人数 i = 0..n"]
    B --> C{"前段 nums[i-1] 小于 i 且后段 nums[i] 大于 i?"}
    C -->|"是"| D["方案数 ans 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2860 Happy Students.js](./2860%20Happy%20Students.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/happy-students/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countWays(nums) {
    nums.sort((a, b)=>a - b);
    let ans = 0;
    const n = nums.length;
    for(let i = 0; i <= n; ++i){
        if (i && nums[i - 1] >= i || i < n && nums[i] <= i) {
            continue;
        }
        ++ans;
    }
    return ans;
}
```

### Go

> 源码：[2860 Happy Students.go](./2860%20Happy%20Students.go)

```go
// @desc see:https://leetcode.com/problems/happy-students/description/

func countWays(nums []int) (ans int) {
	sort.Ints(nums)
	n := len(nums)
	for i := 0; i <= n; i++ {
		if (i > 0 && nums[i-1] >= i) || (i < n && nums[i] <= i) {
			continue
		}
		ans++
	}
	return
}
```

### Rust

> 源码：[2860 Happy Students.rs](./2860%20Happy%20Students.rs)

```rust
// @desc see:https://leetcode.com/problems/happy-students/description/

impl Solution {
    pub fn count_ways(nums: Vec<i32>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2860](https://leetcode.cn/problems/happy-students/description/) · [LeetCode #2860](https://leetcode.com/problems/happy-students/description/)。
