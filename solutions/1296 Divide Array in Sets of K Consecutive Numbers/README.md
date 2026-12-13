# [1296. 划分数组为连续数字的集合 (Divide Array in Sets of K Consecutive Numbers)](https://leetcode.cn/problems/divide-array-in-sets-of-k-consecutive-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-array-in-sets-of-k-consecutive-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/description/) | 源码：[JavaScript](./1296%20Divide%20Array%20in%20Sets%20of%20K%20Consecutive%20Numbers.js) · [Go](./1296%20Divide%20Array%20in%20Sets%20of%20K%20Consecutive%20Numbers.go) · [Rust](./1296%20Divide%20Array%20in%20Sets%20of%20K%20Consecutive%20Numbers.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个正整数&nbsp;<code>k</code>，请你判断是否可以把这个数组划分成一些由&nbsp;<code>k</code>&nbsp;个连续数字组成的集合。<br />
如果可以，请返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,3,4,4,5,6], k = 4
<strong>输出：</strong>true
<strong>解释：</strong>数组可以分成 [1,2,3,4] 和 [3,4,5,6]。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,1,2,3,4,3,4,5,9,10,11], k = 3
<strong>输出：</strong>true
<strong>解释：</strong>数组可以分成 [1,2,3] , [2,3,4] , [3,4,5] 和 [9,10,11]。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4], k = 3
<strong>输出：</strong>false
<strong>解释：</strong>数组不能分成几个大小为 3 的子数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>此题目与 846 重复：<a href="https://leetcode.cn/problems/hand-of-straights/" target="_blank">https://leetcode.cn/problems/hand-of-straights/</a></p>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 要把数组分成若干长度为 $k$ 的连续段。长度不能被 $k$ 整除则无解。 $n \le 10^5$，从最小剩余值开始贪心取 $k$ 个连续数：若某值次数不够则失败。
>
> 计数后按值排序扫描，遇到仍有剩余的 $x$ 就对 $[x,x+k)$ 各减一。排序保证每次从当前最小缺口开始，避免打乱后续段。

我们首先判断数组 $\textit{nums}$ 的长度是否能被 $k$ 整除，如果不能整除，说明无法将数组划分成若干个长度为 $k$ 的子数组，直接返回 $\textit{false}$。

接下来，我们用一个哈希表 $\textit{cnt}$ 统计数组 $\textit{nums}$ 中每个数字出现的次数，然后对数组 $\textit{nums}$ 进行排序。

然后，我们遍历排序后的数组 $\textit{nums}$，对于每个数字 $x$，如果 $\textit{cnt}[x]$ 不为 $0$，我们枚举 $x$ 到 $x+k-1$ 的每个数字 $y$，如果 $\textit{cnt}[y]$ 为 $0$，说明无法将数组划分成若干个长度为 $k$ 的子数组，直接返回 $\textit{false}$。否则，我们将 $\textit{cnt}[y]$ 减 $1$。

遍历结束后，说明可以将数组划分成若干个长度为 $k$ 的子数组，返回 $\textit{true}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> We partition into consecutive runs of length $k$. If $n$ is not a multiple of $k$ there is no solution. $n \le 10^5$: from the smallest remaining value, greedily take $k$ consecutive numbers; a missing count fails.
>
> After counting we scan values in order; a still-positive $x$ decrements $[x,x+k)$. Sorting always starts at the current smallest gap so later runs stay intact.

First, we check if the length of the array $\textit{nums}$ is divisible by $k$. If it is not divisible, it means the array cannot be divided into subarrays of length $k$, and we return $\textit{false}$ directly.

Next, we use a hash table $\textit{cnt}$ to count the occurrences of each number in the array $\textit{nums}$, and then we sort the array $\textit{nums}$.

After sorting, we iterate through the array $\textit{nums}$, and for each number $x$, if $\textit{cnt}[x]$ is not $0$, we enumerate each number $y$ from $x$ to $x + k - 1$. If $\textit{cnt}[y]$ is $0$, it means we cannot divide the array into subarrays of length $k$, and we return $\textit{false}$ directly. Otherwise, we decrement $\textit{cnt}[y]$ by $1$.

After the loop, if no issues were encountered, it means we can divide the array into subarrays of length $k$, and we return $\textit{true}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与段长 k"]) --> A{"n % k ≠ 0?"}
    A -->|"是"| B(["返回 false"])
    A -->|"否"| C["哈希表 cnt 统计频次并将 nums 排序"]
    C --> D["遍历有序元素 x, 若 cnt[x] 大于 0"]
    D --> E["尝试将 [x, x+k-1] 各频次减 1"]
    E --> F{"某数频次不足?"}
    F -->|"是"| B
    F -->|"否"| Z(["全部匹配成功返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1296 Divide Array in Sets of K Consecutive Numbers.js](./1296%20Divide%20Array%20in%20Sets%20of%20K%20Consecutive%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
function isPossibleDivide(nums, k) {
    if (nums.length % k !== 0) {
        return false;
    }
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    nums.sort((a, b)=>a - b);
    for (const x of nums){
        if (cnt.get(x) > 0) {
            for(let y = x; y < x + k; y++){
                if ((cnt.get(y) || 0) === 0) {
                    return false;
                }
                cnt.set(y, cnt.get(y) - 1);
            }
        }
    }
    return true;
}
```

### Go

> 源码：[1296 Divide Array in Sets of K Consecutive Numbers.go](./1296%20Divide%20Array%20in%20Sets%20of%20K%20Consecutive%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/description/

func isPossibleDivide(nums []int, k int) bool {
	if len(nums)%k != 0 {
		return false
	}
	sort.Ints(nums)
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	for _, x := range nums {
		if cnt[x] > 0 {
			for y := x; y < x+k; y++ {
				if cnt[y] == 0 {
					return false
				}
				cnt[y]--
			}
		}
	}
	return true
}
```

### Rust

> 源码：[1296 Divide Array in Sets of K Consecutive Numbers.rs](./1296%20Divide%20Array%20in%20Sets%20of%20K%20Consecutive%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/description/

use std::collections::HashMap;
use std::collections::hash_map::DefaultHasher;
use std::hash::BuildHasherDefault;

impl Solution {
    pub fn is_possible_divide(nums: Vec<i32>, k: i32) -> bool {
        if nums.len().is_multiple_of(k as usize) {
            let mut counts = HashMap::with_hasher(BuildHasherDefault::<DefaultHasher>::default());

            for num in nums {
                counts.entry(num).and_modify(|count| *count += 1).or_insert(1);
            }

            let mut chains = HashMap::new();
            let mut opened = 0;

            while let Some(mut num) = counts.keys().next().copied() {
                while counts.contains_key(&(num - 1)) {
                    num -= 1;
                }

                while let Some(count) = counts.remove(&num) {
                    if count < opened {
                        return false;
                    }

                    let extra = count - opened;

                    if extra != 0 {
                        chains.insert(num, extra);
                    }

                    opened = chains.remove(&(num - k + 1)).map_or(count, |closed| count - closed);

                    num += 1;
                }

                if opened != 0 {
                    return false;
                }
            }

            true
        } else {
            false
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1296](https://leetcode.cn/problems/divide-array-in-sets-of-k-consecutive-numbers/description/) · [LeetCode #1296](https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/description/)。
