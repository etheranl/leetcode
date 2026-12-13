# [40. 组合总和 II (Combination Sum II)](https://leetcode.cn/problems/combination-sum-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/combination-sum-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/combination-sum-ii/description/) | 源码：[JavaScript](./40%20Combination%20Sum%20II.js) · [Go](./40%20Combination%20Sum%20II.go) · [Rust](./40%20Combination%20Sum%20II.rs)

## 题目描述

<p>给定一个候选人编号的集合&nbsp;<code>candidates</code>&nbsp;和一个目标数&nbsp;<code>target</code>&nbsp;，找出&nbsp;<code>candidates</code>&nbsp;中所有可以使数字和为&nbsp;<code>target</code>&nbsp;的组合。</p>

<p><code>candidates</code>&nbsp;中的每个数字在每个组合中只能使用&nbsp;<strong>一次</strong>&nbsp;。</p>

<p><strong>注意：</strong>解集不能包含重复的组合。&nbsp;</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<pre>
<strong>输入:</strong> candidates =&nbsp;<code>[10,1,2,7,6,1,5]</code>, target =&nbsp;<code>8</code>,
<strong>输出:</strong>
[
[1,1,6],
[1,2,5],
[1,7],
[2,6]
]</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> candidates =&nbsp;[2,5,2,1,2], target =&nbsp;5,
<strong>输出:</strong>
[
[1,2,2],
[5]
]</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;candidates.length &lt;= 100</code></li>
	<li><code>1 &lt;=&nbsp;candidates[i] &lt;= 50</code></li>
	<li><code>1 &lt;= target &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 剪枝 + 回溯

> **思考**
>
> 与上一题不同，每个数只能使用一次，且 $\textit{candidates}$ 中含有重复值。若不处理重复，同一组数会按不同下标组合被搜索多次。 $n \le 100$、 $\textit{target} \le 30$，更需要剪枝。
>
> 因此先排序，使相同数字相邻。同一层中若 $j \gt i$ 且值与前一个相同，说明该值已经作为本层选择搜索过，可以直接跳过。递归改为 $\textit{dfs}(j+1, \ldots)$，表示该下标用过就不能再用；若剩余 $s$ 小于当前值，则整支停止。

我们可以先对数组进行排序，方便剪枝以及跳过重复的数字。

接下来，我们设计一个函数 $\textit{dfs}(i, s)$，表示从下标 $i$ 开始搜索，且剩余目标值为 $s$，其中 $i$ 和 $s$ 都是非负整数，当前搜索路径为 $t$，答案为 $\textit{ans}$。

在函数 $\textit{dfs}(i, s)$ 中，我们先判断 $s$ 是否为 $0$，如果是，则将当前搜索路径 $t$ 加入答案 $\textit{ans}$ 中，然后返回。如果 $i \geq n$，或者 $s \lt \textit{candidates}[i]$，说明当前路径不合法，直接返回。否则，我们从下标 $i$ 开始搜索，搜索的下标范围是 $j \in [i, n)$，其中 $n$ 为数组 $\textit{candidates}$ 的长度。在搜索的过程中，如果 $j \gt i$ 并且 $\textit{candidates}[j] = \textit{candidates}[j - 1]$，说明当前数字与上一个数字相同，我们可以跳过当前数字，因为上一个数字已经搜索过了。否则，我们将当前数字加入搜索路径 $t$ 中，然后递归调用函数 $\textit{dfs}(j + 1, s - \textit{candidates}[j])$，然后将当前数字从搜索路径 $t$ 中移除。

在主函数中，我们只要调用函数 $\textit{dfs}(0, \textit{target})$，即可得到答案。

时间复杂度 $O(2^n n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{candidates}$ 的长度。由于剪枝，实际的时间复杂度要远小于 $O(2^n n)$。

相似题目：

- [39. 组合总和](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0039.Combination%20Sum/README.md)
- [77. 组合](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0077.Combinations/README.md)
- [216. 组合总和 III](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0216.Combination%20Sum%20III/README.md)

## Solution Explanation (English)

### Solution 1: Sorting + Pruning + Backtracking

> **Thinking**
>
> Unlike the previous problem, each number may be used only once, and $\textit{candidates}$ may contain duplicates. Without deduping, the same multiset is found via different index combinations. $n \le 100$ and $\textit{target} \le 30$ make pruning even more important.
>
> Sort so equal values sit together. At the same depth, if $j \gt i$ and $\textit{candidates}[j]$ equals the previous value, that value has already been tried as “this level’s choice” and we skip it.
>
> The recursive call is $\textit{dfs}(j+1,\ldots)$: this index cannot be reused. If the remainder $s$ is already smaller than the current value, the whole branch stops.

We can first sort the array to facilitate pruning and skipping duplicate numbers.

Next, we design a function $\textit{dfs}(i, s)$, which means starting the search from index $i$ with a remaining target value of $s$. Here, $i$ and $s$ are both non-negative integers, the current search path is $t$, and the answer is $\textit{ans}$.

In the function $\textit{dfs}(i, s)$, we first check whether $s$ is $0$. If it is, we add the current search path $t$ to the answer $\textit{ans}$, and then return. If $i \geq n$ or $s \lt \textit{candidates}[i]$, the path is invalid, so we return directly. Otherwise, we start the search from index $i$, and the search index range is $j \in [i, n)$, where $n$ is the length of the array $\textit{candidates}$. During the search, if $j \gt i$ and $\textit{candidates}[j] = \textit{candidates}[j - 1]$, it means that the current number is the same as the previous number, we can skip the current number because the previous number has been searched. Otherwise, we add the current number to the search path $t$, recursively call the function $\textit{dfs}(j + 1, s - \textit{candidates}[j])$, and after the recursion ends, we remove the current number from the search path $t$.

We can also change the implementation logic of the function $\textit{dfs}(i, s)$ to another form. If we choose the current number, we add the current number to the search path $t$, then recursively call the function $\textit{dfs}(i + 1, s - \textit{candidates}[i])$, and after the recursion ends, we remove the current number from the search path $t$. If we do not choose the current number, we can skip all numbers that are the same as the current number, then recursively call the function $\textit{dfs}(j, s)$, where $j$ is the index of the first number that is different from the current number.

In the main function, we just need to call the function $\textit{dfs}(0, \textit{target})$ to get the answer.

The time complexity is $O(2^n n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{candidates}$. Due to pruning, the actual time complexity is much less than $O(2^n n)$.

Similar problems:

- [39. Combination Sum](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0039.Combination%20Sum/README_EN.md)
- [77. Combinations](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0077.Combinations/README_EN.md)
- [216. Combination Sum III](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0216.Combination%20Sum%20III/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含重复数组与 target"]) --> A["升序排序数组, path = []"]
    A --> B{"剩余和 remain = 0?"}
    B -->|"是"| C["存入 path 副本并返回"]
    B -->|"否"| D["从 start 枚举 i 并跳过同层重复值"]
    D --> E{"candidates[i] 大于 remain?"}
    E -->|"是"| Z(["剪枝结束本层并汇总结果"])
    E -->|"否"| F["选入并递归 (i+1, remain-x) 后回溯"]
    F --> D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[40 Combination Sum II.js](./40%20Combination%20Sum%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/combination-sum-ii/description/
 */

/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum2 = function (candidates, target) {
  const result = [], path = [];
  candidates.sort((a, b) => a - b);
  const dfs = (start, remain) => {
    if (remain === 0) {
      result.push(path.slice());
      return;
    }
    for (let i = start; i < candidates.length && candidates[i] <= remain; i++) {
      if (i > start && candidates[i] === candidates[i - 1]) continue;
      path.push(candidates[i]);
      dfs(i + 1, remain - candidates[i]);
      path.pop();
    }
  };
  dfs(0, target);
  return result;
};
```

### Go

> 源码：[40 Combination Sum II.go](./40%20Combination%20Sum%20II.go)

```go
// @desc see:https://leetcode.com/problems/combination-sum-ii/description/

func combinationSum2(candidates []int, target int) (ans [][]int) {
	sort.Ints(candidates)
	t := []int{}
	var dfs func(i, s int)
	dfs = func(i, s int) {
		if s == 0 {
			ans = append(ans, slices.Clone(t))
			return
		}
		if i >= len(candidates) || s < candidates[i] {
			return
		}
		for j := i; j < len(candidates); j++ {
			if j > i && candidates[j] == candidates[j-1] {
				continue
			}
			t = append(t, candidates[j])
			dfs(j+1, s-candidates[j])
			t = t[:len(t)-1]
		}
	}
	dfs(0, target)
	return
}
```

### Rust

> 源码：[40 Combination Sum II.rs](./40%20Combination%20Sum%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/combination-sum-ii/description/

impl Solution {
    fn dfs(i: usize, s: i32, candidates: &Vec<i32>, t: &mut Vec<i32>, ans: &mut Vec<Vec<i32>>) {
        if s == 0 {
            ans.push(t.clone());
            return;
        }
        if i >= candidates.len() || s < candidates[i] {
            return;
        }
        for j in i..candidates.len() {
            if j > i && candidates[j] == candidates[j - 1] {
                continue;
            }
            t.push(candidates[j]);
            Self::dfs(j + 1, s - candidates[j], candidates, t, ans);
            t.pop();
        }
    }

    pub fn combination_sum2(mut candidates: Vec<i32>, target: i32) -> Vec<Vec<i32>> {
        candidates.sort();
        let mut ans = Vec::new();
        Self::dfs(0, target, &candidates, &mut vec![], &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #40](https://leetcode.cn/problems/combination-sum-ii/description/) · [LeetCode #40](https://leetcode.com/problems/combination-sum-ii/description/)。
