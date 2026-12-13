# [254. 因子的组合 (Factor Combinations) 🔒](https://leetcode.cn/problems/factor-combinations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`回溯`、`质因数分解`
>
> [力扣中文题面](https://leetcode.cn/problems/factor-combinations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/factor-combinations/description/) | 源码：[JavaScript](./254%20Factor%20Combinations.js) · [Go](./254%20Factor%20Combinations.go) · [Rust](./254%20Factor%20Combinations.rs)

## 题目描述

<p>整数可以被看作是其因子的乘积。</p>

<p>例如：</p>

<pre>
8 = 2 x 2 x 2;
  = 2 x 4.</pre>

<p>请实现一个函数，该函数接收一个整数 <em>n</em>&nbsp;并返回该整数所有的因子组合。</p>

<p><strong>注意：</strong></p>

<ol>
	<li>你可以假定 <em>n</em> 为永远为正数。</li>
	<li>因子必须大于 1 并且小于 <em>n</em>。</li>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong><code>1</code>
<strong>输出: </strong>[]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入: </strong><code>37</code>
<strong>输出: </strong>[]</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入: </strong><code>12</code>
<strong>输出:</strong>
[
  [2, 6],
  [2, 2, 3],
  [3, 4]
]</pre>

<p><strong>示例 4: </strong></p>

<pre>
<strong>输入: </strong><code>32</code>
<strong>输出:</strong>
[
  [2, 16],
  [2, 2, 8],
  [2, 2, 2, 4],
  [2, 2, 2, 2, 2],
  [2, 4, 4],
  [4, 8]
]
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：回溯

> **思考**
>
> 把 $n$ 拆成至少两个因子，顺序不敏感，应按非降序搜索以免重复。从当前最小因子 $i$ 枚举到 $\sqrt{n}$。
>
> $\textit{dfs}(n,i)$ 先把“已选因子加上剩余 $n$”收为一种方案，再尝试因子 $j\ge i$ 并递归 $n/j$。

我们设计函数 $\textit{dfs}(n, i)$，其中 $n$ 表示当前待分解的数， $i$ 表示当前分解的数的最大因子，函数的作用是将 $n$ 分解为若干个因子，其中每个因子都不小于 $i$，并将所有分解结果保存到 $\textit{ans}$ 中。

在函数 $\textit{dfs}(n, i)$ 中，我们从 $i$ 开始枚举 $n$ 的因子 $j$，如果 $j$ 是 $n$ 的因子，那么我们将 $j$ 加入当前分解结果，然后继续分解 $n / j$，即调用函数 $\textit{dfs}(n / j, j)$。

时间复杂度 $O(\sqrt{n})$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Factorizations of $n$ with at least two factors should be generated in nondecreasing order to avoid permutations. Enumerate factors from the current minimum $i$ up to $\sqrt{n}$.
>
> $\textit{dfs}(n,i)$ records the chosen factors plus leftover $n$, then tries each $j\ge i$ that divides $n$ and recurses on $n/j$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入待分解整数 n"]) --> A["启动回溯 dfs(n, start=2, path)"]
    A --> B["从 start 到 √n 枚举候选因子 i"]
    B --> C{"n 能被 i 整除?"}
    C -->|"否"| D["尝试下一个因子 i+1"]
    C -->|"是"| E["收集 path 加上 [i, n/i] 作为一种分解"]
    E --> F["将 i 压入 path, 递归 dfs(n/i, i) 后弹出回溯"]
    F --> D
    D --> Z(["枚举结束返回全部因式分解"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[254 Factor Combinations.js](./254%20Factor%20Combinations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/factor-combinations/description/
 */

/**
 * @param {number} n
 * @return {number[][]}
 */
var getFactors = function(n) {
  const result = [];
  findFactors(n, 2, []);
  return result;

  function findFactors(currentNum, start, combination) {
    for (let i = start; i * i <= currentNum; i++) {
      if (currentNum % i === 0) {
        const nextNum = currentNum / i;
        if (nextNum >= i && nextNum < currentNum) {
          result.push([...combination, i, nextNum]);
          findFactors(nextNum, i, [...combination, i]);
        }
      }
    }
  }
};
```

### Go

> 源码：[254 Factor Combinations.go](./254%20Factor%20Combinations.go)

```go
// @desc see:https://leetcode.com/problems/factor-combinations/description/

func getFactors(n int) [][]int {
	t := []int{}
	ans := [][]int{}
	var dfs func(n, i int)
	dfs = func(n, i int) {
		if len(t) > 0 {
			ans = append(ans, append(slices.Clone(t), n))
		}
		for j := i; j <= n/j; j++ {
			if n%j == 0 {
				t = append(t, j)
				dfs(n/j, j)
				t = t[:len(t)-1]
			}
		}
	}
	dfs(n, 2)
	return ans
}
```

### Rust

> 源码：[254 Factor Combinations.rs](./254%20Factor%20Combinations.rs)

```rust
// @desc see:https://leetcode.com/problems/factor-combinations/description/

impl Solution {
    pub fn get_factors(n: i32) -> Vec<Vec<i32>> {
        let mut cur = vec![];
        let mut res = vec![];
        Self::dfs(2, n, &mut cur, &mut res);
        res
    }

    fn dfs(start: i32, n: i32, cur: &mut Vec<i32>, all: &mut Vec<Vec<i32>>) {
        if n == 1 {
            if cur.len() > 1 {
                all.push(cur.to_vec());
            }
        } else {
            for i in start..=n {
                if n % i == 0 {
                    cur.push(i);
                    Self::dfs(i, n / i, cur, all);
                    cur.pop();
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #254](https://leetcode.cn/problems/factor-combinations/description/) · [LeetCode #254](https://leetcode.com/problems/factor-combinations/description/)。
