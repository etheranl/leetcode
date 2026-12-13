# [526. 优美的排列 (Beautiful Arrangement)](https://leetcode.cn/problems/beautiful-arrangement/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/beautiful-arrangement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/beautiful-arrangement/description/) | 源码：[JavaScript](./526%20Beautiful%20Arrangement.js) · [Go](./526%20Beautiful%20Arrangement.go) · [Rust](./526%20Beautiful%20Arrangement.rs)

## 题目描述

<p>假设有从 1 到 n 的 n 个整数。用这些整数构造一个数组 <code>perm</code>（<strong>下标从 1 开始</strong>），只要满足下述条件 <strong>之一</strong> ，该数组就是一个 <strong>优美的排列</strong> ：</p>

<ul>
	<li><code>perm[i]</code> 能够被 <code>i</code> 整除</li>
	<li><code>i</code> 能够被 <code>perm[i]</code> 整除</li>
</ul>

<p>给你一个整数 <code>n</code> ，返回可以构造的 <strong>优美排列 </strong>的 <strong>数量</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>2
<b>解释：</b>
第 1 个优美的排列是 [1,2]：
    - perm[1] = 1 能被 i = 1 整除
    - perm[2] = 2 能被 i = 2 整除
第 2 个优美的排列是 [2,1]:
    - perm[1] = 2 能被 i = 1 整除
    - i = 2 能被 perm[2] = 1 整除
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 15</code></li>
</ul>

## 解题思路（中文）

### 方法一：回溯

> **思考**
>
> 需要统计满足「位置 $i$ 上的数 $j$ 能整除或被整除」的排列数。 $n \le 15$，全排列 $15!$ 不可行，但每个位置的合法数字很少。
>
> 先预处理每个位置可放的数字列表，再按位置回溯并标记已用数字。搜到 $n+1$ 即得到一个合法排列。剪枝把搜索限制在整除条件上，对本规模足够。

按位置枚举还能放的数字，满足整除条件则继续搜索。

## Solution Explanation (English)

### Solution 1: Backtracking

> **Thinking**
>
> Count permutations where value $j$ at position $i$ divides or is divided by $i$. Full $15!$ search is impossible, but few values fit each position.
>
> Precompute the legal values per position, then backtrack by position while marking used numbers. Reaching $n+1$ counts one arrangement. The divisibility lists keep the search inside the feasible set.

Assign unused numbers to each position when the divisibility condition holds.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["构造带位掩码 used 的记忆化递归函数 count(pos, used)"]
    A --> B{"pos 大于 n?"}
    B -->|"是"| Z(["构成一个优美排列返回 1"])
    B -->|"否"| C["枚举未使用的数字 num = 1 到 n"]
    C --> D{"num % pos == 0 或 pos % num == 0?"}
    D -->|"是"| E["标记掩码 bit 累加 count(pos + 1, used | bit)"]
    D -->|"否"| C
    E --> F(["记忆化缓存并返回方案总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[526 Beautiful Arrangement.js](./526%20Beautiful%20Arrangement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/beautiful-arrangement/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countArrangement = function (n) {
  const memo = new Map();
  const count = (pos, used) => {
    if (pos > n) return 1;
    if (memo.has(used)) return memo.get(used);
    let total = 0;
    for (let num = 1; num <= n; num++) {
      const bit = 1 << num;
      if (!(used & bit) && (num % pos === 0 || pos % num === 0)) total += count(pos + 1, used | bit);
    }
    memo.set(used, total);
    return total;
  };
  return count(1, 0);
};
```

### Go

> 源码：[526 Beautiful Arrangement.go](./526%20Beautiful%20Arrangement.go)

```go
// @desc see:https://leetcode.com/problems/beautiful-arrangement/description/

func countArrangement(n int) int {
	ans := 0
	match := make(map[int][]int)
	for i := 1; i <= n; i++ {
		for j := 1; j <= n; j++ {
			if i%j == 0 || j%i == 0 {
				match[i] = append(match[i], j)
			}
		}
	}
	vis := make([]bool, n+1)

	var dfs func(i int)
	dfs = func(i int) {
		if i == n+1 {
			ans++
			return
		}
		for _, j := range match[i] {
			if !vis[j] {
				vis[j] = true
				dfs(i + 1)
				vis[j] = false
			}
		}
	}

	dfs(1)
	return ans
}
```

### Rust

> 源码：[526 Beautiful Arrangement.rs](./526%20Beautiful%20Arrangement.rs)

```rust
// @desc see:https://leetcode.com/problems/beautiful-arrangement/description/

impl Solution {
    fn dfs(i: usize, n: usize, mat: &Vec<Vec<usize>>, vis: &mut Vec<bool>, res: &mut i32) {
        if i == n + 1 {
            *res += 1;
            return;
        }
        for &j in mat[i].iter() {
            if !vis[j] {
                vis[j] = true;
                Self::dfs(i + 1, n, mat, vis, res);
                vis[j] = false;
            }
        }
    }

    pub fn count_arrangement(n: i32) -> i32 {
        let n = n as usize;
        let mut vis = vec![false; n + 1];
        let mut mat = vec![Vec::new(); n + 1];
        for i in 1..=n {
            for j in 1..=n {
                if i % j == 0 || j % i == 0 {
                    mat[i].push(j);
                }
            }
        }

        let mut res = 0;
        Self::dfs(1, n, &mat, &mut vis, &mut res);
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #526](https://leetcode.cn/problems/beautiful-arrangement/description/) · [LeetCode #526](https://leetcode.com/problems/beautiful-arrangement/description/)。
