# [1040. 移动石子直到连续 II (Moving Stones Until Consecutive II)](https://leetcode.cn/problems/moving-stones-until-consecutive-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/moving-stones-until-consecutive-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/moving-stones-until-consecutive-ii/description/) | 源码：[JavaScript](./1040%20Moving%20Stones%20Until%20Consecutive%20II.js) · [Go](./1040%20Moving%20Stones%20Until%20Consecutive%20II.go) · [Rust](./1040%20Moving%20Stones%20Until%20Consecutive%20II.rs)

## 题目描述

<p>在 X 轴上有一些不同位置的石子。给定一个整数数组&nbsp;<code>stones</code>&nbsp;表示石子的位置。</p>

<p>如果一个石子在最小或最大的位置，称其为&nbsp;<strong>端点石子</strong>。每个回合，你可以将一颗 <strong>端点石子</strong> 拿起并移动到一个未占用的位置，使得该石子不再是一颗 <strong>端点石子</strong>。</p>

<ul>
	<li>值得注意的是，如果石子像&nbsp;<code>stones = [1,2,5]</code>&nbsp;这样，你将 <strong>无法 </strong>移动位于位置 <code>5</code> 的端点石子，因为无论将它移动到任何位置（例如 <code>0</code> 或 <code>3</code>），该石子都仍然会是端点石子。</li>
</ul>

<p>当你无法进行任何移动时，即，这些石子的位置连续时，游戏结束。</p>

<p>以长度为 2 的数组形式返回答案，其中：</p>

<ul>
	<li><code>answer[0]</code>&nbsp;是你可以移动的最小次数</li>
	<li><code>answer[1]</code>&nbsp;是你可以移动的最大次数。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>[7,4,9]
<strong>输出：</strong>[1,2]
<strong>解释：</strong>
我们可以移动一次，4 -&gt; 8，游戏结束。
或者，我们可以移动两次 9 -&gt; 5，4 -&gt; 6，游戏结束。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>[6,5,4,3,10]
<strong>输出：</strong>[2,3]
<strong>解释：</strong>
我们可以移动 3 -&gt; 8，接着是 10 -&gt; 7，游戏结束。
或者，我们可以移动 3 -&gt; 7, 4 -&gt; 8, 5 -&gt; 9，游戏结束。
注意，我们无法进行 10 -&gt; 2 这样的移动来结束游戏，因为这是不合要求的移动。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= stones.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= stones[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>stones</code>&nbsp;的值各不相同。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：排序 + 分类讨论 + 双指针

> **思考**
>
> 每次只能移动端点石子到非端点空位， $n\le 10^4$ 且坐标达 $10^9$，不能逐步模拟。最大步数来自「尽量不填中间、每次只挪一格」；最小步数则是用尽量少的移动把石子装进某个长为 $n$ 的窗口。
>
> 排序后，第一次若动左端则跳过 $\textit{stones}[0]$ 到 $\textit{stones}[1]$ 的空隙，最多 $\textit{stones}[n-1]-\textit{stones}[1]+1-(n-1)$ 步，对称地动右端；二者取大。最小步用双指针找含 $n$ 个位置的窗口里已有石子数，缺口即需移动次数；特判「差一个且窗口几乎连满」时必须挪两次。
>
> 一次排序加一次滑动窗口同时得到 $[mi,mx]$。

我们先对数组 $\textit{stones}$ 进行升序排序，接下来分别考虑最大移动次数 $mx$ 和最小移动次数 $mi$。

对于最大移动次数 $mx$：

由于我们每一次只能选择将端点石子移动到未占用且不是端点石子的位置，如果我们选择 `stones[0]` 作为第一次移动的端点石子，那么从 `stones[0]` 到 `stones[1]` 之间的所有未占用的位置都会被跳过，我们可以选择移动到最近的且未占用的位置，接下来每一次都将最左端的石子移动到最近的且未占用的位置，那么最多可以移动的次数为 $\textit{stones}[n - 1] - \textit{stones}[1] + 1 - (n - 1)$；同理，如果我们选择 `stones[n - 1]` 作为第一次移动的端点石子，那么最多可以移动的次数为 $\textit{stones}[n - 2] - \textit{stones}[0] + 1 - (n - 1)$。取两者的最大值即为最大移动次数 $mx$。

对于最小移动次数 $mi$：

我们用双指针 $i$ 和 $j$ 标识一个窗口的左右端点，若窗口内的位置数 $\textit{stones}[j] - \textit{stones}[i] + 1 \gt n$ 时，我们需要缩小窗口，即指针 $i$ 向右移动。如果此时窗口中有连续的 $n-1$ 个石子，即满足 $j - i + 1 = n - 1$ 且 $\textit{stones}[j] - \textit{stones}[i] + 1 = n - 1$，那么最少需要移动的次数为 $2$；否则，我们用 $n$ 减去窗口内的石子数，可以得到最少需要移动的次数，即 $n - (j - i + 1)$。取所有情况的最小值即为最小移动次数 $mi$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{stones}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Only endpoint stones may move onto a non-endpoint vacancy. $n\le 10^4$ and coordinates up to $10^9$ rule out a step-by-step search. The maximum is sliding endpoints as slowly as possible; the minimum is packing stones into some window of length $n$.
>
> After sorting, moving the left end first skips the gap after $\textit{stones}[0]$ and yields at most $\textit{stones}[n-1]-\textit{stones}[1]+1-(n-1)$ moves; the right end is symmetric. The minimum uses two pointers on windows of $n$ slots; a near-full window that still misses one stone needs two moves.
>
> One sort and one sliding window produce $[mi,mx]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石子数组 stones"]) --> A["升序排序 stones 并计算最大步数 mx"]
    A --> B["滑动窗口 [i, j] 保持跨度 stones[j] - stones[i] + 1 ≤ n"]
    B --> C{"窗口恰含 n - 1 颗且无空位?"}
    C -->|"是"| D["特判需 2 步更新 mi"]
    C -->|"否"| E["用 n - (j - i + 1) 更新最小步数 mi"]
    D --> B
    E --> B
    B -->|"扫完数组"| Z(["返回 [mi, mx]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1040 Moving Stones Until Consecutive II.js](./1040%20Moving%20Stones%20Until%20Consecutive%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/moving-stones-until-consecutive-ii/description/
 */

/**
 * @param {number[]} stones
 * @return {number[]}
 */
function numMovesStonesII(stones) {
    stones.sort((a, b)=>a - b);
    const n = stones.length;
    let mi = n;
    const mx = Math.max(stones[n - 1] - stones[1] + 1, stones[n - 2] - stones[0] + 1) - (n - 1);
    for(let i = 0, j = 0; j < n; ++j){
        while(stones[j] - stones[i] + 1 > n){
            ++i;
        }
        if (j - i + 1 === n - 1 && stones[j] - stones[i] === n - 2) {
            mi = Math.min(mi, 2);
        } else {
            mi = Math.min(mi, n - (j - i + 1));
        }
    }
    return [
        mi,
        mx
    ];
}
```

### Go

> 源码：[1040 Moving Stones Until Consecutive II.go](./1040%20Moving%20Stones%20Until%20Consecutive%20II.go)

```go
// @desc see:https://leetcode.com/problems/moving-stones-until-consecutive-ii/description/

func numMovesStonesII(stones []int) []int {
	sort.Ints(stones)
	n := len(stones)
	mi := n
	mx := max(stones[n-1]-stones[1]+1, stones[n-2]-stones[0]+1) - (n - 1)
	i := 0
	for j, x := range stones {
		for x-stones[i]+1 > n {
			i++
		}
		if j-i+1 == n-1 && stones[j]-stones[i] == n-2 {
			mi = min(mi, 2)
		} else {
			mi = min(mi, n-(j-i+1))
		}
	}
	return []int{mi, mx}
}
```

### Rust

> 源码：[1040 Moving Stones Until Consecutive II.rs](./1040%20Moving%20Stones%20Until%20Consecutive%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/moving-stones-until-consecutive-ii/description/

impl Solution {
    pub fn num_moves_stones_ii(stones: Vec<i32>) -> Vec<i32> {
        let mut stones = stones;

        stones.sort_unstable();

        let n = stones.len();
        let n_minus_2 = n - 2;
        let mut start = 0;
        let mut low = n as i32;

        for (i, &stone) in stones.iter().enumerate() {
            while stones[start] <= stone - n as i32 {
                start += 1;
            }

            low = low.min(if i - start == n_minus_2 && stone - stones[start] == n_minus_2 as i32 {
                2
            } else {
                (n - 1 - (i - start)) as _
            });
        }

        let high = (stones[n - 1] - stones[1]).max(stones[n - 2] - stones[0]) - n_minus_2 as i32;

        vec![low, high]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1040](https://leetcode.cn/problems/moving-stones-until-consecutive-ii/description/) · [LeetCode #1040](https://leetcode.com/problems/moving-stones-until-consecutive-ii/description/)。
