# [3209. 子数组按位与值为 K 的数目 (Number of Subarrays With AND Value of K)](https://leetcode.cn/problems/number-of-subarrays-with-and-value-of-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`线段树`、`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-subarrays-with-and-value-of-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/description/) | 源码：[JavaScript](./3209%20Number%20of%20Subarrays%20With%20AND%20Value%20of%20K.js) · [Go](./3209%20Number%20of%20Subarrays%20With%20AND%20Value%20of%20K.go) · [Rust](./3209%20Number%20of%20Subarrays%20With%20AND%20Value%20of%20K.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，请你返回&nbsp;<code>nums</code>&nbsp;中有多少个<span data-keyword="subarray-nonempty">子数组</span>满足：子数组中所有元素按位&nbsp;<code>AND</code>&nbsp;的结果为 <code>k</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<p>所有子数组都只含有元素 1 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,2], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><b>解释：</b></p>

<p>按位&nbsp;<code>AND</code>&nbsp;值为 1 的子数组包括：<code>[<u><strong>1</strong></u>,1,2]</code>, <code>[1,<u><strong>1</strong></u>,2]</code>, <code>[<u><strong>1,1</strong></u>,2]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>按位&nbsp;<code>AND</code>&nbsp;值为 2 的子数组包括：<code>[1,<b><u>2</u></b>,3]</code>, <code>[1,<u><strong>2,3</strong></u>]</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i], k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> $n\le 10^5$，枚举全部子数组的按位与为 $O(n^2)$，无法接受。固定右端点后，左端点左移只会使与值单调不增，且值域不超过 $10^9$，不同与值至多约 $30$ 种。
>
> 为此用计数表维护「以上一位置为右端的与值 $\to$ 出现次数」。扫到 $x$ 时，将表中每个旧值与 $x$ 相与得到新表，再计入单点 $x$，并把值为 $k$ 的次数累入答案。每种右端点只处理对数个键。

根据题目描述，我们需要求出数组 $\textit{nums}$ 下标 $l$ 到 $r$ 的元素的按位与运算的结果，即 $\textit{nums}[l] \land \textit{nums}[l + 1] \land \cdots \land \textit{nums}[r]$。其中 $\land$ 表示按位与运算。

如果我们每次固定右端点 $r$，那么左端点 $l$ 的范围是 $[0, r]$。由于按位与之和随着 $l$ 的减小而单调递减，并且 $\textit{nums}[i]$ 的值不超过 $10^9$，因此区间 $[0, r]$ 最多只有 $30$ 种不同的值。因此，我们可以用一个集合来维护所有的 $\textit{nums}[l] \land \textit{nums}[l + 1] \land \cdots \land \textit{nums}[r]$ 的值，以及这些值出现的次数。

当我们从 $r$ 遍历到 $r+1$ 时，以 $r+1$ 为右端点的值，就是集合中每个值与 $\textit{nums}[r + 1]$ 进行按位与运算得到的值，再加上 $\textit{nums}[r + 1]$ 本身。

因此，我们只需要枚举集合中的每个值，与 $\textit{nums}[r]$ 进行按位与运算，就可以得到以 $r$ 为右端点的所有值及其出现的次数。然后，我们还需要将 $\textit{nums}[r]$ 的出现次数加上去。此时，我们将值为 $k$ 的出现次数累加到答案中。继续遍历 $r$，直到遍历完整个数组。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组 $\textit{nums}$ 中元素的最大值。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> $n\le 10^5$, so enumerating every subarray AND is $O(n^2)$ and too slow. With the right end fixed, moving the left end only decreases the AND, and values are at most $10^9$, so at most about $30$ distinct ANDs appear.
>
> A counter stores “AND ending at the previous index $\to$ frequency”. On $x$, AND each old key with $x$ to form a new map, add the singleton $x$, and add the count of key $k$ to the answer. Each right end touches only a logarithmic number of keys.

According to the problem description, we need to find the result of the bitwise AND operation of elements from index $l$ to $r$ in the array $\textit{nums}$, that is, $\textit{nums}[l] \land \textit{nums}[l + 1] \land \cdots \land \textit{nums}[r]$, where $\land$ represents the bitwise AND operation.

If we fix the right endpoint $r$, then the range of the left endpoint $l$ is $[0, r]$. Since the sum of bitwise AND decreases monotonically as $l$ decreases, and the value of $\textit{nums}[i]$ does not exceed $10^9$, the interval $[0, r]$ can have at most $30$ different values. Therefore, we can use a set to maintain all the values of $\textit{nums}[l] \land \textit{nums}[l + 1] \land \cdots \land \textit{nums}[r]$ and the number of times these values occur.

When we traverse from $r$ to $r+1$, the values with $r+1$ as the right endpoint are the values obtained by performing the bitwise AND operation of each value in the set with $\textit{nums}[r + 1]$, plus $\textit{nums}[r + 1]$ itself.

Therefore, we only need to enumerate each value in the set and perform the bitwise AND operation with $\textit{nums}[r]$ to get all the values and their occurrences with $r$ as the right endpoint. Then, we need to add the occurrence count of $\textit{nums}[r]$. At this point, we add the occurrence count of value $k$ to the answer. Continue traversing $r$ until the entire array is traversed.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value in the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与目标 k"]) --> A["初始化上一位与值计数表 pre"]
    A --> B["遍历元素 x, 新建计数表 cur"]
    B --> C["将 pre 中所有旧与值 y 与 x 相与写入 cur"]
    C --> D["将单元素 x 计数加 1 写入 cur"]
    D --> E["累加 cur[k] 到 ans 并令 pre = cur"]
    E --> B
    B --> Z(["返回子数组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3209 Number of Subarrays With AND Value of K.js](./3209%20Number%20of%20Subarrays%20With%20AND%20Value%20of%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countSubarrays(nums, k) {
    let ans = 0;
    let pre = new Map();
    for (const x of nums){
        const cur = new Map();
        for (const [y, v] of pre){
            const z = x & y;
            cur.set(z, (cur.get(z) || 0) + v);
        }
        cur.set(x, (cur.get(x) || 0) + 1);
        ans += cur.get(k) || 0;
        pre = cur;
    }
    return ans;
}
```

### Go

> 源码：[3209 Number of Subarrays With AND Value of K.go](./3209%20Number%20of%20Subarrays%20With%20AND%20Value%20of%20K.go)

```go
// @desc see:https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/description/

func countSubarrays(nums []int, k int) (ans int64) {
	pre := map[int]int{}
	for _, x := range nums {
		cur := map[int]int{}
		for y, v := range pre {
			cur[x&y] += v
		}
		cur[x]++
		ans += int64(cur[k])
		pre = cur
	}
	return
}
```

### Rust

> 源码：[3209 Number of Subarrays With AND Value of K.rs](./3209%20Number%20of%20Subarrays%20With%20AND%20Value%20of%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, k: i32) -> i64 {
        let mut ans = 0i64;
        let mut pre: Vec<(i32, i64)> = Vec::new();
        for x in nums {
            let mut cur: Vec<(i32, i64)> = Vec::with_capacity(pre.len() + 1);
            for &(y, c) in &pre {
                let ny = y & x;
                if let Some(last) = cur.last_mut() {
                    if last.0 == ny {
                        last.1 += c;
                        continue;
                    }
                }
                cur.push((ny, c));
            }
            if let Some(last) = cur.last_mut() {
                if last.0 == x {
                    last.1 += 1;
                } else {
                    cur.push((x, 1));
                }
            } else {
                cur.push((x, 1));
            }
            for &(y, c) in &cur {
                if y == k {
                    ans += c;
                }
            }
            pre = cur;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3209](https://leetcode.cn/problems/number-of-subarrays-with-and-value-of-k/description/) · [LeetCode #3209](https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/description/)。
