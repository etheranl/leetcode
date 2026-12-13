# [1215. 步进数 (Stepping Numbers) 🔒](https://leetcode.cn/problems/stepping-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数学`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/stepping-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stepping-numbers/description/) | 源码：[JavaScript](./1215%20Stepping%20Numbers.js) · [Go](./1215%20Stepping%20Numbers.go) · [Rust](./1215%20Stepping%20Numbers.rs)

## 题目描述

<p>如果一个整数上的每一位数字与其相邻位上的数字的绝对差都是 <code>1</code>，那么这个数就是一个「<strong>步进数</strong>」。</p>

<p>例如，<code>321</code>&nbsp;是一个 <strong>步进数</strong>，而&nbsp;<code>421</code>&nbsp;不是。</p>

<p>给你两个整数，<code>low</code>&nbsp;和&nbsp;<code>high</code>，请你找出在&nbsp;<code>[low, high]</code>&nbsp;范围内的所有 <strong>步进数</strong>，并返回&nbsp;<strong>排序后</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>low = 0, high = 21
<strong>输出：</strong>[0,1,2,3,4,5,6,7,8,9,10,12,21]
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>low = 10, high = 15
<b>输出：</b>[10,12]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= low &lt;= high &lt;= 2 * 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> $\textit{high}$ 可达 $2\times 10^9$，逐个检验每个整数是否为步进数不可行。步进数的下一位只能是末位 $\pm 1$，因此可由 $1\sim 9$ 按广度优先向后扩展，生成量远小于值域。
>
> 队列中的数按数值增大顺序出队；超过 $\textit{high}$ 即可停止。落在 $[\textit{low},\textit{high}]$ 的数收入答案； $0$ 需单独处理。BFS 既保证递增输出，也避免重复生成。

首先，如果 $\textit{low}$ 为 $0$，那么我们需要将 $0$ 加入答案中。

接下来，我们创建一个队列 $q$，并将 $1 \sim 9$ 加入队列中。然后我们不断从队列中取出元素，记当前元素为 $v$，如果 $v$ 大于 $\textit{high}$，那么我们就停止搜索；如果 $v$ 在 $[\textit{low}, \textit{high}]$ 的范围内，那么我们将 $v$ 加入答案中。然后，我们需要将 $v$ 的最后一位数字记为 $x$，如果 $x \gt 0$，那么我们将 $v \times 10 + x - 1$ 加入队列中；如果 $x \lt 9$，那么我们将 $v \times 10 + x + 1$ 加入队列中。重复上述操作，直到队列为空。

时间复杂度 $O(2^{\log M})$，空间复杂度 $O(2^{\log M})$。其中 $M$ 为 $\textit{high}$ 的位数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> $\textit{high}$ can be $2\times 10^9$, so testing every integer is impossible. A stepping number's next digit is only last-digit $\pm 1$, so we grow them from $1\sim 9$ by BFS; the count is far smaller than the value range.
>
> The queue is increasing; we stop past $\textit{high}$ and keep values in $[\textit{low},\textit{high}]$. Zero is handled separately. BFS both emits in order and avoids duplicates.

First, if $\textit{low}$ is $0$, we need to add $0$ to the answer.

Next, we create a queue $q$ and add $1 \sim 9$ to the queue. Then, we repeatedly take out elements from the queue. Let the current element be $v$. If $v$ is greater than $\textit{high}$, we stop searching. If $v$ is in the range $[\textit{low}, \textit{high}]$, we add $v$ to the answer. Then, we need to record the last digit of $v$ as $x$. If $x \gt 0$, we add $v \times 10 + x - 1$ to the queue. If $x \lt 9$, we add $v \times 10 + x + 1$ to the queue. Repeat the above steps until the queue is empty.

The time complexity is $O(2^{\log M})$, and the space complexity is $O(2^{\log M})$, where $M$ is the number of digits in $\textit{high}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 [low, high]"]) --> A["若 low 为 0 先收录 0，将 1 到 9 入队"]
    A --> B["队首出队当前步进数 v"]
    B --> C{"v 大于 high?"}
    C -->|"是"| Z(["终止搜索并返回结果"])
    C -->|"否"| D["若 v ≥ low 则收录 v"]
    D --> E["按末位 x 扩展 x - 1 与 x + 1 入队"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1215 Stepping Numbers.js](./1215%20Stepping%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stepping-numbers/description/
 */

function countSteppingNumbers(low, high) {
    const ans = [];
    if (low === 0) {
        ans.push(0);
    }
    const q = [];
    for(let i = 1; i < 10; ++i){
        q.push(i);
    }
    while(q.length){
        const v = q.shift();
        if (v > high) {
            break;
        }
        if (v >= low) {
            ans.push(v);
        }
        const x = v % 10;
        if (x > 0) {
            q.push(v * 10 + x - 1);
        }
        if (x < 9) {
            q.push(v * 10 + x + 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[1215 Stepping Numbers.go](./1215%20Stepping%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/stepping-numbers/description/

func countSteppingNumbers(low int, high int) []int {
	ans := []int{}
	if low == 0 {
		ans = append(ans, 0)
	}
	q := []int{1, 2, 3, 4, 5, 6, 7, 8, 9}
	for len(q) > 0 {
		v := q[0]
		q = q[1:]
		if v > high {
			break
		}
		if v >= low {
			ans = append(ans, v)
		}
		x := v % 10
		if x > 0 {
			q = append(q, v*10+x-1)
		}
		if x < 9 {
			q = append(q, v*10+x+1)
		}
	}
	return ans
}
```

### Rust

> 源码：[1215 Stepping Numbers.rs](./1215%20Stepping%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/stepping-numbers/description/

impl Solution {
    pub fn count_stepping_numbers(low: i32, high: i32) -> Vec<i32> {
        let mut res = vec![];
        for i in 0..10 {
            Self::dfs(i, i, &mut res, low as i64, high as i64);
        }
        res.sort_unstable();
        res
    }

    fn dfs(last_digit: i64, cur: i64, all: &mut Vec<i32>, low: i64, high: i64) {
        if cur >= low && cur <= high {
            all.push(cur as i32);
        }
        if cur == 0 || cur > high {
            return;
        }
        if last_digit > 0 {
            Self::dfs(last_digit - 1, cur * 10 + last_digit - 1, all, low, high);
        }
        if last_digit < 9 {
            Self::dfs(last_digit + 1, cur * 10 + last_digit + 1, all, low, high);
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1215](https://leetcode.cn/problems/stepping-numbers/description/) · [LeetCode #1215](https://leetcode.com/problems/stepping-numbers/description/)。
