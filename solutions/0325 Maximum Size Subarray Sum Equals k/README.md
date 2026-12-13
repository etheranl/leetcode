# [325. 和等于 k 的最长子数组长度 (Maximum Size Subarray Sum Equals k) 🔒](https://leetcode.cn/problems/maximum-size-subarray-sum-equals-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-size-subarray-sum-equals-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/description/) | 源码：[JavaScript](./325%20Maximum%20Size%20Subarray%20Sum%20Equals%20k.js) · [Go](./325%20Maximum%20Size%20Subarray%20Sum%20Equals%20k.go) · [Rust](./325%20Maximum%20Size%20Subarray%20Sum%20Equals%20k.rs)

## 题目描述

<p>给定一个数组 <code><em>nums</em></code> 和一个目标值 <code><em>k</em></code>，找到和等于<em> <code>k</code> </em>的最长连续<span data-keyword="subarray">子数组</span>长度。如果不存在任意一个符合要求的子数组，则返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong><em>nums</em> = <code>[1,-1,5,-2,3]</code>, <em>k</em> = <code>3</code>
<strong>输出: </strong>4 
<strong>解释: </strong>子数组 <code>[1, -1, 5, -2]</code> 和等于 3，且长度最长。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong><em>nums</em> = <code>[-2,-1,2,1]</code>, <em>k</em> = <code>1</code>
<strong>输出: </strong>2 <strong>
解释: </strong>子数组<code> [-1, 2]</code> 和等于 1，且长度最长。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和

> **思考**
>
> 最长子数组和为 $k$。枚举左右端点为 $O(n^2)$。子数组和写成前缀差 $s_i-s_j=k$，即查找最早的 $s_j=s_i-k$。
>
> 哈希表记下每个前缀和首次出现的下标（含 $0\mapsto -1$）。扫到 $s$ 时若 $s-k$ 已出现，用 $i-j$ 更新最长；仅在 $s$ 未见过时写入，以保留最左端点。

我们可以用一个哈希表 $d$ 记录数组 $\textit{nums}$ 中每个前缀和第一次出现的下标，初始时 $d[0] = -1$。另外定义一个变量 $s$ 记录前缀和。

接下来，遍历数组 $\textit{nums}$，对于当前遍历到的数字 $\textit{nums}[i]$，我们更新前缀和 $s = s + \textit{nums}[i]$，如果 $s-k$ 在哈希表 $d$ 中存在，不妨记 $j = d[s - k]$，那么以 $\textit{nums}[i]$ 结尾的符合条件的子数组的长度为 $i - j$，我们使用一个变量 $\textit{ans}$ 来维护最长的符合条件的子数组的长度。然后，如果 $s$ 在哈希表中不存在，我们记录 $s$ 和对应的下标 $i$，即 $d[s] = i$，否则我们不更新 $d[s]$。需要注意的是，可能会有多个位置 $i$ 都满足 $s$ 的值，因此我们只记录最小的 $i$，这样就能保证子数组的长度最长。

遍历结束之后，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum

> **Thinking**
>
> Longest subarray summing to $k$. A double loop is $O(n^2)$. The sum is a prefix difference $s_i-s_j=k$, so we want the leftmost $s_j=s_i-k$.
>
> Store the first index of each prefix (including $0\mapsto -1$). When $s-k$ exists, update the length by $i-j$; write $s$ only if unseen so the leftmost endpoint stays.

We can use a hash table $d$ to record the first occurrence index of each prefix sum in the array $\textit{nums}$, initializing $d[0] = -1$. Additionally, we define a variable $s$ to keep track of the current prefix sum.

Next, we iterate through the array $\textit{nums}$. For the current number $\textit{nums}[i]$, we update the prefix sum $s = s + \textit{nums}[i]$. If $s - k$ exists in the hash table $d$, let $j = d[s - k]$, then the length of the subarray that ends at $\textit{nums}[i]$ and satisfies the condition is $i - j$. We use a variable $\textit{ans}$ to maintain the length of the longest subarray that satisfies the condition. After that, if $s$ does not exist in the hash table, we record $s$ and its corresponding index $i$ by setting $d[s] = i$. Otherwise, we do not update $d[s]$. It is important to note that there may be multiple positions $i$ with the same value of $s$, so we only record the smallest $i$ to ensure the subarray length is the longest.

After the iteration ends, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标和 k"]) --> A["初始化哈希表 d 存入 0 → -1, 前缀和 s = 0"]
    A --> B["遍历元素 nums[i] 累加 s += nums[i]"]
    B --> C{"d 中存在 s - k?"}
    C -->|"是"| D["用 i - d[s - k] 更新最大长度 ans"]
    C -->|"否"| E{"d 中尚未记录 s?"}
    D --> E
    E -->|"是"| F["存入 d[s] = i 保留最左下标"]
    E -->|"否"| B
    F --> B
    B -->|"结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[325 Maximum Size Subarray Sum Equals k.js](./325%20Maximum%20Size%20Subarray%20Sum%20Equals%20k.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSubArrayLen = function (nums, k) {
    const d = new Map();
    d.set(0, -1);
    let ans = 0;
    let s = 0;
    for (let i = 0; i < nums.length; ++i) {
        s += nums[i];
        if (d.has(s - k)) {
            ans = Math.max(ans, i - d.get(s - k));
        }
        if (!d.has(s)) {
            d.set(s, i);
        }
    }
    return ans;
};
```

### Go

> 源码：[325 Maximum Size Subarray Sum Equals k.go](./325%20Maximum%20Size%20Subarray%20Sum%20Equals%20k.go)

```go
// @desc see:https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/description/

func maxSubArrayLen(nums []int, k int) (ans int) {
	d := map[int]int{0: -1}
	s := 0
	for i, x := range nums {
		s += x
		if j, ok := d[s-k]; ok && ans < i-j {
			ans = i - j
		}
		if _, ok := d[s]; !ok {
			d[s] = i
		}
	}
	return
}
```

### Rust

> 源码：[325 Maximum Size Subarray Sum Equals k.rs](./325%20Maximum%20Size%20Subarray%20Sum%20Equals%20k.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_sub_array_len(nums: Vec<i32>, k: i32) -> i32 {
        let mut d = HashMap::new();
        d.insert(0, -1);
        let mut ans = 0;
        let mut s = 0;

        for (i, &x) in nums.iter().enumerate() {
            s += x;
            if let Some(&j) = d.get(&(s - k)) {
                ans = ans.max((i as i32) - j);
            }
            d.entry(s).or_insert(i as i32);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #325](https://leetcode.cn/problems/maximum-size-subarray-sum-equals-k/description/) · [LeetCode #325](https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/description/)。
