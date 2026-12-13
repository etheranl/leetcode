# [2784. 检查数组是否是好的 (Check if Array is Good)](https://leetcode.cn/problems/check-if-array-is-good/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-array-is-good/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-array-is-good/description/) | 源码：[JavaScript](./2784%20Check%20if%20Array%20is%20Good.js) · [Go](./2784%20Check%20if%20Array%20is%20Good.go) · [Rust](./2784%20Check%20if%20Array%20is%20Good.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，如果它是数组&nbsp;<code>base[n]</code>&nbsp;的一个排列，我们称它是个&nbsp;<strong>好</strong>&nbsp;数组。</p>

<p><code>base[n] = [1, 2, ..., n - 1, n, n]</code>&nbsp;（换句话说，它是一个长度为 <code>n + 1</code>&nbsp;且包含&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;恰好各一次，包含 <code>n</code>&nbsp; 两次的一个数组）。比方说，<code>base[1] = [1, 1]</code>&nbsp;，<code>base[3] = [1, 2, 3, 3]</code>&nbsp;。</p>

<p>如果数组是一个好数组，请你返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p><strong>注意：</strong>数组的排列是这些数字按任意顺序排布后重新得到的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2, 1, 3]
<b>输出：</b>false
<b>解释：</b>因为数组的最大元素是 3 ，唯一可以构成这个数组的 base[n] 对应的 n = 3 。但是 base[3] 有 4 个元素，但数组 nums 只有 3 个元素，所以无法得到 base[3] = [1, 2, 3, 3] 的排列，所以答案为 false 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1, 3, 3, 2]
<b>输出：</b>true
<b>解释：因为</b>数组的最大元素是 3 ，唯一可以构成这个数组的 base[n] 对应的 n = 3 ，可以看出数组是 base[3] = [1, 2, 3, 3] 的一个排列（交换 nums 中第二个和第四个元素）。所以答案为 true 。</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [1, 1]
<b>输出：</b>true
<b>解释：</b>因为数组的最大元素是 1 ，唯一可以构成这个数组的 base[n] 对应的 n = 1，可以看出数组是 base[1] = [1, 1] 的一个排列。所以答案为 true 。</pre>

<p><strong>示例 4：</strong></p>

<pre><b>输入：</b>nums = [3, 4, 4, 1, 2, 1]
<b>输出：</b>false
<b>解释：</b>因为数组的最大元素是 4 ，唯一可以构成这个数组的 base[n] 对应的 n = 4 。但是 base[n] 有 5 个元素而 nums 有 6 个元素。所以答案为 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= num[i] &lt;= 200</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 好数组应是 $1..n-1$ 各一次再加上两个 $n$，其中 $n=|\textit{nums}|-1$。排序后与构造出的基准数组比较可行，但只需频次。
>
> 计数后检查 $n$ 恰好出现两次，且 $1$ 到 $n-1$ 均至少出现一次（长度已固定，等价于各一次）。

我们可以用一个哈希表或数组 $\textit{cnt}$ 记录数组 $\textit{nums}$ 中每个元素出现的次数。然后我们判断是否满足以下条件：

1. $\textit{cnt}[n] = 2$，即数组中最大的元素出现了两次；
2. 对于 $1 \leq i \leq n-1$，均满足 $\textit{cnt}[i] = 1$，即数组中除了最大的元素外，其他元素都只出现了一次。

如果满足以上两个条件，那么数组 $\textit{nums}$ 是一个好数组，否则不是。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A good array is $1..n-1$ once each plus two copies of $n$, where $n=|\textit{nums}|-1$. Sorting and comparing with a constructed base array works, but frequencies suffice.
>
> After counting, $n$ must occur twice and every index in $1..n-1$ must occur at least once (the length then forces exactly once).

We can use a hash table or array $\textit{cnt}$ to record the number of occurrences of each element in the array $\textit{nums}$. Then we determine whether the following conditions are met:

1. $\textit{cnt}[n] = 2$, i.e., the largest element in the array appears twice;
2. For $1 \leq i \leq n-1$, it holds that $\textit{cnt}[i] = 1$, i.e., except for the largest element, all other elements appear only once.

If the above two conditions are met, then the array $\textit{nums}$ is a good array, otherwise it is not.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["设期望最大值 n = nums.length - 1，统计各数频次 cnt"]
    A --> B{"cnt[n] == 2?"}
    B -->|"否"| Z1(["返回 false"])
    B -->|"是"| C["遍历 i = 1..n-1 检查 cnt[i]"]
    C --> D{"cnt[i] == 1?"}
    D -->|"否"| Z1
    D -->|"是"| E{"是否检查完 1..n-1?"}
    E -->|"否"| C
    E -->|"是"| Z2(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2784 Check if Array is Good.js](./2784%20Check%20if%20Array%20is%20Good.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-array-is-good/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isGood(nums) {
    const n = nums.length - 1;
    const cnt = Array(201).fill(0);
    for (const x of nums){
        ++cnt[x];
    }
    if (cnt[n] !== 2) {
        return false;
    }
    for(let i = 1; i < n; ++i){
        if (cnt[i] !== 1) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[2784 Check if Array is Good.go](./2784%20Check%20if%20Array%20is%20Good.go)

```go
// @desc see:https://leetcode.com/problems/check-if-array-is-good/description/

func isGood(nums []int) bool {
	n := len(nums) - 1
	cnt := [201]int{}
	for _, x := range nums {
		cnt[x]++
	}
	if cnt[n] != 2 {
		return false
	}
	for i := 1; i < n; i++ {
		if cnt[i] != 1 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[2784 Check if Array is Good.rs](./2784%20Check%20if%20Array%20is%20Good.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-array-is-good/description/

use std::mem;

impl Solution {
    pub fn is_good(nums: Vec<i32>) -> bool {
        let mut nums = nums;
        let mut max_offset = -1;
        let n = nums.len();

        for num in &mut nums {
            if *num == n as i32 - 1 {
                if max_offset == 1 {
                    return false;
                }

                *num += max_offset;
                max_offset += 1;
            } else {
                *num -= 1;
            }
        }

        if max_offset != 1 {
            return false;
        }

        for i in 0..nums.len() {
            let mut value = nums[i];

            if value != i as i32 {
                let start = i;

                loop {
                    let Some(next) = nums.get_mut(value.cast_unsigned() as usize) else {
                        return false;
                    };

                    if *next == value {
                        return false;
                    }

                    value = mem::replace(next, value);

                    if value == start as i32 {
                        break;
                    }
                }
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2784](https://leetcode.cn/problems/check-if-array-is-good/description/) · [LeetCode #2784](https://leetcode.com/problems/check-if-array-is-good/description/)。
