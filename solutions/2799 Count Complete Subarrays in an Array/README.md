# [2799. 统计完全子数组的数目 (Count Complete Subarrays in an Array)](https://leetcode.cn/problems/count-complete-subarrays-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-complete-subarrays-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-complete-subarrays-in-an-array/description/) | 源码：[JavaScript](./2799%20Count%20Complete%20Subarrays%20in%20an%20Array.js) · [Go](./2799%20Count%20Complete%20Subarrays%20in%20an%20Array.go) · [Rust](./2799%20Count%20Complete%20Subarrays%20in%20an%20Array.rs)

## 题目描述

<p>给你一个由 <strong>正</strong> 整数组成的数组 <code>nums</code> 。</p>

<p>如果数组中的某个子数组满足下述条件，则称之为 <strong>完全子数组</strong> ：</p>

<ul>
	<li>子数组中 <strong>不同</strong> 元素的数目等于整个数组不同元素的数目。</li>
</ul>

<p>返回数组中 <strong>完全子数组</strong> 的数目。</p>

<p><strong>子数组</strong> 是数组中的一个连续非空序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,1,2,2]
<strong>输出：</strong>4
<strong>解释：</strong>完全子数组有：[1,3,1,2]、[1,3,1,2,2]、[3,1,2] 和 [3,1,2,2] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [5,5,5,5]
<strong>输出：</strong>10
<strong>解释：</strong>数组仅由整数 5 组成，所以任意子数组都满足完全子数组的条件。子数组的总数为 10 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 完全子数组须包含原数组的全部不同元素。枚举左右端点后对每个窗口建集合，在 $n\le 1000$ 下可以接受。
>
> 先求出全局种类数 $\textit{cnt}$，再枚举左端、向右扩张集合，一旦种类数达到 $\textit{cnt}$ 就计入一个完全子数组。

我们先用哈希表统计数组中不同元素的数目，记为 $\textit{cnt}$。

接下来，我们枚举子数组的左端点下标 $i$，并维护一个集合 $s$，用于存储子数组中的元素。每次向右移动右端点下标 $j$ 时，我们将 $\textit{nums}[j]$ 加入集合 $s$ 中，并判断集合 $s$ 的大小是否等于 $\textit{cnt}$。如果等于 $\textit{cnt}$，则说明当前子数组是完全子数组，我们将答案增加 $1$。

枚举结束后，返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> A complete subarray contains every distinct value of the original array. Building a set for every pair of ends is acceptable at $n\le 1000$.
>
> Compute the global number of distinct values $\textit{cnt}$, then for each left end grow a set rightward and count a complete subarray whenever the set size reaches $\textit{cnt}$.

First, we use a hash table to count the number of distinct elements in the array, denoted as $\textit{cnt}$.

Next, we enumerate the left endpoint index $i$ of the subarray and maintain a set $s$ to store the elements in the subarray. Each time we move the right endpoint index $j$ to the right, we add $\textit{nums}[j]$ to the set $s$ and check whether the size of the set $s$ equals $\textit{cnt}$. If it equals $\textit{cnt}$, it means the current subarray is a complete subarray, and we increment the answer by $1$.

After the enumeration ends, we return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["用 Set 统计原数组全局不同元素种类数 cnt"]
    A --> B["外层枚举左端点 i，清空当前窗口集合 s"]
    B --> C["内层向右扩展 j，将 nums[j] 加入 s"]
    C --> D{"s.size == cnt?"}
    D -->|"是"| E["完全子数组计数 ans += 1"]
    D -->|"否"| F{"j 与 i 是否枚举完毕?"}
    E --> F
    F -->|"否"| C
    F -->|"是"| Z(["返回完全子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2799 Count Complete Subarrays in an Array.js](./2799%20Count%20Complete%20Subarrays%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-complete-subarrays-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countCompleteSubarrays(nums) {
    const s = new Set(nums);
    const cnt = s.size;
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        s.clear();
        for(let j = i; j < n; ++j){
            s.add(nums[j]);
            if (s.size === cnt) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2799 Count Complete Subarrays in an Array.go](./2799%20Count%20Complete%20Subarrays%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/count-complete-subarrays-in-an-array/description/

func countCompleteSubarrays(nums []int) (ans int) {
	s := map[int]bool{}
	for _, x := range nums {
		s[x] = true
	}
	cnt := len(s)
	for i := range nums {
		s = map[int]bool{}
		for _, x := range nums[i:] {
			s[x] = true
			if len(s) == cnt {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[2799 Count Complete Subarrays in an Array.rs](./2799%20Count%20Complete%20Subarrays%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/count-complete-subarrays-in-an-array/description/

use std::collections::HashSet;

impl Solution {
    pub fn count_complete_subarrays(nums: Vec<i32>) -> i32 {
        let mut s = HashSet::new();
        for &x in &nums {
            s.insert(x);
        }
        let cnt = s.len();
        let n = nums.len();
        let mut ans = 0;

        for i in 0..n {
            s.clear();
            for j in i..n {
                s.insert(nums[j]);
                if s.len() == cnt {
                    ans += 1;
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2799](https://leetcode.cn/problems/count-complete-subarrays-in-an-array/description/) · [LeetCode #2799](https://leetcode.com/problems/count-complete-subarrays-in-an-array/description/)。
