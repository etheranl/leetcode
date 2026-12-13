# [386. 字典序排数 (Lexicographical Numbers)](https://leetcode.cn/problems/lexicographical-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`字典树`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographical-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographical-numbers/description/) | 源码：[JavaScript](./386%20Lexicographical%20Numbers.js) · [Go](./386%20Lexicographical%20Numbers.go) · [Rust](./386%20Lexicographical%20Numbers.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，按字典序返回范围 <code>[1, n]</code> 内所有整数。</p>

<p>你必须设计一个时间复杂度为 <code>O(n)</code> 且使用 <code>O(1)</code> 额外空间的算法。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 13
<strong>输出：</strong>[1,10,11,12,13,2,3,4,5,6,7,8,9]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>[1,2]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：迭代

> **思考**
>
> 输出 $[1,n]$ 的字典序。排序全部数字为 $O(n \log n \log n)$。十叉树上前序遍历即字典序。
>
> 从 $1$ 出发：能乘 $10$ 则深入下一层；否则若个位为 $9$ 或 $v+1>n$ 则回退，再加一到兄弟。迭代 $n$ 次恰好枚举每个数一次。

我们首先定义一个变量 $v$，初始时 $v = 1$。然后我们从 $1$ 开始迭代，每次迭代都将 $v$ 添加到答案数组中。然后，如果 $v \times 10 \leq n$，我们将 $v$ 更新为 $v \times 10$；否则，如果 $v \bmod 10 = 9$ 或者 $v + 1 > n$，我们就循环将 $v$ 除以 $10$。循环结束后，我们将 $v$ 加一。继续迭代，直到我们添加了 $n$ 个数到答案数组中。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是给定的整数 $n$。

## Solution Explanation (English)

### Solution 1: Iteration

> **Thinking**
>
> List $[1,n]$ in lexicographic order. Sorting strings is $O(n \log n \log n)$. Preorder on the 10-ary trie is that order.
>
> Start at $1$: go to $v\times 10$ when it stays $\le n$; otherwise back up while the last digit is $9$ or $v+1>n$, then increment. $n$ iterations emit each value once.

We first define a variable $v$, initially $v = 1$. Then we start iterating from $1$, adding $v$ to the answer array each time. Then, if $v \times 10 \leq n$, we update $v$ to $v \times 10$; otherwise, if $v \bmod 10 = 9$ or $v + 1 > n$, we loop to divide $v$ by $10$. After the loop ends, we increment $v$. Continue iterating until we have added $n$ numbers to the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the given integer $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上界 n"]) --> A["初始化当前数 cur = 1 与结果数组"]
    A --> B["循环执行 n 次收集 cur"]
    B --> C{"cur * 10 ≤ n?"}
    C -->|"是"| D["深入下一层 cur = cur * 10"]
    C -->|"否"| E["若 cur % 10 == 9 或 cur ≥ n 则不断 cur /= 10 回退"]
    E --> F["转向下一个兄弟节点 cur++"]
    D --> B
    F --> B
    B --> Z(["收集满 n 个数返回字典序数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[386 Lexicographical Numbers.js](./386%20Lexicographical%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographical-numbers/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
var lexicalOrder = function (n) {
  const result = [];
  let cur = 1;
  for (let i = 0; i < n; i++) {
    result.push(cur);
    if (cur * 10 <= n) cur *= 10;
    else {
      while (cur % 10 === 9 || cur >= n) cur = Math.floor(cur / 10);
      cur++;
    }
  }
  return result;
};
```

### Go

> 源码：[386 Lexicographical Numbers.go](./386%20Lexicographical%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/lexicographical-numbers/description/

func lexicalOrder(n int) (ans []int) {
	v := 1
	for i := 0; i < n; i++ {
		ans = append(ans, v)
		if v*10 <= n {
			v *= 10
		} else {
			for v%10 == 9 || v+1 > n {
				v /= 10
			}
			v++
		}
	}
	return
}
```

### Rust

> 源码：[386 Lexicographical Numbers.rs](./386%20Lexicographical%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographical-numbers/description/

impl Solution {
    pub fn lexical_order(n: i32) -> Vec<i32> {
        let mut ans = Vec::with_capacity(n as usize);
        let mut v = 1;
        for _ in 0..n {
            ans.push(v);
            if v * 10 <= n {
                v *= 10;
            } else {
                while v % 10 == 9 || v + 1 > n {
                    v /= 10;
                }
                v += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #386](https://leetcode.cn/problems/lexicographical-numbers/description/) · [LeetCode #386](https://leetcode.com/problems/lexicographical-numbers/description/)。
