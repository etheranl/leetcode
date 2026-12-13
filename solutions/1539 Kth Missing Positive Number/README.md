# [1539. 第 k 个缺失的正整数 (Kth Missing Positive Number)](https://leetcode.cn/problems/kth-missing-positive-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-missing-positive-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-missing-positive-number/description/) | 源码：[JavaScript](./1539%20Kth%20Missing%20Positive%20Number.js) · [Go](./1539%20Kth%20Missing%20Positive%20Number.go) · [Rust](./1539%20Kth%20Missing%20Positive%20Number.rs)

## 题目描述

<p>给你一个 <strong>严格升序排列</strong>&nbsp;的正整数数组 <code>arr</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>请你找到这个数组里第&nbsp;<code>k</code>&nbsp;个缺失的正整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [2,3,4,7,11], k = 5
<strong>输出：</strong>9
<strong>解释：</strong>缺失的正整数包括 [1,5,6,8,9,10,12,13,...] 。第 5 个缺失的正整数为 9 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,4], k = 2
<strong>输出：</strong>6
<strong>解释：</strong>缺失的正整数包括 [5,6,7,...] 。第 2 个缺失的正整数为 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 1000</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
	<li>对于所有&nbsp;<code>1 &lt;= i &lt; j &lt;= arr.length</code>&nbsp;的 <code>i</code>&nbsp;和 <code>j</code> 满足&nbsp;<code>arr[i] &lt; arr[j]</code>&nbsp;</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<p>你可以设计一个时间复杂度小于 O(n) 的算法解决此问题吗？</p>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 有序正数组中求第 $k$ 个缺失正整数。线性扫描在 $n$ 与 $k$ 同阶时可行，但缺失个数 $\textit{arr}[i]-i-1$ 随 $i$ 单调，适合二分。
>
> 若 $\textit{arr}[0]>k$，答案就是 $k$。否则二分第一个「缺失数 $\ge k$」的位置 $\textit{left}$，其左侧 $\textit{arr}[\textit{left}-1]$ 处已缺失 $\textit{arr}[\textit{left}-1]-(\textit{left}-1)-1$ 个，再向后补 $k$ 与该值的差即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The array is a sorted subset of the positives; we want the $k$-th missing one. A linear scan works when $n$ and $k$ are moderate, but the missing count $\textit{arr}[i]-i-1$ is monotone in $i$, so we can binary-search.
>
> If $\textit{arr}[0]>k$ the answer is $k$. Otherwise search for the first index whose missing count is at least $k$. Just before that index, $\textit{arr}[\textit{left}-1]$ has already skipped $\textit{arr}[\textit{left}-1]-(\textit{left}-1)-1$ positives; adding the remaining gap yields the $k$-th missing value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入升序数组 arr 与 k"]) --> A["置二分边界 left = 0, right = n - 1"]
    A --> B{"left ≤ right?"}
    B -->|"是"| C["取 mid，计算左侧缺失正整数 count = arr[mid] - mid - 1"]
    C --> D{"count 小于 k?"}
    D -->|"是"| E["目标在右侧，left = mid + 1"]
    D -->|"否"| F["目标在左侧，right = mid - 1"]
    E --> B
    F --> B
    B -->|"否"| Z(["返回第 k 个缺失正整数 left + k"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1539 Kth Missing Positive Number.js](./1539%20Kth%20Missing%20Positive%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-missing-positive-number/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const count = arr[mid] - mid - 1;

    if (count < k) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return left + k;
};
```

### Go

> 源码：[1539 Kth Missing Positive Number.go](./1539%20Kth%20Missing%20Positive%20Number.go)

```go
// @desc see:https://leetcode.com/problems/kth-missing-positive-number/description/

func findKthPositive(arr []int, k int) int {
	if arr[0] > k {
		return k
	}
	left, right := 0, len(arr)
	for left < right {
		mid := (left + right) >> 1
		if arr[mid]-mid-1 >= k {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return arr[left-1] + k - (arr[left-1] - (left - 1) - 1)
}
```

### Rust

> 源码：[1539 Kth Missing Positive Number.rs](./1539%20Kth%20Missing%20Positive%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-missing-positive-number/description/

impl Solution {
    pub fn find_kth_positive(arr: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned();
        let mut left = 0;
        let mut right = arr.len();

        while left < right {
            let middle = usize::midpoint(left, right);
            let missing = arr[middle].cast_unsigned() - (middle as u32 + 1);

            if missing < k {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        left as i32 + k as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1539](https://leetcode.cn/problems/kth-missing-positive-number/description/) · [LeetCode #1539](https://leetcode.com/problems/kth-missing-positive-number/description/)。
