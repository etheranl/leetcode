# [3434. 子数组操作后的最大频率 (Maximum Frequency After Subarray Operation)](https://leetcode.cn/problems/maximum-frequency-after-subarray-operation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`动态规划`、`枚举`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-frequency-after-subarray-operation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-frequency-after-subarray-operation/description/) | 源码：[JavaScript](./3434%20Maximum%20Frequency%20After%20Subarray%20Operation.js) · [Go](./3434%20Maximum%20Frequency%20After%20Subarray%20Operation.go) · [Rust](./3434%20Maximum%20Frequency%20After%20Subarray%20Operation.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的数组&nbsp;<code>nums</code>&nbsp;，同时给你一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>你可以对 <code>nums</code>&nbsp;执行以下操作 <strong>一次</strong>&nbsp;：</p>

<ul>
	<li>选择一个子数组&nbsp;<code>nums[i..j]</code>&nbsp;，其中&nbsp;<code>0 &lt;= i &lt;= j &lt;= n - 1</code>&nbsp;。</li>
	<li>选择一个整数&nbsp;<code>x</code>&nbsp;并将&nbsp;<code>nums[i..j]</code>&nbsp;中&nbsp;<strong>所有</strong>&nbsp;元素都增加&nbsp;<code>x</code>&nbsp;。</li>
</ul>

<p>请你返回执行以上操作以后数组中 <code>k</code>&nbsp;出现的 <strong>最大</strong>&nbsp;频率。</p>

<p><strong>子数组</strong><strong>&nbsp;</strong>是一个数组中一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4,5,6], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>将&nbsp;<code>nums[2..5]</code>&nbsp;增加 -5 后，1 在数组&nbsp;<code>[1, 2, -2, -1, 0, 1]</code>&nbsp;中的频率为最大值 2 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [10,2,3,4,5,5,4,3,2,2], k = 10</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>将 <code>nums[1..9]</code>&nbsp;增加 8 以后，10 在数组&nbsp;<code>[10, 10, 11, 12, 13, 13, 12, 11, 10, 10]</code>&nbsp;中的频率为最大值 4 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 一次操作把某段子数组全部改成 $k$，求改完后 $k$ 的最大频次。 $n\le 10^5$ 但值域只有 $50$。
>
> 改完后的频次 $=$ 原来 $k$ 的个数 $+$ 子数组里「非 $k$ 且被改成 $k$」的个数 $-$ 子数组里被覆盖掉的原 $k$（原 $k$ 改成 $k$ 不增不减）。等价于在把目标值 $x$ 视为 $+1$、原 $k$ 视为 $0$ 或分段 Kadane。
>
> 枚举被改写成 $k$ 的原值 $x\neq k$，在数组上对 $x$ 做最大子段和（遇 $x$ 加一，遇 $k$ 减一），再加上全局 $k$ 的个数。值域很小，总时间 $O(50n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> One operation rewrites a subarray to $k$; we want the maximum frequency of $k$ afterwards. $n\le 10^5$ but values are at most $50$.
>
> The new frequency is the original count of $k$ plus how many non-$k$ cells in the subarray become $k$. That is a Kadane problem on a $+1/-1$ encoding.
>
> For each original value $x\neq k$, run maximum subarray on $+1$ for $x$ and $-1$ for $k$, then add the global count of $k$. The tiny alphabet makes $O(50n)$ acceptable.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化 cnt[51] 与全局最优 result=0"]
    A --> B{"遍历元素 x = nums[i]?"}
    B -->|"是"| C["cnt[x] = max(cnt[x], cnt[k]) + 1"]
    C --> D["keep = result + (x==k ? 1 : 0)"]
    D --> E["result = max(keep, cnt[x])"]
    E --> B
    B -->|"否"| Z(["返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3434 Maximum Frequency After Subarray Operation.js](./3434%20Maximum%20Frequency%20After%20Subarray%20Operation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-frequency-after-subarray-operation/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequency = function(nums, k) {
    const cnt = new Int32Array(51);
    let result = 0;
    for (const x of nums) {
        const best = (cnt[x] > cnt[k] ? cnt[x] : cnt[k]) + 1;
        cnt[x] = best;
        const keep = result + (x === k ? 1 : 0);
        result = keep > best ? keep : best;
    }
    return result;
};
```

### Go

> 源码：[3434 Maximum Frequency After Subarray Operation.go](./3434%20Maximum%20Frequency%20After%20Subarray%20Operation.go)

```go
// @desc see:https://leetcode.com/problems/maximum-frequency-after-subarray-operation/description/

func maxFrequency(nums []int, k int) int {
	var cnt [51]int
	result := 0
	for _, x := range nums {
		best := max(cnt[x], cnt[k]) + 1
		cnt[x] = best
		keep := result
		if x == k {
			keep++
		}
		result = max(keep, best)
	}
	return result
}
```

### Rust

> 源码：[3434 Maximum Frequency After Subarray Operation.rs](./3434%20Maximum%20Frequency%20After%20Subarray%20Operation.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-frequency-after-subarray-operation/description/

impl Solution {
    pub fn max_frequency(nums: Vec<i32>, k: i32) -> i32 {
        let mut cnt = [0i32; 51];
        let mut result = 0i32;
        let ku = k as usize;
        for x in nums {
            let xu = x as usize;
            let best = cnt[xu].max(cnt[ku]) + 1;
            cnt[xu] = best;
            let keep = result + if x == k { 1 } else { 0 };
            result = keep.max(best);
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3434](https://leetcode.cn/problems/maximum-frequency-after-subarray-operation/description/) · [LeetCode #3434](https://leetcode.com/problems/maximum-frequency-after-subarray-operation/description/)。
