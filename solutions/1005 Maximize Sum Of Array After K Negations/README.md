# [1005. K 次取反后最大化的数组和 (Maximize Sum Of Array After K Negations)](https://leetcode.cn/problems/maximize-sum-of-array-after-k-negations/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-sum-of-array-after-k-negations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/description/) | 源码：[JavaScript](./1005%20Maximize%20Sum%20Of%20Array%20After%20K%20Negations.js) · [Go](./1005%20Maximize%20Sum%20Of%20Array%20After%20K%20Negations.go) · [Rust](./1005%20Maximize%20Sum%20Of%20Array%20After%20K%20Negations.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> ，按以下方法修改该数组：</p>

<ul>
	<li>选择某个下标 <code>i</code>&nbsp;并将 <code>nums[i]</code> 替换为 <code>-nums[i]</code> 。</li>
</ul>

<p>重复这个过程恰好 <code>k</code> 次。可以多次选择同一个下标 <code>i</code> 。</p>

<p>以这种方式修改数组后，返回数组 <strong>可能的最大和</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,2,3], k = 1
<strong>输出：</strong>5
<strong>解释：</strong>选择下标 1 ，nums 变为 [4,-2,3] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,-1,0,2], k = 3
<strong>输出：</strong>6
<strong>解释：</strong>选择下标 (1, 2, 2) ，nums 变为 [3,1,0,2] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,-3,-1,5,-4], k = 2
<strong>输出：</strong>13
<strong>解释：</strong>选择下标 (1, 4) ，nums 变为 [2,3,-1,5,4] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 计数

> **思考**
>
> 每次取当前最小元素取反并重复 $k$ 次可以得到最优解， $n$ 与 $k$ 均不超过 $10^4$，但反复找最小值需要额外的选择结构。元素范围只有 $[-100,100]$，不必在原数组上排序。
>
> 为使总和最大，应优先把绝对值最大的负数翻成正数；若次数用尽后仍剩奇数次且没有 $0$，则必须再翻一次最小的正数。
>
> 用计数数组按 $-100$ 到 $-1$ 依次消耗翻转次数，再在必要时对最小正数补一次翻转，最后按频次加权求和。

我们观察发现，要使得数组的和尽可能大，就应该尽可能地将数组中的最小负数变成正数。

而题目中元素的范围为 $[-100,100]$，因此，我们可以先用哈希表 $\textit{cnt}$ 统计数组 $\textit{nums}$ 中每个元素出现的次数。接着从 $-100$ 开始遍历 $x$，如果哈希表中存在 $x$，那么我们取 $m = \min(\textit{cnt}[x], k)$ 作为元素 $x$ 取反的个数，然后我们将 $\textit{cnt}[x]$ 减去 $m$，将 $\textit{cnt}[-x]$ 加上 $m$，并将 $k$ 减去 $m$。如果 $k$ 为 $0$，说明操作已经结束，直接退出循环即可。

如果 $k$ 仍然为奇数，且 $\textit{cnt}[0]=0$，那么我们还需要取 $\textit{cnt}$ 中最小的一个正数 $x$，将 $\textit{cnt}[x]$ 减去 $1$，将 $\textit{cnt}[-x]$ 加上 $1$。

最后，我们遍历哈希表 $\textit{cnt}$，将 $x$ 与 $\textit{cnt}[x]$ 相乘的结果累加，即为答案。

时间复杂度 $O(n + M)$，空间复杂度 $O(M)$。其中 $n$ 和 $M$ 分别为数组 $\textit{nums}$ 的长度和 $\textit{nums}$ 的数据范围大小。

## Solution Explanation (English)

### Solution 1: Greedy + Counting

> **Thinking**
>
> Repeatedly negating the current minimum $k$ times is optimal. Both $n$ and $k$ are at most $10^4$, but finding the minimum each time needs an extra selection structure. Values lie in $[-100,100]$, so we need not sort the original array.
>
> To maximize the sum we should flip the most negative numbers first. If an odd number of flips remain and there is no zero, the smallest positive value must be flipped once more.
>
> A frequency map consumes flips from $-100$ to $-1$, optionally flips the smallest positive, and finally sums value times count.

We observe that to maximize the sum of the array, we should try to turn the smallest negative numbers into positive numbers.

Given that the range of elements is $[-100, 100]$, we can use a hash table $\textit{cnt}$ to count the occurrences of each element in the array $\textit{nums}$. Then, starting from $-100$, we iterate through $x$. If $x$ exists in the hash table, we take $m = \min(\textit{cnt}[x], k)$ as the number of times to negate the element $x$. We then subtract $m$ from $\textit{cnt}[x]$, add $m$ to $\textit{cnt}[-x]$, and subtract $m$ from $k$. If $k$ becomes $0$, the operation is complete, and we exit the loop.

If $k$ is still odd and $\textit{cnt}[0] = 0$, we need to take the smallest positive number $x$ in $\textit{cnt}$, subtract $1$ from $\textit{cnt}[x]$, and add $1$ to $\textit{cnt}[-x]$.

Finally, we traverse the hash table $\textit{cnt}$ and sum the products of $x$ and $\textit{cnt}[x]$ to get the answer.

The time complexity is $O(n + M)$, and the space complexity is $O(M)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the size of the data range of $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["用哈希表统计每个数值出现频次"]
    A --> B["从 -100 到 -1 依次将负数翻正并扣减 k"]
    B --> C{"剩余 k 为奇数且数组中无 0?"}
    C -->|"是"| D["将当前最小正数取反一次"]
    C -->|"否"| E["保留剩余元素符号不变"]
    D --> F["按频次加权求和"]
    E --> F
    F --> Z(["返回最大数组和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1005 Maximize Sum Of Array After K Negations.js](./1005%20Maximize%20Sum%20Of%20Array%20After%20K%20Negations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function largestSumAfterKNegations(nums, k) {
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    for(let x = -100; x < 0 && k > 0; ++x){
        if (cnt.get(x) > 0) {
            const m = Math.min(cnt.get(x) || 0, k);
            cnt.set(x, (cnt.get(x) || 0) - m);
            cnt.set(-x, (cnt.get(-x) || 0) + m);
            k -= m;
        }
    }
    if ((k & 1) === 1 && (cnt.get(0) || 0) === 0) {
        for(let x = 1; x <= 100; ++x){
            if (cnt.get(x) > 0) {
                cnt.set(x, (cnt.get(x) || 0) - 1);
                cnt.set(-x, (cnt.get(-x) || 0) + 1);
                break;
            }
        }
    }
    return Array.from(cnt.entries()).reduce((acc, [k, v])=>acc + k * v, 0);
}
```

### Go

> 源码：[1005 Maximize Sum Of Array After K Negations.go](./1005%20Maximize%20Sum%20Of%20Array%20After%20K%20Negations.go)

```go
// @desc see:https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/description/

func largestSumAfterKNegations(nums []int, k int) (ans int) {
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	for x := -100; x < 0 && k > 0; x++ {
		if cnt[x] > 0 {
			m := min(k, cnt[x])
			cnt[x] -= m
			cnt[-x] += m
			k -= m
		}
	}
	if k&1 == 1 && cnt[0] == 0 {
		for x := 1; x <= 100; x++ {
			if cnt[x] > 0 {
				cnt[x]--
				cnt[-x]++
				break
			}
		}
	}
	for x, v := range cnt {
		ans += x * v
	}
	return
}
```

### Rust

> 源码：[1005 Maximize Sum Of Array After K Negations.rs](./1005%20Maximize%20Sum%20Of%20Array%20After%20K%20Negations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/description/

impl Solution {
    pub fn largest_sum_after_k_negations(nums: Vec<i32>, k: i32) -> i32 {
        let mut nums = nums;
        let k = k as usize;
        let mut result = 0;

        nums.sort_unstable();

        let i = nums.partition_point(|&x| x < 0);

        let (left, right) = nums.split_at(k.min(i));

        for &x in left {
            result -= x;
        }

        for &x in right {
            result += x;
        }

        if k.checked_sub(i).is_some_and(|extra| extra % 2 != 0) {
            if let Some(&left_min) = left.last() {
                if let Some(&right_min) = right.first() {
                    result -= (-left_min).min(right_min) * 2;
                } else {
                    result += left_min * 2;
                }
            } else {
                result -= right.first().unwrap() * 2;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1005](https://leetcode.cn/problems/maximize-sum-of-array-after-k-negations/description/) · [LeetCode #1005](https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/description/)。
