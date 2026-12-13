# [560. 和为 K 的子数组 (Subarray Sum Equals K)](https://leetcode.cn/problems/subarray-sum-equals-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/subarray-sum-equals-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subarray-sum-equals-k/description/) | 源码：[JavaScript](./560%20Subarray%20Sum%20Equals%20K.js) · [Go](./560%20Subarray%20Sum%20Equals%20K.go) · [Rust](./560%20Subarray%20Sum%20Equals%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数&nbsp;<code>k</code> ，请你统计并返回 <em>该数组中和为&nbsp;<code>k</code><strong>&nbsp;</strong>的子数组的个数&nbsp;</em>。</p>

<p>子数组是数组中元素的连续非空序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1], k = 2
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3], k = 3
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>-1000 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>-10<sup>7</sup> &lt;= k &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和

> **思考**
>
> 统计和为 $k$ 的子数组个数。枚举两端是 $O(n^2)$，在 $n \le 2 \times 10^4$ 时偏紧。
>
> 若前缀和为 $s$，则需要此前有多少个前缀等于 $s-k$。哈希表统计已出现的前缀和次数，初值 $\textit{cnt}[0]=1$ 表示空前缀。边走边查再更新，避免用到当前下标自己。

我们定义一个哈希表 $\textit{cnt}$，用于存储数组 $\textit{nums}$ 的前缀和出现的次数。初始时，我们将 $\textit{cnt}[0]$ 的值设为 $1$，表示前缀和 $0$ 出现了一次。

我们遍历数组 $\textit{nums}$，计算前缀和 $s$，然后将 $\textit{cnt}[s - k]$ 的值累加到答案中，并将 $\textit{cnt}[s]$ 的值增加 $1$。

遍历结束后，我们返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum

> **Thinking**
>
> Count subarrays whose sum is $k$. Pairwise endpoints are $O(n^2)$, tight for $n \le 2 \times 10^4$.
>
> A prefix $s$ needs earlier prefixes equal to $s-k$. A hash map stores prefix frequencies, seeded with $\textit{cnt}[0]=1$ for the empty prefix. Query first, then insert, so the current index is not reused.

We define a hash table $\textit{cnt}$ to store the number of times the prefix sum of the array `nums` appears. Initially, we set the value of `cnt[0]` to `1`, indicating that the prefix sum `0` appears once.

We traverse the array `nums`, calculate the prefix sum `s`, then add the value of `cnt[s - k]` to the answer, and increase the value of `cnt[s]` by `1`.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标值 k"]) --> A["初始化前缀和频次表 seen = {0: 1}, sum = 0, count = 0"]
    A --> B["遍历元素 num, 累加前缀和 sum += num"]
    B --> C["先查表将 seen[sum - k] 频次累加至 count"]
    C --> D["再将当前 sum 的出现次数 seen[sum] 加 1"]
    D --> E(["遍历结束返回子数组总个数 count"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[560 Subarray Sum Equals K.js](./560%20Subarray%20Sum%20Equals%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subarray-sum-equals-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function (nums, k) {
  const seen = new Map([[0, 1]]);
  let sum = 0, count = 0;
  for (const num of nums) {
    sum += num;
    count += seen.get(sum - k) || 0;
    seen.set(sum, (seen.get(sum) || 0) + 1);
  }
  return count;
};
```

### Go

> 源码：[560 Subarray Sum Equals K.go](./560%20Subarray%20Sum%20Equals%20K.go)

```go
// @desc see:https://leetcode.com/problems/subarray-sum-equals-k/description/

func subarraySum(nums []int, k int) (ans int) {
	cnt := map[int]int{0: 1}
	s := 0
	for _, x := range nums {
		s += x
		ans += cnt[s-k]
		cnt[s]++
	}
	return
}
```

### Rust

> 源码：[560 Subarray Sum Equals K.rs](./560%20Subarray%20Sum%20Equals%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/subarray-sum-equals-k/description/

use std::collections::HashMap;

impl Solution {
    pub fn subarray_sum(nums: Vec<i32>, k: i32) -> i32 {
        let mut cnt = HashMap::new();
        cnt.insert(0, 1);
        let mut ans = 0;
        let mut s = 0;
        for &x in &nums {
            s += x;
            if let Some(&v) = cnt.get(&(s - k)) {
                ans += v;
            }
            *cnt.entry(s).or_insert(0) += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #560](https://leetcode.cn/problems/subarray-sum-equals-k/description/) · [LeetCode #560](https://leetcode.com/problems/subarray-sum-equals-k/description/)。
