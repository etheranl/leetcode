# [2813. 子序列最大优雅度 (Maximum Elegance of a K-Length Subsequence)](https://leetcode.cn/problems/maximum-elegance-of-a-k-length-subsequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`哈希表`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-elegance-of-a-k-length-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/description/) | 源码：[JavaScript](./2813%20Maximum%20Elegance%20of%20a%20K-Length%20Subsequence.js) · [Go](./2813%20Maximum%20Elegance%20of%20a%20K-Length%20Subsequence.go) · [Rust](./2813%20Maximum%20Elegance%20of%20a%20K-Length%20Subsequence.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的二维整数数组 <code>items</code> 和一个整数 <code>k</code> 。</p>

<p><code>items[i] = [profit<sub>i</sub>, category<sub>i</sub>]</code>，其中 <code>profit<sub>i</sub></code> 和 <code>category<sub>i</sub></code> 分别表示第 <code>i</code> 个项目的利润和类别。</p>

<p>现定义&nbsp;<code>items</code> 的 <strong>子序列</strong> 的 <strong>优雅度</strong> 可以用 <code>total_profit + distinct_categories<sup>2</sup></code> 计算，其中 <code>total_profit</code> 是子序列中所有项目的利润总和，<code>distinct_categories</code> 是所选子序列所含的所有类别中不同类别的数量。</p>

<p>你的任务是从 <code>items</code> 所有长度为 <code>k</code> 的子序列中，找出 <strong>最大优雅度</strong> 。</p>

<p>用整数形式表示并返回 <code>items</code> 中所有长度恰好为 <code>k</code> 的子序列的最大优雅度。</p>

<p><strong>注意：</strong>数组的子序列是经由原数组删除一些元素（可能不删除）而产生的新数组，且删除不改变其余元素相对顺序。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>items = [[3,2],[5,1],[10,1]], k = 2
<strong>输出：</strong>17
<strong>解释：
</strong>在这个例子中，我们需要选出长度为 2 的子序列。
其中一种方案是 items[0] = [3,2] 和 items[2] = [10,1] 。
子序列的总利润为 3 + 10 = 13 ，子序列包含 2 种不同类别 [2,1] 。
因此，优雅度为 13 + 2<sup>2</sup> = 17 ，可以证明 17 是可以获得的最大优雅度。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>items = [[3,1],[3,1],[2,2],[5,3]], k = 3
<strong>输出：</strong>19
<strong>解释：</strong>
在这个例子中，我们需要选出长度为 3 的子序列。 
其中一种方案是 items[0] = [3,1] ，items[2] = [2,2] 和 items[3] = [5,3] 。
子序列的总利润为 3 + 2 + 5 = 10 ，子序列包含 3 种不同类别 [1, 2, 3] 。 
因此，优雅度为 10 + 3<sup>2</sup> = 19 ，可以证明 19 是可以获得的最大优雅度。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>items = [[1,1],[2,1],[3,1]], k = 3
<strong>输出：</strong>7
<strong>解释：
</strong>在这个例子中，我们需要选出长度为 3 的子序列。
我们需要选中所有项目。
子序列的总利润为 1 + 2 + 3 = 6，子序列包含 1 种不同类别 [1] 。
因此，最大优雅度为 6 + 1<sup>2</sup> = 7 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= items.length == n &lt;= 10<sup>5</sup></code></li>
	<li><code>items[i].length == 2</code></li>
	<li><code>items[i][0] == profit<sub>i</sub></code></li>
	<li><code>items[i][1] == category<sub>i</sub></code></li>
	<li><code>1 &lt;= profit<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= category<sub>i</sub> &lt;= n </code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 优雅度为利润和加上不同类别数的平方，直接枚举长度为 $k$ 的子序列不可行。利润大的项目应优先入选：先取利润前 $k$，用集合记录类别、用栈记下其中重复类别的利润。其后若出现新类别，便弹出栈顶重复项以换入该项目，从而用类别数的平方增量补偿利润损失。

我们可以将所有项目按照利润从大到小排序，先选取前 $k$ 个项目，计算其总利润 $\textit{tot}$，用一个哈希表 $\textit{vis}$ 记录这 $k$ 个项目的类别，用一个栈 $\textit{dup}$ 按顺序记录这 $k$ 个项目中重复类别的利润，用一个变量 $\textit{ans}$ 记录当前的最大优雅度。

接下来，我们考虑从第 $k+1$ 个项目开始，如果其类别已经在 $\textit{vis}$ 中，这意味着如果选择该类别，不会使得不同的类别数量增加，因此我们可以直接跳过该项目。如果此前不存在重复类别，我们也可以直接跳过该项目。否则，我们可以考虑将 $\textit{dup}$ 栈顶的项目（即重复类别中利润最小的项目）替换为当前项目，这样可以使得总利润增加 $p - \textit{dup}.\textit{pop}()$，同时不同类别数量增加 $1$，因此我们可以更新 $\textit{tot}$ 和 $\textit{ans}$。

最后，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为项目数量。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Elegance is total profit plus the square of the number of distinct categories; enumerating $k$-subsequences is infeasible. High-profit items should enter first: take the top $k$ by profit, record categories in a set, and push duplicate-category profits onto a stack. Later, a new category can replace the cheapest duplicate in the stack, trading some profit for a larger category-square term.

We can sort all items by profit from large to small. First choose the first $k$ items and calculate the total profit $\textit{tot}$. Use a hash table $\textit{vis}$ to record the categories of these $k$ items, use a stack $\textit{dup}$ to record the profits of the repeated categories in order, and use a variable $\textit{ans}$ to record the current maximum elegance.

Next, we consider starting from the $k+1$ item. If its category is already in $\textit{vis}$, it means that if we choose this category, the number of different categories will not increase, so we can skip this item directly. If there is no duplicate category before, we can also skip this item directly. Otherwise, we can consider replacing the top item of $\textit{dup}$ stack (the item with the minimum profit in the duplicate category) with the current item, which can increase the total profit by $p - \textit{dup}.\textit{pop}()$ and increase the number of different categories by $1$, so we can update $\textit{tot}$ and $\textit{ans}$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of items.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 items 与 k"]) --> A["按利润降序排序，取前 k 项累加 tot"]
    A --> B["集合 vis 记类别，栈 dup 存重复类别利润"]
    B --> C["遍历第 k 项之后的每个项目 [p, c]"]
    C --> D{"c 未在 vis 中且 dup 非空?"}
    D -->|"是"| E["弹出最小重复利润，换入 p 并更新 vis"]
    E --> F["用 tot + len(vis) 平方更新 ans"]
    D -->|"否"| C
    F --> C
    C -->|"遍历结束"| Z(["返回最大优雅度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2813 Maximum Elegance of a K-Length Subsequence.js](./2813%20Maximum%20Elegance%20of%20a%20K-Length%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/description/
 */

/**
 * @param {number[][]} items
 * @param {number} k
 * @return {number}
 */
function findMaximumElegance(items, k) {
    items.sort((a, b)=>b[0] - a[0]);
    let tot = 0;
    const vis = new Set();
    const dup = [];
    for (const [p, c] of items.slice(0, k)){
        tot += p;
        if (vis.has(c)) {
            dup.push(p);
        } else {
            vis.add(c);
        }
    }
    let ans = tot + vis.size ** 2;
    for (const [p, c] of items.slice(k)){
        if (vis.has(c) || dup.length === 0) {
            continue;
        }
        tot += p - dup.pop();
        vis.add(c);
        ans = Math.max(ans, tot + vis.size ** 2);
    }
    return ans;
}
```

### Go

> 源码：[2813 Maximum Elegance of a K-Length Subsequence.go](./2813%20Maximum%20Elegance%20of%20a%20K-Length%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/description/

func findMaximumElegance(items [][]int, k int) int64 {
	sort.Slice(items, func(i, j int) bool { return items[i][0] > items[j][0] })
	tot := 0
	vis := map[int]bool{}
	dup := []int{}
	for _, item := range items[:k] {
		p, c := item[0], item[1]
		tot += p
		if vis[c] {
			dup = append(dup, p)
		} else {
			vis[c] = true
		}
	}
	ans := tot + len(vis)*len(vis)
	for _, item := range items[k:] {
		p, c := item[0], item[1]
		if vis[c] || len(dup) == 0 {
			continue
		}
		vis[c] = true
		tot += p - dup[len(dup)-1]
		dup = dup[:len(dup)-1]
		ans = max(ans, tot+len(vis)*len(vis))
	}
	return int64(ans)
}
```

### Rust

> 源码：[2813 Maximum Elegance of a K-Length Subsequence.rs](./2813%20Maximum%20Elegance%20of%20a%20K-Length%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/description/

use std::collections::HashSet;

impl Solution {
    pub fn find_maximum_elegance(mut items: Vec<Vec<i32>>, k: i32) -> i64 {
        let k = k as usize;
        items.sort_unstable_by(|a, b| b[0].cmp(&a[0]));
        let mut tot = 0i64;
        let mut vis = HashSet::new();
        let mut dup = Vec::new();
        for item in &items[..k] {
            let p = item[0] as i64;
            let c = item[1];
            tot += p;
            if !vis.insert(c) {
                dup.push(p);
            }
        }
        let d = vis.len() as i64;
        let mut ans = tot + d * d;
        for item in &items[k..] {
            let p = item[0] as i64;
            let c = item[1];
            if vis.contains(&c) {
                continue;
            }
            if let Some(old) = dup.pop() {
                vis.insert(c);
                tot += p - old;
                let d = vis.len() as i64;
                ans = ans.max(tot + d * d);
            } else {
                break;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2813](https://leetcode.cn/problems/maximum-elegance-of-a-k-length-subsequence/description/) · [LeetCode #2813](https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/description/)。
