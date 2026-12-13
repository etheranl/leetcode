# [264. 丑数 II (Ugly Number II)](https://leetcode.cn/problems/ugly-number-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`动态规划`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/ugly-number-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ugly-number-ii/description/) | 源码：[JavaScript](./264%20Ugly%20Number%20II.js) · [Go](./264%20Ugly%20Number%20II.go) · [Rust](./264%20Ugly%20Number%20II.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，请你找出并返回第 <code>n</code> 个 <strong>丑数</strong> 。</p>

<p><strong>丑数 </strong>就是质因子只包含&nbsp;<code>2</code>、<code>3</code> 和&nbsp;<code>5</code>&nbsp;的正整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 10
<strong>输出：</strong>12
<strong>解释：</strong>[1, 2, 3, 4, 5, 6, 8, 9, 10, 12] 是由前 10 个丑数组成的序列。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>1
<strong>解释：</strong>1 通常被视为丑数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1690</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（最小堆）

> **思考**
>
> 从小到大枚举并试除判定丑数，在第 $n$ 项较大时浪费大量非丑数。丑数只由已有丑数乘 $2,3,5$ 得到。
>
> 最小堆弹出当前最小丑数，再把其乘积入堆，哈希去重，弹出 $n$ 次即第 $n$ 个。

初始时，将第一个丑数 $1$ 加入堆。每次取出堆顶元素 $x$，由于 $2x$, $3x$, $5x$ 也是丑数，因此将它们加入堆中。为了避免重复元素，可以用哈希表 $\textit{vis}$ 去重。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Testing every integer by division wastes non-ugly values when $n$ is large. Every ugly number is a previous one times $2$, $3$, or $5$.
>
> A min-heap pops the next ugly number and pushes its products, with a set to skip duplicates. The $n$-th pop is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["最小堆与去重集合均初始放入 1"]
    A --> B["循环执行 n 次弹出操作"]
    B --> C["弹出当前堆顶最小丑数 x"]
    C --> D["依次计算 2x, 3x, 5x"]
    D --> E["若未在集合出现过则入堆并标记"]
    E --> B
    B --> Z(["返回第 n 次弹出的堆顶"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[264 Ugly Number II.js](./264%20Ugly%20Number%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ugly-number-ii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var nthUglyNumber = function (n) {
  const ugly = [1];
  let i2 = 0, i3 = 0, i5 = 0;
  while (ugly.length < n) {
    const next = Math.min(ugly[i2] * 2, ugly[i3] * 3, ugly[i5] * 5);
    ugly.push(next);
    if (next === ugly[i2] * 2) i2++;
    if (next === ugly[i3] * 3) i3++;
    if (next === ugly[i5] * 5) i5++;
  }
  return ugly[n - 1];
};
```

### Go

> 源码：[264 Ugly Number II.go](./264%20Ugly%20Number%20II.go)

```go
// @desc see:https://leetcode.com/problems/ugly-number-ii/description/

func nthUglyNumber(n int) int {
	h := IntHeap([]int{1})
	heap.Init(&h)
	ans := 1
	vis := map[int]bool{1: true}
	for n > 0 {
		ans = heap.Pop(&h).(int)
		for _, v := range []int{2, 3, 5} {
			nxt := ans * v
			if !vis[nxt] {
				vis[nxt] = true
				heap.Push(&h, nxt)
			}
		}
		n--
	}
	return ans
}

type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x any) {
	*h = append(*h, x.(int))
}
func (h *IntHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[0 : n-1]
	return x
}
```

### Rust

> 源码：[264 Ugly Number II.rs](./264%20Ugly%20Number%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/ugly-number-ii/description/

use std::cmp::Ordering;

impl Solution {
    pub fn nth_ugly_number(n: i32) -> i32 {
        let n = n as _;
        let mut cache = vec![0; n];

        cache[0] = 1;

        let mut i2 = 0;
        let mut i3 = 0;
        let mut i5 = 0;

        for i in 1..n {
            let v2 = cache[i2] * 2;
            let v3 = cache[i3] * 3;
            let v5 = cache[i5] * 5;

            cache[i] = match v2.cmp(&v3) {
                Ordering::Less => match v2.cmp(&v5) {
                    Ordering::Less => {
                        i2 += 1;

                        v2
                    }
                    Ordering::Equal => {
                        i2 += 1;
                        i5 += 1;

                        v2
                    }
                    Ordering::Greater => {
                        i5 += 1;

                        v5
                    }
                },
                Ordering::Equal => match v2.cmp(&v5) {
                    Ordering::Less => {
                        i2 += 1;
                        i3 += 1;

                        v2
                    }
                    Ordering::Equal => {
                        i2 += 1;
                        i3 += 1;
                        i5 += 1;

                        v2
                    }
                    Ordering::Greater => {
                        i5 += 1;

                        v5
                    }
                },
                Ordering::Greater => match v3.cmp(&v5) {
                    Ordering::Less => {
                        i3 += 1;

                        v3
                    }
                    Ordering::Equal => {
                        i3 += 1;
                        i5 += 1;

                        v3
                    }
                    Ordering::Greater => {
                        i5 += 1;

                        v5
                    }
                },
            }
        }

        cache[n - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #264](https://leetcode.cn/problems/ugly-number-ii/description/) · [LeetCode #264](https://leetcode.com/problems/ugly-number-ii/description/)。
