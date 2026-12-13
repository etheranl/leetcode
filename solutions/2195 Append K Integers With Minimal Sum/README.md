# [2195. 向数组中追加 K 个整数 (Append K Integers With Minimal Sum)](https://leetcode.cn/problems/append-k-integers-with-minimal-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/append-k-integers-with-minimal-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/append-k-integers-with-minimal-sum/description/) | 源码：[JavaScript](./2195%20Append%20K%20Integers%20With%20Minimal%20Sum.js) · [Go](./2195%20Append%20K%20Integers%20With%20Minimal%20Sum.go) · [Rust](./2195%20Append%20K%20Integers%20With%20Minimal%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。请你向 <code>nums</code> 中追加 <code>k</code> 个 <strong>未</strong> 出现在 <code>nums</code> 中的、<strong>互不相同</strong> 的 <strong>正</strong> 整数，并使结果数组的元素和 <strong>最小</strong> 。</p>

<p>返回追加到 <code>nums</code> 中的 <code>k</code> 个整数之和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,4,25,10,25], k = 2
<strong>输出：</strong>5
<strong>解释：</strong>在该解法中，向数组中追加的两个互不相同且未出现的正整数是 2 和 3 。
nums 最终元素和为 1 + 4 + 25 + 10 + 25 + 2 + 3 = 70 ，这是所有情况中的最小值。
所以追加到数组中的两个整数之和是 2 + 3 = 5 ，所以返回 5 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [5,6], k = 6
<strong>输出：</strong>25
<strong>解释：</strong>在该解法中，向数组中追加的两个互不相同且未出现的正整数是 1 、2 、3 、4 、7 和 8 。
nums 最终元素和为 5 + 6 + 1 + 2 + 3 + 4 + 7 + 8 = 36 ，这是所有情况中的最小值。
所以追加到数组中的两个整数之和是 1 + 2 + 3 + 4 + 7 + 8 = 25 ，所以返回 25 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心 + 数学

> **思考**
>
> 在正整数中选出 $k$ 个未出现在 $\textit{nums}$ 里的数，使其和最小。应取最小的 $k$ 个缺失正整数。若从 $1$ 起逐个判断是否在集合中，当 $k$ 与 $\textit{nums}$ 中的空洞都很大时循环次数过多。
>
> 排序并加上哨兵 $0$ 与 $2\times 10^9$ 后，相邻值 $(a,b)$ 之间有一段连续缺失。取其中前 $\min(k,b-a-1)$ 个数，其和为等差数列，一次 $O(1)$ 加入答案。
>
> 从左到右消耗 $k$ 即可。

我们不妨向数组中加入两个哨兵节点，分别为 $0$ 和 $2 \times 10^9$。

然后我们对数组进行排序，那么对于数组中的任意两个相邻的元素 $a$ 和 $b$，区间 $[a+1, b-1]$ 中的整数都是未出现在数组中的，我们可以将这些整数加入到数组中。

因此，我们从小到大遍历数组中的相邻元素对 $(a, b)$，对于每个相邻元素对，我们计算区间 $[a+1, b-1]$ 中的整数个数 $m$，那么这 $m$ 个整数的和为 $\frac{m \times (a+1 + a+m)}{2}$，我们将这个和累加到答案中，并将 $k$ 减去 $m$。如果 $k$ 减到 $0$，我们就可以停止遍历了，返回答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy + Mathematics

> **Thinking**
>
> Append $k$ missing positive integers with minimum sum, i.e., the $k$ smallest positives absent from $\textit{nums}$. Walking from $1$ and testing membership can loop too long when $k$ and the gaps are large.
>
> Sort with sentinels $0$ and $2\times 10^9$. Each adjacent pair $(a,b)$ leaves a contiguous hole; take the first $\min(k,b-a-1)$ integers, whose sum is an arithmetic series.
>
> Consume $k$ from left to right.

We can add two sentinel nodes to the array, which are $0$ and $2 \times 10^9$.

Then we sort the array. For any two adjacent elements $a$ and $b$ in the array, the integers in the interval $[a+1, b-1]$ do not appear in the array, and we can add these integers to the array.

Therefore, we traverse the adjacent element pairs $(a, b)$ in the array from small to large. For each adjacent element pair, we calculate the number of integers $m$ in the interval $[a+1, b-1]$. The sum of these $m$ integers is $\frac{m \times (a+1 + a+m)}{2}$. We add this sum to the answer and subtract $m$ from $k$. If $k$ is reduced to $0$, we can stop the traversal and return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["加入哨兵 0 与 2e9 后升序排序 nums"]
    A --> B["遍历相邻元素区间 (nums[i], nums[i+1])"]
    B --> C["计算当前间隙可取个数 m = min(k, max(0, nums[i+1] - nums[i] - 1))"]
    C --> D["用等差数列公式累加 m 个连续缺失数之和，k 减 m"]
    D --> E{"k 大于 0 且未扫完?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回最小总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2195 Append K Integers With Minimal Sum.js](./2195%20Append%20K%20Integers%20With%20Minimal%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/append-k-integers-with-minimal-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minimalKSum(nums, k) {
    nums.push(...[
        0,
        2 * 10 ** 9
    ]);
    nums.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < nums.length - 1; ++i){
        const m = Math.max(0, Math.min(k, nums[i + 1] - nums[i] - 1));
        ans += Number(BigInt(nums[i] + 1 + nums[i] + m) * BigInt(m) / BigInt(2));
        k -= m;
    }
    return ans;
}
```

### Go

> 源码：[2195 Append K Integers With Minimal Sum.go](./2195%20Append%20K%20Integers%20With%20Minimal%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/append-k-integers-with-minimal-sum/description/

func minimalKSum(nums []int, k int) (ans int64) {
	nums = append(nums, []int{0, 2e9}...)
	sort.Ints(nums)
	for i, b := range nums[1:] {
		a := nums[i]
		m := max(0, min(k, b-a-1))
		ans += int64(a+1+a+m) * int64(m) / 2
		k -= m
	}
	return ans
}
```

### Rust

> 源码：[2195 Append K Integers With Minimal Sum.rs](./2195%20Append%20K%20Integers%20With%20Minimal%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/append-k-integers-with-minimal-sum/description/

impl Solution {
    pub fn minimal_k_sum(nums: Vec<i32>, k: i32) -> i64 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut k = u64::from(k.cast_unsigned());

        nums.sort_unstable();

        let mut prev = 0;
        let mut candidate = k * (k + 1) / 2;

        for num in nums {
            if num != prev {
                if num <= k as u32 {
                    k += 1;
                    candidate += k - u64::from(num);
                } else {
                    break;
                }

                prev = num;
            }
        }

        candidate as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2195](https://leetcode.cn/problems/append-k-integers-with-minimal-sum/description/) · [LeetCode #2195](https://leetcode.com/problems/append-k-integers-with-minimal-sum/description/)。
