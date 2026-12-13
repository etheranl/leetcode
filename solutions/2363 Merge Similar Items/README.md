# [2363. 合并相似的物品 (Merge Similar Items)](https://leetcode.cn/problems/merge-similar-items/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`有序集合`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-similar-items/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-similar-items/description/) | 源码：[JavaScript](./2363%20Merge%20Similar%20Items.js) · [Go](./2363%20Merge%20Similar%20Items.go) · [Rust](./2363%20Merge%20Similar%20Items.rs)

## 题目描述

<p>给你两个二维整数数组&nbsp;<code>items1</code> 和&nbsp;<code>items2</code>&nbsp;，表示两个物品集合。每个数组&nbsp;<code>items</code>&nbsp;有以下特质：</p>

<ul>
	<li><code>items[i] = [value<sub>i</sub>, weight<sub>i</sub>]</code> 其中&nbsp;<code>value<sub>i</sub></code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;件物品的&nbsp;<strong>价值</strong>&nbsp;，<code>weight<sub>i</sub></code>&nbsp;表示第 <code>i</code>&nbsp;件物品的 <strong>重量</strong>&nbsp;。</li>
	<li><code>items</code>&nbsp;中每件物品的价值都是 <strong>唯一的</strong>&nbsp;。</li>
</ul>

<p>请你返回一个二维数组&nbsp;<code>ret</code>，其中&nbsp;<code>ret[i] = [value<sub>i</sub>, weight<sub>i</sub>]</code>，&nbsp;<code>weight<sub>i</sub></code>&nbsp;是所有价值为&nbsp;<code>value<sub>i</sub></code><sub>&nbsp;</sub>物品的&nbsp;<strong>重量之和</strong>&nbsp;。</p>

<p><strong>注意：</strong><code>ret</code>&nbsp;应该按价值 <strong>升序</strong>&nbsp;排序后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>items1 = [[1,1],[4,5],[3,8]], items2 = [[3,1],[1,5]]
<b>输出：</b>[[1,6],[3,9],[4,5]]
<b>解释：</b>
value = 1 的物品在 items1 中 weight = 1 ，在 items2 中 weight = 5 ，总重量为 1 + 5 = 6 。
value = 3 的物品在 items1 中 weight = 8 ，在 items2 中 weight = 1 ，总重量为 8 + 1 = 9 。
value = 4 的物品在 items1 中 weight = 5 ，总重量为 5 。
所以，我们返回 [[1,6],[3,9],[4,5]] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>items1 = [[1,1],[3,2],[2,3]], items2 = [[2,1],[3,2],[1,3]]
<b>输出：</b>[[1,4],[2,4],[3,4]]
<b>解释：</b>
value = 1 的物品在 items1 中 weight = 1 ，在 items2 中 weight = 3 ，总重量为 1 + 3 = 4 。
value = 2 的物品在 items1 中 weight = 3 ，在 items2 中 weight = 1 ，总重量为 3 + 1 = 4 。
value = 3 的物品在 items1 中 weight = 2 ，在 items2 中 weight = 2 ，总重量为 2 + 2 = 4 。
所以，我们返回 [[1,4],[2,4],[3,4]] 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>items1 = [[1,3],[2,2]], items2 = [[7,1],[2,2],[1,4]]
<b>输出：</b>[[1,7],[2,4],[7,1]]
<strong>解释：
</strong>value = 1 的物品在 items1 中 weight = 3 ，在 items2 中 weight = 4 ，总重量为 3 + 4 = 7 。
value = 2 的物品在 items1 中 weight = 2 ，在 items2 中 weight = 2 ，总重量为 2 + 2 = 4 。
value = 7 的物品在 items2 中 weight = 1 ，总重量为 1 。
所以，我们返回 [[1,7],[2,4],[7,1]] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= items1.length, items2.length &lt;= 1000</code></li>
	<li><code>items1[i].length == items2[i].length == 2</code></li>
	<li><code>1 &lt;= value<sub>i</sub>, weight<sub>i</sub> &lt;= 1000</code></li>
	<li><code>items1</code>&nbsp;中每个 <code>value<sub>i</sub></code>&nbsp;都是 <b>唯一的</b>&nbsp;。</li>
	<li><code>items2</code>&nbsp;中每个 <code>value<sub>i</sub></code>&nbsp;都是 <b>唯一的</b>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 两份清单按价值合并重量。价值范围与长度均不超过 $1000$，哈希累计后排序即可。
>
> 遍历两份 $(\textit{value},\textit{weight})$ 累加到计数器，再按价值升序输出键值对。

我们可以用哈希表或数组 `cnt` 统计 `items1` 和 `items2` 中每个物品的总重量，然后从小到大遍历价值，将每个价值以及对应的总重量加入结果数组即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是 $\textit{items1}$ 和 $\textit{items2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Merge two lists by value, adding weights. Values and lengths are at most $1000$, so a map plus a sort is enough.
>
> Add every $(\textit{value},\textit{weight})$ into a counter, then emit items in increasing value.

We can use a hash table or array `cnt` to count the total weight of each item in `items1` and `items2`. Then, we traverse the values in ascending order, adding each value and its corresponding total weight to the result array.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of $\textit{items1}$ and $\textit{items2}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入清单 items1 与 items2"]) --> A["初始化价值计数数组 count (大小 1001)"]
    A --> B["遍历 items1 与 items2, 执行 count[v] += w"]
    B --> C["从小到大遍历价值下标 v"]
    C --> D{"count[v] 不为 0?"}
    D -->|"是"| E["收集 [v, count[v]] 到结果"]
    D -->|"否"| C
    E --> C
    C -->|"遍历结束"| Z(["返回合并后的有序二维数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2363 Merge Similar Items.js](./2363%20Merge%20Similar%20Items.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-similar-items/description/
 */

/**
 * @param {number[][]} items1
 * @param {number[][]} items2
 * @return {number[][]}
 */
function mergeSimilarItems(items1, items2) {
    const count = new Array(1001).fill(0);
    for (const [v, w] of items1){
        count[v] += w;
    }
    for (const [v, w] of items2){
        count[v] += w;
    }
    return [
        ...count.entries()
    ].filter((v)=>v[1] !== 0);
}
```

### Go

> 源码：[2363 Merge Similar Items.go](./2363%20Merge%20Similar%20Items.go)

```go
// @desc see:https://leetcode.com/problems/merge-similar-items/description/

func mergeSimilarItems(items1 [][]int, items2 [][]int) (ans [][]int) {
	cnt := [1010]int{}
	for _, x := range items1 {
		cnt[x[0]] += x[1]
	}
	for _, x := range items2 {
		cnt[x[0]] += x[1]
	}
	for i, x := range cnt {
		if x > 0 {
			ans = append(ans, []int{i, x})
		}
	}
	return
}
```

### Rust

> 源码：[2363 Merge Similar Items.rs](./2363%20Merge%20Similar%20Items.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-similar-items/description/

impl Solution {
    pub fn merge_similar_items(items1: Vec<Vec<i32>>, items2: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut count = [0; 1001];
        for item in items1.iter() {
            count[item[0] as usize] += item[1];
        }
        for item in items2.iter() {
            count[item[0] as usize] += item[1];
        }
        count
            .iter()
            .enumerate()
            .filter_map(|(i, &v)| {
                if v == 0 {
                    return None;
                }
                Some(vec![i as i32, v])
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2363](https://leetcode.cn/problems/merge-similar-items/description/) · [LeetCode #2363](https://leetcode.com/problems/merge-similar-items/description/)。
