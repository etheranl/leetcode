# [2945. 找到最大非递减数组的长度 (Find Maximum Non-decreasing Array Length)](https://leetcode.cn/problems/find-maximum-non-decreasing-array-length/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`队列`、`数组`、`二分查找`、`动态规划`、`前缀和`、`单调队列`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/find-maximum-non-decreasing-array-length/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-maximum-non-decreasing-array-length/description/) | 源码：[JavaScript](./2945%20Find%20Maximum%20Non-decreasing%20Array%20Length.js) · [Go](./2945%20Find%20Maximum%20Non-decreasing%20Array%20Length.go) · [Rust](./2945%20Find%20Maximum%20Non-decreasing%20Array%20Length.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>你可以执行任意次操作。每次操作中，你需要选择一个 <strong>子数组</strong>&nbsp;，并将这个子数组用它所包含元素的 <strong>和</strong>&nbsp;替换。比方说，给定数组是&nbsp;<code>[1,3,5,6]</code>&nbsp;，你可以选择子数组&nbsp;<code>[3,5]</code>&nbsp;，用子数组的和 <code>8</code>&nbsp;替换掉子数组，然后数组会变为&nbsp;<code>[1,8,6]</code>&nbsp;。</p>

<p>请你返回执行任意次操作以后，可以得到的 <strong>最长非递减</strong>&nbsp;数组的长度。</p>

<p><strong>子数组</strong>&nbsp;指的是一个数组中一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [5,2,2]
<b>输出：</b>1
<strong>解释：</strong>这个长度为 3 的数组不是非递减的。
我们有 2 种方案使数组长度为 2 。
第一种，选择子数组 [2,2] ，对数组执行操作后得到 [5,4] 。
第二种，选择子数组 [5,2] ，对数组执行操作后得到 [7,2] 。
这两种方案中，数组最后都不是 <strong>非递减</strong>&nbsp;的，所以不是可行的答案。
如果我们选择子数组 [5,2,2] ，并将它替换为 [9] ，数组变成非递减的。
所以答案为 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4]
<b>输出：</b>4
<b>解释：</b>数组已经是非递减的。所以答案为 4 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [4,3,2,6]
<b>输出：</b>3
<b>解释：</b>将 [3,2] 替换为 [5] ，得到数组 [4,5,6] ，它是非递减的。
最大可能的答案为 3 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次把一段相邻元素合并为它们的和，最终数组须非递减，求最多段数。 $n \le 10^5$，不能枚举所有分割。设 $f[i]$ 为前 $i$ 个元素的最多段数，且最后一段之和应尽量小以便后续衔接；记该最后一段的起点相关信息于 $\textit{pre}$。
>
> 前缀和 $s$ 上，下一段之和至少为上一段之和，故用二分查找最小的 $j$ 满足 $s[j]-s[i] \ge s[i]-s[\textit{pre}[i]]$，并允许 $\textit{pre}$ 取前缀最大以继承更优起点。一次扫描加二分得到 $f[n]$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent values may be merged into their sum; the final array must be nondecreasing and as long as possible. $n \le 10^5$ forbids trying every partition. Let $f[i]$ be the most parts on the prefix of length $i$, keeping the last part small so later parts can follow; $\textit{pre}$ stores that last-part information.
>
> On prefix sums $s$, the next part is at least the previous one, so binary search the smallest $j$ with $s[j]-s[i] \ge s[i]-s[\textit{pre}[i]]$. Taking a prefix maximum of $\textit{pre}$ inherits a better start. One scan plus binary search yields $f[n]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums，求前缀和 s"]) --> A["初始化段数 f、前驱 pre 与 i=0"]
    A --> B{"i ≤ n?"}
    B -->|"否"| Z(["返回 f[n]"])
    B -->|"是"| C["更新 pre[i] = max(pre[i], pre[i-1])"]
    C --> D["在 s 上二分最小 j 使 s[j]-s[i] ≥ s[i]-s[pre[i]]"]
    D --> E["更新 f[j]=f[i]+1 与 pre[j]=i，i 自增"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2945 Find Maximum Non-decreasing Array Length.js](./2945%20Find%20Maximum%20Non-decreasing%20Array%20Length.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-maximum-non-decreasing-array-length/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findMaximumLength(nums) {
    const n = nums.length;
    const f = Array(n + 1).fill(0);
    const pre = Array(n + 2).fill(0);
    const s = Array(n + 1).fill(0);
    for(let i = 1; i <= n; ++i){
        s[i] = s[i - 1] + nums[i - 1];
    }
    const search = (nums, x)=>{
        let [l, r] = [
            0,
            nums.length
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    for(let i = 1; i <= n; ++i){
        pre[i] = Math.max(pre[i], pre[i - 1]);
        f[i] = f[pre[i]] + 1;
        const j = search(s, s[i] * 2 - s[pre[i]]);
        pre[j] = i;
    }
    return f[n];
}
```

### Go

> 源码：[2945 Find Maximum Non-decreasing Array Length.go](./2945%20Find%20Maximum%20Non-decreasing%20Array%20Length.go)

```go
// @desc see:https://leetcode.com/problems/find-maximum-non-decreasing-array-length/description/

func findMaximumLength(nums []int) int {
	n := len(nums)
	f := make([]int, n+1)
	pre := make([]int, n+2)
	s := make([]int, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	for i := 1; i <= n; i++ {
		pre[i] = max(pre[i], pre[i-1])
		f[i] = f[pre[i]] + 1
		j := sort.SearchInts(s, s[i]*2-s[pre[i]])
		pre[j] = max(pre[j], i)
	}
	return f[n]
}
```

### Rust

> 源码：[2945 Find Maximum Non-decreasing Array Length.rs](./2945%20Find%20Maximum%20Non-decreasing%20Array%20Length.rs)

```rust
// @desc see:https://leetcode.com/problems/find-maximum-non-decreasing-array-length/description/

impl Solution {
    pub fn find_maximum_length(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut f = vec![0i32; n + 1];
        let mut pre = vec![0usize; n + 2];
        let mut s = vec![0i64; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            s[i + 1] = s[i] + x as i64;
        }
        for i in 1..=n {
            pre[i] = pre[i].max(pre[i - 1]);
            f[i] = f[pre[i]] + 1;
            let j = s.partition_point(|&v| v < s[i] * 2 - s[pre[i]]);
            pre[j] = pre[j].max(i);
        }
        f[n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2945](https://leetcode.cn/problems/find-maximum-non-decreasing-array-length/description/) · [LeetCode #2945](https://leetcode.com/problems/find-maximum-non-decreasing-array-length/description/)。
