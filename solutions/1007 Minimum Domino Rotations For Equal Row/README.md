# [1007. 行相等的最少多米诺旋转 (Minimum Domino Rotations For Equal Row)](https://leetcode.cn/problems/minimum-domino-rotations-for-equal-row/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-domino-rotations-for-equal-row/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/description/) | 源码：[JavaScript](./1007%20Minimum%20Domino%20Rotations%20For%20Equal%20Row.js) · [Go](./1007%20Minimum%20Domino%20Rotations%20For%20Equal%20Row.go) · [Rust](./1007%20Minimum%20Domino%20Rotations%20For%20Equal%20Row.rs)

## 题目描述

<p>在一排多米诺骨牌中，<code>tops[i]</code> 和 <code>bottoms[i]</code>&nbsp;分别代表第 <code>i</code> 个多米诺骨牌的上半部分和下半部分。（一个多米诺是两个从 1 到 6 的数字同列平铺形成的&nbsp;—— 该平铺的每一半上都有一个数字。）</p>

<p>我们可以旋转第&nbsp;<code>i</code>&nbsp;张多米诺，使得 <code>tops[i]</code> 和 <code>bottoms[i]</code>&nbsp;的值交换。</p>

<p>返回能使 <code>tops</code> 中所有值或者 <code>bottoms</code> 中所有值都相同的最小旋转次数。</p>

<p>如果无法做到，返回&nbsp;<code>-1</code>.</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/domino.png" style="height: 300px; width: 421px;" />
<pre>
<strong>输入：</strong>tops = [2,1,2,4,2,2], bottoms = [5,2,6,2,3,2]
<strong>输出：</strong>2
<strong>解释：</strong> 
图一表示：在我们旋转之前， tops 和 bottoms 给出的多米诺牌。 
如果我们旋转第二个和第四个多米诺骨牌，我们可以使上面一行中的每个值都等于 2，如图二所示。 
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>tops = [3,5,1,2,3], bottoms = [3,6,3,3,4]
<strong>输出：</strong>-1
<strong>解释：</strong> 在这种情况下，不可能旋转多米诺牌使一行的值相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= tops.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>bottoms.length == tops.length</code></li>
	<li><code>1 &lt;= tops[i], bottoms[i] &lt;= 6</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 点数只有 $1$ 到 $6$，对每个候选值检查能否通过旋转铺满一行即可，长度为 $2\times 10^4$ 时线性扫描足够。六个候选里多数会因某一列上下都不是该值而失败。
>
> 若存在一种统一的点数，它必须出现在第一列的 $\textit{tops}[0]$ 或 $\textit{bottoms}[0]$ 上，否则该列无法变成这个值。
>
> 因此只需对这两个候选计算 $f(x)$：任一列都不含 $x$ 则不可能；否则旋转次数为 $n$ 减去该值在上或下出现次数的较大者，取两次结果的较小值。

根据题目描述，我们知道，要使得 $\textit{tops}$ 中所有值或者 $\textit{bottoms}$ 中所有值都相同，那么这个值必须是 $\textit{tops}[0]$ 或者 $\textit{bottoms}[0]$ 中的一个。

因此，我们设计一个函数 $f(x)$，表示将所有的值都变成 $x$ 的最小旋转次数，那么答案就是 $\min\{f(\textit{tops}[0]), f(\textit{bottoms}[0])\}$。

函数 $f(x)$ 的计算方法如下：

我们用两个变量 $\textit{cnt1}$ 和 $\textit{cnt2}$ 统计 $\textit{tops}$ 和 $\textit{bottoms}$ 中等于 $x$ 的个数，用 $n$ 减去它们的最大值，就是将所有值都变成 $x$ 的最小旋转次数。注意，如果 $\textit{tops}$ 和 $\textit{bottoms}$ 中没有等于 $x$ 的值，那么 $f(x)$ 的值就是一个很大的数，我们用 $n + 1$ 表示这个数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Faces are only $1$ through $6$, so trying each candidate against both rows is linear in $n\le 2\times 10^4$. Most candidates fail because some column has neither tile equal to them.
>
> If a common value exists, it must be $\textit{tops}[0]$ or $\textit{bottoms}[0]$; otherwise the first column cannot become that value.
>
> We evaluate $f(x)$ on those two candidates: if any column lacks $x$ it is impossible; otherwise the rotation count is $n$ minus the larger of the two row frequencies. The answer is the better of the two.

According to the problem description, we know that in order to make all values in $\textit{tops}$ or all values in $\textit{bottoms}$ the same, the value must be one of $\textit{tops}[0]$ or $\textit{bottoms}[0]$.

Therefore, we design a function $f(x)$ to represent the minimum number of rotations required to make all values equal to $x$. Then the answer is $\min\{f(\textit{tops}[0]), f(\textit{bottoms}[0])\}$.

The calculation method of function $f(x)$ is as follows:

We use two variables $\textit{cnt1}$ and $\textit{cnt2}$ to count the number of occurrences of $x$ in $\textit{tops}$ and $\textit{bottoms}$, respectively. We subtract the maximum value of $\textit{cnt1}$ and $\textit{cnt2}$ from $n$, which is the minimum number of rotations required to make all values equal to $x$. Note that if there are no values equal to $x$ in $\textit{tops}$ and $\textit{bottoms}$, the value of $f(x)$ is a very large number, which we represent as $n+1$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 tops 与 bottoms"]) --> A["定义检查函数 f(x) 计算全变为 x 的最少旋转"]
    A --> B["遍历每列检查 tops[i] 或 bottoms[i] 是否含 x"]
    B --> C{"存在列上下都不含 x?"}
    C -->|"是"| D["返回 n + 1 表示不可行"]
    C -->|"否"| E["返回 n - max(上侧计数, 下侧计数)"]
    D --> F["对 tops[0] 与 bottoms[0] 分别调用 f 取较小值"]
    E --> F
    F --> Z(["若结果大于 n 返回 -1, 否则返回最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1007 Minimum Domino Rotations For Equal Row.js](./1007%20Minimum%20Domino%20Rotations%20For%20Equal%20Row.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/description/
 */

/**
 * @param {number[]} tops
 * @param {number[]} bottoms
 * @return {number}
 */
function minDominoRotations(tops, bottoms) {
    const n = tops.length;
    const f = (x)=>{
        let [cnt1, cnt2] = [
            0,
            0
        ];
        for(let i = 0; i < n; ++i){
            if (tops[i] !== x && bottoms[i] !== x) {
                return n + 1;
            }
            cnt1 += tops[i] === x ? 1 : 0;
            cnt2 += bottoms[i] === x ? 1 : 0;
        }
        return n - Math.max(cnt1, cnt2);
    };
    const ans = Math.min(f(tops[0]), f(bottoms[0]));
    return ans > n ? -1 : ans;
}
```

### Go

> 源码：[1007 Minimum Domino Rotations For Equal Row.go](./1007%20Minimum%20Domino%20Rotations%20For%20Equal%20Row.go)

```go
// @desc see:https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/description/

func minDominoRotations(tops []int, bottoms []int) int {
	n := len(tops)
	f := func(x int) int {
		cnt1, cnt2 := 0, 0
		for i, a := range tops {
			b := bottoms[i]
			if a != x && b != x {
				return n + 1
			}
			if a == x {
				cnt1++
			}
			if b == x {
				cnt2++
			}
		}
		return n - max(cnt1, cnt2)
	}
	ans := min(f(tops[0]), f(bottoms[0]))
	if ans > n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[1007 Minimum Domino Rotations For Equal Row.rs](./1007%20Minimum%20Domino%20Rotations%20For%20Equal%20Row.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/description/

impl Solution {
    pub fn min_domino_rotations(tops: Vec<i32>, bottoms: Vec<i32>) -> i32 {
        let n = tops.len() as i32;
        let f = |x: i32| -> i32 {
            let mut cnt1 = 0;
            let mut cnt2 = 0;
            for i in 0..n as usize {
                if tops[i] != x && bottoms[i] != x {
                    return n + 1;
                }
                if tops[i] == x {
                    cnt1 += 1;
                }
                if bottoms[i] == x {
                    cnt2 += 1;
                }
            }
            n - cnt1.max(cnt2)
        };

        let ans = f(tops[0]).min(f(bottoms[0]));
        if ans > n {
            -1
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1007](https://leetcode.cn/problems/minimum-domino-rotations-for-equal-row/description/) · [LeetCode #1007](https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/description/)。
