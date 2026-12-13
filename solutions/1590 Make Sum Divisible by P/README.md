# [1590. 使数组和能被 P 整除 (Make Sum Divisible by P)](https://leetcode.cn/problems/make-sum-divisible-by-p/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/make-sum-divisible-by-p/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-sum-divisible-by-p/description/) | 源码：[JavaScript](./1590%20Make%20Sum%20Divisible%20by%20P.js) · [Go](./1590%20Make%20Sum%20Divisible%20by%20P.go) · [Rust](./1590%20Make%20Sum%20Divisible%20by%20P.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>nums</code>，请你移除 <strong>最短</strong>&nbsp;子数组（可以为 <strong>空</strong>），使得剩余元素的 <strong>和</strong>&nbsp;能被 <code>p</code>&nbsp;整除。 <strong>不允许</strong>&nbsp;将整个数组都移除。</p>

<p>请你返回你需要移除的最短子数组的长度，如果无法满足题目要求，返回 <code>-1</code>&nbsp;。</p>

<p><strong>子数组</strong>&nbsp;定义为原数组中连续的一组元素。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [3,1,4,2], p = 6
<strong>输出：</strong>1
<strong>解释：</strong>nums 中元素和为 10，不能被 p 整除。我们可以移除子数组 [4] ，剩余元素的和为 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [6,3,5,2], p = 9
<strong>输出：</strong>2
<strong>解释：</strong>我们无法移除任何一个元素使得和被 9 整除，最优方案是移除子数组 [5,2] ，剩余元素为 [6,3]，和为 9 。
</pre>

<p><strong>示例&nbsp;3：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3], p = 3
<strong>输出：</strong>0
<strong>解释：</strong>和恰好为 6 ，已经能被 3 整除了。所以我们不需要移除任何元素。
</pre>

<p><strong>示例&nbsp; 4：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3], p = 7
<strong>输出：</strong>-1
<strong>解释：</strong>没有任何方案使得移除子数组后剩余元素的和被 7 整除。
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>nums = [1000000000,1000000000,1000000000], p = 3
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= p &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 删除最短子数组，使剩余元素之和能被 $p$ 整除。 $n\le 10^5$，不能枚举子数组。设总和模 $p$ 为 $k$，删除段的和也必须模 $p$ 等于 $k$。
>
> 扫描前缀和模 $p$，用哈希表记下每种余数最近一次出现的位置。当前余数为 $\textit{cur}$ 时，查找余数 $(\textit{cur}-k)\bmod p$ 的最近下标，两者之间即为候选删除段。全程删除则无解。

我们可以先求出数组 $\textit{nums}$ 所有元素之和模 $p$ 的值，记为 $k$。如果 $k$ 为 $0$，说明数组 $\textit{nums}$ 所有元素之和就是 $p$ 的倍数，直接返回 $0$ 即可。

如果 $k$ 不为 $0$，我们需要找到一个最短的子数组，使得删除该子数组后，剩余元素之和模 $p$ 的值为 $0$。

我们可以遍历数组 $\textit{nums}$，维护当前的前缀和模 $p$ 的值，记为 $\textit{cur}$。用哈希表 $\textit{last}$ 记录每个前缀和模 $p$ 的值最后一次出现的位置。

如果当前存在一个以 $\textit{nums}[i]$ 结尾的子数组，使得删除该子数组后，剩余元素之和模 $p$ 的值为 $0$。也就是说，我们需要找到此前的一个前缀和模 $p$ 的值为 $\textit{target}$ 的位置 $j$，使得 $(\textit{target} + k - \textit{cur}) \bmod p = 0$。如果找到，我们就可以将 $j + 1$ 到 $i$ 这一段闭区间子数组 $\textit{nums}[j+1,..i]$ 删除，使得剩余元素之和模 $p$ 的值为 $0$。

因此，如果存在一个 $\textit{target} = (\textit{cur} - k + p) \bmod p$，那么我们可以更新答案为 $\min(\textit{ans}, i - j)$。接下来，我们更新 $\textit{last}[\textit{cur}]$ 的值为 $i$。继续遍历数组 $\textit{nums}$，直到遍历结束，即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> Delete the shortest subarray so the remaining sum is divisible by $p$. $n\le 10^5$ rules out enumerating intervals. If the total is $k$ modulo $p$, the deleted piece must be $k$ modulo $p$ as well.
>
> Scan prefix sums modulo $p$ and remember the last index of each residue. At residue $\textit{cur}$, look up $(\textit{cur}-k)\bmod p$; the gap is a candidate deletion. Deleting the entire array is forbidden.

First, we calculate the sum of all elements in the array $\textit{nums}$ modulo $p$, denoted as $k$. If $k$ is $0$, it means the sum of all elements in the array $\textit{nums}$ is a multiple of $p$, so we directly return $0$.

If $k$ is not $0$, we need to find the shortest subarray such that removing this subarray makes the sum of the remaining elements modulo $p$ equal to $0$.

We can traverse the array $\textit{nums}$, maintaining the current prefix sum modulo $p$, denoted as $\textit{cur}$. We use a hash table $\textit{last}$ to record the last occurrence of each prefix sum modulo $p$.

If there exists a subarray ending at $\textit{nums}[i]$ such that removing this subarray makes the sum of the remaining elements modulo $p$ equal to $0$, we need to find a previous prefix sum modulo $p$ equal to $\textit{target}$ at position $j$ such that $(\textit{target} + k - \textit{cur}) \bmod p = 0$. If found, we can remove the subarray $\textit{nums}[j+1,..i]$ to make the sum of the remaining elements modulo $p$ equal to $0$.

Therefore, if there exists a $\textit{target} = (\textit{cur} - k + p) \bmod p$, we can update the answer to $\min(\textit{ans}, i - j)$. Then, we update $\textit{last}[\textit{cur}]$ to $i$. We continue traversing the array $\textit{nums}$ until the end to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与模数 p"]) --> A["计算全数组之和模 p 的余数 k"]
    A --> B{"k 等于 0?"}
    B -->|"是"| C(["无需删除，返回 0"])
    B -->|"否"| D["设哈希表 last[0] = -1，遍历前缀更新 cur = (cur + x) % p"]
    D --> E["若 last 含目标余数 (cur - k + p) % p，更新最短长度 ans"]
    E --> F["更新 last[cur] = i，继续扫描"]
    F --> D
    D -->|"扫描完毕"| Z(["若 ans 小于 n 返回 ans，否则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1590 Make Sum Divisible by P.js](./1590%20Make%20Sum%20Divisible%20by%20P.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-sum-divisible-by-p/description/
 */

/**
 * @param {number[]} nums
 * @param {number} p
 * @return {number}
 */
var minSubarray = function (nums, p) {
    let k = 0;
    for (const x of nums) {
        k = (k + x) % p;
    }
    if (k === 0) {
        return 0;
    }
    const last = new Map();
    last.set(0, -1);
    const n = nums.length;
    let ans = n;
    let cur = 0;
    for (let i = 0; i < n; ++i) {
        cur = (cur + nums[i]) % p;
        const target = (cur - k + p) % p;
        if (last.has(target)) {
            const j = last.get(target);
            ans = Math.min(ans, i - j);
        }
        last.set(cur, i);
    }
    return ans === n ? -1 : ans;
};
```

### Go

> 源码：[1590 Make Sum Divisible by P.go](./1590%20Make%20Sum%20Divisible%20by%20P.go)

```go
// @desc see:https://leetcode.com/problems/make-sum-divisible-by-p/description/

func minSubarray(nums []int, p int) int {
	k := 0
	for _, x := range nums {
		k = (k + x) % p
	}
	if k == 0 {
		return 0
	}
	last := map[int]int{0: -1}
	n := len(nums)
	ans := n
	cur := 0
	for i, x := range nums {
		cur = (cur + x) % p
		target := (cur - k + p) % p
		if j, ok := last[target]; ok {
			ans = min(ans, i-j)
		}
		last[cur] = i
	}
	if ans == n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[1590 Make Sum Divisible by P.rs](./1590%20Make%20Sum%20Divisible%20by%20P.rs)

```rust
// @desc see:https://leetcode.com/problems/make-sum-divisible-by-p/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_subarray(nums: Vec<i32>, p: i32) -> i32 {
        let mut k = 0;
        for &x in &nums {
            k = (k + x) % p;
        }
        if k == 0 {
            return 0;
        }

        let mut last = HashMap::new();
        last.insert(0, -1);
        let n = nums.len();
        let mut ans = n as i32;
        let mut cur = 0;

        for i in 0..n {
            cur = (cur + nums[i]) % p;
            let target = (cur - k + p) % p;
            if let Some(&prev_idx) = last.get(&target) {
                ans = ans.min(i as i32 - prev_idx);
            }
            last.insert(cur, i as i32);
        }

        if ans == n as i32 {
            -1
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1590](https://leetcode.cn/problems/make-sum-divisible-by-p/description/) · [LeetCode #1590](https://leetcode.com/problems/make-sum-divisible-by-p/description/)。
