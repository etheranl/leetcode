# [1300. 转变数组后最接近目标值的数组和 (Sum of Mutated Array Closest to Target)](https://leetcode.cn/problems/sum-of-mutated-array-closest-to-target/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-mutated-array-closest-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/description/) | 源码：[JavaScript](./1300%20Sum%20of%20Mutated%20Array%20Closest%20to%20Target.js) · [Go](./1300%20Sum%20of%20Mutated%20Array%20Closest%20to%20Target.go) · [Rust](./1300%20Sum%20of%20Mutated%20Array%20Closest%20to%20Target.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code> 和一个目标值&nbsp;<code>target</code> ，请你返回一个整数&nbsp;<code>value</code>&nbsp;，使得将数组中所有大于&nbsp;<code>value</code> 的值变成&nbsp;<code>value</code> 后，数组的和最接近&nbsp; <code>target</code>&nbsp;（最接近表示两者之差的绝对值最小）。</p>

<p>如果有多种使得和最接近&nbsp;<code>target</code>&nbsp;的方案，请你返回这些整数中的最小值。</p>

<p>请注意，答案不一定是&nbsp;<code>arr</code> 中的数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [4,9,3], target = 10
<strong>输出：</strong>3
<strong>解释：</strong>当选择 value 为 3 时，数组会变成 [3, 3, 3]，和为 9 ，这是最接近 target 的方案。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [2,3,5], target = 10
<strong>输出：</strong>5
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [60864,25176,27249,21296,20204], target = 56803
<strong>输出：</strong>11361
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10^4</code></li>
	<li><code>1 &lt;= arr[i], target &lt;= 10^5</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 前缀和 + 二分查找 + 枚举

> **思考**
>
> 若对每个候选 $\textit{value}$ 都扫描一遍数组求转变后的和，则复杂度为 $O(n \times M)$。其中 $n \le 10^4$、 $M \le 10^5$，难以稳定通过。
>
> 转变后的和只取决于「不超过 $\textit{value}$ 的部分原样保留、超过的部分一律改成 $\textit{value}$」。将数组排序后，分界点是一段前缀，可用二分定位，前缀和一次算出保留部分。因此按 $0$ 到 $\max(\textit{arr})$ 枚举 $\textit{value}$，每次 $O(\log n)$ 求转变和并维护与 $\textit{target}$ 的最小绝对差；差值相同时取更小的 $\textit{value}$。

我们注意到，题目中要把所有大于 $\textit{value}$ 的值变成 $\textit{value}$，并且求和，因此我们可以考虑先对数组 $\textit{arr}$ 进行排序，然后求出前缀和数组 $s$，其中 $s[i]$ 表示数组前 $i$ 个元素之和。

接下来，我们可以从小到大枚举所有 $\textit{value}$ 值，对于每个 $\textit{value}$，我们可以通过二分查找找到数组中第一个大于 $\textit{value}$ 的元素的下标 $i$，此时数组中大于 $\textit{value}$ 的元素个数为 $n - i$，因此数组中小于等于 $\textit{value}$ 的元素个数为 $i$，此时数组中小于等于 $\textit{value}$ 的元素之和为 $s[i]$，数组中大于 $\textit{value}$ 的元素之和为 $(n - i) \times \textit{value}$，因此数组中所有元素之和为 $s[i] + (n - i) \times \textit{value}$。如果 $s[i] + (n - i) \times \textit{value}$ 与 $\textit{target}$ 的差的绝对值小于当前的最小差值 `diff`，则更新 `diff` 和 `ans`。

枚举完所有 $\textit{value}$ 后，即可得到最终答案 `ans`。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Prefix Sum + Binary Search + Enumeration

> **Thinking**
>
> Scanning the array for every candidate $\textit{value}$ costs $O(n \times M)$. With $n \le 10^4$ and $M \le 10^5$, that is too slow.
>
> The mutated sum depends only on keeping values at most $\textit{value}$ and replacing the rest by $\textit{value}$. After sorting, that split is a prefix: binary search finds the cut, and a prefix-sum array evaluates the kept part. Enumerating $\textit{value}$ from $0$ to $\max(\textit{arr})$ then costs $O(\log n)$ per candidate; we keep the value whose mutated sum is closest to $\textit{target}$, breaking ties toward the smaller value.

We notice that the problem requires changing all values greater than $\textit{value}$ to $\textit{value}$ and then summing them up. Therefore, we can consider sorting the array $\textit{arr}$ first, and then calculating the prefix sum array $s$, where $s[i]$ represents the sum of the first $i$ elements of the array.

Next, we can enumerate all $\textit{value}$ values from smallest to largest. For each $\textit{value}$, we can use binary search to find the index $i$ of the first element in the array that is greater than $\textit{value}$. At this point, the number of elements in the array greater than $\textit{value}$ is $n - i$, so the number of elements in the array less than or equal to $\textit{value}$ is $i$. The sum of the elements in the array less than or equal to $\textit{value}$ is $s[i]$, and the sum of the elements in the array greater than $\textit{value}$ is $(n - i) \times \textit{value}$. Therefore, the sum of all elements in the array is $s[i] + (n - i) \times \textit{value}$. If the absolute difference between $s[i] + (n - i) \times \textit{value}$ and $\textit{target}$ is less than the current minimum difference `diff`, update `diff` and `ans`.

After enumerating all $\textit{value}$ values, we can get the final answer `ans`.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与 target"]) --> A["将 arr 升序排序, 前缀和 pre = 0"]
    A --> B["遍历位置 i, 剩余元素数 rem = n - i"]
    B --> C["计算剩余所需均值 avg = (target - pre) / rem"]
    C --> D{"avg ≤ arr[i]?"}
    D -->|"是"| E(["按小数四舍五入规则取整返回 value"])
    D -->|"否"| F["累加 pre += arr[i], 继续下一个 i"]
    F --> B
    B -->|"遍历结束"| Z(["返回最大值 arr[n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1300 Sum of Mutated Array Closest to Target.js](./1300%20Sum%20of%20Mutated%20Array%20Closest%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/description/
 */

/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var findBestValue = function(arr, target) {
  arr.sort((a, b) => a - b);
  let prefixSum = 0;
  const length = arr.length;

  for (let i = 0; i < length; i++) {
    const remaining = length - i;
    const avg = (target - prefixSum) / remaining;

    if (avg <= arr[i]) {
      const floorVal = Math.floor(avg);
      const ceilVal = Math.ceil(avg);
      const floorSum = prefixSum + floorVal * remaining;
      const ceilSum = prefixSum + ceilVal * remaining;

      return Math.abs(floorSum - target) <= Math.abs(ceilSum - target) ? floorVal : ceilVal;
    }

    prefixSum += arr[i];
  }

  return arr[length - 1];
};
```

### Go

> 源码：[1300 Sum of Mutated Array Closest to Target.go](./1300%20Sum%20of%20Mutated%20Array%20Closest%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/description/

func findBestValue(arr []int, target int) (ans int) {
	sort.Ints(arr)
	n := len(arr)
	s := make([]int, n+1)
	mx := slices.Max(arr)
	for i, x := range arr {
		s[i+1] = s[i] + x
	}
	diff := 1 << 30
	for value := 0; value <= mx; value++ {
		i := sort.SearchInts(arr, value+1)
		d := abs(s[i] + (n-i)*value - target)
		if diff > d {
			diff = d
			ans = value
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1300 Sum of Mutated Array Closest to Target.rs](./1300%20Sum%20of%20Mutated%20Array%20Closest%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn find_best_value(arr: Vec<i32>, target: i32) -> i32 {
        let mut queue = arr.into_iter().map(Reverse).collect::<BinaryHeap<_>>();
        let mut required = target;
        let mut remaining = queue.len() as i32;
        let mut prev = 0;

        while let Some(Reverse(value)) = queue.pop() {
            if value * remaining >= required {
                let candidate = required / remaining;

                return if (candidate * 2 + 1) * remaining < required * 2 {
                    candidate + 1
                } else {
                    candidate
                };
            }

            required -= value;
            remaining -= 1;
            prev = value;
        }

        prev
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1300](https://leetcode.cn/problems/sum-of-mutated-array-closest-to-target/description/) · [LeetCode #1300](https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/description/)。
