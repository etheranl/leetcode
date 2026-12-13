# [1. 两数之和 (Two Sum)](https://leetcode.cn/problems/two-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/two-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-sum/description/) | 源码：[JavaScript](./1%20Two%20Sum.js) · [Go](./1%20Two%20Sum.go) · [Rust](./1%20Two%20Sum.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code>&nbsp;和一个整数目标值 <code>target</code>，请你在该数组中找出 <strong>和为目标值 </strong><em><code>target</code></em>&nbsp; 的那&nbsp;<strong>两个</strong>&nbsp;整数，并返回它们的数组下标。</p>

<p>你可以假设每种输入只会对应一个答案，并且你不能使用两次相同的元素。</p>

<p>你可以按任意顺序返回答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,7,11,15], target = 9
<strong>输出：</strong>[0,1]
<strong>解释：</strong>因为 nums[0] + nums[1] == 9 ，返回 [0, 1] 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,4], target = 6
<strong>输出：</strong>[1,2]
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,3], target = 6
<strong>输出：</strong>[0,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= target &lt;= 10<sup>9</sup></code></li>
	<li><strong>只会存在一个有效答案</strong></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以想出一个时间复杂度小于 <code>O(n<sup>2</sup>)</code> 的算法吗？</p>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 若枚举所有数对，时间复杂度为 $O(n^2)$。在 $n \le 10^4$ 的数据范围下可以接受，但题目进阶要求更优的算法。
>
> 对当前元素 $x$，我们需要判断此前是否出现过 $\textit{target} - x$。这是一个查找问题，使用哈希表可以将查找从线性扫描降至期望常数时间。遍历数组的同时，将「值 $\to$ 下标」写入哈希表：遇到 $x$ 时先查询 $\textit{target} - x$ 是否已经出现，若已出现则返回两个下标，否则再将 $x$ 插入。
>
> 插入的时机需要注意：必须先查询、再插入。若先插入再查询，当 $\textit{nums} = [3,3]$ 且 $\textit{target} = 6$ 时，会把同一个下标使用两次。先查后插，配到的一定是更早出现的下标。

我们可以使用一个哈希表 $d$ 来存储每个元素及其对应的索引。

遍历数组 $\textit{nums}$，对于当前元素 $\textit{nums}[i]$，我们首先判断 $\textit{target} - \textit{nums}[i]$ 是否在哈希表 $d$ 中，如果在 $d$ 中，说明 $\textit{target}$ 值已经找到，返回 $\textit{target} - \textit{nums}[i]$ 的索引和 $i$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The first idea is a nested loop: pick $x$, then scan for $\textit{target}-x$. Correct, but $O(n^2)$. $n \le 10^4$ might pass, yet the follow-up asks for faster.
>
> The bottleneck is repeatedly searching for the complement among numbers already seen. A hash table makes that lookup expected $O(1)$. Walk once, storing value $\to$ index: when we see $x$, ask whether $\textit{target}-x$ already appeared; if yes, return the two indices; if not, store $x$.
>
> Look up before inserting. Insert-then-lookup would reuse the same index on $[3,3]$, $\textit{target}=6$. Lookup-first guarantees the match is an earlier index.

We can use a hash table $d$ to store each element and its corresponding index.

Traverse the array $\textit{nums}$, for the current element $\textit{nums}[i]$, we first check if $\textit{target} - \textit{nums}[i]$ is in the hash table $d$. If it is in $d$, it means the $\textit{target}$ value has been found, and we return the indices of $\textit{target} - \textit{nums}[i]$ and $i$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A["初始化哈希表 map"]
    A --> B["遍历元素 x = nums[i]"]
    B --> C{"map 中存在 target - x?"}
    C -->|"是"| D(["返回 [map[target - x], i]"])
    C -->|"否"| E["存入 map[x] = i"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1 Two Sum.js](./1%20Two%20Sum.js)

```javascript
/**
 * @author etheranl(haoran)
 * Given an array of integers, return indices of the two numbers such that they add up to a specific target.
 * You may assume that each input would have exactly one solution, and you may not use the same element twice.
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  let map = {};
  let result = []
  nums.some((num, i) => {
    if (map[num] !== undefined) {
      result = [map[num], i]
      return true
    } 
    map[target - num] = i;
    return false
  })
  return result;
};
console.log(twoSum([1, 3, 4], 7));
```

### Go

> 源码：[1 Two Sum.go](./1%20Two%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/two-sum/description/

func twoSum(nums []int, target int) []int {
	d := map[int]int{}
	for i := 0; ; i++ {
		x := nums[i]
		y := target - x
		if j, ok := d[y]; ok {
			return []int{j, i}
		}
		d[x] = i
	}
}
```

### Rust

> 源码：[1 Two Sum.rs](./1%20Two%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/two-sum/description/

use std::collections::HashMap;

impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        let mut d = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            let y = target - x;
            if let Some(&j) = d.get(&y) {
                return vec![j as i32, i as i32];
            }
            d.insert(x, i);
        }
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1](https://leetcode.cn/problems/two-sum/description/) · [LeetCode #1](https://leetcode.com/problems/two-sum/description/)。
