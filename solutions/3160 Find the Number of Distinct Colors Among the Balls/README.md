# [3160. 所有球里面不同颜色的数目 (Find the Number of Distinct Colors Among the Balls)](https://leetcode.cn/problems/find-the-number-of-distinct-colors-among-the-balls/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-distinct-colors-among-the-balls/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/description/) | 源码：[JavaScript](./3160%20Find%20the%20Number%20of%20Distinct%20Colors%20Among%20the%20Balls.js) · [Go](./3160%20Find%20the%20Number%20of%20Distinct%20Colors%20Among%20the%20Balls.go) · [Rust](./3160%20Find%20the%20Number%20of%20Distinct%20Colors%20Among%20the%20Balls.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>limit</code>&nbsp;和一个大小为 <code>n x 2</code>&nbsp;的二维数组&nbsp;<code>queries</code>&nbsp;。</p>

<p>总共有&nbsp;<code>limit + 1</code>&nbsp;个球，每个球的编号为&nbsp;<code>[0, limit]</code>&nbsp;中一个&nbsp;<strong>互不相同</strong>&nbsp;的数字。一开始，所有球都没有颜色。<code>queries</code>&nbsp;中每次操作的格式为&nbsp;<code>[x, y]</code>&nbsp;，你需要将球&nbsp;<code>x</code>&nbsp;染上颜色&nbsp;<code>y</code>&nbsp;。每次操作之后，你需要求出所有球颜色的数目。</p>

<p>请你返回一个长度为 <code>n</code>&nbsp;的数组&nbsp;<code>result</code>&nbsp;，其中&nbsp;<code>result[i]</code>&nbsp;是第 <code>i</code>&nbsp;次操作以后颜色的数目。</p>

<p><strong>注意</strong>&nbsp;，没有染色的球不算作一种颜色。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>limit = 4, queries = [[1,4],[2,5],[1,3],[3,4]]</span></p>

<p><span class="example-io"><b>输出：</b>[1,2,2,3]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/ezgifcom-crop.gif" style="width: 455px; height: 145px;" /></p>

<ul>
	<li>操作 0&nbsp;后，球 1 颜色为 4 。</li>
	<li>操作 1 后，球 1 颜色为&nbsp;4 ，球 2 颜色为 5 。</li>
	<li>操作 2 后，球 1 颜色为 3 ，球 2 颜色为 5 。</li>
	<li>操作 3 后，球 1 颜色为 3 ，球 2 颜色为 5 ，球 3 颜色为 4 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>limit = 4, queries = [[0,1],[1,2],[2,2],[3,4],[4,5]]</span></p>

<p><span class="example-io"><b>输出：</b>[1,2,2,3,4]</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/ezgifcom-crop2.gif" style="width: 457px; height: 144px;" /></strong></p>

<ul>
	<li>操作 0&nbsp;后，球 0&nbsp;颜色为 1&nbsp;。</li>
	<li>操作 1&nbsp;后，球 0&nbsp;颜色为 1 ，球 1 颜色为 2 。</li>
	<li>操作 2&nbsp;后，球 0&nbsp;颜色为 1 ，球 1 和 2&nbsp;颜色为 2 。</li>
	<li>操作 3 后，球 0&nbsp;颜色为 1 ，球 1 和 2&nbsp;颜色为 2 ，球 3 颜色为 4 。</li>
	<li>操作 4&nbsp;后，球 0&nbsp;颜色为 1 ，球 1 和 2&nbsp;颜色为 2 ，球 3 颜色为 4 ，球 4 颜色为 5 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= limit &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= n == queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= queries[i][0] &lt;= limit</code></li>
	<li><code>1 &lt;= queries[i][1] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双哈希表

> **思考**
>
> 每次给一个球涂色，查询当前不同颜色数。 $\textit{limit}$ 可达 $10^9$，不能开数组；若每次重扫全部球则过慢。
>
> 真正变化的只有被涂的那个球：新颜色计数加一，旧颜色计数减一并在归零时删除。不同颜色数即计数表大小。
>
> 用 $g$ 记球到颜色， $\textit{cnt}$ 记颜色到个数。按询问更新后把 $\textit{len}(\textit{cnt})$ 追加到答案。

我们使用一个哈希表 $g$ 记录每个球的颜色，使用一个哈希表 $\textit{cnt}$ 记录每种颜色的球的个数。

接下来，遍历数组 $\textit{queries}$，对于每个查询 $(x, y)$，我们将颜色 $y$ 的球的个数加 $1$，然后判断球 $x$ 是否已经染色，如果已经染色，我们将球 $x$ 的颜色的球的个数减 $1$，如果减到 $0$，我们将其从哈希表 $\textit{cnt}$ 中移除。接下来，我们将球 $x$ 的颜色更新为 $y$，并将当前哈希表 $\textit{cnt}$ 的大小加入答案数组。

遍历结束后，返回答案数组即可。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 为数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Double Hash Tables

> **Thinking**
>
> Each update paints one ball and asks how many distinct colors exist. $\textit{limit}$ may be $10^9$, so an array of balls is impossible, and rescanning after every paint is too slow.
>
> Only the painted ball changes: increment the new color, decrement the old one and drop it at zero. The number of keys is the answer.
>
> Map balls to colors in $g$ and colors to counts in $\textit{cnt}$. After each query append $\textit{len}(\textit{cnt})$.

We use a hash table `g` to record the color of each ball, and another hash table $\textit{cnt}$ to record the count of each color.

Next, we traverse the array `queries`. For each query $(x, y)$, we increase the count of color $y$ by $1$, then check whether ball $x$ has been colored. If it has, we decrease the count of the color of ball $x$ by $1$. If the count drops to $0$, we remove it from the hash table $\textit{cnt}$. Then, we update the color of ball $x$ to $y$, and add the current size of the hash table $\textit{cnt}$ to the answer array.

After the traversal, we return the answer array.

The time complexity is $O(m)$, and the space complexity is $O(m)$, where $m$ is the length of the array $\textit{queries}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 limit 与涂色序列 queries"]) --> A["初始化球色表 g 与色数表 cnt"]
    A --> B["读取涂色操作 (x, y)"]
    B --> C{"球 x 是否已有旧色 v?"}
    C -->|"是"| D["cnt[v] 减 1, 归零则删除键 v"]
    C -->|"否"| E["更新 g[x]=y 并令 cnt[y] 加 1"]
    D --> E
    E --> F["将 cnt.size 写入答案"]
    F --> Z(["遍历结束返回答案列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3160 Find the Number of Distinct Colors Among the Balls.js](./3160%20Find%20the%20Number%20of%20Distinct%20Colors%20Among%20the%20Balls.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/description/
 */

/**
 * @param {number} limit
 * @param {number[][]} queries
 * @return {number[]}
 */
function queryResults(limit, queries) {
    const g = new Map();
    const cnt = new Map();
    const ans = [];
    for (const [x, y] of queries){
        cnt.set(y, (cnt.get(y) ?? 0) + 1);
        if (g.has(x)) {
            const v = g.get(x);
            cnt.set(v, cnt.get(v) - 1);
            if (cnt.get(v) === 0) {
                cnt.delete(v);
            }
        }
        g.set(x, y);
        ans.push(cnt.size);
    }
    return ans;
}
```

### Go

> 源码：[3160 Find the Number of Distinct Colors Among the Balls.go](./3160%20Find%20the%20Number%20of%20Distinct%20Colors%20Among%20the%20Balls.go)

```go
// @desc see:https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/description/

func queryResults(limit int, queries [][]int) (ans []int) {
	g := map[int]int{}
	cnt := map[int]int{}
	for _, q := range queries {
		x, y := q[0], q[1]
		cnt[y]++
		if v, ok := g[x]; ok {
			cnt[v]--
			if cnt[v] == 0 {
				delete(cnt, v)
			}
		}
		g[x] = y
		ans = append(ans, len(cnt))
	}
	return
}
```

### Rust

> 源码：[3160 Find the Number of Distinct Colors Among the Balls.rs](./3160%20Find%20the%20Number%20of%20Distinct%20Colors%20Among%20the%20Balls.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::mem;

impl Solution {
    fn helper(queries: Vec<Vec<i32>>, mut set_color: impl FnMut(i32, i32) -> i32) -> Vec<i32> {
        let mut color_counts = HashMap::new();

        queries
            .into_iter()
            .map(|query| {
                let [index, color] = query.try_into().ok().unwrap();
                let old_color = set_color(index, color);

                if color != old_color {
                    if let Entry::Occupied(entry) = color_counts.entry(old_color) {
                        if *entry.get() == 0 {
                            entry.remove();
                        } else {
                            *entry.into_mut() -= 1;
                        }
                    }

                    match color_counts.entry(color) {
                        Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
                        Entry::Vacant(vacant_entry) => {
                            vacant_entry.insert(0);
                        }
                    }
                }

                color_counts.len() as _
            })
            .collect()
    }

    pub fn query_results(limit: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let limit = limit.cast_unsigned() as usize;

        if limit < queries.len() {
            let mut colors = vec![0; limit + 1].into_boxed_slice();

            Self::helper(queries, |index, color| {
                mem::replace(&mut colors[index.cast_unsigned() as usize], color)
            })
        } else {
            let mut colors = HashMap::new();

            Self::helper(queries, |index, color| colors.insert(index, color).unwrap_or(0))
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3160](https://leetcode.cn/problems/find-the-number-of-distinct-colors-among-the-balls/description/) · [LeetCode #3160](https://leetcode.com/problems/find-the-number-of-distinct-colors-among-the-balls/description/)。
