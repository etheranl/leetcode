# [339. 嵌套列表加权和 (Nested List Weight Sum) 🔒](https://leetcode.cn/problems/nested-list-weight-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/nested-list-weight-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/nested-list-weight-sum/description/) | 源码：[JavaScript](./339%20Nested%20List%20Weight%20Sum.js) · [Go](./339%20Nested%20List%20Weight%20Sum.go) · [Rust](./339%20Nested%20List%20Weight%20Sum.rs)

## 题目描述

<p>给定一个嵌套的整数列表 <code>nestedList</code> ，每个元素要么是整数，要么是列表。同时，列表中元素同样也可以是整数或者是另一个列表。</p>

<p>整数的 <strong>深度</strong> 是其在列表内部的嵌套层数。例如，嵌套列表 <code>[1,[2,2],[[3],2],1]</code> 中每个整数的值就是其深度。</p>

<p>请返回该列表按深度加权后所有整数的总和。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/nestedlistweightsumex1.png" style="width: 405px; height: 99px;" /></p>

<pre>
<strong>输入：</strong>nestedList = [[1,1],2,[1,1]]
<strong>输出：</strong>10 
<strong>解释：</strong>因为列表中有四个深度为 2 的 1 ，和一个深度为 1 的 2。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/nestedlistweightsumex2.png" style="width: 315px; height: 106px;" />
<pre>
<strong>输入：</strong>nestedList = [1,[4,[6]]]
<strong>输出：</strong>27 
<strong>解释：</strong>一个深度为 1 的 1，一个深度为 2 的 4，一个深度为 3 的 6。所以，1 + 4*2 + 6*3 = 27。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nestedList = [0]
<strong>输出：</strong>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nestedList.length <= 50</code></li>
	<li>嵌套列表中整数的值在范围 <code>[-100, 100]</code> 内</li>
	<li>任何整数的最大 <strong>深度</strong> 都小于或等于 <code>50</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 嵌套列表中整数乘以其深度再求和。结构是一棵 $N$ 叉树，深度从 $1$ 计。一次遍历即可。
>
> DFS：遇整数则累加 $\text{值}\times \textit{depth}$，遇列表则对子元素以 $\textit{depth}+1$ 继续。顶层从深度 $1$ 开始。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each integer is multiplied by its depth and summed. The nesting is an $N$-ary tree with depth starting at $1$. One walk suffices.
>
> DFS: an integer adds $\textit{value}\times \textit{depth}$; a list recurses on children at $\textit{depth}+1$. The top level starts at depth $1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入嵌套列表 nestedList"]) --> A["调用 dfs(list, depth = 1)"]
    A --> B["遍历当前层每个元素 item"]
    B --> C{"item 为单个整数?"}
    C -->|"是"| D["累加 item.getInteger() × depth"]
    C -->|"否"| E["以 depth + 1 递归展开子列表并累加结果"]
    D --> B
    E --> B
    B -->|"结束"| Z(["返回加权总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[339 Nested List Weight Sum.js](./339%20Nested%20List%20Weight%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/nested-list-weight-sum/description/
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
var depthSum = function (nestedList) {
    const dfs = (nestedList, depth) => {
        let depthSum = 0;
        for (const item of nestedList) {
            if (item.isInteger()) {
                depthSum += item.getInteger() * depth;
            } else {
                depthSum += dfs(item.getList(), depth + 1);
            }
        }
        return depthSum;
    };
    return dfs(nestedList, 1);
};
```

### Go

> 源码：[339 Nested List Weight Sum.go](./339%20Nested%20List%20Weight%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/nested-list-weight-sum/description/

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
 * // You can access NestedInteger's List elements directly if you want to modify them
 * func (n NestedInteger) GetList() []*NestedInteger {}
 */
func depthSum(nestedList []*NestedInteger) int {
	var dfs func(list []*NestedInteger, depth int) int
	dfs = func(list []*NestedInteger, depth int) int {
		sum := 0
		for _, item := range list {
			if item.IsInteger() {
				sum += item.GetInteger() * depth
			} else {
				sum += dfs(item.GetList(), depth+1)
			}
		}
		return sum
	}
	return dfs(nestedList, 1)
}
```

### Rust

> 源码：[339 Nested List Weight Sum.rs](./339%20Nested%20List%20Weight%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/nested-list-weight-sum/description/

impl Solution {
    pub fn depth_sum_r(nested_list: &NestedInteger, level: i32) -> i32 {
        match nested_list {
            NestedInteger::Int(x) => level * x,
            NestedInteger::List(v) => v
                .iter()
                .fold(0, |acc, x| acc + Self::depth_sum_r(x, level + 1)),
        }
    }
    fn depth_sum(nested_list: Vec<NestedInteger>) -> i32 {
        nested_list
            .iter()
            .fold(0, |acc, x| acc + Self::depth_sum_r(x, 1))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #339](https://leetcode.cn/problems/nested-list-weight-sum/description/) · [LeetCode #339](https://leetcode.com/problems/nested-list-weight-sum/description/)。
