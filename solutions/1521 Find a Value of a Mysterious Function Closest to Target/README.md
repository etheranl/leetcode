# [1521. 找到最接近目标值的函数值 (Find a Value of a Mysterious Function Closest to Target)](https://leetcode.cn/problems/find-a-value-of-a-mysterious-function-closest-to-target/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`线段树`、`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/find-a-value-of-a-mysterious-function-closest-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/description/) | 源码：[JavaScript](./1521%20Find%20a%20Value%20of%20a%20Mysterious%20Function%20Closest%20to%20Target.js) · [Go](./1521%20Find%20a%20Value%20of%20a%20Mysterious%20Function%20Closest%20to%20Target.go) · [Rust](./1521%20Find%20a%20Value%20of%20a%20Mysterious%20Function%20Closest%20to%20Target.rs)

## 题目描述

<p><img alt="" src="./images/change.png" style="height: 312px; width: 635px;"></p>

<p>Winston 构造了一个如上所示的函数&nbsp;<code>func</code>&nbsp;。他有一个整数数组&nbsp;<code>arr</code>&nbsp;和一个整数&nbsp;<code>target</code>&nbsp;，他想找到让&nbsp;<code>|func(arr, l, r) - target|</code>&nbsp;最小的 <code>l</code>&nbsp;和 <code>r</code>&nbsp;。</p>

<p>请你返回&nbsp;<code>|func(arr, l, r) - target|</code>&nbsp;的最小值。</p>

<p>请注意，&nbsp;<code>func</code> 的输入参数&nbsp;<code>l</code> 和&nbsp;<code>r</code>&nbsp;需要满足&nbsp;<code>0 &lt;= l, r &lt; arr.length</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [9,12,3,7,15], target = 5
<strong>输出：</strong>2
<strong>解释：</strong>所有可能的 [l,r] 数对包括 [[0,0],[1,1],[2,2],[3,3],[4,4],[0,1],[1,2],[2,3],[3,4],[0,2],[1,3],[2,4],[0,3],[1,4],[0,4]]， Winston 得到的相应结果为 [9,12,3,7,15,8,0,3,7,0,0,3,0,0,0] 。最接近 5 的值是 7 和 3，所以最小差值为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [1000000,1000000,1000000], target = 1
<strong>输出：</strong>999999
<strong>解释：</strong>Winston 输入函数的所有可能 [l,r] 数对得到的函数值都为 1000000 ，所以最小差值为 999999 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [1,2,4,8,16], target = 0
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10^5</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10^6</code></li>
	<li><code>0 &lt;= target &lt;= 10^7</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 函数 $\textit{func}$ 是子数组的按位与，要求它与 $\textit{target}$ 的绝对差最小。子数组有 $O(n^2)$ 个， $n\le 10^5$，全部求出不可行。
>
> 从固定右端向左延伸时，按位与只减不增，且不同值至多 $O(\log A)$ 个，因为每次变化至少少掉一个 $1$ 比特。用集合维护「以当前下标为右端的所有与值」，由上一列的与值再与 $\textit{arr}[i]$ 得到，同时更新与 $\textit{target}$ 的最小偏差。

根据题目描述，我们知道，函数 $\textit{func}(\textit{arr}, l, r)$ 实际上就是数组 $\textit{arr}$ 下标 $l$ 到 $r$ 的元素的按位与运算的结果，即 $\textit{arr}[l] \& \textit{arr}[l + 1] \& \cdots \& \textit{arr}[r]$。

如果我们每次固定右端点 $r$，那么左端点 $l$ 的范围是 $[0, r]$。由于按位与之和随着 $l$ 的减小而单调递减，并且 $\textit{arr}[i]$ 的值不超过 $10^6$，因此区间 $[0, r]$ 最多只有 $20$ 种不同的值。因此，我们可以用一个集合来维护所有的 $\textit{arr}[l] \& \textit{arr}[l + 1] \& \cdots \& \textit{arr}[r]$ 的值。当我们从 $r$ 遍历到 $r+1$ 时，以 $r+1$ 为右端点的值，就是集合中每个值与 $\textit{arr}[r + 1]$ 进行按位与运算得到的值，再加上 $\textit{arr}[r + 1]$ 本身。因此，我们只需要枚举集合中的每个值，与 $\textit{arr}[r]$ 进行按位与运算，就可以得到以 $r$ 为右端点的所有值，将每个值与 $\textit{target}$ 相减后取绝对值，就可以得到以 $r$ 为右端点的所有值与 $\textit{target}$ 的差的绝对值，其中的最小值就是答案。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 和 $M$ 分别是数组 $\textit{arr}$ 的长度和数组 $\textit{arr}$ 中的最大值。

相似题目：

- [3171. 找到按位与最接近 K 的子数组](https://github.com/doocs/leetcode/blob/main/solution/3100-3199/3171.Find%20Subarray%20With%20Bitwise%20AND%20Closest%20to%20K/README.md)

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> $\textit{func}$ is the bitwise AND of a subarray; we want it as close as possible to $\textit{target}$. There are $O(n^2)$ subarrays and $n\le 10^5$, so we cannot materialize them all.
>
> As the left end moves left from a fixed right end, the AND is monotone and takes at most $O(\log A)$ distinct values, since each change clears at least one bit. A set stores every AND ending at the current index, derived from the previous set by AND-ing $\textit{arr}[i]$, and we track the minimum deviation from $\textit{target}$.

According to the problem description, we know that the function $\textit{func}(\textit{arr}, l, r)$ is actually the bitwise AND result of the elements in the array $\textit{arr}$ from index $l$ to $r$, i.e., $\textit{arr}[l] \& \textit{arr}[l + 1] \& \cdots \& \textit{arr}[r]$.

If we fix the right endpoint $r$ each time, then the range of the left endpoint $l$ is $[0, r]$. Since the sum of bitwise ANDs decreases monotonically with decreasing $l$, and the value of $\textit{arr}[i]$ does not exceed $10^6$, there are at most $20$ different values in the interval $[0, r]$. Therefore, we can use a set to maintain all the values of $\textit{arr}[l] \& \textit{arr}[l + 1] \& \cdots \& \textit{arr}[r]$. When we traverse from $r$ to $r+1$, the value with $r+1$ as the right endpoint is the value obtained by performing bitwise AND with each value in the set and $\textit{arr}[r + 1]$, plus $\textit{arr}[r + 1]$ itself. Therefore, we only need to enumerate each value in the set, perform bitwise AND with $\textit{arr}[r]$, to obtain all the values with $r$ as the right endpoint. Then we subtract each value from $\textit{target}$ and take the absolute value to obtain the absolute difference between each value and $\textit{target}$. The minimum value among them is the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $n$ and $M$ are the length of the array $\textit{arr}$ and the maximum value in the array $\textit{arr}$, respectively.

Similar problems:

- [3171. Find Subarray With Bitwise AND Closest to K](https://github.com/doocs/leetcode/blob/main/solution/3100-3199/3171.Find%20Subarray%20With%20Bitwise%20AND%20Closest%20to%20K/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与 target"]) --> A["集合 pre 维护以上一位结尾的所有按位与值"]
    A --> B["遍历 x = arr[i]，建 cur = {x} 并加入 x & y (y ∈ pre)"]
    B --> C["用 cur 中每个值与 target 的绝对差更新 ans"]
    C --> D["令 pre = cur 继续下一位"]
    D --> B
    B --> Z(["返回最小绝对差 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1521 Find a Value of a Mysterious Function Closest to Target.js](./1521%20Find%20a%20Value%20of%20a%20Mysterious%20Function%20Closest%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/description/
 */

/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
function closestToTarget(arr, target) {
    let ans = Math.abs(arr[0] - target);
    let pre = new Set();
    pre.add(arr[0]);
    for (const x of arr){
        const cur = new Set();
        cur.add(x);
        for (const y of pre){
            cur.add(x & y);
        }
        for (const y of cur){
            ans = Math.min(ans, Math.abs(y - target));
        }
        pre = cur;
    }
    return ans;
}
```

### Go

> 源码：[1521 Find a Value of a Mysterious Function Closest to Target.go](./1521%20Find%20a%20Value%20of%20a%20Mysterious%20Function%20Closest%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/description/

func closestToTarget(arr []int, target int) int {
	ans := abs(arr[0] - target)
	pre := map[int]bool{arr[0]: true}
	for _, x := range arr {
		cur := map[int]bool{x: true}
		for y := range pre {
			cur[x&y] = true
		}
		for y := range cur {
			ans = min(ans, abs(y-target))
		}
		pre = cur
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1521 Find a Value of a Mysterious Function Closest to Target.rs](./1521%20Find%20a%20Value%20of%20a%20Mysterious%20Function%20Closest%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/description/

use std::cmp::Ordering;

impl Solution {
    fn iter_bits(mut bits: u32, mut f: impl FnMut(usize, u32)) {
        while bits != 0 {
            let i = bits.trailing_zeros();
            let bit = 1 << i;

            f(i as usize, bit);

            bits ^= bit;
        }
    }

    pub fn closest_to_target(arr: Vec<i32>, target: i32) -> i32 {
        let target = !target.cast_unsigned();
        let mut start = 0;
        let mut bit_counts = [0_u32; 32];
        let mut bits = 0_u32;
        let mut min_diff = u32::MAX;

        for (i, &new) in arr.iter().enumerate() {
            Self::iter_bits(!new.cast_unsigned(), |i, bit| {
                bit_counts[i] += 1;
                bits |= bit;
            });

            match bits.cmp(&target) {
                Ordering::Less => min_diff = target - bits,
                Ordering::Equal => return 0,
                Ordering::Greater => loop {
                    let old = !arr[start].cast_unsigned();
                    let mut next_bits = bits;

                    Self::iter_bits(old, |i, bit| {
                        if bit_counts[i] == 1 {
                            next_bits ^= bit;
                        }
                    });

                    match next_bits.cmp(&target) {
                        Ordering::Less => {
                            min_diff = min_diff.min(bits - target);

                            if start < i {
                                min_diff = min_diff.min(target - next_bits);
                            }

                            break;
                        }
                        Ordering::Equal => return 0,
                        Ordering::Greater => {
                            start += 1;

                            Self::iter_bits(old, |i, _| bit_counts[i] -= 1);

                            bits = next_bits;
                        }
                    }
                },
            }
        }

        min_diff as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1521](https://leetcode.cn/problems/find-a-value-of-a-mysterious-function-closest-to-target/description/) · [LeetCode #1521](https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/description/)。
