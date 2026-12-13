# [2962. 统计最大元素出现至少 K 次的子数组 (Count Subarrays Where Max Element Appears at Least K Times)](https://leetcode.cn/problems/count-subarrays-where-max-element-appears-at-least-k-times/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-where-max-element-appears-at-least-k-times/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/description/) | 源码：[JavaScript](./2962%20Count%20Subarrays%20Where%20Max%20Element%20Appears%20at%20Least%20K%20Times.js) · [Go](./2962%20Count%20Subarrays%20Where%20Max%20Element%20Appears%20at%20Least%20K%20Times.go) · [Rust](./2962%20Count%20Subarrays%20Where%20Max%20Element%20Appears%20at%20Least%20K%20Times.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个 <strong>正整数</strong> <code>k</code> 。</p>

<p>请你统计有多少满足 「&nbsp;<code>nums</code> 中的 <strong>最大</strong> 元素」至少出现 <code>k</code> 次的子数组，并返回满足这一条件的子数组的数目。</p>

<p>子数组是数组中的一个连续元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,2,3,3], k = 2
<strong>输出：</strong>6
<strong>解释：</strong>包含元素 3 至少 2 次的子数组为：[1,3,2,3]、[1,3,2,3,3]、[3,2,3]、[3,2,3,3]、[2,3,3] 和 [3,3] 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,4,2,1], k = 3
<strong>输出：</strong>0
<strong>解释：</strong>没有子数组包含元素 4 至少 3 次。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 子数组须包含全局最大值至少 $k$ 次。 $n \le 10^5$，不能枚举。固定左端后，使窗口内 $mx$ 出现次数达到 $k$ 的最小右端单调，其后所有右端都合法。
>
> 双指针维护 $\textit{cnt}$，左端每进一步就尽可能右移 $j$，把 $n-j+1$ 加入答案，再扣掉离开窗口的 $mx$。

不妨记数组中的最大值为 $mx$。

我们用两个指针 $i$ 和 $j$ 维护一个滑动窗口，使得 $[i, j)$ 之间的子数组中，有 $k$ 个元素等于 $mx$。如果我们固定左端点 $i$，那么所有大于等于 $j-1$ 的右端点都满足条件，一共有 $n - (j - 1)$ 个。

因此，我们枚举左端点 $i$，用指针 $j$ 维护右端点，用一个变量 $\textit{cnt}$ 记录当前窗口中等于 $mx$ 的元素个数，当 $\textit{cnt}$ 大于等于 $k$ 时，我们就找到了满足条件的子数组，将答案增加 $n - (j - 1)$。然后我们更新 $\textit{cnt}$，继续枚举下一个左端点。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A subarray must contain the global maximum at least $k$ times. $n \le 10^5$ forbids enumeration. For a fixed left end, the earliest right end that gathers $k$ copies of $mx$ is monotone, and every later right end stays valid.
>
> Two pointers maintain $\textit{cnt}$. After each left step, advance $j$ as needed, add $n-j+1$, then drop the leaving $mx$.

Let's denote the maximum value in the array as $mx$.

We use two pointers $i$ and $j$ to maintain a sliding window, such that in the subarray between $[i, j)$, there are $k$ elements equal to $mx$. If we fix the left endpoint $i$, then all right endpoints greater than or equal to $j-1$ meet the condition, totaling $n - (j - 1)$.

Therefore, we enumerate the left endpoint $i$, use the pointer $j$ to maintain the right endpoint, use a variable $\textit{cnt}$ to record the number of elements equal to $mx$ in the current window. When $\textit{cnt}$ is greater than or equal to $k$, we have found a subarray that meets the condition, and we increase the answer by $n - (j - 1)$. Then we update $\textit{cnt}$ and continue to enumerate the next left endpoint.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["求数组最大值 mx，设右指针 j=0、cnt=0、ans=0"]
    A --> B["固定左端 x，右移 j 直到 cnt ≥ k 或 j=n"]
    B --> C{"cnt 小于 k?"}
    C -->|"是"| Z(["返回 ans"])
    C -->|"否"| D["ans 累加合法右端点数量 n-j+1"]
    D --> E["左端移出 x：若 x=mx 则 cnt--，推进下一左端"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2962 Count Subarrays Where Max Element Appears at Least K Times.js](./2962%20Count%20Subarrays%20Where%20Max%20Element%20Appears%20at%20Least%20K%20Times.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countSubarrays(nums, k) {
    const mx = Math.max(...nums);
    const n = nums.length;
    let [cnt, j] = [
        0,
        0
    ];
    let ans = 0;
    for (const x of nums){
        for(; j < n && cnt < k; ++j){
            cnt += nums[j] === mx ? 1 : 0;
        }
        if (cnt < k) {
            break;
        }
        ans += n - j + 1;
        cnt -= x === mx ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[2962 Count Subarrays Where Max Element Appears at Least K Times.go](./2962%20Count%20Subarrays%20Where%20Max%20Element%20Appears%20at%20Least%20K%20Times.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/description/

func countSubarrays(nums []int, k int) (ans int64) {
	mx := slices.Max(nums)
	n := len(nums)
	cnt, j := 0, 0
	for _, x := range nums {
		for ; j < n && cnt < k; j++ {
			if nums[j] == mx {
				cnt++
			}
		}
		if cnt < k {
			break
		}
		ans += int64(n - j + 1)
		if x == mx {
			cnt--
		}
	}
	return
}
```

### Rust

> 源码：[2962 Count Subarrays Where Max Element Appears at Least K Times.rs](./2962%20Count%20Subarrays%20Where%20Max%20Element%20Appears%20at%20Least%20K%20Times.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, k: i32) -> i64 {
        let mx = *nums.iter().max().unwrap();
        let n = nums.len();
        let mut ans = 0i64;
        let mut cnt = 0;
        let mut j = 0;

        for &x in &nums {
            while j < n && cnt < k {
                if nums[j] == mx {
                    cnt += 1;
                }
                j += 1;
            }

            if cnt < k {
                break;
            }

            ans += (n - j + 1) as i64;

            if x == mx {
                cnt -= 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2962](https://leetcode.cn/problems/count-subarrays-where-max-element-appears-at-least-k-times/description/) · [LeetCode #2962](https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/description/)。
