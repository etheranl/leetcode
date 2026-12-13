# [2588. 统计美丽子数组数目 (Count the Number of Beautiful Subarrays)](https://leetcode.cn/problems/count-the-number-of-beautiful-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-beautiful-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/description/) | 源码：[JavaScript](./2588%20Count%20the%20Number%20of%20Beautiful%20Subarrays.js) · [Go](./2588%20Count%20the%20Number%20of%20Beautiful%20Subarrays.go) · [Rust](./2588%20Count%20the%20Number%20of%20Beautiful%20Subarrays.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组<code>nums</code>&nbsp;。每次操作中，你可以：</p>

<ul>
	<li>选择两个满足&nbsp;<code>0 &lt;= i, j &lt; nums.length</code>&nbsp;的不同下标&nbsp;<code>i</code>&nbsp;和&nbsp;<code>j</code>&nbsp;。</li>
	<li>选择一个非负整数&nbsp;<code>k</code>&nbsp;，满足 <code>nums[i]</code>&nbsp;和 <code>nums[j]</code>&nbsp;在二进制下的第 <code>k</code>&nbsp;位（下标编号从 <strong>0</strong>&nbsp;开始）是 <code>1</code>&nbsp;。</li>
	<li>将 <code>nums[i]</code>&nbsp;和 <code>nums[j]</code>&nbsp;都减去&nbsp;<code>2<sup>k</sup></code>&nbsp;。</li>
</ul>

<p>如果一个子数组内执行上述操作若干次（包括 0 次）后，该子数组可以变成一个全为 <code>0</code>&nbsp;的数组，那么我们称它是一个 <strong>美丽</strong>&nbsp;的子数组。</p>

<p>请你返回数组 <code>nums</code>&nbsp;中 <strong>美丽子数组</strong>&nbsp;的数目。</p>

<p>子数组是一个数组中一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p><strong>注意：</strong>所有元素最初都是 0 的子数组被认为是美丽的，因为不需要进行任何操作。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [4,3,1,2,4]
<b>输出：</b>2
<b>解释：</b>nums 中有 2 个美丽子数组：[4,<em><strong>3,1,2</strong></em>,4] 和 [<em><strong>4,3,1,2,4</strong></em>] 。
- 按照下述步骤，我们可以将子数组 [3,1,2] 中所有元素变成 0 ：
  - 选择 [<em><strong>3</strong></em>, 1, <em><strong>2</strong></em>] 和 k = 1 。将 2 个数字都减去 2<sup>1</sup> ，子数组变成 [1, 1, 0] 。
  - 选择 [<em><strong>1</strong></em>, <em><strong>1</strong></em>, 0] 和 k = 0 。将 2 个数字都减去 2<sup>0</sup> ，子数组变成 [0, 0, 0] 。
- 按照下述步骤，我们可以将子数组 [4,3,1,2,4] 中所有元素变成 0 ：
  - 选择 [<em><strong>4</strong></em>, 3, 1, 2, <em><strong>4</strong></em>] 和 k = 2 。将 2 个数字都减去 2<sup>2</sup> ，子数组变成 [0, 3, 1, 2, 0] 。
  - 选择 [0, <em><strong>3</strong></em>, <em><strong>1</strong></em>, 2, 0] 和 k = 0 。将 2 个数字都减去 2<sup>0</sup> ，子数组变成 [0, 2, 0, 2, 0] 。
  - 选择 [0, <em><strong>2</strong></em>, 0, <em><strong>2</strong></em>, 0] 和 k = 1 。将 2 个数字都减去 2<sup>1</sup> ，子数组变成 [0, 0, 0, 0, 0] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,10,4]
<b>输出：</b>0
<b>解释：</b>nums 中没有任何美丽子数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀异或 + 哈希表

> **思考**
>
> 子数组美丽当且仅当能通过若干次“选两位同时减 $2^k$”变成全零，即每一位上 $1$ 的个数均为偶数，也就是子数组异或为 $0$。枚举区间再异或是平方级。
>
> 前缀异或相等的两个位置之间的一段异或为 $0$。哈希表统计每个前缀出现次数，当前 $\textit{mask}$ 加上已有相同值的个数。初始放入 $0$ 以计入从开头出发的段。

我们观察发现，一个子数组能变成一个全为 $0$ 的数组，当且仅当该子数组中的所有元素，每一个二进制位上的 $1$ 的个数都是偶数个。

如果存在下标 $i$ 和 $j$，满足 $i \lt j$，且子数组 $\textit{nums}[0,..,i]$ 和 $\textit{nums}[0,..,j]$ 二进制位上的 $1$ 的个数同奇同偶，那么就可以将子数组 $\textit{nums}[i + 1,..,j]$ 变成一个全为 $0$ 的数组。

因此，我们可以用前缀异或的方法，用哈希表 $\textit{cnt}$ 统计每个前缀异或值出现的次数。遍历数组，对于每个元素 $x$，我们计算出它的前缀异或值 $\textit{mask}$，然后将 $\textit{mask}$ 出现的次数加到答案中。然后，我们将 $\textit{mask}$ 的出现次数加 $1$。

最后，我们返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix XOR + Hash Table

> **Thinking**
>
> A subarray is beautiful iff we can turn it to zeros by repeatedly subtracting $2^k$ from two set bits — i.e. every bit appears an even number of times, i.e. the XOR is $0$. Checking every interval is quadratic.
>
> Equal prefix XORs bound a zero-XOR segment. A hash map counts prefixes; the current $\textit{mask}$ adds the number of earlier equals. A leading $0$ accounts for segments that start at the beginning.

We observe that a subarray can become an array of all $0$s if and only if the number of $1$s on each binary bit of all elements in the subarray is even.

If there exist indices $i$ and $j$ such that $i \lt j$ and the subarrays $\textit{nums}[0,..,i]$ and $\textit{nums}[0,..,j]$ have the same parity of the number of $1$s on each binary bit, then we can turn the subarray $\textit{nums}[i + 1,..,j]$ into an array of all $0$s.

Therefore, we can use the prefix XOR method and a hash table $\textit{cnt}$ to count the occurrences of each prefix XOR value. We traverse the array, for each element $x$, we calculate its prefix XOR value $\textit{mask}$, then add the number of occurrences of $\textit{mask}$ to the answer. Then, we increase the number of occurrences of $\textit{mask}$ by $1$.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化前缀异或表 cnt[0]=1，mask=0"]
    A --> B["遍历数组中每个元素 x"]
    B --> C["更新前缀异或和：mask = mask XOR x"]
    C --> D["将已有同值计数 cnt[mask] 累加到 ans"]
    D --> E["令哈希表中 cnt[mask] 次数加 1"]
    E --> B
    B --> Z(["遍历结束返回美丽子数组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2588 Count the Number of Beautiful Subarrays.js](./2588%20Count%20the%20Number%20of%20Beautiful%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function beautifulSubarrays(nums) {
    const cnt = new Map();
    cnt.set(0, 1);
    let ans = 0;
    let mask = 0;
    for (const x of nums){
        mask ^= x;
        ans += cnt.get(mask) || 0;
        cnt.set(mask, (cnt.get(mask) || 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[2588 Count the Number of Beautiful Subarrays.go](./2588%20Count%20the%20Number%20of%20Beautiful%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/description/

func beautifulSubarrays(nums []int) (ans int64) {
	cnt := map[int]int{0: 1}
	mask := 0
	for _, x := range nums {
		mask ^= x
		ans += int64(cnt[mask])
		cnt[mask]++
	}
	return
}
```

### Rust

> 源码：[2588 Count the Number of Beautiful Subarrays.rs](./2588%20Count%20the%20Number%20of%20Beautiful%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/description/

use std::collections::HashMap;

impl Solution {
    pub fn beautiful_subarrays(nums: Vec<i32>) -> i64 {
        let mut cnt = HashMap::new();
        cnt.insert(0, 1);
        let mut ans = 0;
        let mut mask = 0;
        for &x in nums.iter() {
            mask ^= x;
            ans += *cnt.get(&mask).unwrap_or(&0);
            *cnt.entry(mask).or_insert(0) += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2588](https://leetcode.cn/problems/count-the-number-of-beautiful-subarrays/description/) · [LeetCode #2588](https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/description/)。
