# [440. 字典序的第K小数字 (K-th Smallest in Lexicographical Order)](https://leetcode.cn/problems/k-th-smallest-in-lexicographical-order/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`
>
> [力扣中文题面](https://leetcode.cn/problems/k-th-smallest-in-lexicographical-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/description/) | 源码：[JavaScript](./440%20K-th%20Smallest%20in%20Lexicographical%20Order.js) · [Go](./440%20K-th%20Smallest%20in%20Lexicographical%20Order.go) · [Rust](./440%20K-th%20Smallest%20in%20Lexicographical%20Order.rs)

## 题目描述

<p>给定整数&nbsp;<code>n</code>&nbsp;和&nbsp;<code>k</code>，返回&nbsp;&nbsp;<code>[1, n]</code>&nbsp;中字典序第&nbsp;<code>k</code>&nbsp;小的数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong>n = 13, k = 2
<strong>输出: </strong>10
<strong>解释: </strong>字典序的排列是 [1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9]，所以第二小的数字是 10。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> n = 1, k = 1
<strong>输出:</strong> 1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：字典树计数 + 贪心构造

> **思考**
>
> $n$ 可达 $10^9$，不能列出再排序。字典序对应一棵十叉子树：结点 $x$ 的孩子是 $10x,\ldots,10x+9$（不超过 $n$）。
>
> 在当前前缀 $\textit{curr}$ 上统计子树大小：把 $[\textit{curr},\textit{curr}+1)$ 逐层乘 $10$ 并与 $n$ 取交。若子树大小 $\le k$，则整棵跳过并 $\textit{curr}{+}1$；否则进入孩子 $\textit{curr}\times 10$ 且 $k$ 减一（消耗前缀本身）。
>
> 先把 $k$ 减一表示从 $1$ 出发已选中当前前缀。按层计数避免枚举子树中的每个整数。

本题要求在区间 $[1, n]$ 中，按**字典序**排序后，找到第 $k$ 小的数字。由于 $n$ 的范围非常大（最多可达 $10^9$），我们无法直接枚举所有数字后排序。因此我们采用**贪心 + 字典树模拟**的策略。

我们将 $[1, n]$ 看作一棵 **十叉字典树（Trie）**：

- 每个节点是一个前缀，根节点为空串；
- 节点的子节点是当前前缀拼接上 $0 \sim 9$；
- 例如前缀 $1$ 会有子节点 $10, 11, \ldots, 19$，而 $10$ 会有 $100, 101, \ldots, 109$；
- 这种结构天然符合字典序遍历。

```
根
├── 1
│   ├── 10
│   ├── 11
│   ├── ...
├── 2
├── ...
```

我们使用变量 $\textit{curr}$ 表示当前前缀，初始为 $1$。每次我们尝试向下扩展前缀，直到找到第 $k$ 小的数字。

每次我们计算当前前缀下有多少个合法数字（即以 $\textit{curr}$ 为前缀、且不超过 $n$ 的整数个数），记作 $\textit{count}(\textit{curr})$：

- 如果 $k \ge \textit{count}(\textit{curr})$：说明目标不在这棵子树中，跳过整棵子树，前缀右移： $\textit{curr} \leftarrow \textit{curr} + 1$，并更新 $k \leftarrow k - \textit{count}(\textit{curr})$；
- 否则：说明目标在当前前缀的子树中，进入下一层： $\textit{curr} \leftarrow \textit{curr} \times 10$，并消耗一个前缀： $k \leftarrow k - 1$。

每一层我们将当前区间扩大 $10$ 倍，向下延伸到更长的前缀，直到超出 $n$。

时间复杂度 $O(\log^2 n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Trie-Based Counting + Greedy Construction

> **Thinking**
>
> $n$ can be $10^9$, so we cannot list and sort. Lexicographic order is a $10$-ary trie: the children of $x$ are $10x,\ldots,10x+9$ that stay $\le n$.
>
> Count the subtree of a prefix $\textit{curr}$ by intersecting $[\textit{curr},\textit{curr}+1)$ with $[1,n]$ at each extra digit. If that count is $\le k$, skip the whole tree and increment $\textit{curr}$; otherwise step into $\textit{curr}\times 10$ and spend one for the prefix itself.
>
> Decrement $k$ once at the start because we already stand on $1$. Layered counting never enumerates every integer in the subtree.

The problem asks for the \$k\$-th smallest number in the range $[1, n]$ when all numbers are sorted in **lexicographical order**. Since $n$ can be as large as $10^9$, we cannot afford to generate and sort all the numbers explicitly. Instead, we adopt a strategy based on **greedy traversal over a conceptual Trie**.

We treat the range $[1, n]$ as a **10-ary prefix tree (Trie)**:

- Each node represents a numeric prefix, starting from an empty root;
- Each node has 10 children, corresponding to appending digits $0 \sim 9$;
- For example, prefix $1$ has children $10, 11, \ldots, 19$, and node $10$ has children $100, 101, \ldots, 109$;
- This tree naturally reflects lexicographical order traversal.

```
root
├── 1
│   ├── 10
│   ├── 11
│   ├── ...
├── 2
├── ...
```

We use a variable $\textit{curr}$ to denote the current prefix, initialized as $1$. At each step, we try to expand or skip prefixes until we find the \$k\$-th smallest number.

At each step, we calculate how many valid numbers (i.e., numbers $\le n$ with prefix $\textit{curr}$) exist under this prefix subtree. Let this count be $\textit{count}(\textit{curr})$:

- If $k \ge \textit{count}(\textit{curr})$: the target number is not in this subtree. We skip the entire subtree by moving to the next sibling:

    $$
    \textit{curr} \leftarrow \textit{curr} + 1,\quad k \leftarrow k - \textit{count}(\textit{curr})
    $$

- Otherwise: the target is within this subtree. We go one level deeper:

    $$
    \textit{curr} \leftarrow \textit{curr} \times 10,\quad k \leftarrow k - 1
    $$

At each level, we enlarge the current range by multiplying by 10 and continue descending until we exceed $n$.

The time complexity is $O(\log^2 n)$, as we perform logarithmic operations for counting and traversing the Trie structure. The space complexity is $O(1)$ since we only use a few variables to track the current prefix and count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n 与第 k 小目标"]) --> A["初始化前缀 cur = 1 且令 k 减 1"]
    A --> B{"k 大于 0?"}
    B -->|"否"| Z(["返回结果 cur"])
    B -->|"是"| C["逐层乘 10 统计以 cur 为根的子树节点数 steps"]
    C --> D{"steps ≤ k?"}
    D -->|"是"| E["跳过整棵子树 cur 加 1 且 k 减去 steps"]
    D -->|"否"| F["进入首孩子 cur 乘 10 且 k 减 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[440 K-th Smallest in Lexicographical Order.js](./440%20K-th%20Smallest%20in%20Lexicographical%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findKthNumber = function (n, k) {
  const countSteps = (prefix) => {
    let steps = 0, first = prefix, next = prefix + 1;
    while (first <= n) {
      steps += Math.min(n + 1, next) - first;
      first *= 10;
      next *= 10;
    }
    return steps;
  };
  let cur = 1;
  k--;
  while (k > 0) {
    const steps = countSteps(cur);
    if (steps <= k) {
      k -= steps;
      cur++;
    } else {
      k--;
      cur *= 10;
    }
  }
  return cur;
};
```

### Go

> 源码：[440 K-th Smallest in Lexicographical Order.go](./440%20K-th%20Smallest%20in%20Lexicographical%20Order.go)

```go
// @desc see:https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/description/

func findKthNumber(n int, k int) int {
	count := func(curr int) int {
		next := curr + 1
		cnt := 0
		for curr <= n {
			cnt += min(n-curr+1, next-curr)
			next *= 10
			curr *= 10
		}
		return cnt
	}
	curr := 1
	k--
	for k > 0 {
		cnt := count(curr)
		if k >= cnt {
			k -= cnt
			curr++
		} else {
			k--
			curr *= 10
		}
	}
	return curr
}
```

### Rust

> 源码：[440 K-th Smallest in Lexicographical Order.rs](./440%20K-th%20Smallest%20in%20Lexicographical%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/description/

impl Solution {
    pub fn find_kth_number(n: i32, k: i32) -> i32 {
        fn count(mut curr: i64, n: i32) -> i32 {
            let mut next = curr + 1;
            let mut total = 0;
            let n = n as i64;
            while curr <= n {
                total += std::cmp::min(n - curr + 1, next - curr);
                curr *= 10;
                next *= 10;
            }
            total as i32
        }

        let mut curr = 1;
        let mut k = k - 1;

        while k > 0 {
            let cnt = count(curr as i64, n);
            if k >= cnt {
                k -= cnt;
                curr += 1;
            } else {
                k -= 1;
                curr *= 10;
            }
        }

        curr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #440](https://leetcode.cn/problems/k-th-smallest-in-lexicographical-order/description/) · [LeetCode #440](https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/description/)。
