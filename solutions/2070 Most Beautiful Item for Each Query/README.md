# [2070. 每一个查询的最大美丽值 (Most Beautiful Item for Each Query)](https://leetcode.cn/problems/most-beautiful-item-for-each-query/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/most-beautiful-item-for-each-query/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-beautiful-item-for-each-query/description/) | 源码：[JavaScript](./2070%20Most%20Beautiful%20Item%20for%20Each%20Query.js) · [Go](./2070%20Most%20Beautiful%20Item%20for%20Each%20Query.go) · [Rust](./2070%20Most%20Beautiful%20Item%20for%20Each%20Query.rs)

## 题目描述

<p>给你一个二维整数数组&nbsp;<code>items</code>&nbsp;，其中&nbsp;<code>items[i] = [price<sub>i</sub>, beauty<sub>i</sub>]</code>&nbsp;分别表示每一个物品的 <strong>价格</strong>&nbsp;和 <strong>美丽值</strong>&nbsp;。</p>

<p>同时给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>queries</code>&nbsp;。对于每个查询&nbsp;<code>queries[j]</code>&nbsp;，你想求出价格小于等于&nbsp;<code>queries[j]</code>&nbsp;的物品中，<strong>最大的美丽值</strong>&nbsp;是多少。如果不存在符合条件的物品，那么查询的结果为&nbsp;<code>0</code>&nbsp;。</p>

<p>请你返回一个长度与 <code>queries</code>&nbsp;相同的数组<em>&nbsp;</em><code>answer</code>，其中<em>&nbsp;</em><code>answer[j]</code>是第&nbsp;<code>j</code>&nbsp;个查询的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>items = [[1,2],[3,2],[2,4],[5,6],[3,5]], queries = [1,2,3,4,5,6]
<b>输出：</b>[2,4,5,5,6,6]
<strong>解释：</strong>
- queries[0]=1 ，[1,2] 是唯一价格 &lt;= 1 的物品。所以这个查询的答案为 2 。
- queries[1]=2 ，符合条件的物品有 [1,2] 和 [2,4] 。
  它们中的最大美丽值为 4 。
- queries[2]=3 和 queries[3]=4 ，符合条件的物品都为 [1,2] ，[3,2] ，[2,4] 和 [3,5] 。
  它们中的最大美丽值为 5 。
- queries[4]=5 和 queries[5]=6 ，所有物品都符合条件。
  所以，答案为所有物品中的最大美丽值，为 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>items = [[1,2],[1,2],[1,3],[1,4]], queries = [1]
<b>输出：</b>[4]
<b>解释：</b>
每个物品的价格均为 1 ，所以我们选择最大美丽值 4 。
注意，多个物品可能有相同的价格和美丽值。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>items = [[10,1000]], queries = [5]
<b>输出：</b>[0]
<strong>解释：</strong>
没有物品的价格小于等于 5 ，所以没有物品可以选择。
因此，查询的结果为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= items.length, queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>items[i].length == 2</code></li>
	<li><code>1 &lt;= price<sub>i</sub>, beauty<sub>i</sub>, queries[j] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 离线查询

> **思考**
>
> 每个查询要价格 $\le q$ 的最大美丽值。 $n,m \le 10^5$，在线对每个 $q$ 扫描物品不可行。离线后查询与物品都按价格升序，指针只向前。
>
> 扫到价格不超过当前 $q$ 的物品时更新美丽最大值，写入对应下标。排序决定复杂度。

对于每一个查询，我们需要找到价格小于等于查询价格的物品中的最大美丽值，我们不妨采用离线查询的方式，先对物品按价格排序，然后对查询按照价格排序。

接下来，我们从小到大遍历查询，对于每一个查询，我们用一个指针 $i$ 指向物品数组，如果物品的价格小于等于查询价格，我们更新当前的最大美丽值，向右移动指针 $i$，直到物品的价格大于查询价格，我们将当前的最大美丽值记录下来，就是当前查询的答案。继续遍历下一个查询，直到所有的查询都处理完。

时间复杂度 $O(n \log n + m \log m)$，空间复杂度 $O(\log n + m)$。其中 $n$ 和 $m$ 分别为物品数组和查询数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Offline Query

> **Thinking**
>
> Each query wants the max beauty among prices $\le q$. Online scans fail for $n,m \le 10^5$. Offline, sort queries and items by price so a pointer only moves forward.
>
> While an item is affordable, raise the running beauty and write it back to the query's original index.

For each query, we need to find the maximum beauty value among the items with a price less than or equal to the query price. We can use the offline query method, first sort the items by price, and then sort the queries by price.

Next, we traverse the queries from small to large. For each query, we use a pointer $i$ to point to the item array. If the price of the item is less than or equal to the query price, we update the current maximum beauty value and move the pointer $i$ to the right until the price of the item is greater than the query price. We record the current maximum beauty value, which is the answer to the current query. Continue to traverse the next query until all queries are processed.

The time complexity is $O(n \log n + m \log m)$, and the space complexity is $O(\log n + m)$, where $n$ and $m$ are the lengths of the item array and the query array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入物品 items 与查询数组 queries"]) --> A["将 items 按价格升序, 查询下标 idx 按查询值升序"]
    A --> B["初始化物品指针 i = 0 与最大美丽值 mx = 0"]
    B --> C["遍历排序后的每个查询 q"]
    C --> D{"items[i] 价格 ≤ q?"}
    D -->|"是"| E["更新 mx = max(mx, 美丽值), i 右移"]
    D -->|"否"| F["将 mx 填入对应原查询下标 ans[idx]"]
    E --> D
    F --> C
    C -->|"查询完毕"| Z(["返回答案数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2070 Most Beautiful Item for Each Query.js](./2070%20Most%20Beautiful%20Item%20for%20Each%20Query.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-beautiful-item-for-each-query/description/
 */

/**
 * @param {number[][]} items
 * @param {number[]} queries
 * @return {number[]}
 */
function maximumBeauty(items, queries) {
    const n = items.length;
    const m = queries.length;
    items.sort((a, b)=>a[0] - b[0]);
    const idx = Array(m).fill(0).map((_, i)=>i);
    idx.sort((i, j)=>queries[i] - queries[j]);
    let [i, mx] = [
        0,
        0
    ];
    const ans = Array(m).fill(0);
    for (const j of idx){
        while(i < n && items[i][0] <= queries[j]){
            mx = Math.max(mx, items[i][1]);
            ++i;
        }
        ans[j] = mx;
    }
    return ans;
}
```

### Go

> 源码：[2070 Most Beautiful Item for Each Query.go](./2070%20Most%20Beautiful%20Item%20for%20Each%20Query.go)

```go
// @desc see:https://leetcode.com/problems/most-beautiful-item-for-each-query/description/

func maximumBeauty(items [][]int, queries []int) []int {
	sort.Slice(items, func(i, j int) bool {
		return items[i][0] < items[j][0]
	})
	n, m := len(items), len(queries)
	idx := make([]int, m)
	for i := range idx {
		idx[i] = i
	}
	sort.Slice(idx, func(i, j int) bool { return queries[idx[i]] < queries[idx[j]] })
	ans := make([]int, m)
	i, mx := 0, 0
	for _, j := range idx {
		for i < n && items[i][0] <= queries[j] {
			mx = max(mx, items[i][1])
			i++
		}
		ans[j] = mx
	}
	return ans
}
```

### Rust

> 源码：[2070 Most Beautiful Item for Each Query.rs](./2070%20Most%20Beautiful%20Item%20for%20Each%20Query.rs)

```rust
// @desc see:https://leetcode.com/problems/most-beautiful-item-for-each-query/description/

impl Solution {
    pub fn maximum_beauty(items: Vec<Vec<i32>>, queries: Vec<i32>) -> Vec<i32> {
        let mut items = items
            .into_iter()
            .map(|item| {
                let [price, beauty] = item.try_into().ok().unwrap();

                (price.cast_unsigned(), beauty.cast_unsigned())
            })
            .collect::<Box<_>>();

        items.sort_unstable_by_key(|&(price, _)| price);

        let mut max_beauty = 0;

        for (_, target) in &mut *items {
            max_beauty = max_beauty.max(*target);
            *target = max_beauty;
        }

        queries
            .into_iter()
            .map(|query| {
                let i = items.partition_point(|&(price, _)| price <= query.cast_unsigned());

                items.get(i.wrapping_sub(1)).map_or(0, |&(_, beauty)| beauty as _)
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2070](https://leetcode.cn/problems/most-beautiful-item-for-each-query/description/) · [LeetCode #2070](https://leetcode.com/problems/most-beautiful-item-for-each-query/description/)。
