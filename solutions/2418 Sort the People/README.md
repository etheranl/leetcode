# [2418. 按身高排序 (Sort the People)](https://leetcode.cn/problems/sort-the-people/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-the-people/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-the-people/description/) | 源码：[JavaScript](./2418%20Sort%20the%20People.js) · [Go](./2418%20Sort%20the%20People.go) · [Rust](./2418%20Sort%20the%20People.rs)

## 题目描述

<p>给你一个字符串数组 <code>names</code> ，和一个由 <strong>互不相同</strong> 的正整数组成的数组 <code>heights</code> 。两个数组的长度均为 <code>n</code> 。</p>

<p>对于每个下标 <code>i</code>，<code>names[i]</code> 和 <code>heights[i]</code> 表示第 <code>i</code> 个人的名字和身高。</p>

<p>请按身高 <strong>降序</strong> 顺序返回对应的名字数组 <code>names</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>names = ["Mary","John","Emma"], heights = [180,165,170]
<strong>输出：</strong>["Mary","Emma","John"]
<strong>解释：</strong>Mary 最高，接着是 Emma 和 John 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>names = ["Alice","Bob","Bob"], heights = [155,185,150]
<strong>输出：</strong>["Bob","Alice","Bob"]
<strong>解释：</strong>第一个 Bob 最高，然后是 Alice 和第二个 Bob 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == names.length == heights.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= names[i].length &lt;= 20</code></li>
	<li><code>1 &lt;= heights[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>names[i]</code> 由大小写英文字母组成</li>
	<li><code>heights</code> 中的所有值互不相同</li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> $n \le 10^3$，按身高降序排列姓名即可。身高互不相同，排序关键字唯一。为保持姓名与身高对应，对下标按 $\textit{heights}$ 降序排序，再按下标取姓名。

根据题目描述，我们可以创建一个长度为 $n$ 的下标数组 $\textit{idx}$，其中 $\textit{idx}[i]=i$。然后我们对 $\textit{idx}$ 中的每个下标按照 $\textit{heights}$ 中对应的身高降序排序，最后遍历排序后的 $\textit{idx}$ 中的每个下标 $i$，将 $\textit{names}[i]$ 加入答案数组即可。

我们也可以创建一个长度为 $n$ 的数组 $\textit{arr}$，数组中每个元素是一个二元组 $(\textit{heights}[i], i)$，然后我们对 $\textit{arr}$ 按照身高降序排序。最后遍历排序后的 $\textit{arr}$ 中的每个元素 $(\textit{heights}[i], i)$，将 $\textit{names}[i]$ 加入答案数组即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{names}$ 和 $\textit{heights}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> With $n\le 10^3$, sort names by descending height. Heights are unique, so the key is total. Sort indices by $\textit{heights}$ descending, then emit $\textit{names}[i]$.

According to the problem description, we can create an index array $\textit{idx}$ of length $n$, where $\textit{idx}[i]=i$. Then we sort each index in $\textit{idx}$ in descending order according to the corresponding height in $\textit{heights}$. Finally, we traverse each index $i$ in the sorted $\textit{idx}$ and add $\textit{names}[i]$ to the answer array.

We can also create an array $\textit{arr}$ of length $n$, where each element is a tuple $(\textit{heights}[i], i)$. Then we sort $\textit{arr}$ in descending order by height. Finally, we traverse each element $(\textit{heights}[i], i)$ in the sorted $\textit{arr}$ and add $\textit{names}[i]$ to the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the arrays $\textit{names}$ and $\textit{heights}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入姓名数组 names 与身高 heights"]) --> A["初始化下标数组 idx = [0, 1, ..., n - 1]"]
    A --> B["依据 heights[j] - heights[i] 对 idx 降序排序"]
    B --> C["按排序后的 idx 顺序依次收集 names[i]"]
    C --> Z(["返回按身高降序排列的姓名数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2418 Sort the People.js](./2418%20Sort%20the%20People.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-the-people/description/
 */

/**
 * @param {string[]} names
 * @param {number[]} heights
 * @return {string[]}
 */
function sortPeople(names, heights) {
    const n = names.length;
    const idx = new Array(n);
    for(let i = 0; i < n; ++i){
        idx[i] = i;
    }
    idx.sort((i, j)=>heights[j] - heights[i]);
    const ans = [];
    for (const i of idx){
        ans.push(names[i]);
    }
    return ans;
}
```

### Go

> 源码：[2418 Sort the People.go](./2418%20Sort%20the%20People.go)

```go
// @desc see:https://leetcode.com/problems/sort-the-people/description/

func sortPeople(names []string, heights []int) (ans []string) {
	n := len(names)
	idx := make([]int, n)
	for i := range idx {
		idx[i] = i
	}
	sort.Slice(idx, func(i, j int) bool { return heights[idx[j]] < heights[idx[i]] })
	for _, i := range idx {
		ans = append(ans, names[i])
	}
	return
}
```

### Rust

> 源码：[2418 Sort the People.rs](./2418%20Sort%20the%20People.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-the-people/description/

impl Solution {
    pub fn sort_people(names: Vec<String>, heights: Vec<i32>) -> Vec<String> {
        let mut combine: Vec<(String, i32)> = names.into_iter().zip(heights.into_iter()).collect();
        combine.sort_by(|a, b| b.1.cmp(&a.1));
        combine.iter().map(|s| s.0.clone()).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2418](https://leetcode.cn/problems/sort-the-people/description/) · [LeetCode #2418](https://leetcode.com/problems/sort-the-people/description/)。
