# [2200. 找出数组中的所有 K 近邻下标 (Find All K-Distant Indices in an Array)](https://leetcode.cn/problems/find-all-k-distant-indices-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-k-distant-indices-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/description/) | 源码：[JavaScript](./2200%20Find%20All%20K-Distant%20Indices%20in%20an%20Array.js) · [Go](./2200%20Find%20All%20K-Distant%20Indices%20in%20an%20Array.go) · [Rust](./2200%20Find%20All%20K-Distant%20Indices%20in%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 和两个整数 <code>key</code> 和 <code>k</code> 。<strong>K 近邻下标</strong> 是 <code>nums</code> 中的一个下标 <code>i</code> ，并满足至少存在一个下标 <code>j</code> 使得 <code>|i - j| &lt;= k</code> 且 <code>nums[j] == key</code> 。</p>

<p>以列表形式返回按 <strong>递增顺序</strong> 排序的所有 K 近邻下标。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,9,1,3,9,5], key = 9, k = 1
<strong>输出：</strong>[1,2,3,4,5,6]
<strong>解释：</strong>因此，<code>nums[2] == key</code> 且 <code>nums[5] == key</code>。
- 对下标 0 ，<code>|0 - 2| &gt; k</code> 且 <code>|0 - 5| &gt; k</code>，所以不存在 <code>j</code> 使得 <code>|0 - j| &lt;= k</code> 且 <code>nums[j] == key</code>。所以 0 不是一个 K 近邻下标。
- 对下标 1 ，<code>|1 - 2| &lt;= k</code> 且 <code>nums[2] == key</code>，所以 1 是一个 K 近邻下标。
- 对下标 2 ，<code>|2 - 2| &lt;= k</code> 且 <code>nums[2] == key</code>，所以 2 是一个 K 近邻下标。
- 对下标 3 ，<code>|3 - 2| &lt;= k</code> 且 <code>nums[2] == key</code>，所以 3 是一个 K 近邻下标。
- 对下标 4 ，<code>|4 - 5| &lt;= k</code> 且 <code>nums[5] == key</code>，所以 4 是一个 K 近邻下标。
- 对下标 5 ，<code>|5 - 5| &lt;= k</code> 且 <code>nums[5] == key</code>，所以 5 是一个 K 近邻下标。
- 对下标 6 ，<code>|6 - 5| &lt;= k</code> 且 <code>nums[5] == key</code>，所以 6 是一个 K 近邻下标。
因此，按递增顺序返回 [1,2,3,4,5,6] 。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2,2,2], key = 2, k = 2
<strong>输出：</strong>[0,1,2,3,4]
<strong>解释：</strong>对 <code>nums</code> 的所有下标 i ，总存在某个下标 j 使得 <code>|i - j| &lt;= k</code> 且 <code>nums[j] == key</code>，所以每个下标都是一个 K 近邻下标。 
因此，返回 [0,1,2,3,4] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>key</code> 是数组 <code>nums</code> 中的一个整数</li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 题目要求所有与某个 $\textit{key}$ 下标距离不超过 $k$ 的位置。若对每个 $i$ 都向左右各看 $k$ 格，或对每个 $i$ 再扫一遍全数组判断是否存在合格的 $j$，时间均为 $O(n^2)$。 $n \le 10^3$，该复杂度可以通过。
>
> 真正需要判断的只是「区间 $[i-k, i+k]$ 内是否出现过 $\textit{key}$」，不必列出全部配对。因此固定 $i$ 后枚举 $j$，一旦发现 $|i-j| \le k$ 且 $\textit{nums}[j] = \textit{key}$ 即可收入 $i$ 并结束内层循环。

我们在 $[0, n)$ 的范围内枚举下标 $i$，对于每个下标 $i$，我们在 $[0, n)$ 的范围内枚举下标 $j$，如果 $|i - j| \leq k$ 且 $\textit{nums}[j] = \textit{key}$，那么 $i$ 就是一个 K 近邻下标，我们将 $i$ 加入答案数组中，然后跳出内层循环，枚举下一个下标 $i$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> We need every index within distance $k$ of some occurrence of $\textit{key}$. Checking a window of width $2k$ around each $i$, or scanning the whole array for a valid $j$, is $O(n^2)$. With $n \le 10^3$ this bound is acceptable.
>
> Only existence of a $\textit{key}$ in $[i-k, i+k]$ matters. Fix $i$, scan $j$, and as soon as $|i-j| \le k$ and $\textit{nums}[j] = \textit{key}$, record $i$ and leave the inner loop.

We enumerate the index $i$ in the range $[0, n)$, and for each index $i$, we enumerate the index $j$ in the range $[0, n)$. If $|i - j| \leq k$ and $\textit{nums}[j] = \textit{key}$, then $i$ is a K-nearest neighbor index. We add $i$ to the answer array, then break the inner loop and enumerate the next index $i$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、key 与距离 k"]) --> A["初始化 ans = []，外层枚举下标 i = 0 至 n - 1"]
    A --> B["内层枚举下标 j = 0 至 n - 1"]
    B --> C{"abs(i - j) ≤ k 且 nums[j] = key?"}
    C -->|"是"| D["将 i 加入 ans 并跳出内层循环"]
    C -->|"否"| B
    D --> A
    A -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2200 Find All K-Distant Indices in an Array.js](./2200%20Find%20All%20K-Distant%20Indices%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} key
 * @param {number} k
 * @return {number[]}
 */
function findKDistantIndices(nums, key, k) {
    const n = nums.length;
    const ans = [];
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (Math.abs(i - j) <= k && nums[j] === key) {
                ans.push(i);
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2200 Find All K-Distant Indices in an Array.go](./2200%20Find%20All%20K-Distant%20Indices%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/description/

func findKDistantIndices(nums []int, key int, k int) (ans []int) {
	for i := range nums {
		for j, x := range nums {
			if abs(i-j) <= k && x == key {
				ans = append(ans, i)
				break
			}
		}
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2200 Find All K-Distant Indices in an Array.rs](./2200%20Find%20All%20K-Distant%20Indices%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/description/

impl Solution {
    pub fn find_k_distant_indices(nums: Vec<i32>, key: i32, k: i32) -> Vec<i32> {
        let n = nums.len();
        let mut ans = Vec::new();
        for i in 0..n {
            for j in 0..n {
                if (i as i32 - j as i32).abs() <= k && nums[j] == key {
                    ans.push(i as i32);
                    break;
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
- 题目来源：[力扣中文 #2200](https://leetcode.cn/problems/find-all-k-distant-indices-in-an-array/description/) · [LeetCode #2200](https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/description/)。
