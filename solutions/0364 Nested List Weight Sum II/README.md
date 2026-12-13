# [364. 嵌套列表加权和 II (Nested List Weight Sum II) 🔒](https://leetcode.cn/problems/nested-list-weight-sum-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`深度优先搜索`、`广度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/nested-list-weight-sum-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/nested-list-weight-sum-ii/description/) | 源码：[JavaScript](./364%20Nested%20List%20Weight%20Sum%20II.js) · [Go](./364%20Nested%20List%20Weight%20Sum%20II.go) · [Rust](./364%20Nested%20List%20Weight%20Sum%20II.rs)

## 题目描述

<p>给你一个整数嵌套列表&nbsp;<code>nestedList</code> ，每一个元素要么是一个整数，要么是一个列表（这个列表中的每个元素也同样是整数或列表）。</p>

<p>整数的 <strong>深度</strong> 取决于它位于多少个列表内部。例如，嵌套列表 <code>[1,[2,2],[[3],2],1]</code> 的每个整数的值都等于它的 <strong>深度</strong> 。令 <code>maxDepth</code> 是任意整数的 <strong>最大深度</strong> 。</p>

<p>整数的 <strong>权重</strong> 为 <code>maxDepth - (整数的深度) + 1</code> 。</p>

<p>将 <code>nestedList</code> 列表中每个整数先乘权重再求和，返回该加权和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/nestedlistweightsumiiex1.png" style="width: 426px; height: 181px;" />
<pre>
<strong>输入：</strong>nestedList = [[1,1],2,[1,1]]
<strong>输出：</strong>8
<strong>解释：</strong>4<strong> </strong>个 1 在深度为 1 的位置， 一个 2 在深度为 2 的位置。
1*1 + 1*1 + 2*2 + 1*1 + 1*1 = 8
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/nestedlistweightsumiiex2.png" style="width: 349px; height: 192px;" />
<pre>
<strong>输入：</strong>nestedList = [1,[4,[6]]]
<strong>输出：</strong>17
<strong>解释：</strong>一个 1 在深度为 3 的位置， 一个 4 在深度为 2 的位置，一个 6 在深度为 1 的位置。 
1*3 + 4*2 + 6*1 = 17
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nestedList.length &lt;= 50</code></li>
	<li>嵌套列表中整数的值在范围 <code>[-100, 100]</code></li>
	<li>任意整数的最大 <strong>深度</strong> 小于等于 <code>50</code></li>
	<li>没有空列表</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 与 339 相反，权重为 $\textit{maxDepth}-\textit{depth}+1$。先求最大深度再二次遍历亦可。一次 DFS 同时累加所有整数之和 $s$ 与带深度加权和 $ws$。
>
> 目标为 $\sum a_i(\textit{maxDepth}-d_i+1)=(\textit{maxDepth}+1)s-ws$。DFS 更新 $\textit{maxDepth}$，遇整数则累加 $s$ 与 $ws$。

我们不妨假设整数分别为 $a_1, a_2, \cdots, a_n$，它们的深度分别为 $d_1, d_2, \cdots, d_n$，最大深度为 $\textit{maxDepth}$，那么答案就是：

$$
a_1 \times \textit{maxDepth} - a_1 \times d_1 + a_1 + a_2 \times \textit{maxDepth} - a_2 \times d_2 + a_2 + \cdots + a_n \times \textit{maxDepth} - a_n \times d_n + a_n
$$

即：

$$
(\textit{maxDepth} + 1) \times (a_1 + a_2 + \cdots + a_n) - (a_1 \times d_1 + a_2 \times d_2 + \cdots + a_n \times d_n)
$$

如果我们记所有整数的和为 $s$，所有整数乘以深度的和为 $ws$，那么答案就是：

$$
(\textit{maxDepth} + 1) \times s - ws
$$

因此，我们设计一个函数 $\textit{dfs}(x, d)$，表示从 $x$ 开始，深度为 $d$ 开始搜索，函数 $\textit{dfs}(x, d)$ 的执行过程如下：

- 我们先更新 $\textit{maxDepth} = \max(\textit{maxDepth}, d)$；
- 如果 $x$ 是一个整数，那么我们更新 $s = s + x$, $ws = ws + x \times d$；
- 否则，我们递归地遍历 $x$ 的每一个元素 $y$，调用 $\textit{dfs}(y, d + 1)$。

我们遍历整个列表，对于每一个元素 $x$，我们调用 $\textit{dfs}(x, 1)$，最终返回 $(\textit{maxDepth} + 1) \times s - ws$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为整数的个数。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Unlike 339, the weight is $\textit{maxDepth}-\textit{depth}+1$. Two passes (find depth, then sum) work. One DFS can accumulate the plain sum $s$ and the depth-weighted sum $ws$.
>
> The target is $\sum a_i(\textit{maxDepth}-d_i+1)=(\textit{maxDepth}+1)s-ws$. The DFS updates $\textit{maxDepth}$ and, on an integer, adds to both $s$ and $ws$.

Let's assume the integers are $a_1, a_2, \cdots, a_n$, their depths are $d_1, d_2, \cdots, d_n$, the maximum depth is $\textit{maxDepth}$, then the answer is:

$$
a_1 \times \textit{maxDepth} - a_1 \times d_1 + a_1 + a_2 \times \textit{maxDepth} - a_2 \times d_2 + a_2 + \cdots + a_n \times \textit{maxDepth} - a_n \times d_n + a_n
$$

which is:

$$
(\textit{maxDepth} + 1) \times (a_1 + a_2 + \cdots + a_n) - (a_1 \times d_1 + a_2 \times d_2 + \cdots + a_n \times d_n)
$$

If we denote the sum of all integers as $s$, and the sum of each integer multiplied by its depth as $ws$, then the answer is:

$$
(\textit{maxDepth} + 1) \times s - ws
$$

Therefore, we design a function $\textit{dfs}(x, d)$, which starts searching from $x$ with depth $d$. The execution process of $\textit{dfs}(x, d)$ is as follows:

- We first update $\textit{maxDepth} = \max(\textit{maxDepth}, d)$;
- If $x$ is an integer, then we update $s = s + x$, $ws = ws + x \times d$;
- Otherwise, we recursively traverse each element $y$ of $x$, and call $\textit{dfs}(y, d + 1)$.

We traverse the entire list, for each element $x$, we call $\textit{dfs}(x, 1)$, and finally return $(\textit{maxDepth} + 1) \times s - ws$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of integers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入嵌套列表 nestedList"]) --> A["初始化全局总和 sum、加权和 wsum 与 maxDepth"]
    A --> B["DFS 遍历每个元素并传递当前深度 depth"]
    B --> C["用 depth 更新最大深度 maxDepth"]
    C --> D{"当前元素是单个整数?"}
    D -->|"是"| E["累加 sum += val 与 wsum += val * depth"]
    D -->|"否"| F["以 depth + 1 递归遍历其子列表"]
    E --> Z(["返回 (maxDepth + 1) * sum - wsum"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[364 Nested List Weight Sum II.js](./364%20Nested%20List%20Weight%20Sum%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/nested-list-weight-sum-ii/description/
 */

/**
 * // This is the interface that allows for creating nested lists.
 * // You should not implement it, or speculate about its implementation
 * function NestedInteger() {
 *
 *     Return true if this NestedInteger holds a single integer, rather than a nested list.
 *     @return {boolean}
 *     this.isInteger = function() {
 *         ...
 *     };
 *
 *     Return the single integer that this NestedInteger holds, if it holds a single integer
 *     Return null if this NestedInteger holds a nested list
 *     @return {integer}
 *     this.getInteger = function() {
 *         ...
 *     };
 *
 *     Set this NestedInteger to hold a single integer equal to value.
 *     @return {void}
 *     this.setInteger = function(value) {
 *         ...
 *     };
 *
 *     Set this NestedInteger to hold a nested list and adds a nested integer elem to it.
 *     @return {void}
 *     this.add = function(elem) {
 *         ...
 *     };
 *
 *     Return the nested list that this NestedInteger holds, if it holds a nested list
 *     Return null if this NestedInteger holds a single integer
 *     @return {NestedInteger[]}
 *     this.getList = function() {
 *         ...
 *     };
 * };
 */
var depthSumInverse = function (nestedList) {
    let [maxDepth, ws, s] = [0, 0, 0];
    const dfs = (x, d) => {
        maxDepth = Math.max(maxDepth, d);
        if (x.isInteger()) {
            ws += x.getInteger() * d;
            s += x.getInteger();
        } else {
            for (const y of x.getList()) {
                dfs(y, d + 1);
            }
        }
    };
    for (const x of nestedList) {
        dfs(x, 1);
    }
    return (maxDepth + 1) * s - ws;
};
```

### Go

> 源码：[364 Nested List Weight Sum II.go](./364%20Nested%20List%20Weight%20Sum%20II.go)

```go
// @desc see:https://leetcode.com/problems/nested-list-weight-sum-ii/description/

/**
 * // This is the interface that allows for creating nested lists.
 * // You should not implement it, or speculate about its implementation
 * type NestedInteger struct {
 * }
 *
 * // Return true if this NestedInteger holds a single integer, rather than a nested list.
 * func (n NestedInteger) IsInteger() bool {}
 *
 * // Return the single integer that this NestedInteger holds, if it holds a single integer
 * // The result is undefined if this NestedInteger holds a nested list
 * // So before calling this method, you should have a check
 * func (n NestedInteger) GetInteger() int {}
 *
 * // Set this NestedInteger to hold a single integer.
 * func (n *NestedInteger) SetInteger(value int) {}
 *
 * // Set this NestedInteger to hold a nested list and adds a nested integer to it.
 * func (n *NestedInteger) Add(elem NestedInteger) {}
 *
 * // Return the nested list that this NestedInteger holds, if it holds a nested list
 * // The list length is zero if this NestedInteger holds a single integer
 * // You can access NestedInteger's List element directly if you want to modify it
 * func (n NestedInteger) GetList() []*NestedInteger {}
 */
func depthSumInverse(nestedList []*NestedInteger) int {
	var maxDepth, ws, s int
	var dfs func(*NestedInteger, int)
	dfs = func(x *NestedInteger, d int) {
		maxDepth = max(maxDepth, d)
		if x.IsInteger() {
			ws += x.GetInteger() * d
			s += x.GetInteger()
		} else {
			for _, y := range x.GetList() {
				dfs(y, d+1)
			}
		}
	}
	for _, x := range nestedList {
		dfs(x, 1)
	}
	return (maxDepth+1)*s - ws
}
```

### Rust

> 源码：[364 Nested List Weight Sum II.rs](./364%20Nested%20List%20Weight%20Sum%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/nested-list-weight-sum-ii/description/

impl Solution {
    pub fn depth_sum_inverse(nested_list: Vec<NestedInteger>) -> i32 {
        use NestedInteger::*;
        let mut weighted = 0;
        let mut unweighted = 0;
        let mut v: Vec<NestedInteger> = nested_list;
        while !v.is_empty() {
            let mut u: Vec<NestedInteger> = vec![];
            for n in v.into_iter() {
                match n {
                    Int(x) => unweighted += x,
                    List(v) => {
                        for x in v.into_iter() {
                            u.push(x);
                        }
                    }
                }
            }
            weighted += unweighted;
            v = u;
        }
        weighted
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #364](https://leetcode.cn/problems/nested-list-weight-sum-ii/description/) · [LeetCode #364](https://leetcode.com/problems/nested-list-weight-sum-ii/description/)。
