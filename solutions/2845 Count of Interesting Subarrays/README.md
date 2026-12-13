# [2845. 统计趣味子数组的数目 (Count of Interesting Subarrays)](https://leetcode.cn/problems/count-of-interesting-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-of-interesting-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-of-interesting-subarrays/description/) | 源码：[JavaScript](./2845%20Count%20of%20Interesting%20Subarrays.js) · [Go](./2845%20Count%20of%20Interesting%20Subarrays.go) · [Rust](./2845%20Count%20of%20Interesting%20Subarrays.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，以及整数 <code>modulo</code> 和整数 <code>k</code> 。</p>

<p>请你找出并统计数组中 <strong>趣味子数组</strong> 的数目。</p>

<p>如果 <strong>子数组</strong> <code>nums[l..r]</code> 满足下述条件，则称其为 <strong>趣味子数组</strong> ：</p>

<ul>
	<li>在范围 <code>[l, r]</code> 内，设 <code>cnt</code> 为满足 <code>nums[i] % modulo == k</code> 的索引 <code>i</code> 的数量。并且 <code>cnt % modulo == k</code> 。</li>
</ul>

<p>以整数形式表示并返回趣味子数组的数目。<em> </em></p>

<p><span><strong>注意：</strong>子数组是数组中的一个连续非空的元素序列。</span></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,4], modulo = 2, k = 1
<strong>输出：</strong>3
<strong>解释：</strong>在这个示例中，趣味子数组分别是： 
子数组 nums[0..0] ，也就是 [3] 。 
- 在范围 [0, 0] 内，只存在 1 个下标 i = 0 满足 nums[i] % modulo == k 。
- 因此 cnt = 1 ，且 cnt % modulo == k 。
子数组 nums[0..1] ，也就是 [3,2] 。
- 在范围 [0, 1] 内，只存在 1 个下标 i = 0 满足 nums[i] % modulo == k 。
- 因此 cnt = 1 ，且 cnt % modulo == k 。
子数组 nums[0..2] ，也就是 [3,2,4] 。
- 在范围 [0, 2] 内，只存在 1 个下标 i = 0 满足 nums[i] % modulo == k 。
- 因此 cnt = 1 ，且 cnt % modulo == k 。
可以证明不存在其他趣味子数组。因此，答案为 3 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,1,9,6], modulo = 3, k = 0
<strong>输出：</strong>2
<strong>解释：</strong>在这个示例中，趣味子数组分别是： 
子数组 nums[0..3] ，也就是 [3,1,9,6] 。
- 在范围 [0, 3] 内，只存在 3 个下标 i = 0, 2, 3 满足 nums[i] % modulo == k 。
- 因此 cnt = 3 ，且 cnt % modulo == k 。
子数组 nums[1..1] ，也就是 [1] 。
- 在范围 [1, 1] 内，不存在下标满足 nums[i] % modulo == k 。
- 因此 cnt = 0 ，且 cnt % modulo == k 。
可以证明不存在其他趣味子数组，因此答案为 2 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5 </sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= modulo &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt; modulo</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和

> **思考**
>
> 子数组中满足 $\textit{nums}[i]\bmod \textit{modulo}=k$ 的下标个数再模 $\textit{modulo}$ 后等于 $k$。把满足条件的位置看成 $1$，问题化为前缀和 $s$ 满足 $(s_r-s_{l-1})\bmod \textit{modulo}=k$。哈希表统计前缀和模 $\textit{modulo}$ 的出现次数，即可在扫描时累加配对。

题目要求一个区间内满足 $\textit{nums}[i] \bmod \textit{modulo} = k$ 的索引 $i$ 的数量，我们可以将数组 $\textit{nums}$ 转换为一个 $0-1$ 数组 $\textit{arr}$，其中 $\textit{arr}[i] = 1$ 表示 $\textit{nums}[i] \bmod \textit{modulo} = k$，否则 $\textit{arr}[i] = 0$。

那么对于一个区间 $[l, r]$，我们可以通过前缀和数组 $s$ 来计算 $\textit{arr}[l..r]$ 中 $1$ 的数量，即 $s[r] - s[l - 1]$，其中 $s[0] = 0$。

我们用哈希表 $\textit{cnt}$ 记录前缀和 $s \bmod \textit{modulo}$ 出现的次数，初始时 $\textit{cnt}[0]=1$。

接下来，我们遍历数组 $\textit{arr}$，计算前缀和 $s$，将 $(s-k) \bmod \textit{modulo}$ 出现的次数累加到答案中，然后将 $s \bmod \textit{modulo}$ 出现的次数加 $1$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum

> **Thinking**
>
> We need the count of indices with $\textit{nums}[i]\bmod \textit{modulo}=k$ itself congruent to $k$ on a subarray. Mapping those indices to $1$ reduces the condition to $(s_r-s_{l-1})\bmod \textit{modulo}=k$. A hash map of prefix sums modulo $\textit{modulo}$ counts the matching left ends in one pass.

The problem requires the number of indices $i$ in an interval that satisfy $\textit{nums}[i] \bmod \textit{modulo} = k$. We can transform the array $\textit{nums}$ into a $0-1$ array $\textit{arr}$, where $\textit{arr}[i] = 1$ indicates $\textit{nums}[i] \bmod \textit{modulo} = k$, otherwise $\textit{arr}[i] = 0$.

For an interval $[l, r]$, we can calculate the number of $1$s in $\textit{arr}[l..r]$ through the prefix sum array $s$, i.e., $s[r] - s[l - 1]$, where $s[0] = 0$.

We use a hash table $\textit{cnt}$ to record the number of occurrences of the prefix sum $s \bmod \textit{modulo}$, initially $\textit{cnt}[0]=1$.

Next, we traverse the array $\textit{arr}$, calculate the prefix sum $s$, add the number of occurrences of $(s-k) \bmod \textit{modulo}$ to the answer, and then add $1$ to the number of occurrences of $s \bmod \textit{modulo}$.

After the traversal ends, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, modulo, k"]) --> A["元素满足 x mod modulo == k 记 1 否则 0"]
    A --> B["初始化前缀和 s = 0 与 cnt[0] = 1"]
    B --> C["顺序扫描，累加 s"]
    C --> D["计算目标余数 target = (s - k + modulo) mod modulo"]
    D --> E["ans 加上 cnt[target]，再将 cnt[s mod modulo] 加 1"]
    E --> C
    C -->|"扫描结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2845 Count of Interesting Subarrays.js](./2845%20Count%20of%20Interesting%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-of-interesting-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} modulo
 * @param {number} k
 * @return {number}
 */
function countInterestingSubarrays(nums, modulo, k) {
    const arr = [];
    for (const x of nums){
        arr.push(x % modulo === k ? 1 : 0);
    }
    const cnt = new Map();
    cnt.set(0, 1);
    let ans = 0;
    let s = 0;
    for (const x of arr){
        s += x;
        ans += cnt.get((s - k + modulo) % modulo) || 0;
        cnt.set(s % modulo, (cnt.get(s % modulo) || 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[2845 Count of Interesting Subarrays.go](./2845%20Count%20of%20Interesting%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/count-of-interesting-subarrays/description/

func countInterestingSubarrays(nums []int, modulo int, k int) (ans int64) {
	arr := make([]int, len(nums))
	for i, x := range nums {
		if x%modulo == k {
			arr[i] = 1
		}
	}
	cnt := map[int]int{}
	cnt[0] = 1
	s := 0
	for _, x := range arr {
		s += x
		ans += int64(cnt[(s-k+modulo)%modulo])
		cnt[s%modulo]++
	}
	return
}
```

### Rust

> 源码：[2845 Count of Interesting Subarrays.rs](./2845%20Count%20of%20Interesting%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/count-of-interesting-subarrays/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_interesting_subarrays(nums: Vec<i32>, modulo: i32, k: i32) -> i64 {
        let mut arr: Vec<i32> = nums
            .iter()
            .map(|&x| if x % modulo == k { 1 } else { 0 })
            .collect();
        let mut cnt: HashMap<i32, i64> = HashMap::new();
        cnt.insert(0, 1);

        let mut ans: i64 = 0;
        let mut s: i32 = 0;

        for x in arr {
            s += x;
            let key = (s - k).rem_euclid(modulo);
            ans += *cnt.get(&key).unwrap_or(&0);
            *cnt.entry(s % modulo).or_insert(0) += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2845](https://leetcode.cn/problems/count-of-interesting-subarrays/description/) · [LeetCode #2845](https://leetcode.com/problems/count-of-interesting-subarrays/description/)。
