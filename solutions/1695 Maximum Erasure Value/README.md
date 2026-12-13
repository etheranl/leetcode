# [1695. 删除子数组的最大得分 (Maximum Erasure Value)](https://leetcode.cn/problems/maximum-erasure-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-erasure-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-erasure-value/description/) | 源码：[JavaScript](./1695%20Maximum%20Erasure%20Value.js) · [Go](./1695%20Maximum%20Erasure%20Value.go) · [Rust](./1695%20Maximum%20Erasure%20Value.rs)

## 题目描述

<p>给你一个正整数数组 <code>nums</code> ，请你从中删除一个含有 <strong>若干不同元素</strong> 的子数组<strong>。</strong>删除子数组的 <strong>得分</strong> 就是子数组各元素之 <strong>和</strong> 。</p>

<p>返回 <strong>只删除一个</strong> 子数组可获得的 <strong>最大得分</strong><em> 。</em></p>

<p>如果数组 <code>b</code> 是数组 <code>a</code> 的一个连续子序列，即如果它等于 <code>a[l],a[l+1],...,a[r]</code> ，那么它就是 <code>a</code> 的一个子数组。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,2,4,5,6]
<strong>输出：</strong>17
<strong>解释：</strong>最优子数组是 [2,4,5,6]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,2,1,2,5,2,1,2,5]
<strong>输出：</strong>8
<strong>解释：</strong>最优子数组是 [5,2,1] 或 [1,2,5]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表 + 前缀和

> **思考**
>
> 求元素互异的连续子数组的最大和。 $n$ 达 $10^5$，用上次出现位置把左端 $j$ 推到重复点之后，前缀和给出区间和。
>
> 数组 $d$ 记下每个值最近下标，扫到 $v$ 时 $j=\max(j,d[v])$，用 $s[i]-s[j]$ 更新答案。

我们用数组或哈希表 $d$ 记录每个数字最后一次出现的位置，用前缀和数组 $s$ 记录从起点到当前位置的和。我们用变量 $j$ 记录当前不重复子数组的左端点。

遍历数组，对于每个数字 $v$，如果 $d[v]$ 存在，那么我们更新 $j$ 为 $\max(j, d[v])$，这样就保证了当前不重复子数组不包含 $v$。然后我们更新答案为 $\max(\textit{ans}, s[i] - s[j])$，最后更新 $d[v]$ 为 $i$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Array or Hash Table + Prefix Sum

> **Thinking**
>
> We want the maximum sum of a contiguous subarray of distinct values. $n$ is $10^5$; the last-seen index pushes the left end $j$ past duplicates, and prefix sums give the range sum.
>
> Array $d$ stores the latest index of each value. On $v$, set $j=\max(j,d[v])$ and update with $s[i]-s[j]$.

We use an array or hash table $d$ to record the last occurrence position of each number, and use a prefix sum array $s$ to record the sum from the starting point to the current position. We use a variable $j$ to record the left endpoint of the current non-repeating subarray.

We iterate through the array. For each number $v$, if $d[v]$ exists, we update $j$ to $\max(j, d[v])$, which ensures that the current non-repeating subarray does not contain $v$. Then we update the answer to $\max(\textit{ans}, s[i] - s[j])$, and finally update $d[v]$ to $i$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["计算前缀和 s，数组 d 记录各值上次下标"]
    A --> B["初始化左边界 j = 0，答案 ans = 0"]
    B --> C["遍历元素 v = nums[i]"]
    C --> D["更新左边界 j = max(j, d[v])"]
    D --> E["更新 ans = max(ans, s[i] - s[j]) 并记录 d[v] = i"]
    E --> C
    C --> Z(["返回最大子数组和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1695 Maximum Erasure Value.js](./1695%20Maximum%20Erasure%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-erasure-value/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumUniqueSubarray(nums) {
    const m = Math.max(...nums);
    const n = nums.length;
    const s = Array.from({
        length: n + 1
    }, ()=>0);
    for(let i = 1; i <= n; ++i){
        s[i] = s[i - 1] + nums[i - 1];
    }
    const d = Array.from({
        length: m + 1
    }, ()=>0);
    let [ans, j] = [
        0,
        0
    ];
    for(let i = 1; i <= n; ++i){
        j = Math.max(j, d[nums[i - 1]]);
        ans = Math.max(ans, s[i] - s[j]);
        d[nums[i - 1]] = i;
    }
    return ans;
}
```

### Go

> 源码：[1695 Maximum Erasure Value.go](./1695%20Maximum%20Erasure%20Value.go)

```go
// @desc see:https://leetcode.com/problems/maximum-erasure-value/description/

func maximumUniqueSubarray(nums []int) (ans int) {
	d := [10001]int{}
	n := len(nums)
	s := make([]int, n+1)
	for i, v := range nums {
		s[i+1] = s[i] + v
	}
	for i, j := 1, 0; i <= n; i++ {
		v := nums[i-1]
		j = max(j, d[v])
		ans = max(ans, s[i]-s[j])
		d[v] = i
	}
	return
}
```

### Rust

> 源码：[1695 Maximum Erasure Value.rs](./1695%20Maximum%20Erasure%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-erasure-value/description/

impl Solution {
    pub fn maximum_unique_subarray(nums: Vec<i32>) -> i32 {
        let m = *nums.iter().max().unwrap() as usize;
        let mut d = vec![0; m + 1];
        let n = nums.len();

        let mut s = vec![0; n + 1];
        for i in 0..n {
            s[i + 1] = s[i] + nums[i];
        }

        let mut ans = 0;
        let mut j = 0;
        for (i, &v) in nums.iter().enumerate().map(|(i, v)| (i + 1, v)) {
            j = j.max(d[v as usize]);
            ans = ans.max(s[i] - s[j]);
            d[v as usize] = i;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1695](https://leetcode.cn/problems/maximum-erasure-value/description/) · [LeetCode #1695](https://leetcode.com/problems/maximum-erasure-value/description/)。
