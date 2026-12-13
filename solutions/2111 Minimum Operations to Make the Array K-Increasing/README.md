# [2111. 使数组 K 递增的最少操作次数 (Minimum Operations to Make the Array K-Increasing)](https://leetcode.cn/problems/minimum-operations-to-make-the-array-k-increasing/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-the-array-k-increasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/description/) | 源码：[JavaScript](./2111%20Minimum%20Operations%20to%20Make%20the%20Array%20K-Increasing.js) · [Go](./2111%20Minimum%20Operations%20to%20Make%20the%20Array%20K-Increasing.go) · [Rust](./2111%20Minimum%20Operations%20to%20Make%20the%20Array%20K-Increasing.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始包含 <code>n</code>&nbsp;个正整数的数组&nbsp;<code>arr</code>&nbsp;，和一个正整数&nbsp;<code>k</code>&nbsp;。</p>

<p>如果对于每个满足&nbsp;<code>k &lt;= i &lt;= n-1</code>&nbsp;的下标&nbsp;<code>i</code>&nbsp;，都有&nbsp;<code>arr[i-k] &lt;= arr[i]</code>&nbsp;，那么我们称&nbsp;<code>arr</code>&nbsp;是 <strong>K</strong>&nbsp;<strong>递增</strong> 的。</p>

<ul>
	<li>比方说，<code>arr = [4, 1, 5, 2, 6, 2]</code>&nbsp;对于&nbsp;<code>k = 2</code>&nbsp;是 K 递增的，因为：
    <ul>
    	<li><code>arr[0] &lt;= arr[2] (4 &lt;= 5)</code></li>
    	<li><code>arr[1] &lt;= arr[3] (1 &lt;= 2)</code></li>
    	<li><code>arr[2] &lt;= arr[4] (5 &lt;= 6)</code></li>
    	<li><code>arr[3] &lt;= arr[5] (2 &lt;= 2)</code></li>
    </ul>
    </li>
    <li>但是，相同的数组&nbsp;<code>arr</code>&nbsp;对于&nbsp;<code>k = 1</code>&nbsp;不是 K 递增的（因为&nbsp;<code>arr[0] &gt; arr[1]</code>），对于&nbsp;<code>k = 3</code>&nbsp;也不是 K 递增的（因为&nbsp;<code>arr[0] &gt; arr[3]</code>&nbsp;）。</li>

</ul>

<p>每一次 <strong>操作</strong>&nbsp;中，你可以选择一个下标&nbsp;<code>i</code> 并将&nbsp;<code>arr[i]</code> <strong>改成任意&nbsp;</strong>正整数。</p>

<p>请你返回对于给定的 <code>k</code>&nbsp;，使数组变成 K 递增的 <strong>最少操作次数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>arr = [5,4,3,2,1], k = 1
<b>输出：</b>4
<strong>解释：
</strong>对于 k = 1 ，数组最终必须变成非递减的。
可行的 K 递增结果数组为 [5,<em><strong>6</strong></em>,<em><strong>7</strong></em>,<em><strong>8</strong></em>,<em><strong>9</strong></em>]，[<em><strong>1</strong></em>,<em><strong>1</strong></em>,<em><strong>1</strong></em>,<em><strong>1</strong></em>,1]，[<em><strong>2</strong></em>,<em><strong>2</strong></em>,3,<em><strong>4</strong></em>,<em><strong>4</strong></em>] 。它们都需要 4 次操作。
次优解是将数组变成比方说 [<em><strong>6</strong></em>,<em><strong>7</strong></em>,<em><strong>8</strong></em>,<em><strong>9</strong></em>,<em><strong>10</strong></em>] ，因为需要 5 次操作。
显然我们无法使用少于 4 次操作将数组变成 K 递增的。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>arr = [4,1,5,2,6,2], k = 2
<b>输出：</b>0
<strong>解释：</strong>
这是题目描述中的例子。
对于每个满足 2 &lt;= i &lt;= 5 的下标 i ，有 arr[i-2] &lt;=<b> </b>arr[i] 。
由于给定数组已经是 K 递增的，我们不需要进行任何操作。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [4,1,5,2,6,2], k = 3
<b>输出：</b>2
<strong>解释：</strong>
下标 3 和 5 是仅有的 3 &lt;= i &lt;= 5 且不满足 arr[i-3] &lt;= arr[i] 的下标。
将数组变成 K 递增的方法之一是将 arr[3] 变为 4 ，且将 arr[5] 变成 5 。
数组变为 [4,1,5,<em><strong>4</strong></em>,6,<em><strong>5</strong></em>] 。
可能有其他方法将数组变为 K 递增的，但没有任何一种方法需要的操作次数小于 2 次。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arr[i], k &lt;= arr.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $k$-递增只约束下标模 $k$ 相同的子序列，这 $k$ 组互不影响，操作数之和即为答案。对一组而言，一次操作可改任意元素，最少修改次数等于长度减去最长非递减子序列长度。
>
> $n\le 10^5$，对每组求 LDS 若用 $O(L^2)$ 动态规划会超时。非递减允许相等，可用 $\texttt{bisect\_right}$ 维护堆叠数组，在 $O(L \log L)$ 内得到最长非递减长度。
>
> 为此对 $i=0,\ldots,k-1$ 分别处理 $\textit{arr}[i::k]$，将「组长度减去 LIS 长度」求和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $k$-increasing only constrains subsequences whose indices share the same residue modulo $k$. The $k$ groups are independent, and the answer is the sum of their operation counts. In one group, an operation may rewrite any value, so the minimum edits equal the length minus the longest non-decreasing subsequence.
>
> With $n\le 10^5$, a quadratic LIS on each group is too slow. Ties are allowed, so $\texttt{bisect\_right}$ on a patience array computes the longest non-decreasing length in $O(L \log L)$.
>
> We therefore process $\textit{arr}[i::k]$ for each $i<k$ and sum “group length minus LIS length”.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与 k, 初始化最长保留和 keep = 0"]) --> A["按下标模 k 分组 i = 0..k-1 提取子序列"]
    A --> B["遍历组内元素 x, 在非递减 tail 数组二分找大于 x 的首位置"]
    B --> C{"找到位置?"}
    C -->|"是"| D["用 x 替换 tail[pos]"]
    C -->|"否"| E["将 x 追加到 tail 末尾"]
    D --> F["本组结束后累加 keep += tail.length"]
    E --> F
    F --> Z(["全部处理完, 返回 arr.length - keep"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2111 Minimum Operations to Make the Array K-Increasing.js](./2111%20Minimum%20Operations%20to%20Make%20the%20Array%20K-Increasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var kIncreasing = function(arr, k) {
  let result = 0;
  for (let i = 0; i < k; i++) {
    const subsequence = [];
    for (let j = i; j < arr.length; j += k) {
      subsequence.push(arr[j]);
    }
    result += longestNonDecreasingSubsequence(subsequence);
  }

  return result;

  function longestNonDecreasingSubsequence(nums) {
    const tails = [];
    for (const num of nums) {
      let left = 0;
      let right = tails.length;
      while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (tails[mid] <= num) {
          left = mid + 1;
        } else {
          right = mid;
        }
      }
      tails[left] = num;
    }
    return nums.length - tails.length;
  }
};
```

### Go

> 源码：[2111 Minimum Operations to Make the Array K-Increasing.go](./2111%20Minimum%20Operations%20to%20Make%20the%20Array%20K-Increasing.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/description/

func kIncreasing(arr []int, k int) int {
	searchRight := func(arr []int, x int) int {
		left, right := 0, len(arr)
		for left < right {
			mid := (left + right) >> 1
			if arr[mid] > x {
				right = mid
			} else {
				left = mid + 1
			}
		}
		return left
	}

	lis := func(arr []int) int {
		var t []int
		for _, x := range arr {
			idx := searchRight(t, x)
			if idx == len(t) {
				t = append(t, x)
			} else {
				t[idx] = x
			}
		}
		return len(arr) - len(t)
	}

	n := len(arr)
	ans := 0
	for i := 0; i < k; i++ {
		var t []int
		for j := i; j < n; j += k {
			t = append(t, arr[j])
		}
		ans += lis(t)
	}
	return ans
}
```

### Rust

> 源码：[2111 Minimum Operations to Make the Array K-Increasing.rs](./2111%20Minimum%20Operations%20to%20Make%20the%20Array%20K-Increasing.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/description/

use std::num::NonZeroUsize;

impl Solution {
    pub fn k_increasing(arr: Vec<i32>, k: i32) -> i32 {
        let k = NonZeroUsize::new(k.cast_unsigned() as _).unwrap();
        let mut lengths = Vec::new();
        let mut iter = arr.iter();
        let mut result = 0;

        for _ in 0..k.get() {
            let iter_2 = iter.clone().step_by(k.get());

            result += iter_2.len() as u32;

            for &num in iter_2 {
                let num = num.cast_unsigned();
                let i = lengths.partition_point(|&x| x <= num);

                if let Some(value) = lengths.get_mut(i) {
                    *value = num;
                } else {
                    lengths.push(num);
                }
            }

            result -= lengths.len() as u32;
            lengths.clear();
            iter.next();
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2111](https://leetcode.cn/problems/minimum-operations-to-make-the-array-k-increasing/description/) · [LeetCode #2111](https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/description/)。
