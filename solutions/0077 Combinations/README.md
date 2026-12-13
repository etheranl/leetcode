# [77. 组合 (Combinations)](https://leetcode.cn/problems/combinations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/combinations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/combinations/description/) | 源码：[JavaScript](./77%20Combinations.js) · [Go](./77%20Combinations.go) · [Rust](./77%20Combinations.rs)

## 题目描述

<p>给定两个整数 <code>n</code> 和 <code>k</code>，返回范围 <code>[1, n]</code> 中所有可能的 <code>k</code> 个数的组合。</p>

<p>你可以按 <strong>任何顺序</strong> 返回答案。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 4, k = 2
<strong>输出：</strong>
[
  [2,4],
  [3,4],
  [2,3],
  [1,2],
  [1,3],
  [1,4],
]</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1, k = 1
<strong>输出：</strong>[[1]]</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 20</code></li>
	<li><code>1 <= k <= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：回溯（两种方式）

> **思考**
>
> 若先枚举 $\{1,\ldots,n\}$ 的全部 $2^n$ 个子集，再留下长度为 $k$ 的，则大量长度不符的子集被白白生成。 $n \le 20$，时间上可以接受，但搜索可以更早剪枝。
>
> 组合与顺序无关，每个数字只决定选或不选，路径长度达到 $k$ 即可停止。因此设计 $\textit{dfs}(i)$ 处理数字 $i$：先将其放入路径再递归 $i+1$，回溯后走「不选」分支。另一种写法是在剩余数字中枚举下一个 $j$，两种搜索树形状不同，答案相同；下面代码采用前一种。

我们设计一个函数 $\textit{dfs}(i)$，表示从数字 $i$ 开始搜索，当前搜索路径为 $t$，答案为 $\textit{ans}$。

函数 $\textit{dfs}(i)$ 的执行逻辑如下：

- 如果当前搜索路径 $t$ 的长度等于 $k$，则将当前搜索路径加入答案，然后返回。
- 如果 $i \gt n$，则说明搜索已经结束，返回。
- 否则，我们可以选择将数字 $i$ 加入搜索路径 $t$，然后继续搜索，即执行 $\textit{dfs}(i + 1)$，然后将数字 $i$ 从搜索路径 $t$ 中移除；或者不将数字 $i$ 加入搜索路径 $t$，直接执行 $\textit{dfs}(i + 1)$。

以上做法实际上是枚举当前数字选或者不选，然后递归地搜索下一个数字。我们也可以枚举下一个要选择的数字 $j$，其中 $i \leq j \leq n$，如果下一个要选择的数字是 $j$，那么我们将数字 $j$ 加入搜索路径 $t$，然后继续搜索，即执行 $\textit{dfs}(j + 1)$，接着将数字 $j$ 从搜索路径 $t$ 中移除。

在主函数中，我们从数字 $1$ 开始搜索，即执行 $\textit{dfs}(1)$。

时间复杂度 $O(k \times C_n^k)$，空间复杂度 $O(k)$。其中 $C_n^k$ 表示组合数。

相似题目：

- [39. 组合总和](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0039.Combination%20Sum/README.md)
- [40. 组合总和 II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0040.Combination%20Sum%20II/README.md)
- [216. 组合总和 III](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0216.Combination%20Sum%20III/README.md)

## Solution Explanation (English)

### Solution 1: Backtracking (Two Ways)

> **Thinking**
>
> The first idea is all $2^n$ subsets of $\{1,\ldots,n\}$, keep those of length $k$. $n \le 20$ might pass, but most subsets have the wrong size.
>
> Order does not matter; each number is in or out, and we can stop a path once its length is $k$. So $\textit{dfs}(i)$ handles $i$: push, recurse $i+1$, pop, then skip. Enumerating the next $j$ among leftovers is the other tree; both yield the same combinations. The code below is the first form.

We design a function $\textit{dfs}(i)$, which represents starting the search from number $i$, with the current search path as $t$, and the answer as $\textit{ans}$.

The execution logic of the function $\textit{dfs}(i)$ is as follows:

- If the length of the current search path $t$ equals $k$, then add the current search path to the answer and return.
- If $i \gt n$, it means the search has ended, return.
- Otherwise, we can choose to add the number $i$ to the search path $t$, and then continue the search, i.e., execute $\textit{dfs}(i + 1)$, and then remove the number $i$ from the search path $t$; or we do not add the number $i$ to the search path $t$, and directly execute $\textit{dfs}(i + 1)$.

The above method is actually enumerating whether to select the current number or not, and then recursively searching the next number. We can also enumerate the next number $j$ to be selected, where $i \leq j \leq n$. If the next number to be selected is $j$, then we add the number $j$ to the search path $t$, and then continue the search, i.e., execute $\textit{dfs}(j + 1)$, and then remove the number $j$ from the search path $t$.

In the main function, we start the search from number $1$, i.e., execute $\textit{dfs}(1)$.

The time complexity is $O(k \times C_n^k)$, and the space complexity is $O(k)$, where $C_n^k$ represents the combination number.

Similar problems:

- [39. Combination Sum](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0039.Combination%20Sum/README_EN.md)
- [40. Combination Sum II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0040.Combination%20Sum%20II/README_EN.md)
- [216. Combination Sum III](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0216.Combination%20Sum%20III/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 k"]) --> A["调用回溯 dfs(start=1, path)"]
    A --> B{"path 长度等于 k?"}
    B -->|"是"| C["拷贝当前 path 存入结果并返回"]
    B -->|"否"| D["枚举 i 从 start 至剪枝上界"]
    D --> E["选中 i 入栈并递归 dfs(i+1)"]
    E --> F["回溯弹出 i 并尝试下一分支"]
    F --> D
    C --> Z(["返回全部组合结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[77 Combinations.js](./77%20Combinations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/combinations/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number[][]}
 */
var combine = function (n, k) {
  const result = [], path = [];
  const dfs = (start) => {
    if (path.length === k) {
      result.push(path.slice());
      return;
    }
    for (let i = start; i <= n - (k - path.length) + 1; i++) {
      path.push(i);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(1);
  return result;
};
```

### Go

> 源码：[77 Combinations.go](./77%20Combinations.go)

```go
// @desc see:https://leetcode.com/problems/combinations/description/

func combine(n int, k int) (ans [][]int) {
	t := []int{}
	var dfs func(int)
	dfs = func(i int) {
		if len(t) == k {
			ans = append(ans, slices.Clone(t))
			return
		}
		if i > n {
			return
		}
		t = append(t, i)
		dfs(i + 1)
		t = t[:len(t)-1]
		dfs(i + 1)
	}
	dfs(1)
	return
}
```

### Rust

> 源码：[77 Combinations.rs](./77%20Combinations.rs)

```rust
// @desc see:https://leetcode.com/problems/combinations/description/

impl Solution {
    fn dfs(i: i32, n: i32, k: i32, t: &mut Vec<i32>, ans: &mut Vec<Vec<i32>>) {
        if t.len() == (k as usize) {
            ans.push(t.clone());
            return;
        }
        if i > n {
            return;
        }
        t.push(i);
        Self::dfs(i + 1, n, k, t, ans);
        t.pop();
        Self::dfs(i + 1, n, k, t, ans);
    }

    pub fn combine(n: i32, k: i32) -> Vec<Vec<i32>> {
        let mut ans = vec![];
        Self::dfs(1, n, k, &mut vec![], &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #77](https://leetcode.cn/problems/combinations/description/) · [LeetCode #77](https://leetcode.com/problems/combinations/description/)。
