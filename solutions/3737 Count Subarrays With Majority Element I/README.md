# [3737. 统计主要元素子数组数目 I (Count Subarrays With Majority Element I)](https://leetcode.cn/problems/count-subarrays-with-majority-element-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`哈希表`、`分治`、`计数`、`前缀和`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-majority-element-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-majority-element-i/description/) | 源码：[JavaScript](./3737%20Count%20Subarrays%20With%20Majority%20Element%20I.js) · [Go](./3737%20Count%20Subarrays%20With%20Majority%20Element%20I.go) · [Rust](./3737%20Count%20Subarrays%20With%20Majority%20Element%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>target</code>。</p>

<p>返回数组 <code>nums</code> 中满足 <code>target</code> 是&nbsp;<strong>主要元素&nbsp;</strong>的&nbsp;<strong>子数组&nbsp;</strong>的数目。</p>

<p>一个子数组的&nbsp;<strong>主要元素&nbsp;</strong>是指该元素在该子数组中出现的次数&nbsp;<strong>严格大于&nbsp;</strong>其长度的&nbsp;<strong>一半&nbsp;</strong>。</p>

<p><strong>子数组&nbsp;</strong>是数组中的一段连续且&nbsp;<b>非空&nbsp;</b>的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,2,3], target = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<p>以 <code>target = 2</code> 为主要元素的子数组有:</p>

<ul>
	<li><code>nums[1..1] = [2]</code></li>
	<li><code>nums[2..2] = [2]</code></li>
	<li><code>nums[1..2] = [2,2]</code></li>
	<li><code>nums[0..2] = [1,2,2]</code></li>
	<li><code>nums[1..3] = [2,2,3]</code></li>
</ul>

<p>因此共有 5 个这样的子数组。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,1,1,1], target = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">10</span></p>

<p><strong>解释: </strong></p>

<p>所有 10 个子数组都以 1 为主要元素。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3], target = 4</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p><code>target = 4</code> 完全没有出现在 <code>nums</code> 中。因此，不可能有任何以 4 为主要元素的子数组。故答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= target &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 主要元素要求 $\textit{target}$ 的次数严格大于长度的一半。约束允许枚举全部子数组：固定左端点向右扫描并维护 $\textit{target}$ 的出现次数，用 $2\cdot\textit{cnt}>\textit{len}$ 判定。

我们可以枚举所有子数组，并维护一个计数器 $\textit{cnt}$ 来记录子数组中 $\textit{target}$ 出现的次数，然后判断 $\textit{target}$ 是否为该子数组的主要元素。

具体地，我们枚举子数组的起始位置 $i$，范围为 $[0, n-1]$，然后枚举子数组的结束位置 $j$，范围为 $[i, n-1]$。对于每个子数组 $\textit{nums}[i..j]$，我们更新计数器 $\textit{cnt}$。如果 $\textit{cnt} \times 2 > j - i + 1$，说明 $\textit{target}$ 是该子数组的主要元素，我们将答案加 $1$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A majority means $\textit{target}$ occurs strictly more than half the length. The limits allow enumerating every subarray: fix the left end, scan right while counting $\textit{target}$, and test $2\cdot\textit{cnt}>\textit{len}$.

We can enumerate all subarrays and maintain a counter $\textit{cnt}$ to record the number of times $\textit{target}$ appears in the subarray, then determine whether $\textit{target}$ is the majority element of that subarray.

Specifically, we enumerate the starting position $i$ of the subarray in the range $[0, n-1]$, then enumerate the ending position $j$ in the range $[i, n-1]$. For each subarray $\textit{nums}[i..j]$, we update the counter $\textit{cnt}$. If $\textit{cnt} \times 2 > j - i + 1$, it means $\textit{target}$ is the majority element of this subarray, and we increment the answer by $1$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 target"]) --> A{"枚举子数组左端点 i?"}
    A -->|"继续"| B["初始化 cnt = 0，向右枚举右端点 j"]
    B --> C["若 nums[j] == target 则 cnt++"]
    C --> D{"cnt * 2 大于 j - i + 1?"}
    D -->|"是"| E["ans 自增 1"]
    E --> B
    D -->|"否"| B
    B -->|"j 越界"| A
    A -->|"结束"| Z(["返回主要元素子数组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3737 Count Subarrays With Majority Element I.js](./3737%20Count%20Subarrays%20With%20Majority%20Element%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-majority-element-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function countMajoritySubarrays(nums, target) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let cnt = 0;
        for(let j = i; j < n; ++j){
            const k = j - i + 1;
            cnt += nums[j] == target ? 1 : 0;
            if (cnt * 2 > k) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3737 Count Subarrays With Majority Element I.go](./3737%20Count%20Subarrays%20With%20Majority%20Element%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-majority-element-i/description/

func countMajoritySubarrays(nums []int, target int) (ans int) {
	n := len(nums)
	for i := range nums {
		cnt := 0
		for j := i; j < n; j++ {
			if nums[j] == target {
				cnt++
			}
			if k := j - i + 1; cnt*2 > k {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[3737 Count Subarrays With Majority Element I.rs](./3737%20Count%20Subarrays%20With%20Majority%20Element%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-majority-element-i/description/

impl Solution {
    pub fn count_majority_subarrays(nums: Vec<i32>, target: i32) -> i32 {
        let n = nums.len();
        let mut ans = 0;
        for i in 0..n {
            let mut cnt = 0;
            for j in i..n {
                if nums[j] == target {
                    cnt += 1;
                }
                if cnt * 2 > j - i + 1 {
                    ans += 1;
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
- 题目来源：[力扣中文 #3737](https://leetcode.cn/problems/count-subarrays-with-majority-element-i/description/) · [LeetCode #3737](https://leetcode.com/problems/count-subarrays-with-majority-element-i/description/)。
