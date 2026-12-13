# [1133. 最大唯一数 (Largest Unique Number) 🔒](https://leetcode.cn/problems/largest-unique-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-unique-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-unique-number/description/) | 源码：[JavaScript](./1133%20Largest%20Unique%20Number.js) · [Go](./1133%20Largest%20Unique%20Number.go) · [Rust](./1133%20Largest%20Unique%20Number.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>A</code>，请找出并返回在该数组中仅出现一次的最大整数。</p>

<p>如果不存在这个只出现一次的整数，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>[5,7,3,9,4,9,8,3,1]
<strong>输出：</strong>8
<strong>解释： </strong>
数组中最大的整数是 9，但它在数组中重复出现了。而第二大的整数是 8，它只出现了一次，所以答案是 8。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>[9,9,8,8]
<strong>输出：</strong>-1
<strong>解释： </strong>
数组中不存在仅出现一次的整数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= A.length &lt;= 2000</code></li>
	<li><code>0 &lt;= A[i] &lt;= 1000</code></li>
</ol>

## 解题思路（中文）

### 方法一：计数 + 倒序遍历

> **思考**
>
> 只出现一次的数中取最大，没有则返回 $-1$。计数后筛选频次为 $1$ 的键并取最大即可。值域 $\le 1000$ 时也可用定长数组从大到小扫，语义相同。

注意到题目的数据范围，我们可以使用一个长度为 $1001$ 的数组来统计每个数字出现的次数，然后倒序遍历数组，找到第一个出现次数为 $1$ 的数字即可。如果没有找到，则返回 $-1$。

时间复杂度 $O(n + M)$，空间复杂度 $O(M)$。其中 $n$ 为数组长度；而 $M$ 为数组中出现的最大数字，本题中 $M \leq 1000$。

## Solution Explanation (English)

### Solution 1: Counting + Reverse Traversal

> **Thinking**
>
> We need the largest number that appears once, or $-1$. Count frequencies, keep keys with count $1$, and take the maximum. A fixed array of size $1001$ scanned downward is the same idea when the range is tiny.

Given the data range in the problem, we can use an array of length $1001$ to count the occurrence of each number. Then, we traverse the array in reverse order to find the first number that appears only once. If no such number is found, we return $-1$.

The time complexity is $O(n + M)$, and the space complexity is $O(M)$, where $n$ is the length of the array, and $M$ is the maximum number that appears in the array. In this problem, $M \leq 1000$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化长 1001 计数数组 cnt"]
    A --> B["遍历 nums 累加各数字出现次数"]
    B --> C["从 x = 1000 倒序遍历至 0"]
    C --> D{"cnt[x] = 1?"}
    D -->|"是"| E(["立即返回当前最大唯一数 x"])
    D -->|"否"| F{"x 已减到 0?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1133 Largest Unique Number.js](./1133%20Largest%20Unique%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-unique-number/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var largestUniqueNumber = function (nums) {
    const cnt = Array(1001).fill(0);
    for (const x of nums) {
        ++cnt[x];
    }
    for (let x = 1000; x >= 0; --x) {
        if (cnt[x] === 1) {
            return x;
        }
    }
    return -1;
};
```

### Go

> 源码：[1133 Largest Unique Number.go](./1133%20Largest%20Unique%20Number.go)

```go
// @desc see:https://leetcode.com/problems/largest-unique-number/description/

func largestUniqueNumber(nums []int) int {
	cnt := [1001]int{}
	for _, x := range nums {
		cnt[x]++
	}
	for x := 1000; x >= 0; x-- {
		if cnt[x] == 1 {
			return x
		}
	}
	return -1
}
```

### Rust

> 源码：[1133 Largest Unique Number.rs](./1133%20Largest%20Unique%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-unique-number/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn largest_unique_number(a: Vec<i32>) -> i32 {
        let mut btm: BTreeMap<i32, i32> = BTreeMap::new();
        for x in a {
            *btm.entry(x).or_default() += 1;
        }
        for (&k, &v) in btm.iter().rev() {
            if v == 1 {
                return k;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1133](https://leetcode.cn/problems/largest-unique-number/description/) · [LeetCode #1133](https://leetcode.com/problems/largest-unique-number/description/)。
