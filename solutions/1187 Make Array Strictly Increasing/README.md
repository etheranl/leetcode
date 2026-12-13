# [1187. 使数组严格递增 (Make Array Strictly Increasing)](https://leetcode.cn/problems/make-array-strictly-increasing/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`排序`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/make-array-strictly-increasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-array-strictly-increasing/description/) | 源码：[JavaScript](./1187%20Make%20Array%20Strictly%20Increasing.js) · [Go](./1187%20Make%20Array%20Strictly%20Increasing.go) · [Rust](./1187%20Make%20Array%20Strictly%20Increasing.rs)

## 题目描述

<p>给你两个整数数组&nbsp;<code>arr1</code> 和 <code>arr2</code>，返回使&nbsp;<code>arr1</code>&nbsp;严格递增所需要的最小「操作」数（可能为 0）。</p>

<p>每一步「操作」中，你可以分别从 <code>arr1</code> 和 <code>arr2</code> 中各选出一个索引，分别为&nbsp;<code>i</code> 和&nbsp;<code>j</code>，<code>0 &lt;=&nbsp;i &lt; arr1.length</code>&nbsp;和&nbsp;<code>0 &lt;= j &lt; arr2.length</code>，然后进行赋值运算&nbsp;<code>arr1[i] = arr2[j]</code>。</p>

<p>如果无法让&nbsp;<code>arr1</code>&nbsp;严格递增，请返回&nbsp;<code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr1 = [1,5,3,6,7], arr2 = [1,3,2,4]
<strong>输出：</strong>1
<strong>解释：</strong>用 2 来替换 <code>5，之后</code> <code>arr1 = [1, 2, 3, 6, 7]</code>。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr1 = [1,5,3,6,7], arr2 = [4,3,1]
<strong>输出：</strong>2
<strong>解释：</strong>用 3 来替换 <code>5，然后</code>用 4 来替换 3<code>，得到</code> <code>arr1 = [1, 3, 4, 6, 7]</code>。
</pre>

<p><strong class="example">示例&nbsp;3：</strong></p>

<pre>
<strong>输入：</strong>arr1 = [1,5,3,6,7], arr2 = [1,6,3,3]
<strong>输出：</strong>-1
<strong>解释：</strong>无法使 <code>arr1 严格递增</code>。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr1.length, arr2.length &lt;= 2000</code></li>
	<li><code>0 &lt;= arr1[i], arr2[i] &lt;= 10^9</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每次替换须使用 $\textit{arr2}$ 中的值，求最少替换次数。对 $\textit{arr1}$ 每个位置枚举替换值代价过高。令 $f[i]$ 为前缀变为严格递增且位置 $i$ 不替换的最少次数；若需把 $i$ 前连续 $k$ 个位置换成 $\textit{arr2}$ 中恰小于 $\textit{arr}[i]$ 的 $k$ 个数，则由 $f[i-k-1]+k$ 转移。 $\textit{arr2}$ 排序去重后可用二分定位，首尾哨兵保证最后一位不替换。

我们定义 $f[i]$ 表示将 $\textit{arr1}[0,..,i]$ 转换为严格递增数组，且 $\textit{arr1}[i]$ 不替换的最小操作数。因此，我们在 $\textit{arr1}$ 设置首尾两个哨兵 $-\infty$ 和 $\infty$。最后一个数一定是不替换，因此 $f[n-1]$ 即为答案。我们初始化 $f[0]=0$，其余 $f[i]=\infty$。

接下来我们对数组 $\textit{arr2}$ 进行排序并去重，方便进行二分查找。

对于 $i=1,..,n-1$，我们考虑 $\textit{arr1}[i-1]$ 是否替换。如果 $\textit{arr1}[i-1] \lt \textit{arr1}[i]$，那么 $f[i]$ 可以从 $f[i-1]$ 转移而来，即 $f[i] = f[i-1]$。然后，我们考虑 $\textit{arr}[i-1]$ 替换的情况，显然 $\textit{arr}[i-1]$ 应该替换成一个尽可能大的、且比 $\textit{arr}[i]$ 小的数字，我们在数组 $\textit{arr2}$ 中进行二分查找，找到第一个大于等于 $\textit{arr}[i]$ 的下标 $j$。然后我们在 $k \in [1, \min(i-1, j)]$ 的范围内枚举替换的个数，如果满足 $\textit{arr}[i-k-1] \lt \textit{arr2}[j-k]$，那么 $f[i]$ 可以从 $f[i-k-1]$ 转移而来，即 $f[i] = \min(f[i], f[i-k-1] + k)$。

最后，如果 $f[n-1] \geq \infty$，说明无法转换为严格递增数组，返回 $-1$，否则返回 $f[n-1]$。

时间复杂度 $O(n(\log m + \min(m, n)))$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{arr1}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Replacements must come from $\textit{arr2}$; we want the fewest of them. Trying every substitute at every index is too large. Let $f[i]$ be the fewest changes so the prefix is increasing and index $i$ is kept. Replacing the previous $k$ positions with the $k$ values in $\textit{arr2}$ just below $\textit{arr}[i]$ transitions from $f[i-k-1]+k$. Sorted unique $\textit{arr2}$ supports binary search; sentinels make the last index never replaced.

We define $f[i]$ as the minimum number of operations to convert $\textit{arr1}[0,..,i]$ into a strictly increasing array, and $\textit{arr1}[i]$ is not replaced. Therefore, we set two sentinels $-\infty$ and $\infty$ at the beginning and end of $\textit{arr1}$. The last number is definitely not replaced, so $f[n-1]$ is the answer. We initialize $f[0]=0$, and the rest $f[i]=\infty$.

Next, we sort the array $\textit{arr2}$ and remove duplicates for easy binary search.

For $i=1,..,n-1$, we consider whether $\textit{arr1}[i-1]$ is replaced. If $\textit{arr1}[i-1] \lt \textit{arr1}[i]$, then $f[i]$ can be transferred from $f[i-1]$, that is, $f[i] = f[i-1]$. Then, we consider the case where $\textit{arr}[i-1]$ is replaced. Obviously, $\textit{arr}[i-1]$ should be replaced with a number as large as possible and less than $\textit{arr}[i]$. We perform a binary search in the array $\textit{arr2}$ and find the first index $j$ that is greater than or equal to $\textit{arr}[i]$. Then we enumerate the number of replacements in the range $k \in [1, \min(i-1, j)]$. If $\textit{arr}[i-k-1] \lt \textit{arr2}[j-k]$, then $f[i]$ can be transferred from $f[i-k-1]$, that is, $f[i] = \min(f[i], f[i-k-1] + k)$.

Finally, if $f[n-1] \geq \infty$, it means that it cannot be converted into a strictly increasing array, return $-1$, otherwise return $f[n-1]$.

The time complexity is $O(n(\log m + \min(m, n)))$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{arr1}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr1 与 arr2"]) --> A["arr2 排序去重, arr1 首尾加 -∞ 与 +∞ 哨兵"]
    A --> B["定义 f[i] 为保留 arr1[i] 时前缀最少替换次数"]
    B --> C["枚举当前位置 i 与之前替换连续长度 k"]
    C --> D["二分找 arr2 中小于 arr1[i] 的最大一段长度 k"]
    D --> E{"替换段严格落在 arr1[i-k-1] 与 arr1[i] 间?"}
    E -->|"是"| F["用 f[i-k-1] + k 更新 f[i]"]
    E -->|"否"| C
    F --> Z(["返回 f[n-1] 或不可行时返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1187 Make Array Strictly Increasing.js](./1187%20Make%20Array%20Strictly%20Increasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-array-strictly-increasing/description/
 */

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
function makeArrayIncreasing(arr1, arr2) {
    arr2.sort((a, b)=>a - b);
    let m = 0;
    for (const x of arr2){
        if (m === 0 || x !== arr2[m - 1]) {
            arr2[m++] = x;
        }
    }
    arr2 = arr2.slice(0, m);
    const inf = 1 << 30;
    arr1 = [
        -inf,
        ...arr1,
        inf
    ];
    const n = arr1.length;
    const f = new Array(n).fill(inf);
    f[0] = 0;
    const search = (arr, x)=>{
        let l = 0;
        let r = arr.length;
        while(l < r){
            const mid = l + r >> 1;
            if (arr[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    for(let i = 1; i < n; ++i){
        if (arr1[i - 1] < arr1[i]) {
            f[i] = f[i - 1];
        }
        const j = search(arr2, arr1[i]);
        for(let k = 1; k <= Math.min(i - 1, j); ++k){
            if (arr1[i - k - 1] < arr2[j - k]) {
                f[i] = Math.min(f[i], f[i - k - 1] + k);
            }
        }
    }
    return f[n - 1] >= inf ? -1 : f[n - 1];
}
```

### Go

> 源码：[1187 Make Array Strictly Increasing.go](./1187%20Make%20Array%20Strictly%20Increasing.go)

```go
// @desc see:https://leetcode.com/problems/make-array-strictly-increasing/description/

func makeArrayIncreasing(arr1 []int, arr2 []int) int {
	sort.Ints(arr2)
	m := 0
	for _, x := range arr2 {
		if m == 0 || x != arr2[m-1] {
			arr2[m] = x
			m++
		}
	}
	arr2 = arr2[:m]
	const inf = 1 << 30
	arr1 = append([]int{-inf}, arr1...)
	arr1 = append(arr1, inf)
	n := len(arr1)
	f := make([]int, n)
	for i := range f {
		f[i] = inf
	}
	f[0] = 0
	for i := 1; i < n; i++ {
		if arr1[i-1] < arr1[i] {
			f[i] = f[i-1]
		}
		j := sort.SearchInts(arr2, arr1[i])
		for k := 1; k <= min(i-1, j); k++ {
			if arr1[i-k-1] < arr2[j-k] {
				f[i] = min(f[i], f[i-k-1]+k)
			}
		}
	}
	if f[n-1] >= inf {
		return -1
	}
	return f[n-1]
}
```

### Rust

> 源码：[1187 Make Array Strictly Increasing.rs](./1187%20Make%20Array%20Strictly%20Increasing.rs)

```rust
// @desc see:https://leetcode.com/problems/make-array-strictly-increasing/description/

use std::mem;

impl Solution {
    pub fn make_array_increasing(arr1: Vec<i32>, arr2: Vec<i32>) -> i32 {
        let mut arr2 = arr2;

        arr2.sort_unstable();
        arr2.dedup();

        let mut cache = vec![i32::MAX; arr1.len() + 1];

        cache[0] = i32::MIN;

        (2..).zip(arr1).for_each(|(i, value)| {
            let mut prev = i32::MAX;

            for slot in &mut cache[..i] {
                let mut tail = if *slot < value { value } else { i32::MAX };

                tail = tail.min(
                    arr2.get(arr2.partition_point(|&replace_with| replace_with <= prev))
                        .copied()
                        .unwrap_or(i32::MAX),
                );

                prev = mem::replace(slot, tail);
            }
        });

        cache.iter().position(|&tail| tail != i32::MAX).unwrap_or(usize::MAX) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1187](https://leetcode.cn/problems/make-array-strictly-increasing/description/) · [LeetCode #1187](https://leetcode.com/problems/make-array-strictly-increasing/description/)。
