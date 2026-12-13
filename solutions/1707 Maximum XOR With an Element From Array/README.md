# [1707. 与数组中元素的最大异或值 (Maximum XOR With an Element From Array)](https://leetcode.cn/problems/maximum-xor-with-an-element-from-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`字典树`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-xor-with-an-element-from-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-xor-with-an-element-from-array/description/) | 源码：[JavaScript](./1707%20Maximum%20XOR%20With%20an%20Element%20From%20Array.js) · [Go](./1707%20Maximum%20XOR%20With%20an%20Element%20From%20Array.go) · [Rust](./1707%20Maximum%20XOR%20With%20an%20Element%20From%20Array.rs)

## 题目描述

<p>给你一个由非负整数组成的数组 <code>nums</code> 。另有一个查询数组 <code>queries</code> ，其中 <code>queries[i] = [x<sub>i</sub>, m<sub>i</sub>]</code> 。</p>

<p>第 <code>i</code> 个查询的答案是 <code>x<sub>i</sub></code> 和任何 <code>nums</code> 数组中不超过 <code>m<sub>i</sub></code> 的元素按位异或（<code>XOR</code>）得到的最大值。换句话说，答案是 <code>max(nums[j] XOR x<sub>i</sub>)</code> ，其中所有 <code>j</code> 均满足 <code>nums[j] &lt;= m<sub>i</sub></code> 。如果 <code>nums</code> 中的所有元素都大于 <code>m<sub>i</sub></code>，最终答案就是 <code>-1</code> 。</p>

<p>返回一个整数数组<em> </em><code>answer</code><em> </em>作为查询的答案，其中<em> </em><code>answer.length == queries.length</code><em> </em>且<em> </em><code>answer[i]</code><em> </em>是第<em> </em><code>i</code><em> </em>个查询的答案。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [0,1,2,3,4], queries = [[3,1],[1,3],[5,6]]
<strong>输出：</strong>[3,3,7]
<strong>解释：</strong>
1) 0 和 1 是仅有的两个不超过 1 的整数。0 XOR 3 = 3 而 1 XOR 3 = 2 。二者中的更大值是 3 。
2) 1 XOR 2 = 3.
3) 5 XOR 2 = 7.
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [5,2,4,6,6,3], queries = [[12,4],[8,1],[6,3]]
<strong>输出：</strong>[15,-1,5]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length, queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= nums[j], x<sub>i</sub>, m<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：离线查询 + 0-1 字典树

> **思考**
>
> 每个询问要在 $\textit{nums}[j]\le m_i$ 的约束下最大化 $x_i\oplus \textit{nums}[j]$。在线对每个询问扫描数组是 $O(nq)$， $n,q\le 10^5$ 无法接受。
>
> 询问互不依赖且与 $\textit{nums}$ 的顺序无关。按 $m_i$ 排序后，可把「不超过 $m$ 的数」单调插入同一棵结构。
>
> 将 $\textit{nums}$ 排序，用指针把 $\le m_i$ 的数插入 $0$-$1$ 字典树；在树上贪心走相反位即可得到最大异或。空树时答案为 $-1$。

根据题目描述我们知道，每个查询相互独立，并且查询的结果与 $\textit{nums}$ 中的元素顺序无关，因此，我们考虑将所有的查询按照 $m_i$ 从小到大排序，并且将 $\textit{nums}$ 从小到大排序。

接下来，我们使用一个 $0-1$ 字典树来维护 $\textit{nums}$ 中的元素。我们用一个指针 $j$ 来记录当前字典树中的元素，初始时 $j=0$。对于每个查询 $[x_i, m_i]$，我们不断地将 $\textit{nums}$ 中的元素插入到字典树中，直到 $\textit{nums}[j] > m_i$，此时我们就可以在字典树中查询到所有不超过 $m_i$ 的元素，我们将其中与 $x_i$ 异或值最大的元素的异或值作为答案。

时间复杂度 $O(m \log m + n(\log n + \log M))$，空间复杂度 $O(n \log M)$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums}$ 和 $\textit{queries}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值，本题中 $M \le 10^9$。

## Solution Explanation (English)

### Solution 1: Offline Query + Binary Trie

> **Thinking**
>
> Each query asks for the maximum $x_i\oplus \textit{nums}[j]$ among values $\le m_i$. Scanning the array per query is $O(nq)$ and fails for $n,q\le 10^5$.
>
> Queries are independent of one another and of the order of $\textit{nums}$. Sorting by $m_i$ lets us insert eligible numbers monotonically into one structure.
>
> Sort $\textit{nums}$ and insert values $\le m_i$ into a binary trie with a moving pointer. Walking opposite bits on the trie yields the maximum XOR; an empty trie answers $-1$.

From the problem description, we know that each query is independent and the result of the query is irrelevant to the order of elements in $\textit{nums}$. Therefore, we consider sorting all queries in ascending order of $m_i$, and also sorting $\textit{nums}$ in ascending order.

Next, we use a binary trie to maintain the elements in $\textit{nums}$. We use a pointer $j$ to record the current elements in the trie, initially $j=0$. For each query $[x_i, m_i]$, we continuously insert elements from $\textit{nums}$ into the trie until $\textit{nums}[j] > m_i$. At this point, we can query all elements not exceeding $m_i$ in the trie, and we take the XOR value of the element with the maximum XOR value with $x_i$ as the answer.

The time complexity is $O(m \log m + n(\log n + \log M))$, and the space complexity is $O(n \log M)$, where $m$ and $n$ are the lengths of the arrays $\textit{nums}$ and $\textit{queries}$ respectively, and $M$ is the maximum value in the array $\textit{nums}$. In this problem, $M \le 10^9$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["nums 升序排，queries 离线按限制值 m 升序"]
    A --> B["初始化 0-1 字典树 Trie"]
    B --> C["遍历询问 (x, m, idx)"]
    C --> D["双指针将所有 ≤ m 的 nums 元素插入 Trie"]
    D --> E{"Trie 非空?"}
    E -->|"是"| F["按位贪心选相反比特得最大异或值"]
    E -->|"否"| G["记该询问结果为 -1"]
    F --> C
    G --> C
    C --> Z(["按原下标返回答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1707 Maximum XOR With an Element From Array.js](./1707%20Maximum%20XOR%20With%20an%20Element%20From%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-xor-with-an-element-from-array/description/
 */

class Trie {
    children;
    constructor(){
        this.children = [
            null,
            null
        ];
    }
    insert(x) {
        let node = this;
        for(let i = 30; ~i; i--){
            const v = x >> i & 1;
            if (node.children[v] === null) {
                node.children[v] = new Trie();
            }
            node = node.children[v];
        }
    }
    search(x) {
        let node = this;
        let ans = 0;
        for(let i = 30; ~i; i--){
            const v = x >> i & 1;
            if (node.children[v ^ 1] !== null) {
                ans |= 1 << i;
                node = node.children[v ^ 1];
            } else if (node.children[v] !== null) {
                node = node.children[v];
            } else {
                return -1;
            }
        }
        return ans;
    }
}
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
function maximizeXor(nums, queries) {
    nums.sort((a, b)=>a - b);
    const n = queries.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>queries[i][1] - queries[j][1]);
    const ans = [];
    const trie = new Trie();
    let j = 0;
    for (const i of idx){
        const x = queries[i][0];
        const m = queries[i][1];
        while(j < nums.length && nums[j] <= m){
            trie.insert(nums[j++]);
        }
        ans[i] = trie.search(x);
    }
    return ans;
}
```

### Go

> 源码：[1707 Maximum XOR With an Element From Array.go](./1707%20Maximum%20XOR%20With%20an%20Element%20From%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-xor-with-an-element-from-array/description/

type Trie struct {
	children [2]*Trie
}

func NewTrie() *Trie {
	return &Trie{}
}

func (t *Trie) insert(x int) {
	node := t
	for i := 30; i >= 0; i-- {
		v := x >> i & 1
		if node.children[v] == nil {
			node.children[v] = NewTrie()
		}
		node = node.children[v]
	}
}

func (t *Trie) search(x int) int {
	node := t
	ans := 0
	for i := 30; i >= 0; i-- {
		v := x >> i & 1
		if node.children[v^1] != nil {
			ans |= 1 << i
			node = node.children[v^1]
		} else if node.children[v] != nil {
			node = node.children[v]
		} else {
			return -1
		}
	}
	return ans
}

func maximizeXor(nums []int, queries [][]int) []int {
	sort.Ints(nums)
	n := len(queries)
	idx := make([]int, n)
	for i := 0; i < n; i++ {
		idx[i] = i
	}
	sort.Slice(idx, func(i, j int) bool {
		return queries[idx[i]][1] < queries[idx[j]][1]
	})
	ans := make([]int, n)
	trie := NewTrie()
	j := 0
	for _, i := range idx {
		x, m := queries[i][0], queries[i][1]
		for j < len(nums) && nums[j] <= m {
			trie.insert(nums[j])
			j++
		}
		ans[i] = trie.search(x)
	}
	return ans
}
```

### Rust

> 源码：[1707 Maximum XOR With an Element From Array.rs](./1707%20Maximum%20XOR%20With%20an%20Element%20From%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-xor-with-an-element-from-array/description/

impl Solution {
    fn query(nodes: &[(u32, u32)], mut probe: u32, x: u32) -> u32 {
        let mut result = x & !((probe << 1) - 1);
        let mut node = nodes[0];

        while probe != 0 {
            let (primary, secondary) = if x & probe == 0 { (node.1, node.0) } else { node };

            node = if let Some(&next_node) = nodes.get(primary as usize) {
                result |= probe;

                next_node
            } else {
                nodes[secondary as usize]
            };

            probe >>= 1;
        }

        // Process last bit.

        result |= u32::from(if x & 1 == 0 { node.1 } else { node.0 } == 0);

        result
    }

    fn trie_insert(nodes: &mut Vec<(u32, u32)>, mut probe: u32, value: u32) {
        let mut total_nodes = nodes.len() as u32;
        let mut node = &mut nodes[0];

        while probe > 1 {
            let next = if value & probe == 0 { &mut node.0 } else { &mut node.1 };

            node = if *next < total_nodes {
                let next = *next as usize;

                &mut nodes[next]
            } else {
                *next = total_nodes;

                total_nodes += 1;

                nodes.push((u32::MAX, u32::MAX));

                nodes.last_mut().unwrap()
            };

            probe >>= 1;
        }

        // We use 0 to represent presence of value.

        if value & 1 == 0 {
            node.0 = 0;
        } else {
            node.1 = 0;
        }
    }

    pub fn maximize_xor(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut nums = nums;

        nums.sort_unstable();
        nums.dedup();

        let mut result = vec![0; queries.len()];

        let mut queue = result
            .iter_mut()
            .zip(queries)
            .map(|(target, query)| {
                let [x, limit] = query.try_into().ok().unwrap();

                (limit.cast_unsigned(), x.cast_unsigned(), target)
            })
            .collect::<Vec<_>>();

        queue.sort_unstable_by_key(|&(limit, ..)| limit);

        let min_num = nums[0].cast_unsigned();
        let probe = 1 << u32::saturating_sub(31, nums.last().unwrap().leading_zeros());
        let mut nodes = vec![(u32::MAX, u32::MAX)];
        let mut iter = nums.iter();

        for (limit, x, target) in queue {
            while let Some(&peek) = iter.as_slice().first() {
                let peek = peek.cast_unsigned();

                if peek <= limit {
                    Self::trie_insert(&mut nodes, probe, peek);

                    iter.next();
                } else {
                    break;
                }
            }

            *target = if limit < min_num {
                -1
            } else {
                Self::query(&nodes, probe, x) as _
            };
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1707](https://leetcode.cn/problems/maximum-xor-with-an-element-from-array/description/) · [LeetCode #1707](https://leetcode.com/problems/maximum-xor-with-an-element-from-array/description/)。
