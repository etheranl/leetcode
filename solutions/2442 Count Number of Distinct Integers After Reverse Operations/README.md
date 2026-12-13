# [2442. 反转之后不同整数的数目 (Count Number of Distinct Integers After Reverse Operations)](https://leetcode.cn/problems/count-number-of-distinct-integers-after-reverse-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-distinct-integers-after-reverse-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/description/) | 源码：[JavaScript](./2442%20Count%20Number%20of%20Distinct%20Integers%20After%20Reverse%20Operations.js) · [Go](./2442%20Count%20Number%20of%20Distinct%20Integers%20After%20Reverse%20Operations.go) · [Rust](./2442%20Count%20Number%20of%20Distinct%20Integers%20After%20Reverse%20Operations.rs)

## 题目描述

<p>给你一个由 <strong>正</strong> 整数组成的数组 <code>nums</code> 。</p>

<p>你必须取出数组中的每个整数，<strong>反转其中每个数位</strong>，并将反转后得到的数字添加到数组的末尾。这一操作只针对 <code>nums</code> 中原有的整数执行。</p>

<p>返回结果数组中 <strong>不同</strong> 整数的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,13,10,12,31]
<strong>输出：</strong>6
<strong>解释：</strong>反转每个数字后，结果数组是 [1,13,10,12,31,<em><strong>1,31,1,21,13</strong></em>] 。
反转后得到的数字添加到数组的末尾并按斜体加粗表示。注意对于整数 10 ，反转之后会变成 01 ，即 1 。
数组中不同整数的数目为 6（数字 1、10、12、13、21 和 31）。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2]
<strong>输出：</strong>1
<strong>解释：</strong>反转每个数字后，结果数组是 [2,2,2,<em><strong>2,2,2</strong></em>] 。
数组中不同整数的数目为 1（数字 2）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 每个原数及其数位反转都要计入集合。 $n \le 10^5$、数值 $\le 10^6$，反转可按字符串倒置。先把原数组放入集合，再逐个插入反转结果，大小即为答案。

我们先用哈希表记录数组中的所有整数，然后遍历数组中的每个整数，对其进行反转，将反转后的整数添加到哈希表中，最后返回哈希表的大小即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Every original number and its digit reversal must be counted. With $n\le 10^5$ and values $\le 10^6$, reverse by slicing the decimal string. Insert the array into a set, then add each reversal; the size is the answer.

First, we use a hash table to record all integers in the array. Then, we traverse each integer in the array, reverse it, and add the reversed integer to the hash table. Finally, we return the size of the hash table.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["遍历前 n 个原始整数 nums[i]"]
    A --> B["将 nums[i] 按十进制数位反转得到新数 rev"]
    B --> C["将反转整数 rev 追加存入列表"]
    C --> D{"前 n 个整数是否处理完?"}
    D -->|"否"| A
    D -->|"是"| E["将全部原数与反转数放入 Set 集合去重"]
    E --> Z(["返回 Set.size 即不同整数总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2442 Count Number of Distinct Integers After Reverse Operations.js](./2442%20Count%20Number%20of%20Distinct%20Integers%20After%20Reverse%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countDistinctIntegers(nums) {
    const n = nums.length;
    for(let i = 0; i < n; i++){
        nums.push(Number([
            ...nums[i] + ''
        ].reverse().join('')));
    }
    return new Set(nums).size;
}
```

### Go

> 源码：[2442 Count Number of Distinct Integers After Reverse Operations.go](./2442%20Count%20Number%20of%20Distinct%20Integers%20After%20Reverse%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/description/

func countDistinctIntegers(nums []int) int {
	s := map[int]struct{}{}
	for _, x := range nums {
		s[x] = struct{}{}
	}
	for _, x := range nums {
		y := 0
		for x > 0 {
			y = y*10 + x%10
			x /= 10
		}
		s[y] = struct{}{}
	}
	return len(s)
}
```

### Rust

> 源码：[2442 Count Number of Distinct Integers After Reverse Operations.rs](./2442%20Count%20Number%20of%20Distinct%20Integers%20After%20Reverse%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/description/

use std::collections::HashSet;
impl Solution {
    pub fn count_distinct_integers(nums: Vec<i32>) -> i32 {
        let mut set = HashSet::new();
        for i in 0..nums.len() {
            let mut num = nums[i];
            set.insert(num);
            set.insert({
                let mut item = 0;
                while num > 0 {
                    item = item * 10 + (num % 10);
                    num /= 10;
                }
                item
            });
        }
        set.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2442](https://leetcode.cn/problems/count-number-of-distinct-integers-after-reverse-operations/description/) · [LeetCode #2442](https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/description/)。
