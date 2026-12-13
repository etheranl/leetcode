# [2395. 和相等的子数组 (Find Subarrays With Equal Sum)](https://leetcode.cn/problems/find-subarrays-with-equal-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-subarrays-with-equal-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-subarrays-with-equal-sum/description/) | 源码：[JavaScript](./2395%20Find%20Subarrays%20With%20Equal%20Sum.js) · [Go](./2395%20Find%20Subarrays%20With%20Equal%20Sum.go) · [Rust](./2395%20Find%20Subarrays%20With%20Equal%20Sum.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，判断是否存在&nbsp;<strong>两个</strong>&nbsp;长度为&nbsp;<code>2</code>&nbsp;的子数组且它们的&nbsp;<strong>和</strong>&nbsp;相等。注意，这两个子数组起始位置的下标必须&nbsp;<strong>不相同</strong>&nbsp;。</p>

<p>如果这样的子数组存在，请返回&nbsp;<code>true</code>，否则返回&nbsp;<code>false</code><em>&nbsp;</em>。</p>

<p><strong>子数组</strong> 是一个数组中一段连续非空的元素组成的序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [4,2,4]
<b>输出：</b>true
<b>解释：</b>元素为 [4,2] 和 [2,4] 的子数组有相同的和 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,4,5]
<b>输出：</b>false
<b>解释：</b>没有长度为 2 的两个子数组和相等。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [0,0,0]
<b>输出：</b>true
<b>解释：</b>子数组 [nums[0],nums[1]] 和 [nums[1],nums[2]] 的和相等，都为 0 。
注意即使子数组的元素相同，这两个子数组也视为不相同的子数组，因为它们在原数组中的起始位置不同。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 是否存在两个长度恰为 $2$ 的不同子数组和相等。 $n \le 1000$，记录相邻对的和即可。
>
> 扫过 $\textit{pairwise}$ 和，若和已在集合中则找到；否则插入。无需更长子数组。

我们可以遍历数组 $\textit{nums}$，用哈希表 $\textit{vis}$ 记录数组中每两个相邻元素的和，如果当前两个元素的和已经在哈希表中出现过，则返回 `true`，否则将当前两个元素的和加入哈希表中。

遍历结束后，说明没有找到满足条件的两个子数组，返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Ask whether two distinct length-$2$ subarrays share a sum. $n \le 1000$, so store adjacent pair sums.
>
> Scan pairwise sums: a repeat is a hit; otherwise insert. Longer subarrays are irrelevant.

We can traverse the array $\textit{nums}$, and use a hash table $\textit{vis}$ to record the sum of every two adjacent elements in the array. If the sum of the current two elements has already appeared in the hash table, then return `true`. Otherwise, add the sum of the current two elements to the hash table.

If we finish traversing and haven't found two subarrays that meet the condition, return `false`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化空集合 vis，从下标 1 开始扫描"]
    A --> B["计算相邻元素和 x = nums[i - 1] + nums[i]"]
    B --> C{"和 x 已存在于集合 vis 中?"}
    C -->|"是"| D(["存在相等和子数组，返回 true"])
    C -->|"否"| E["将 x 加入 vis 并继续向后扫描"]
    E --> F{"数组是否扫描完毕?"}
    F -->|"否"| A
    F -->|"是"| Z(["未找到重复相邻和，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2395 Find Subarrays With Equal Sum.js](./2395%20Find%20Subarrays%20With%20Equal%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-subarrays-with-equal-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function findSubarrays(nums) {
    const vis = new Set();
    for(let i = 1; i < nums.length; ++i){
        const x = nums[i - 1] + nums[i];
        if (vis.has(x)) {
            return true;
        }
        vis.add(x);
    }
    return false;
}
```

### Go

> 源码：[2395 Find Subarrays With Equal Sum.go](./2395%20Find%20Subarrays%20With%20Equal%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/find-subarrays-with-equal-sum/description/

func findSubarrays(nums []int) bool {
	vis := map[int]bool{}
	for i, b := range nums[1:] {
		x := nums[i] + b
		if vis[x] {
			return true
		}
		vis[x] = true
	}
	return false
}
```

### Rust

> 源码：[2395 Find Subarrays With Equal Sum.rs](./2395%20Find%20Subarrays%20With%20Equal%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/find-subarrays-with-equal-sum/description/

use std::collections::HashSet;
impl Solution {
    pub fn find_subarrays(nums: Vec<i32>) -> bool {
        let n = nums.len();
        let mut set = HashSet::new();
        for i in 1..n {
            if !set.insert(nums[i - 1] + nums[i]) {
                return true;
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2395](https://leetcode.cn/problems/find-subarrays-with-equal-sum/description/) · [LeetCode #2395](https://leetcode.com/problems/find-subarrays-with-equal-sum/description/)。
