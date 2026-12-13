# [216. 组合总和 III (Combination Sum III)](https://leetcode.cn/problems/combination-sum-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/combination-sum-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/combination-sum-iii/description/) | 源码：[JavaScript](./216%20Combination%20Sum%20III.js) · [Go](./216%20Combination%20Sum%20III.go) · [Rust](./216%20Combination%20Sum%20III.rs)

## 题目描述

<p>找出所有相加之和为&nbsp;<code>n</code><em> </em>的&nbsp;<code>k</code><strong>&nbsp;</strong>个数的组合，且满足下列条件：</p>

<ul>
	<li>只使用数字1到9</li>
	<li>每个数字&nbsp;<strong>最多使用一次</strong>&nbsp;</li>
</ul>

<p>返回 <em>所有可能的有效组合的列表</em> 。该列表不能包含相同的组合两次，组合可以以任何顺序返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> <em><strong>k</strong></em> = 3, <em><strong>n</strong></em> = 7
<strong>输出:</strong> [[1,2,4]]
<strong>解释:</strong>
1 + 2 + 4 = 7
没有其他符合的组合了。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> <em><strong>k</strong></em> = 3, <em><strong>n</strong></em> = 9
<strong>输出:</strong> [[1,2,6], [1,3,5], [2,3,4]]
<strong>解释:
</strong>1 + 2 + 6 = 9
1 + 3 + 5 = 9
2 + 3 + 4 = 9
没有其他符合的组合了。</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> k = 4, n = 1
<strong>输出:</strong> []
<strong>解释:</strong> 不存在有效的组合。
在[1,9]范围内使用4个不同的数字，我们可以得到的最小和是1+2+3+4 = 10，因为10 &gt; 1，没有有效的组合。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= k &lt;= 9</code></li>
	<li><code>1 &lt;= n &lt;= 60</code></li>
</ul>

## 解题思路（中文）

### 方法一：剪枝 + 回溯（两种方式）

> **思考**
>
> 从 $1$ 到 $9$ 中选 $k$ 个数使其和为 $n$，全集很小，可以全部枚举。按数字递增决策“选或不选”，并在剩余和、已选个数或数字越界时剪枝。
>
> 函数 $\textit{dfs}(i,s)$ 表示当前考虑到 $i$、剩余和为 $s$，选 $i$ 则递归 $\textit{dfs}(i+1,s-i)$，否则 $\textit{dfs}(i+1,s)$。

我们设计一个函数 $\textit{dfs}(i, s)$，表示当前枚举到数字 $i$，还剩下和为 $s$ 的数字需要枚举，当前搜索路径为 $t$，答案为 $\textit{ans}$。

函数 $\textit{dfs}(i, s)$ 的执行逻辑如下：

方式一：

- 如果 $s = 0$，且当前搜索路径 $t$ 的长度为 $k$，说明找到了一组答案，将 $t$ 加入 $\textit{ans}$ 中，然后返回。
- 如果 $i \gt 9$ 或者 $i \gt s$ 或者当前搜索路径 $t$ 的长度大于 $k$，说明当前搜索路径不可能是答案，直接返回。
- 否则，我们可以选择将数字 $i$ 加入搜索路径 $t$ 中，然后继续搜索，即执行 $\textit{dfs}(i + 1, s - i)$，搜索完成后，将 $i$ 从搜索路径 $t$ 中移除；我们也可以选择不将数字 $i$ 加入搜索路径 $t$ 中，直接执行 $\textit{dfs}(i + 1, s)$。

方式二：

- 如果 $s = 0$，且当前搜索路径 $t$ 的长度为 $k$，说明找到了一组答案，将 $t$ 加入 $\textit{ans}$ 中，然后返回。
- 如果 $i \gt 9$ 或者 $i \gt s$ 或者当前搜索路径 $t$ 的长度大于 $k$，说明当前搜索路径不可能是答案，直接返回。
- 否则，我们枚举下一个数字 $j$，即 $j \in [i, 9]$，将数字 $j$ 加入搜索路径 $t$ 中，然后继续搜索，即执行 $\textit{dfs}(j + 1, s - j)$，搜索完成后，将 $j$ 从搜索路径 $t$ 中移除。

在主函数中，我们调用 $\textit{dfs}(1, n)$，即从数字 $1$ 开始枚举，剩下和为 $n$ 的数字需要枚举。搜索完成后，即可得到所有的答案。

时间复杂度 $O(k \times C_9^k)$，空间复杂度 $O(k)$。

## Solution Explanation (English)

### Solution 1: Pruning + Backtracking (Two Approaches)

> **Thinking**
>
> We choose $k$ numbers from $1$ through $9$ that sum to $n$. The universe is tiny, so we can enumerate. Decide include-or-skip in increasing order, and prune when the remaining sum, the count, or the next integer is invalid.
>
> $\textit{dfs}(i,s)$ considers integer $i$ with remaining sum $s$: take it via $\textit{dfs}(i+1,s-i)$, or skip via $\textit{dfs}(i+1,s)$.

We design a function $\textit{dfs}(i, s)$, which represents that we are currently enumerating the number $i$, and there are still numbers with a sum of $s$ to be enumerated. The current search path is $t$, and the answer is $\textit{ans}$.

The execution logic of the function $\textit{dfs}(i, s)$ is as follows:

Approach One:

- If $s = 0$ and the length of the current search path $t$ is $k$, it means that a group of answers has been found. Add $t$ to $\textit{ans}$ and then return.
- If $i \gt 9$ or $i \gt s$ or the length of the current search path $t$ is greater than $k$, it means that the current search path cannot be the answer, so return directly.
- Otherwise, we can choose to add the number $i$ to the search path $t$, and then continue to search, i.e., execute $\textit{dfs}(i + 1, s - i)$. After the search is completed, remove $i$ from the search path $t$; we can also choose not to add the number $i$ to the search path $t$, and directly execute $\textit{dfs}(i + 1, s)$.

Another approach:

- If $s = 0$ and the length of the current search path $t$ is $k$, it means that a group of answers has been found. Add $t$ to $\textit{ans}$ and then return.
- If $i \gt 9$ or $i \gt s$ or the length of the current search path $t$ is greater than $k$, it means that the current search path cannot be the answer, so return directly.
- Otherwise, we enumerate the next number $j$, i.e., $j \in [i, 9]$, add the number $j$ to the search path $t$, and then continue to search, i.e., execute $\textit{dfs}(j + 1, s - j)$. After the search is completed, remove $j$ from the search path $t$.

In the main function, we call $\textit{dfs}(1, n)$, i.e., start enumerating from the number $1$, and the remaining numbers with a sum of $n$ need to be enumerated. After the search is completed, we can get all the answers.

The time complexity is $O(k \times C_9^k)$, and the space complexity is $O(k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标个数 k 与和 n"]) --> A["启动回溯 dfs(start=1, remain=n)"]
    A --> B{"已选满 k 个数字?"}
    B -->|"是"| C{"remain 等于 0 ?"}
    C -->|"是"| D["将当前路径复制存入答案"]
    C -->|"否"| E["直接返回剪枝"]
    B -->|"否"| F["从 start 到 9 枚举 i (i ≤ remain) 选入并递归"]
    F --> G["弹出 i 回溯下一数字"]
    G --> Z(["返回所有组合"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[216 Combination Sum III.js](./216%20Combination%20Sum%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/combination-sum-iii/description/
 */

/**
 * @param {number} k
 * @param {number} n
 * @return {number[][]}
 */
var combinationSum3 = function (k, n) {
  const result = [], path = [];
  const dfs = (start, remain) => {
    if (path.length === k) {
      if (remain === 0) result.push(path.slice());
      return;
    }
    for (let i = start; i <= 9 && i <= remain; i++) {
      path.push(i);
      dfs(i + 1, remain - i);
      path.pop();
    }
  };
  dfs(1, n);
  return result;
};
```

### Go

> 源码：[216 Combination Sum III.go](./216%20Combination%20Sum%20III.go)

```go
// @desc see:https://leetcode.com/problems/combination-sum-iii/description/

func combinationSum3(k int, n int) (ans [][]int) {
	t := []int{}
	var dfs func(i, s int)
	dfs = func(i, s int) {
		if s == 0 {
			if len(t) == k {
				ans = append(ans, slices.Clone(t))
			}
			return
		}
		if i > 9 || i > s || len(t) >= k {
			return
		}
		t = append(t, i)
		dfs(i+1, s-i)
		t = t[:len(t)-1]
		dfs(i+1, s)
	}
	dfs(1, n)
	return
}
```

### Rust

> 源码：[216 Combination Sum III.rs](./216%20Combination%20Sum%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/combination-sum-iii/description/

impl Solution {
    #[allow(dead_code)]
    pub fn combination_sum3(k: i32, n: i32) -> Vec<Vec<i32>> {
        let mut ret = Vec::new();
        let mut candidates = (1..=9).collect();
        let mut cur_vec = Vec::new();
        Self::dfs(n, k, 0, 0, &mut cur_vec, &mut candidates, &mut ret);
        ret
    }

    #[allow(dead_code)]
    fn dfs(
        target: i32,
        length: i32,
        cur_index: usize,
        cur_sum: i32,
        cur_vec: &mut Vec<i32>,
        candidates: &Vec<i32>,
        ans: &mut Vec<Vec<i32>>,
    ) {
        if cur_sum > target || cur_vec.len() > (length as usize) {
            // No answer for this
            return;
        }
        if cur_sum == target && cur_vec.len() == (length as usize) {
            // We get an answer
            ans.push(cur_vec.clone());
            return;
        }
        for i in cur_index..candidates.len() {
            cur_vec.push(candidates[i]);
            Self::dfs(
                target,
                length,
                i + 1,
                cur_sum + candidates[i],
                cur_vec,
                candidates,
                ans,
            );
            cur_vec.pop().unwrap();
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #216](https://leetcode.cn/problems/combination-sum-iii/description/) · [LeetCode #216](https://leetcode.com/problems/combination-sum-iii/description/)。
