# [2615. 等值距离和 (Sum of Distances)](https://leetcode.cn/problems/sum-of-distances/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-distances/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-distances/description/) | 源码：[JavaScript](./2615%20Sum%20of%20Distances.js) · [Go](./2615%20Sum%20of%20Distances.go) · [Rust](./2615%20Sum%20of%20Distances.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code>。</p>

<p>现有一个长度等于 <code>nums.length</code> 的数组 <code>arr</code> 。对于满足 <code>nums[j] == nums[i]</code> 且 <code>j != i</code> 的所有 <code>j</code> ，<code>arr[i]</code> 等于所有 <code>|i - j|</code> 之和。如果不存在这样的 <code>j</code> ，则令 <code>arr[i]</code> 等于 <code>0</code> 。</p>

<p>返回数组<em> </em><code>arr</code><em> 。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,1,1,2]
<strong>输出：</strong>[5,0,3,4,0]
<strong>解释：</strong>
i = 0 ，nums[0] == nums[2] 且 nums[0] == nums[3] 。因此，arr[0] = |0 - 2| + |0 - 3| = 5 。 
i = 1 ，arr[1] = 0 因为不存在值等于 3 的其他下标。
i = 2 ，nums[2] == nums[0] 且 nums[2] == nums[3] 。因此，arr[2] = |2 - 0| + |2 - 3| = 3 。
i = 3 ，nums[3] == nums[0] 且 nums[3] == nums[2] 。因此，arr[3] = |3 - 0| + |3 - 2| = 4 。 
i = 4 ，arr[4] = 0 因为不存在值等于 2 的其他下标。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,5,3]
<strong>输出：</strong>[0,0,0]
<strong>解释：</strong>因为 nums 中的元素互不相同，对于所有 i ，都有 arr[i] = 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与 <a href="https://leetcode.cn/problems/intervals-between-identical-elements/">2121. 相同元素的间隔之和</a>&nbsp;相同。</p>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和

> **思考**
>
> 对每个下标求它与所有同值下标的距离和。若对每个位置扫描全体同值下标， $n \le 10^5$ 时最坏平方。
>
> 同一值的下标已有序。相邻两项距离变化时，左侧贡献按左侧个数增加，右侧贡献按右侧个数减少，可用两个累加器线性扫过该组。
>
> 先按值收集下标列表，再对每组做这次前缀转移。

我们先用哈希表 $d$ 记录数组 $\textit{nums}$ 中每个元素对应的下标列表，即 $d[x]$ 表示数组 $\textit{nums}$ 中所有值为 $x$ 的下标列表。

对于哈希表 $d$ 中的每个值列表 $\textit{idx}$，我们可以计算出 $\textit{idx}$ 中每个下标 $i$ 对应的 $\textit{arr}[i]$ 的值。对于第一个下标 $\textit{idx}[0]$，右边所有下标距离 $\textit{idx}[0]$ 的和 $\textit{right}=\sum_{i=0}^{m-1} - \textit{idx}[0] \times m$。接下来我们遍历 $\textit{idx}$，每一次计算得到 $\textit{ans}[\textit{idx}[i]] = \textit{left} + \textit{right}$，然后更新 $\textit{left}$ 和 $\textit{right}$，即 $\textit{left} = \textit{left} + (\textit{idx}[i+1] - \textit{idx}[i]) \times (i+1)$，而 $\textit{right} = \textit{right} - (\textit{idx}[i+1] - \textit{idx}[i]) \times (m-i-1)$。

遍历结束后，我们得到了数组 $\textit{nums}$ 中每个元素对应的 $\textit{arr}$ 的值，即 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Map + Prefix Sum

> **Thinking**
>
> Each index needs the sum of distances to all equal values. Scanning every peer from every position is quadratic when $n \le 10^5$.
>
> Indices of one value are already sorted. When we move to the next index, the left contribution grows by the left count times the gap, and the right contribution shrinks by the right count; two running totals scan the group in linear time.
>
> Group indices by value, then apply that prefix transfer on each group.

First, use a hash map $d$ to record the list of indices for each element in the array $\textit{nums}$, that is, $d[x]$ represents the list of all indices in $\textit{nums}$ where the value is $x$.

For each list of indices $\textit{idx}$ in the hash map $d$, we can calculate the value of $\textit{arr}[i]$ for each index $i$ in $\textit{idx}$. For the first index $\textit{idx}[0]$, the sum of distances to all indices on the right is $\textit{right} = \sum_{i=0}^{m-1} - \textit{idx}[0] \times m$. Then, we iterate through $\textit{idx}$, and for each iteration, compute $\textit{ans}[\textit{idx}[i]] = \textit{left} + \textit{right}$, then update $\textit{left}$ and $\textit{right}$ as follows: $\textit{left} = \textit{left} + (\textit{idx}[i+1] - \textit{idx}[i]) \times (i+1)$, and $\textit{right} = \textit{right} - (\textit{idx}[i+1] - \textit{idx}[i]) \times (m-i-1)$.

After the iteration, we obtain the array $\textit{arr}$ corresponding to each element in $\textit{nums}$, which is stored in $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["哈希表按值收集有序下标列表 idx"]
    A --> B["遍历每组 idx 并求组内下标总和 sum"]
    B --> C["初始化左侧和 left = 0, 遍历组内第 i 项"]
    C --> D["计算左右距离和 (i×idx[i]-left) + (right-(m-i)×idx[i])"]
    D --> E["写入 ans[idx[i]] 并更新 left += idx[i]"]
    E -->|"组内未完"| C
    E -->|"所有组完成"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2615 Sum of Distances.js](./2615%20Sum%20of%20Distances.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-distances/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function distance(nums) {
    const n = nums.length;
    const ans = new Array(n).fill(0);
    const d = new Map();
    for(let i = 0; i < n; ++i){
        if (!d.has(nums[i])) {
            d.set(nums[i], []);
        }
        d.get(nums[i]).push(i);
    }
    for (const idx of d.values()){
        const m = idx.length;
        let left = 0;
        let right = -1 * m * idx[0];
        for (const i of idx){
            right += i;
        }
        for(let i = 0; i < m; ++i){
            ans[idx[i]] = left + right;
            if (i + 1 < m) {
                left += (idx[i + 1] - idx[i]) * (i + 1);
                right -= (idx[i + 1] - idx[i]) * (m - i - 1);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2615 Sum of Distances.go](./2615%20Sum%20of%20Distances.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-distances/description/

func distance(nums []int) []int64 {
	n := len(nums)
	ans := make([]int64, n)
	d := map[int][]int{}
	for i, x := range nums {
		d[x] = append(d[x], i)
	}
	for _, idx := range d {
		m := len(idx)
		left, right := 0, -m*idx[0]
		for _, i := range idx {
			right += i
		}
		for i := range idx {
			ans[idx[i]] = int64(left + right)
			if i+1 < m {
				left += (idx[i+1] - idx[i]) * (i + 1)
				right -= (idx[i+1] - idx[i]) * (m - i - 1)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2615 Sum of Distances.rs](./2615%20Sum%20of%20Distances.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-distances/description/

use std::collections::HashMap;

impl Solution {
    pub fn distance(nums: Vec<i32>) -> Vec<i64> {
        let n = nums.len();
        let mut ans = vec![0i64; n];
        let mut d: HashMap<i32, Vec<usize>> = HashMap::new();
        for i in 0..n {
            d.entry(nums[i]).or_insert(Vec::new()).push(i);
        }
        for idx in d.values() {
            let m = idx.len();
            let mut left = 0i64;
            let mut right = 0i64;
            for &i in idx {
                right += i as i64;
            }
            right -= m as i64 * idx[0] as i64;
            for i in 0..m {
                ans[idx[i]] = left + right;
                if i + 1 < m {
                    let diff = (idx[i + 1] - idx[i]) as i64;
                    left += diff * (i + 1) as i64;
                    right -= diff * (m - i - 1) as i64;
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
- 题目来源：[力扣中文 #2615](https://leetcode.cn/problems/sum-of-distances/description/) · [LeetCode #2615](https://leetcode.com/problems/sum-of-distances/description/)。
