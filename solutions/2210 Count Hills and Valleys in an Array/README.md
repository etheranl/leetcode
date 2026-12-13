# [2210. 统计数组中峰和谷的数量 (Count Hills and Valleys in an Array)](https://leetcode.cn/problems/count-hills-and-valleys-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/count-hills-and-valleys-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-hills-and-valleys-in-an-array/description/) | 源码：[JavaScript](./2210%20Count%20Hills%20and%20Valleys%20in%20an%20Array.js) · [Go](./2210%20Count%20Hills%20and%20Valleys%20in%20an%20Array.go) · [Rust](./2210%20Count%20Hills%20and%20Valleys%20in%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。如果两侧距 <code>i</code> 最近的不相等邻居的值均小于 <code>nums[i]</code> ，则下标 <code>i</code> 是 <code>nums</code> 中，某个峰的一部分。类似地，如果两侧距 <code>i</code> 最近的不相等邻居的值均大于 <code>nums[i]</code> ，则下标 <code>i</code> 是 <code>nums</code> 中某个谷的一部分。对于相邻下标&nbsp;<code>i</code> 和 <code>j</code> ，如果&nbsp;<code>nums[i] == nums[j]</code> ， 则认为这两下标属于 <strong>同一个</strong> 峰或谷。</p>

<p>注意，要使某个下标所做峰或谷的一部分，那么它左右两侧必须 <strong>都</strong> 存在不相等邻居。</p>

<p>返回 <code>nums</code> 中峰和谷的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,1,1,6,5]
<strong>输出：</strong>3
<strong>解释：</strong>
在下标 0 ：由于 2 的左侧不存在不相等邻居，所以下标 0 既不是峰也不是谷。
在下标 1 ：4 的最近不相等邻居是 2 和 1 。由于 4 &gt; 2 且 4 &gt; 1 ，下标 1 是一个峰。
在下标 2 ：1 的最近不相等邻居是 4 和 6 。由于 1 &lt; 4 且 1 &lt; 6 ，下标 2 是一个谷。
在下标 3 ：1 的最近不相等邻居是 4 和 6 。由于 1 &lt; 4 且 1 &lt; 6 ，下标 3 符合谷的定义，但需要注意它和下标 2 是同一个谷的一部分。
在下标 4 ：6 的最近不相等邻居是 1 和 5 。由于 6 &gt; 1 且 6 &gt; 5 ，下标 4 是一个峰。
在下标 5 ：由于 5 的右侧不存在不相等邻居，所以下标 5 既不是峰也不是谷。
共有 3 个峰和谷，所以返回 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [6,6,5,5,4,1]
<strong>输出：</strong>0
<strong>解释：</strong>
在下标 0 ：由于 6 的左侧不存在不相等邻居，所以下标 0 既不是峰也不是谷。
在下标 1 ：由于 6 的左侧不存在不相等邻居，所以下标 1 既不是峰也不是谷。
在下标 2 ：5 的最近不相等邻居是 6 和 4 。由于 5 &lt; 6 且 5 &gt; 4 ，下标 2 既不是峰也不是谷。
在下标 3 ：5 的最近不相等邻居是 6 和 4 。由于 5 &lt; 6 且 5 &gt; 4 ，下标 3 既不是峰也不是谷。
在下标 4 ：4 的最近不相等邻居是 5 和 1 。由于 4 &lt; 5 且 4 &gt; 1 ，下标 4 既不是峰也不是谷。
在下标 5 ：由于 1 的右侧不存在不相等邻居，所以下标 5 既不是峰也不是谷。
共有 0 个峰和谷，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 峰谷定义依赖「最近的不相等邻居」，连续相等段应视为同一高度。 $n \le 100$，即使对每个 $i$ 向两侧找最近不同值也能通过，但会重复扫描平台。
>
> 从左到右走时，上一个已经结算过的不同高度位置可以用指针 $j$ 记住。若 $\textit{nums}[i] = \textit{nums}[i+1]$，说明仍在平台内部，跳过；否则用 $\textit{nums}[j]$ 与 $\textit{nums}[i+1]$ 判断 $i$ 是否严格高于或低于两侧，再把 $j$ 更新为 $i$。一遍线性扫描即可数出峰谷。

我们初始化一个指针 $j$ 指向下标 $0$ 的位置，然后在 $[1, n-1]$ 的范围内遍历数组。对于每一个位置 $i$：

- 如果 $\textit{nums}[i] = \textit{nums}[i+1]$，则跳过。
- 否则，如果 $\textit{nums}[i]$ 大于 $\textit{nums}[j]$ 且 $\textit{nums}[i]$ 大于 $\textit{nums}[i+1]$，则 $i$ 是一个峰；如果 $\textit{nums}[i]$ 小于 $\textit{nums}[j]$ 且 $\textit{nums}[i]$ 小于 $\textit{nums}[i+1]$，则 $i$ 是一个谷。
- 然后，我们将 $j$ 更新为 $i$，继续遍历。

遍历结束后，我们就可以得到峰和谷的数量。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> Hills and valleys are defined against the closest unequal neighbors, so a run of equal values is one plateau. $n \le 100$ would allow a two-sided scan at each $i$, but that rereads the same plateau.
>
> A pointer $j$ remembers the last settled distinct height. If $\textit{nums}[i] = \textit{nums}[i+1]$ we are still inside a plateau and skip; otherwise compare $\textit{nums}[i]$ with $\textit{nums}[j]$ and $\textit{nums}[i+1]$, then set $j = i$. One linear pass counts the hills and valleys.

We initialize a pointer $j$ to point to the position with index $0$, and then traverse the array in the range $[1, n-1]$. For each position $i$:

- If $\textit{nums}[i] = \textit{nums}[i+1]$, then skip.
- Otherwise, if $\textit{nums}[i]$ is greater than $\textit{nums}[j]$ and $\textit{nums}[i]$ is greater than $\textit{nums}[i+1]$, then $i$ is a peak; if $\textit{nums}[i]$ is less than $\textit{nums}[j]$ and $\textit{nums}[i]$ is less than $\textit{nums}[i+1]$, then $i$ is a valley.
- Then, we update $j$ to $i$ and continue to traverse.

After the traversal, we can get the number of peaks and valleys.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans = 0，左邻指针 j = 0，枚举 i = 1 至 n - 2"]
    A --> B{"nums[i] = nums[i+1]?"}
    B -->|"是"| A
    B -->|"否"| C{"nums[i] 同时大于或同时小于 nums[j] 与 nums[i+1]?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| E["更新左邻指针 j = i"]
    D --> E
    E --> A
    A -->|"遍历结束"| Z(["返回峰谷总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2210 Count Hills and Valleys in an Array.js](./2210%20Count%20Hills%20and%20Valleys%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-hills-and-valleys-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countHillValley(nums) {
    let ans = 0;
    for(let i = 1, j = 0; i < nums.length - 1; ++i){
        if (nums[i] === nums[i + 1]) {
            continue;
        }
        if (nums[i] > nums[j] && nums[i] > nums[i + 1]) {
            ans++;
        }
        if (nums[i] < nums[j] && nums[i] < nums[i + 1]) {
            ans++;
        }
        j = i;
    }
    return ans;
}
```

### Go

> 源码：[2210 Count Hills and Valleys in an Array.go](./2210%20Count%20Hills%20and%20Valleys%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/count-hills-and-valleys-in-an-array/description/

func countHillValley(nums []int) int {
	ans := 0
	for i, j := 1, 0; i < len(nums)-1; i++ {
		if nums[i] == nums[i+1] {
			continue
		}
		if nums[i] > nums[j] && nums[i] > nums[i+1] {
			ans++
		}
		if nums[i] < nums[j] && nums[i] < nums[i+1] {
			ans++
		}
		j = i
	}
	return ans
}
```

### Rust

> 源码：[2210 Count Hills and Valleys in an Array.rs](./2210%20Count%20Hills%20and%20Valleys%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/count-hills-and-valleys-in-an-array/description/

impl Solution {
    pub fn count_hill_valley(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut j = 0;

        for i in 1..nums.len() - 1 {
            if nums[i] == nums[i + 1] {
                continue;
            }
            if nums[i] > nums[j] && nums[i] > nums[i + 1] {
                ans += 1;
            }
            if nums[i] < nums[j] && nums[i] < nums[i + 1] {
                ans += 1;
            }
            j = i;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2210](https://leetcode.cn/problems/count-hills-and-valleys-in-an-array/description/) · [LeetCode #2210](https://leetcode.com/problems/count-hills-and-valleys-in-an-array/description/)。
