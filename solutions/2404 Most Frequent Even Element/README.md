# [2404. 出现最频繁的偶数元素 (Most Frequent Even Element)](https://leetcode.cn/problems/most-frequent-even-element/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/most-frequent-even-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-frequent-even-element/description/) | 源码：[JavaScript](./2404%20Most%20Frequent%20Even%20Element.js) · [Go](./2404%20Most%20Frequent%20Even%20Element.go) · [Rust](./2404%20Most%20Frequent%20Even%20Element.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，返回出现最频繁的偶数元素。</p>

<p>如果存在多个满足条件的元素，只需要返回 <strong>最小</strong> 的一个。如果不存在这样的元素，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [0,1,2,2,4,4,1]
<strong>输出：</strong>2
<strong>解释：</strong>
数组中的偶数元素为 0、2 和 4 ，在这些元素中，2 和 4 出现次数最多。
返回最小的那个，即返回 2 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [4,4,4,9,2,4]
<strong>输出：</strong>4
<strong>解释：</strong>4 是出现最频繁的偶数元素。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [29,47,21,41,13,37,25,7]
<strong>输出：</strong>-1
<strong>解释：</strong>不存在偶数元素。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n \le 2000$，扫描一遍即可统计偶数频次。需要同时满足「次数最多」与「值最小」，不必排序：用哈希表计数后遍历键值对，次数更大或次数相同但数值更小时更新答案。

我们用哈希表 $\textit{cnt}$ 统计所有偶数元素出现的次数，然后找出出现次数最多且值最小的偶数元素。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> With $n\le 2000$, one pass can count even frequencies. We need the most frequent even, breaking ties by the smallest value. A hash map of counts plus a linear scan of the pairs is enough; sorting is unnecessary.

We use a hash table $\textit{cnt}$ to count the occurrence of all even elements, and then find the even element with the highest occurrence and the smallest value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历 nums，用哈希表 cnt 统计偶数元素频次"]
    A --> B["初始化 ans = -1、mx = 0，遍历 cnt 键值对 (x, v)"]
    B --> C{"v 大于 mx，或 v == mx 且 x 小于 ans?"}
    C -->|"是"| D["更新最优解 ans = x 与最大频次 mx = v"]
    C -->|"否"| E["保持当前最优解"]
    D --> F{"cnt 是否遍历完毕?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2404 Most Frequent Even Element.js](./2404%20Most%20Frequent%20Even%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-frequent-even-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function mostFrequentEven(nums) {
    const cnt = new Map();
    for (const x of nums){
        if (x % 2 === 0) {
            cnt.set(x, (cnt.get(x) ?? 0) + 1);
        }
    }
    let ans = -1;
    let mx = 0;
    for (const [x, v] of cnt){
        if (mx < v || mx === v && ans > x) {
            ans = x;
            mx = v;
        }
    }
    return ans;
}
```

### Go

> 源码：[2404 Most Frequent Even Element.go](./2404%20Most%20Frequent%20Even%20Element.go)

```go
// @desc see:https://leetcode.com/problems/most-frequent-even-element/description/

func mostFrequentEven(nums []int) int {
	cnt := map[int]int{}
	for _, x := range nums {
		if x%2 == 0 {
			cnt[x]++
		}
	}
	ans, mx := -1, 0
	for x, v := range cnt {
		if mx < v || (mx == v && x < ans) {
			ans, mx = x, v
		}
	}
	return ans
}
```

### Rust

> 源码：[2404 Most Frequent Even Element.rs](./2404%20Most%20Frequent%20Even%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/most-frequent-even-element/description/

use std::collections::HashMap;
impl Solution {
    pub fn most_frequent_even(nums: Vec<i32>) -> i32 {
        let mut cnt = HashMap::new();
        for &x in nums.iter() {
            if x % 2 == 0 {
                *cnt.entry(x).or_insert(0) += 1;
            }
        }
        let mut ans = -1;
        let mut mx = 0;
        for (&x, &v) in cnt.iter() {
            if mx < v || (mx == v && ans > x) {
                ans = x;
                mx = v;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2404](https://leetcode.cn/problems/most-frequent-even-element/description/) · [LeetCode #2404](https://leetcode.com/problems/most-frequent-even-element/description/)。
