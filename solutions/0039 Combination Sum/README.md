# [39. 组合总和 (Combination Sum)](https://leetcode.cn/problems/combination-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/combination-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/combination-sum/description/) | 源码：[JavaScript](./39%20Combination%20Sum.js) · [Go](./39%20Combination%20Sum.go) · [Rust](./39%20Combination%20Sum.rs)

## 题目描述

<p>给你一个 <strong>无重复元素</strong> 的整数数组&nbsp;<code>candidates</code> 和一个目标整数&nbsp;<code>target</code>&nbsp;，找出&nbsp;<code>candidates</code>&nbsp;中可以使数字和为目标数&nbsp;<code>target</code> 的 所有<em>&nbsp;</em><strong>不同组合</strong> ，并以列表形式返回。你可以按 <strong>任意顺序</strong> 返回这些组合。</p>

<p><code>candidates</code> 中的 <strong>同一个</strong> 数字可以 <strong>无限制重复被选取</strong> 。如果至少一个数字的被选数量不同，则两种组合是不同的。&nbsp;</p>

<p>对于给定的输入，保证和为&nbsp;<code>target</code> 的不同组合数少于 <code>150</code> 个。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>candidates = [2,3,6,7], target = 7
<strong>输出：</strong>[[2,2,3],[7]]
<strong>解释：</strong>
2 和 3 可以形成一组候选，2 + 2 + 3 = 7 。注意 2 可以使用多次。
7 也是一个候选， 7 = 7 。
仅有这两种组合。</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入: </strong>candidates = [2,3,5], target = 8
<strong>输出: </strong>[[2,2,2,2],[2,3,3],[3,5]]</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入: </strong>candidates = [2], target = 1
<strong>输出: </strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= candidates.length &lt;= 30</code></li>
	<li><code>2 &lt;= candidates[i] &lt;= 40</code></li>
	<li><code>candidates</code> 的所有元素 <strong>互不相同</strong></li>
	<li><code>1 &lt;= target &lt;= 40</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 剪枝 + 回溯

> **思考**
>
> 对每个数无限次选用或不选，搜完所有和为 $\textit{target}$ 的序列，在 $n \le 30$、 $\textit{target} \le 40$ 时，若不剪枝会搜出大量超过目标和的路径，且不同顺序会被当成不同组合。
>
> 组合与顺序无关，同一组数只应出现一次。因此先排序，搜索时只从当前下标向右选取，避免排列重复。排序后若剩余 $s$ 已小于 $\textit{candidates}[i]$，其后元素更大，整支可以停止。 $\textit{dfs}(i, s)$ 从 $i$ 起枚举 $j$，递归仍从 $j$ 开始，表示该数还能再用。

我们可以先对数组进行排序，方便剪枝。

接下来，我们设计一个函数 $\textit{dfs}(i, s)$，表示从下标 $i$ 开始搜索，且剩余目标值为 $s$，其中 $i$ 和 $s$ 都是非负整数，当前搜索路径为 $t$，答案为 $\textit{ans}$。

在函数 $\textit{dfs}(i, s)$ 中，我们先判断 $s$ 是否为 $0$，如果是，则将当前搜索路径 $t$ 加入答案 $\textit{ans}$ 中，然后返回。如果 $s \lt \textit{candidates}[i]$，说明当前下标及后面的下标的元素都大于剩余目标值 $s$，路径不合法，直接返回。否则，我们从下标 $i$ 开始搜索，搜索的下标范围是 $j \in [i, n)$，其中 $n$ 为数组 $\textit{candidates}$ 的长度。在搜索的过程中，我们将当前下标的元素加入搜索路径 $t$，递归调用函数 $\textit{dfs}(j, s - \textit{candidates}[j])$，递归结束后，将当前下标的元素从搜索路径 $t$ 中移除。

在主函数中，我们只要调用函数 $\textit{dfs}(0, \textit{target})$，即可得到答案。

时间复杂度 $O(2^n n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{candidates}$ 的长度。由于剪枝，实际的时间复杂度要远小于 $O(2^n n)$。

相似题目：

- [40. 组合总和 II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0040.Combination%20Sum%20II/README.md)
- [77. 组合](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0077.Combinations/README.md)
- [216. 组合总和 III](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0216.Combination%20Sum%20III/README.md)

## Solution Explanation (English)

### Solution 1: Sorting + Pruning + Backtracking

> **Thinking**
>
> The first idea is to use each number any number of times and collect every sequence that sums to $\textit{target}$. With $n \le 30$ and $\textit{target} \le 40$, an unpruned search wastes paths that already exceed the target, and different orders of the same multiset would be counted twice.
>
> A combination ignores order, so each multiset should appear once. Sort first, and only take candidates from the current index rightward.
>
> After sorting, if the remainder $s$ is already smaller than $\textit{candidates}[i]$, everything after is larger and the branch dies. $\textit{dfs}(i,s)$ enumerates $j$ from $i$, and the recursive call stays at $j$ so the same value may be reused.

We can first sort the array to facilitate pruning.

Next, we design a function $\textit{dfs}(i, s)$, which means starting the search from index $i$ with a remaining target value of $s$. Here, $i$ and $s$ are both non-negative integers, the current search path is $t$, and the answer is $\textit{ans}$.

In the function $\textit{dfs}(i, s)$, we first check whether $s$ is $0$. If it is, we add the current search path $t$ to the answer $\textit{ans}$, and then return. If $s \lt \textit{candidates}[i]$, it means that the elements of the current index and the following indices are all greater than the remaining target value $s$, and the path is invalid, so we return directly. Otherwise, we start the search from index $i$, and the search index range is $j \in [i, n)$, where $n$ is the length of the array $\textit{candidates}$. During the search, we add the element of the current index to the search path $t$, recursively call the function $\textit{dfs}(j, s - \textit{candidates}[j])$, and after the recursion ends, we remove the element of the current index from the search path $t$.

In the main function, we just need to call the function $\textit{dfs}(0, \textit{target})$ to get the answer.

The time complexity is $O(2^n n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{candidates}$. Due to pruning, the actual time complexity is much less than $O(2^n n)$.

Similar problems:

- [40. Combination Sum II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0040.Combination%20Sum%20II/README_EN.md)
- [77. Combinations](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0077.Combinations/README_EN.md)
- [216. Combination Sum III](https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0216.Combination%20Sum%20III/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 candidates 与 target"]) --> A["升序排序数组, path = []"]
    A --> B{"剩余和 remain = 0?"}
    B -->|"是"| C["存入 path 副本并返回"]
    B -->|"否"| D["从 start 枚举元素 x = candidates[i]"]
    D --> E{"x 大于 remain?"}
    E -->|"是"| Z(["剪枝结束本层并汇总结果"])
    E -->|"否"| F["选入 x 递归 (i, remain-x) 并回溯"]
    F --> D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[39 Combination Sum.js](./39%20Combination%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/combination-sum/description/
 */

/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function (candidates, target) {
  const result = [], path = [];
  candidates.sort((a, b) => a - b);
  const dfs = (start, remain) => {
    if (remain === 0) {
      result.push(path.slice());
      return;
    }
    for (let i = start; i < candidates.length && candidates[i] <= remain; i++) {
      path.push(candidates[i]);
      dfs(i, remain - candidates[i]);
      path.pop();
    }
  };
  dfs(0, target);
  return result;
};
```

### Go

> 源码：[39 Combination Sum.go](./39%20Combination%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/combination-sum/description/

func combinationSum(candidates []int, target int) (ans [][]int) {
	sort.Ints(candidates)
	t := []int{}
	var dfs func(i, s int)
	dfs = func(i, s int) {
		if s == 0 {
			ans = append(ans, slices.Clone(t))
			return
		}
		if s < candidates[i] {
			return
		}
		for j := i; j < len(candidates); j++ {
			t = append(t, candidates[j])
			dfs(j, s-candidates[j])
			t = t[:len(t)-1]
		}
	}
	dfs(0, target)
	return
}
```

### Rust

> 源码：[39 Combination Sum.rs](./39%20Combination%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/combination-sum/description/

impl Solution {
    fn dfs(i: usize, s: i32, candidates: &Vec<i32>, t: &mut Vec<i32>, ans: &mut Vec<Vec<i32>>) {
        if s == 0 {
            ans.push(t.clone());
            return;
        }
        if s < candidates[i] {
            return;
        }
        for j in i..candidates.len() {
            t.push(candidates[j]);
            Self::dfs(j, s - candidates[j], candidates, t, ans);
            t.pop();
        }
    }

    pub fn combination_sum(mut candidates: Vec<i32>, target: i32) -> Vec<Vec<i32>> {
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
- 题目来源：[力扣中文 #39](https://leetcode.cn/problems/combination-sum/description/) · [LeetCode #39](https://leetcode.com/problems/combination-sum/description/)。
