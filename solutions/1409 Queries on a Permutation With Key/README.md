# [1409. 查询带键的排列 (Queries on a Permutation With Key)](https://leetcode.cn/problems/queries-on-a-permutation-with-key/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/queries-on-a-permutation-with-key/description/) · [LeetCode 英文题面](https://leetcode.com/problems/queries-on-a-permutation-with-key/description/) | 源码：[JavaScript](./1409%20Queries%20on%20a%20Permutation%20With%20Key.js) · [Go](./1409%20Queries%20on%20a%20Permutation%20With%20Key.go) · [Rust](./1409%20Queries%20on%20a%20Permutation%20With%20Key.rs)

## 题目描述

<p>给定一个正整数数组&nbsp;<code>queries</code> ，其取值范围在&nbsp;<code>1</code> 到 <code>m</code> 之间。 请你根据以下规则按顺序处理所有&nbsp;<code>queries[i]</code>（从 <code>i=0</code> 到 <code>i=queries.length-1</code>）：</p>

<ul>
	<li>首先，你有一个排列&nbsp;<code>P=[1,2,3,...,m]</code>。</li>
	<li>对于当前的 <code>i</code> ，找到&nbsp;<code>queries[i]</code> 在排列 <code>P</code> 中的位置（<b>从 0 开始索引</b>），然后将它移到排列&nbsp;<code>P</code> 的开头（即下标为 0 处）。注意， <code>queries[i]</code>&nbsp;的查询结果是 <code>queries[i]</code> 在 <code>P</code> 中移动前的位置。</li>
</ul>

<p>返回一个数组，包含从给定 &nbsp;<code>queries</code>&nbsp;中查询到的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>queries = [3,1,2,1], m = 5
<strong>输出：</strong>[2,1,2,1] 
<strong>解释：处理</strong> queries 的过程如下：
对于 i=0: queries[i]=3, P=[1,2,3,4,5], 3 在 P 中的位置是 <strong>2</strong>，然后我们把 3 移动到 P 的开头，得到 P=[3,1,2,4,5] 。
对于 i=1: queries[i]=1, P=[3,1,2,4,5], 1 在 P 中的位置是 <strong>1</strong>，然后我们把 1 移动到 P 的开头，得到 P=[1,3,2,4,5] 。 
对于 i=2: queries[i]=2, P=[1,3,2,4,5], 2 在 P 中的位置是 <strong>2</strong>，然后我们把 2 移动到 P 的开头，得到 P=[2,1,3,4,5] 。
对于 i=3: queries[i]=1, P=[2,1,3,4,5], 1 在 P 中的位置是 <strong>1</strong>，然后我们把 1 移动到 P 的开头，得到 P=[1,2,3,4,5] 。 
因此，包含结果的数组为 [2,1,2,1] 。  
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>queries = [4,1,2,2], m = 4
<strong>输出：</strong>[3,1,2,0]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>queries = [7,5,5,8,3], m = 8
<strong>输出：</strong>[6,5,0,7,5]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m &lt;= 10^3</code></li>
	<li><code>1 &lt;= queries.length &lt;= m</code></li>
	<li><code>1 &lt;= queries[i] &lt;= m</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $m\le 10^3$，每次查询在长度为 $m$ 的排列中定位元素并移到队首，单次 $O(m)$，总体 $O(m^2)$ 可以通过。
>
> 用列表维护当前排列，`index` 得到位置后弹出并插入开头，按查询顺序记下这些位置。

题目数据规模不大，可以直接模拟。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $m\le 10^3$. Locating a value in a length-$m$ permutation and moving it to the front is $O(m)$ per query, so $O(m^2)$ overall is acceptable.
>
> Keep the permutation in a list, record `index`, then pop and insert at the front.

The problem's data scale is not large, so we can directly simulate it.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 queries 与排列长度 m"]) --> A["初始化排列数组 P = [1, 2, ..., m]"]
    A --> B["依次读取查询值 v ∈ queries"]
    B --> C["在 P 中定位 v 的下标 j 并存入 ans"]
    C --> D["将 v 从下标 j 删除并插入 P 头部"]
    D --> E{"queries 是否全部处理完?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回查询位置结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1409 Queries on a Permutation With Key.js](./1409%20Queries%20on%20a%20Permutation%20With%20Key.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/queries-on-a-permutation-with-key/description/
 */

/**
 * @param {number[]} queries
 * @param {number} m
 * @return {number[]}
 */
function processQueries(queries, m) {
    const p = Array.from({
        length: m
    }, (_, i)=>i + 1);
    const ans = [];
    for (const v of queries){
        const j = p.indexOf(v);
        ans.push(j);
        p.splice(j, 1);
        p.unshift(v);
    }
    return ans;
}
```

### Go

> 源码：[1409 Queries on a Permutation With Key.go](./1409%20Queries%20on%20a%20Permutation%20With%20Key.go)

```go
// @desc see:https://leetcode.com/problems/queries-on-a-permutation-with-key/description/

func processQueries(queries []int, m int) []int {
	p := make([]int, m)
	for i := range p {
		p[i] = i + 1
	}
	ans := []int{}
	for _, v := range queries {
		j := 0
		for i := range p {
			if p[i] == v {
				j = i
				break
			}
		}
		ans = append(ans, j)
		p = append(p[:j], p[j+1:]...)
		p = append([]int{v}, p...)
	}
	return ans
}
```

### Rust

> 源码：[1409 Queries on a Permutation With Key.rs](./1409%20Queries%20on%20a%20Permutation%20With%20Key.rs)

```rust
// @desc see:https://leetcode.com/problems/queries-on-a-permutation-with-key/description/

impl Solution {
    fn add(tree: &mut [u16], mut index: usize, diff: u16) {
        while let Some(value) = tree.get_mut(index) {
            *value = value.wrapping_add(diff);
            index |= index + 1;
        }
    }

    fn sum_less_than(tree: &[u16], mut x: usize) -> u16 {
        let mut result = 0;

        while let Some(&value) = tree.get(x.wrapping_sub(1)) {
            result += value;
            x &= x - 1;
        }

        result
    }

    pub fn process_queries(queries: Vec<i32>, m: i32) -> Vec<i32> {
        let mut queries = queries;
        let n = queries.len();
        let m = m.cast_unsigned() as usize;
        let mut buffer = vec![0; n + m * 2].into_boxed_slice();
        let (value_indices, tree) = buffer.split_at_mut(m);

        for (index, slot) in (n + 1..).zip(&mut *value_indices) {
            Self::add(tree, index, 1);
            *slot = index as _;
        }

        let mut new_index = n;

        for slot in &mut queries {
            let query_index_in_tree = &mut value_indices[slot.cast_unsigned() as usize - 1];

            *slot = i32::from(Self::sum_less_than(tree, usize::from(*query_index_in_tree)));

            Self::add(tree, usize::from(*query_index_in_tree), u16::MAX);
            Self::add(tree, new_index, 1);

            *query_index_in_tree = new_index as _;

            new_index -= 1;
        }

        queries
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1409](https://leetcode.cn/problems/queries-on-a-permutation-with-key/description/) · [LeetCode #1409](https://leetcode.com/problems/queries-on-a-permutation-with-key/description/)。
