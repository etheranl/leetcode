# [2541. 使数组中所有元素相等的最小操作数 II (Minimum Operations to Make Array Equal II)](https://leetcode.cn/problems/minimum-operations-to-make-array-equal-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-equal-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/description/) | 源码：[JavaScript](./2541%20Minimum%20Operations%20to%20Make%20Array%20Equal%20II.js) · [Go](./2541%20Minimum%20Operations%20to%20Make%20Array%20Equal%20II.go) · [Rust](./2541%20Minimum%20Operations%20to%20Make%20Array%20Equal%20II.rs)

## 题目描述

<p>给你两个整数数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;，两个数组长度都是&nbsp;<code>n</code>&nbsp;，再给你一个整数&nbsp;<code>k</code>&nbsp;。你可以对数组&nbsp;<code>nums1</code>&nbsp;进行以下操作：</p>

<ul>
	<li>选择两个下标&nbsp;<code>i</code> 和&nbsp;<code>j</code>&nbsp;，将&nbsp;<code>nums1[i]</code>&nbsp;增加&nbsp;<code>k</code>&nbsp;，将&nbsp;<code>nums1[j]</code>&nbsp;减少&nbsp;<code>k</code>&nbsp;。换言之，<code>nums1[i] = nums1[i] + k</code> 且&nbsp;<code>nums1[j] = nums1[j] - k</code>&nbsp;。</li>
</ul>

<p>如果对于所有满足&nbsp;<code>0 &lt;= i &lt; n</code>&nbsp;都有&nbsp;<code>num1[i] == nums2[i]</code>&nbsp;，那么我们称&nbsp;<code>nums1</code> <strong>等于</strong>&nbsp;<code>nums2</code>&nbsp;。</p>

<p>请你返回使<em>&nbsp;</em><code>nums1</code><em> </em>等于<em>&nbsp;</em><code>nums2</code>&nbsp;的&nbsp;<strong>最少</strong>&nbsp;操作数。如果没办法让它们相等，请你返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums1 = [4,3,1,4], nums2 = [1,3,7,1], k = 3
<b>输出：</b>2
<b>解释：</b>我们可以通过 2 个操作将 nums1 变成 nums2 。
第 1 个操作：i = 2 ，j = 0 。操作后得到 nums1 = [1,3,4,4] 。
第 2 个操作：i = 2 ，j = 3 。操作后得到 nums1 = [1,3,7,1] 。
无法用更少操作使两个数组相等。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums1 = [3,8,5,2], nums2 = [2,4,1,6], k = 1
<b>输出：</b>-1
<b>解释：</b>无法使两个数组相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums1[i], nums2[j] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 一次操作把某一位加 $k$ 并把另一位减 $k$，即总量守恒。若某位差值不能被 $k$ 整除，或 $k=0$ 却仍有不等，则无法对齐。
>
> 统计需要“加 $k$”的次数 $a$ 与“减 $k$”的次数 $b$。操作成对出现，故仅当 $a=b$ 时可行，答案为 $a$。

我们用两个变量 $a$ 和 $b$ 分别记录将 $\textit{nums1}$ 中的元素增加 $k$ 和减少 $k$ 的次数。

我们遍历两个数组，如果两个指针指向的元素相等，则继续；如果两个指针指向的元素不相等，则如果 $k$ 等于 $0$ 或者两个元素之差不能被 $k$ 整除，则返回 $-1$；否则将两个元素之差除以 $k$ 得到操作数 $t$，如果 $t$ 小于 $0$，则将 $-t$ 加到 $a$ 上，否则将 $t$ 加到 $b$ 上。

最后如果 $a$ 和 $b$ 相等，则返回 $a$，否则返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是两个数组的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> One operation adds $k$ to one index and subtracts $k$ from another, so the total is conserved. A residue not divisible by $k$, or $k=0$ with a mismatch, cannot be fixed.
>
> Count how many times we must add $k$ ($a$) and how many times we must subtract it ($b$). Operations come in pairs, so the arrays match iff $a=b$, and the answer is $a$.

We use two variables $a$ and $b$ to record the number of times elements in $\textit{nums1}$ are increased by $k$ and decreased by $k$, respectively.

We iterate over both arrays. If the two elements at the current position are equal, we continue. Otherwise, if $k$ equals $0$ or the difference between the two elements is not divisible by $k$, we return $-1$. Otherwise, we compute $t = (x - y) / k$. If $t < 0$, we add $-t$ to $a$; otherwise, we add $t$ to $b$.

Finally, if $a$ equals $b$, we return $a$; otherwise, we return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the two arrays.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1、nums2 与步长 k"]) --> A["初始化加操作计数 a=0，减操作计数 b=0"]
    A --> B{"遍历每对元素 (x, y)?"}
    B -->|"是"| C{"x ≠ y 且 (k==0 或差不被 k 整除)?"}
    C -->|"是"| Z1(["无法对齐，返回 -1"])
    C -->|"否"| D["按差值正负分别累加至 a 或 b"]
    D --> B
    B -->|"否"| E{"加减总次数 a 等于 b?"}
    E -->|"是"| Z2(["返回最少操作次数 a"])
    E -->|"否"| Z1
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2541 Minimum Operations to Make Array Equal II.js](./2541%20Minimum%20Operations%20to%20Make%20Array%20Equal%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
function minOperations(nums1, nums2, k) {
    let [a, b] = [
        0,
        0
    ];
    for(let i = 0; i < nums1.length; ++i){
        const [x, y] = [
            nums1[i],
            nums2[i]
        ];
        if (x === y) {
            continue;
        }
        if (k === 0 || (x - y) % k !== 0) {
            return -1;
        }
        const t = (x - y) / k;
        if (t < 0) {
            a += -t;
        } else {
            b += t;
        }
    }
    return a === b ? a : -1;
}
```

### Go

> 源码：[2541 Minimum Operations to Make Array Equal II.go](./2541%20Minimum%20Operations%20to%20Make%20Array%20Equal%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/description/

func minOperations(nums1 []int, nums2 []int, k int) int64 {
	var a, b int64
	for i, x := range nums1 {
		y := nums2[i]
		if x == y {
			continue
		}
		if k == 0 || (x-y)%k != 0 {
			return -1
		}
		t := (x - y) / k
		if t < 0 {
			a += int64(-t)
		} else {
			b += int64(t)
		}
	}
	if a == b {
		return a
	}
	return -1
}
```

### Rust

> 源码：[2541 Minimum Operations to Make Array Equal II.rs](./2541%20Minimum%20Operations%20to%20Make%20Array%20Equal%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/description/

impl Solution {
    pub fn min_operations(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> i64 {
        let mut a: i64 = 0;
        let mut b: i64 = 0;
        for (&x, &y) in nums1.iter().zip(nums2.iter()) {
            if x == y {
                continue;
            }
            if k == 0 || (x - y) % k != 0 {
                return -1;
            }
            let t = (x - y) / k;
            if t < 0 {
                a += (-t) as i64;
            } else {
                b += t as i64;
            }
        }
        if a == b {
            a
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2541](https://leetcode.cn/problems/minimum-operations-to-make-array-equal-ii/description/) · [LeetCode #2541](https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/description/)。
