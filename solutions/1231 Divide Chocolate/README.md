# [1231. 分享巧克力 (Divide Chocolate) 🔒](https://leetcode.cn/problems/divide-chocolate/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/divide-chocolate/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divide-chocolate/description/) | 源码：[JavaScript](./1231%20Divide%20Chocolate.js) · [Go](./1231%20Divide%20Chocolate.go) · [Rust](./1231%20Divide%20Chocolate.rs)

## 题目描述

<p>你有一大块巧克力，它由一些甜度不完全相同的小块组成。我们用数组&nbsp;<code>sweetness</code>&nbsp;来表示每一小块的甜度。</p>

<p>你打算和&nbsp;<code>K</code>&nbsp;名朋友一起分享这块巧克力，所以你需要将切割&nbsp;<code>K</code>&nbsp;次才能得到 <code>K+1</code>&nbsp;块，每一块都由一些 <strong>连续&nbsp;</strong>的小块组成。</p>

<p>为了表现出你的慷慨，你将会吃掉&nbsp;<strong>总甜度最小</strong> 的一块，并将其余几块分给你的朋友们。</p>

<p>请找出一个最佳的切割策略，使得你所分得的巧克力&nbsp;<strong>总甜度最大</strong>，并返回这个 <strong>最大总甜度</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>sweetness = [1,2,3,4,5,6,7,8,9], K = 5
<strong>输出：</strong>6
<strong>解释：</strong>你可以把巧克力分成 [1,2,3], [4,5], [6], [7], [8], [9]。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>sweetness = [5,6,7,8,9,1,2,3,4], K = 8
<strong>输出：</strong>1
<strong>解释：</strong>只有一种办法可以把巧克力分成 9 块。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>sweetness = [1,2,2,1,2,2,1,2,2], K = 2
<strong>输出：</strong>5
<strong>解释：</strong>你可以把巧克力分成 [1,2,2], [1,2,2], [1,2,2]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= K &lt;&nbsp;sweetness.length &lt;= 10^4</code></li>
	<li><code>1 &lt;= sweetness[i] &lt;= 10^5</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 贪心

> **思考**
>
> 要把巧克力分成 $k+1$ 段并最大化自己那一段的最小甜度。 $n \le 10^4$，枚举切点不可行。若最小甜度 $x$ 可达，则更小的阈值也可达，具有单调性。
>
> 判定时从左到右累加，每凑满 $x$ 就切一刀；能切出多于 $k$ 段（自己再加 $k$ 位朋友）则 $x$ 可行。在 $[0,\sum \textit{sweetness}]$ 上二分最大可行 $x$。贪心切分保证判定正确：尽早成段只会留下更多剩余去凑后面的段。

我们注意到，如果我们能吃到一块甜度为 $x$ 的巧克力，那么甜度小于等于 $x$ 的巧克力也都能吃到。这存在着单调性，因此，我们可以使用二分查找，找到最大的满足条件的 $x$。

我们定义二分查找的左边界 $l=0$，右边界 $r=\sum_{i=0}^{n-1} \textit{sweetness}[i]$。每一次，我们取 $l$ 和 $r$ 的中间值 $\textit{mid}$，然后判断能否吃到一块甜度为 $\textit{mid}$ 的巧克力。如果能吃到，那么我们就尝试吃掉甜度更大的巧克力，即令 $l=\textit{mid}$；否则，我们就尝试吃掉甜度更小的巧克力，即令 $r=\textit{mid}-1$。在二分查找结束后，我们返回 $l$ 即可。

问题的关键在于，我们如何判断能否吃到一块甜度为 $x$ 的巧克力。我们可以使用贪心的思想，从左到右遍历数组，每次累加当前的甜度，当累加的甜度大于等于 $x$ 时，那么巧克力数 $\textit{cnt}$ 加 $1$，并将累加的甜度清零。最后判断 $\textit{cnt}$ 是否大于 $k$ 即可。

时间复杂度 $O(n \log \sum_{i=0}^{n-1} \textit{sweetness}[i])$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Binary Search + Greedy

> **Thinking**
>
> We split the bar into $k+1$ pieces and maximize the minimum sweetness of our piece. $n \le 10^4$ forbids enumerating cuts. If a minimum $x$ is feasible, every smaller threshold is too, so the answer is monotone.
>
> The check accumulates from the left and cuts whenever the running sum reaches $x$; more than $k$ pieces (us plus $k$ friends) means $x$ works. We binary-search the largest feasible $x$ on $[0,\sum \textit{sweetness}]$. Cutting as soon as a piece fills can only leave more remainder for later pieces.

We notice that if we can eat a piece of chocolate with sweetness $x$, then we can also eat all chocolates with sweetness less than or equal to $x$. This shows monotonicity, therefore, we can use binary search to find the maximum $x$ that satisfies the condition.

We define the left boundary of the binary search as $l=0$, and the right boundary as $r=\sum_{i=0}^{n-1} \textit{sweetness}[i]$. Each time, we take the middle value $\textit{mid}$ of $l$ and $r$, and then determine whether we can eat a piece of chocolate with sweetness $\textit{mid}$. If we can, then we try to eat a piece of chocolate with greater sweetness, i.e., let $l=\textit{mid}$; otherwise, we try to eat a piece of chocolate with smaller sweetness, i.e., let $r=\textit{mid}-1$. After the binary search ends, we return $l$.

The key to the problem is how to determine whether we can eat a piece of chocolate with sweetness $x$. We can use a greedy approach, traverse the array from left to right, accumulate the current sweetness each time, when the accumulated sweetness is greater than or equal to $x$, the chocolate count $\textit{cnt}$ is increased by $1$, and the accumulated sweetness is reset to zero. Finally, check whether $\textit{cnt}$ is greater than $k$.

The time complexity is $O(n \log \sum_{i=0}^{n-1} \textit{sweetness}[i])$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入甜度数组 sweetness 与人数 k"]) --> A["确定最小甜度二分范围 [0, 总甜度]"]
    A --> B["取上中点 mid，贪心累加甜度满 mid 即切分"]
    B --> C{"切出段数 cnt 大于 k?"}
    C -->|"是"| D["说明 mid 可行，令左界 l = mid"]
    C -->|"否"| E["甜度过高，令右界 r = mid - 1"]
    D --> F{"l 与 r 相遇?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最大化的最小甜度 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1231 Divide Chocolate.js](./1231%20Divide%20Chocolate.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divide-chocolate/description/
 */

function maximizeSweetness(sweetness, k) {
    let l = 0;
    let r = sweetness.reduce((a, b)=>a + b);
    const check = (x)=>{
        let s = 0;
        let cnt = 0;
        for (const v of sweetness){
            s += v;
            if (s >= x) {
                s = 0;
                ++cnt;
            }
        }
        return cnt > k;
    };
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[1231 Divide Chocolate.go](./1231%20Divide%20Chocolate.go)

```go
// @desc see:https://leetcode.com/problems/divide-chocolate/description/

func maximizeSweetness(sweetness []int, k int) int {
	l, r := 0, 0
	for _, v := range sweetness {
		r += v
	}
	check := func(x int) bool {
		s, cnt := 0, 0
		for _, v := range sweetness {
			s += v
			if s >= x {
				s = 0
				cnt++
			}
		}
		return cnt > k
	}
	for l < r {
		mid := (l + r + 1) >> 1
		if check(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}
	return l
}
```

### Rust

> 源码：[1231 Divide Chocolate.rs](./1231%20Divide%20Chocolate.rs)

```rust
// @desc see:https://leetcode.com/problems/divide-chocolate/description/

impl Solution {
    pub fn maximize_sweetness(sweetness: Vec<i32>, k: i32) -> i32 {
        let mut left = 1;
        let mut right = 1_000_000_000;
        while left < right {
            let mid = (left + right + 1) / 2;
            let mut cut = 0;
            let mut cur = 0;
            for &x in &sweetness {
                cur += x;
                if cur >= mid {
                    cut += 1;
                    cur = 0;
                }
            }
            if cut > k {
                left = mid;
            } else {
                right = mid - 1;
            }
        }
        left
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1231](https://leetcode.cn/problems/divide-chocolate/description/) · [LeetCode #1231](https://leetcode.com/problems/divide-chocolate/description/)。
