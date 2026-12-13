# [2653. 滑动子数组的美丽值 (Sliding Subarray Beauty)](https://leetcode.cn/problems/sliding-subarray-beauty/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/sliding-subarray-beauty/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sliding-subarray-beauty/description/) | 源码：[JavaScript](./2653%20Sliding%20Subarray%20Beauty.js) · [Go](./2653%20Sliding%20Subarray%20Beauty.go) · [Rust](./2653%20Sliding%20Subarray%20Beauty.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;，请你求出每个长度为&nbsp;<code>k</code>&nbsp;的子数组的 <b>美丽值</b>&nbsp;。</p>

<p>一个子数组的 <strong>美丽值</strong>&nbsp;定义为：如果子数组中第 <code>x</code>&nbsp;<strong>小整数</strong>&nbsp;是 <strong>负数</strong>&nbsp;，那么美丽值为第 <code>x</code>&nbsp;小的数，否则美丽值为 <code>0</code>&nbsp;。</p>

<p>请你返回一个包含<em>&nbsp;</em><code>n - k + 1</code>&nbsp;个整数的数组，<strong>依次</strong>&nbsp;表示数组中从第一个下标开始，每个长度为&nbsp;<code>k</code>&nbsp;的子数组的<strong>&nbsp;美丽值</strong>&nbsp;。</p>

<ul>
	<li>
	<p>子数组指的是数组中一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>
	</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,-1,-3,-2,3], k = 3, x = 2
<b>输出：</b>[-1,-2,-2]
<b>解释：</b>总共有 3 个 k = 3 的子数组。
第一个子数组是 <code>[1, -1, -3]</code> ，第二小的数是负数 -1 。
第二个子数组是 <code>[-1, -3, -2]</code> ，第二小的数是负数 -2 。
第三个子数组是 <code>[-3, -2, 3]&nbsp;，第二小的数是负数 -2 。</code></pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [-1,-2,-3,-4,-5], k = 2, x = 2
<b>输出：</b>[-1,-2,-3,-4]
<b>解释：</b>总共有 4 个 k = 2 的子数组。
<code>[-1, -2] 中第二小的数是负数 -1 。</code>
<code>[-2, -3] 中第二小的数是负数 -2 。</code>
<code>[-3, -4] 中第二小的数是负数 -3 。</code>
<code>[-4, -5] 中第二小的数是负数 -4 。</code></pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [-3,1,2,-3,0,-3], k = 2, x = 1
<b>输出：</b>[-3,0,-3,-3,-3]
<b>解释：</b>总共有 5 个 k = 2 的子数组。
<code>[-3, 1] 中最小的数是负数 -3 。</code>
<code>[1, 2] 中最小的数不是负数，所以美丽值为 0 。</code>
<code>[2, -3] 中最小的数是负数 -3 。</code>
<code>[-3, 0] 中最小的数是负数 -3 。</code>
<code>[0, -3] 中最小的数是负数 -3 。</code></pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length&nbsp;</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li><code>1 &lt;= x &lt;= k&nbsp;</code></li>
	<li><code>-50&nbsp;&lt;= nums[i] &lt;= 50&nbsp;</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 窗口第 $x$ 小若为负则输出该值，否则 $0$。值域仅 $[-50,50]$，不必对每个窗口排序。 $n \le 10^5$ 时 $O(nk \log k)$ 偏紧。
>
> 用长度 $101$ 的计数数组维护窗口，查询时从负数一侧累加计数，首次达到 $x$ 即第 $x$ 小；若全非负则返回 $0$。

我们注意到，数组 $\textit{nums}$ 中元素的范围为 $[-50,50]$，因此，我们可以用一个数组长度为 $101$ 的数组 $\textit{cnt}$ 统计 $[-50,50]$ 中每个数出现的次数。由于负数的存在，我们可以将每个数加上 $50$，使得每个数都变成非负数，这样就可以用数组 $\textit{cnt}$ 统计每个数出现的次数了。

接下来，我们遍历数组 $\textit{nums}$，维护一个长度为 $k$ 的滑动窗口，窗口中所有元素出现的次记数录在数组 $\textit{cnt}$ 中，然后我们遍历数组 $\textit{cnt}$，找到第 $x$ 小的负数，即为当前滑动窗口的美丽值。如果不存在第 $x$ 小的负数，那么美丽值为 $0$。

时间复杂度 $O(50n)$，空间复杂度 $O(100)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> A window reports its $x$-th smallest value if negative, otherwise $0$. Values lie in $[-50,50]$, so sorting every window is unnecessary. $O(nk \log k)$ is tight for $n \le 10^5$.
>
> A size-$101$ count array tracks the window. Scanning from the negative side until the prefix count reaches $x$ yields that order statistic; if none is negative, return $0$.

We notice that the range of elements in the array $\textit{nums}$ is $[-50,50]$. Therefore, we can use an array of length $101$, denoted as $\textit{cnt}$, to count the occurrences of each number in $[-50,50]$. Due to the presence of negative numbers, we can add $50$ to each number to make them all non-negative, so we can use the array $\textit{cnt}$ to count the occurrences of each number.

Next, we traverse the array $\textit{nums}$, maintaining a sliding window of length $k$. The occurrence times of all elements in the window are recorded in the array $\textit{cnt}$. Then we traverse the array $\textit{cnt}$ to find the $x$-th smallest number, which is the beauty value of the current sliding window. If there is no $x$-th smallest number, then the beauty value is $0$.

The time complexity is $O(50n)$, and the space complexity is $O(100)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k, x"]) --> A["开长 101 计数数组 cnt 统计前 k 个元素 (+50 偏移)"]
    A --> B["从负值侧 0..49 累加 cnt 查找第 x 小元素"]
    B --> C{"累计频次达到 x?"}
    C -->|"是"| D["当前负值 i - 50 记为美丽值"]
    C -->|"否"| E["美丽值记为 0"]
    D --> F["窗口右滑移出左端、移入右端计数"]
    E --> F
    F -->|"未到末尾"| B
    F -->|"全部窗口完成"| Z(["返回美丽值数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2653 Sliding Subarray Beauty.js](./2653%20Sliding%20Subarray%20Beauty.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sliding-subarray-beauty/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
function getSubarrayBeauty(nums, k, x) {
    const n = nums.length;
    const cnt = new Array(101).fill(0);
    for(let i = 0; i < k; ++i){
        ++cnt[nums[i] + 50];
    }
    const ans = new Array(n - k + 1);
    const f = (x)=>{
        let s = 0;
        for(let i = 0; i < 50; ++i){
            s += cnt[i];
            if (s >= x) {
                return i - 50;
            }
        }
        return 0;
    };
    ans[0] = f(x);
    for(let i = k, j = 1; i < n; ++i, ++j){
        cnt[nums[i] + 50]++;
        cnt[nums[i - k] + 50]--;
        ans[j] = f(x);
    }
    return ans;
}
```

### Go

> 源码：[2653 Sliding Subarray Beauty.go](./2653%20Sliding%20Subarray%20Beauty.go)

```go
// @desc see:https://leetcode.com/problems/sliding-subarray-beauty/description/

func getSubarrayBeauty(nums []int, k int, x int) []int {
	n := len(nums)
	cnt := [101]int{}
	for _, x := range nums[:k] {
		cnt[x+50]++
	}
	ans := make([]int, n-k+1)
	f := func(x int) int {
		s := 0
		for i := 0; i < 50; i++ {
			s += cnt[i]
			if s >= x {
				return i - 50
			}
		}
		return 0
	}
	ans[0] = f(x)
	for i, j := k, 1; i < n; i, j = i+1, j+1 {
		cnt[nums[i]+50]++
		cnt[nums[i-k]+50]--
		ans[j] = f(x)
	}
	return ans
}
```

### Rust

> 源码：[2653 Sliding Subarray Beauty.rs](./2653%20Sliding%20Subarray%20Beauty.rs)

```rust
// @desc see:https://leetcode.com/problems/sliding-subarray-beauty/description/

impl Solution {
    pub fn get_subarray_beauty(nums: Vec<i32>, k: i32, x: i32) -> Vec<i32> {
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2653](https://leetcode.cn/problems/sliding-subarray-beauty/description/) · [LeetCode #2653](https://leetcode.com/problems/sliding-subarray-beauty/description/)。
