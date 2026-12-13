# [845. 数组中的最长山脉 (Longest Mountain in Array)](https://leetcode.cn/problems/longest-mountain-in-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`动态规划`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-mountain-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-mountain-in-array/description/) | 源码：[JavaScript](./845%20Longest%20Mountain%20in%20Array.js) · [Go](./845%20Longest%20Mountain%20in%20Array.go) · [Rust](./845%20Longest%20Mountain%20in%20Array.rs)

## 题目描述

<p>把符合下列属性的数组 <code>arr</code> 称为 <strong>山脉数组</strong> ：</p>

<ul>
	<li><code>arr.length &gt;= 3</code></li>
	<li>存在下标 <code>i</code>（<code>0 &lt; i &lt; arr.length - 1</code>），满足
	<ul>
		<li><code>arr[0] &lt; arr[1] &lt; ... &lt; arr[i - 1] &lt; arr[i]</code></li>
		<li><code>arr[i] &gt; arr[i + 1] &gt; ... &gt; arr[arr.length - 1]</code></li>
	</ul>
	</li>
</ul>

<p>给出一个整数数组 <code>arr</code>，返回最长山脉子数组的长度。如果不存在山脉子数组，返回 <code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [2,1,4,7,3,2,5]
<strong>输出：</strong>5
<strong>解释：</strong>最长的山脉子数组是 [1,4,7,3,2]，长度为 5。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [2,2,2]
<strong>输出：</strong>0
<strong>解释：</strong>不存在山脉子数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10<sup>4</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你可以仅用一趟扫描解决此问题吗？</li>
	<li>你可以用 <code>O(1)</code> 空间解决此问题吗？</li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 枚举

> **思考**
>
> 山形子数组先严格上升再严格下降，长度至少为 $3$。 $n\le 10^4$，枚举峰并分别向两侧扩展可行，但会重复走同一段坡。
>
> 预处理 $f[i]$ 为以 $i$ 结尾的最长上升长度， $g[i]$ 为以 $i$ 开头的最长下降长度。仅当两侧都大于 $1$ 时， $f[i]+g[i]-1$ 才是一座山。

我们定义两个数组 $f$ 和 $g$，其中 $f[i]$ 表示以 $\textit{arr}[i]$ 结尾的最长上升子序列的长度，而 $g[i]$ 表示以 $\textit{arr}[i]$ 开头的最长下降子序列的长度。那么对于每个下标 $i$，如果 $f[i] \gt 1$ 且 $g[i] \gt 1$，那么以 $\textit{arr}[i]$ 为山顶的山脉的长度为 $f[i] + g[i] - 1$，我们只需要枚举所有的 $i$，找出最大的那个值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Enumeration

> **Thinking**
>
> A mountain rises strictly then falls strictly, and has length at least $3$. $n\le 10^4$, so expanding from every peak works but retraces the same slopes.
>
> $f[i]$ is the longest ascent ending at $i$, $g[i]$ the longest descent starting at $i$. A peak exists only when both exceed $1$, and its length is $f[i]+g[i]-1$.

We define two arrays $f$ and $g$, where $f[i]$ represents the length of the longest increasing subsequence ending at $\textit{arr}[i]$, and $g[i]$ represents the length of the longest decreasing subsequence starting at $\textit{arr}[i]$. Then for each index $i$, if $f[i] \gt 1$ and $g[i] \gt 1$, the length of the mountain with $\textit{arr}[i]$ as the peak is $f[i] + g[i] - 1$. We only need to enumerate all $i$ and find the maximum value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr，初始化 f 和 g 为 1"]) --> A["从左到右递推上升长 f[i] = f[i-1] + 1"]
    A --> B["从右到左递推下降长 g[i] = g[i+1] + 1"]
    B --> C["枚举山峰下标 i"]
    C --> D{"f[i] 大于 1 且 g[i] 大于 1?"}
    D -->|"是"| E["更新 ans = max(ans, f[i] + g[i] - 1)"]
    D -->|"否"| C
    E --> Z(["返回最长山脉长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[845 Longest Mountain in Array.js](./845%20Longest%20Mountain%20in%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-mountain-in-array/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function longestMountain(arr) {
    const n = arr.length;
    const f = Array(n).fill(1);
    const g = Array(n).fill(1);
    for(let i = 1; i < n; ++i){
        if (arr[i] > arr[i - 1]) {
            f[i] = f[i - 1] + 1;
        }
    }
    let ans = 0;
    for(let i = n - 2; i >= 0; --i){
        if (arr[i] > arr[i + 1]) {
            g[i] = g[i + 1] + 1;
            if (f[i] > 1) {
                ans = Math.max(ans, f[i] + g[i] - 1);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[845 Longest Mountain in Array.go](./845%20Longest%20Mountain%20in%20Array.go)

```go
// @desc see:https://leetcode.com/problems/longest-mountain-in-array/description/

func longestMountain(arr []int) (ans int) {
	n := len(arr)
	f := make([]int, n)
	g := make([]int, n)
	for i := range f {
		f[i] = 1
		g[i] = 1
	}
	for i := 1; i < n; i++ {
		if arr[i] > arr[i-1] {
			f[i] = f[i-1] + 1
		}
	}
	for i := n - 2; i >= 0; i-- {
		if arr[i] > arr[i+1] {
			g[i] = g[i+1] + 1
			if f[i] > 1 {
				ans = max(ans, f[i]+g[i]-1)
			}
		}
	}
	return
}
```

### Rust

> 源码：[845 Longest Mountain in Array.rs](./845%20Longest%20Mountain%20in%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-mountain-in-array/description/

use std::cmp::Ordering;

impl Solution {
    pub fn longest_mountain(arr: Vec<i32>) -> i32 {
        let mut iter = arr.iter().zip(&arr[1..]).map(|(lhs, rhs)| rhs.cmp(lhs));
        let mut length = 1;
        let mut result = 0;

        loop {
            // Going up.

            loop {
                if let Some(ordering) = iter.next() {
                    match ordering {
                        Ordering::Less => {
                            if length > 1 {
                                length += 1;

                                break;
                            }
                        }
                        Ordering::Equal => length = 1,
                        Ordering::Greater => length += 1,
                    }
                } else {
                    return result;
                }
            }

            // Going down.

            loop {
                if let Some(ordering) = iter.next() {
                    match ordering {
                        Ordering::Less => length += 1,
                        Ordering::Equal => {
                            result = result.max(length);
                            length = 1;

                            break;
                        }
                        Ordering::Greater => {
                            result = result.max(length);
                            length = 2;

                            break;
                        }
                    }
                } else {
                    return result.max(length);
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #845](https://leetcode.cn/problems/longest-mountain-in-array/description/) · [LeetCode #845](https://leetcode.com/problems/longest-mountain-in-array/description/)。
