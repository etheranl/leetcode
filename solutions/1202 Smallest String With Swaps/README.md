# [1202. 交换字符串中的元素 (Smallest String With Swaps)](https://leetcode.cn/problems/smallest-string-with-swaps/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-string-with-swaps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-string-with-swaps/description/) | 源码：[JavaScript](./1202%20Smallest%20String%20With%20Swaps.js) · [Go](./1202%20Smallest%20String%20With%20Swaps.go) · [Rust](./1202%20Smallest%20String%20With%20Swaps.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>，以及该字符串中的一些「索引对」数组&nbsp;<code>pairs</code>，其中&nbsp;<code>pairs[i] =&nbsp;[a, b]</code>&nbsp;表示字符串中的两个索引（编号从 0 开始）。</p>

<p>你可以 <strong>任意多次交换</strong> 在&nbsp;<code>pairs</code>&nbsp;中任意一对索引处的字符。</p>

<p>返回在经过若干次交换后，<code>s</code>&nbsp;可以变成的按字典序最小的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre><strong>输入：</strong>s = &quot;dcab&quot;, pairs = [[0,3],[1,2]]
<strong>输出：</strong>&quot;bacd&quot;
<strong>解释：</strong> 
交换 s[0] 和 s[3], s = &quot;bcad&quot;
交换 s[1] 和 s[2], s = &quot;bacd&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;dcab&quot;, pairs = [[0,3],[1,2],[0,2]]
<strong>输出：</strong>&quot;abcd&quot;
<strong>解释：</strong>
交换 s[0] 和 s[3], s = &quot;bcad&quot;
交换 s[0] 和 s[2], s = &quot;acbd&quot;
交换 s[1] 和 s[2], s = &quot;abcd&quot;</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;cba&quot;, pairs = [[0,1],[1,2]]
<strong>输出：</strong>&quot;abc&quot;
<strong>解释：</strong>
交换 s[0] 和 s[1], s = &quot;bca&quot;
交换 s[1] 和 s[2], s = &quot;bac&quot;
交换 s[0] 和 s[1], s = &quot;abc&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10^5</code></li>
	<li><code>0 &lt;= pairs.length &lt;= 10^5</code></li>
	<li><code>0 &lt;= pairs[i][0], pairs[i][1] &lt;&nbsp;s.length</code></li>
	<li><code>s</code>&nbsp;中只含有小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 若对每次交换都尝试所有排列， $n$ 与 $\textit{pairs}$ 均可达 $10^5$，搜索空间过大。
>
> 交换关系具有传递性：可交换的下标构成若干连通分量，分量内字符可任意重排。字典序最小串即在每个分量内把字符按升序填回原下标。
>
> 并查集维护下标连通性后，按根收集字符并逆序排序，再按位置依次弹出最小字符写回。并查集给出分量，排序给出该分量的最优填充顺序。

我们注意到，索引对具有传递性，即如果 $a$ 与 $b$ 可交换，而 $b$ 与 $c$ 可交换，那么 $a$ 与 $c$ 也可交换。因此，我们可以考虑使用并查集维护这些索引对的连通性，将属于同一个连通分量的字符按照字典序排序。

最后，遍历字符串，对于当前位置的字符，我们将其替换为该连通分量中最小的字符，然后从该连通分量中取出该字符，继续遍历字符串即可。

时间复杂度 $O(n \log n + m \alpha(m))$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为字符串的长度和索引对的数量，而 $\alpha$ 为阿克曼函数的反函数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Trying all permutations of each swap is infeasible when both $n$ and $|\textit{pairs}|$ reach $10^5$.
>
> Swaps are transitive: indices form connected components, and characters inside a component may be rearranged freely. The lexicographically smallest string fills each component's indices with its characters in increasing order.
>
> Union-find builds the components; we collect characters by root, sort them in reverse, then pop the smallest character back to each index. Union-find identifies the groups; sorting supplies the optimal fill order.

We notice that the index pairs have transitivity, i.e., if $a$ and $b$ can be swapped, and $b$ and $c$ can be swapped, then $a$ and $c$ can also be swapped. Therefore, we can consider using a union-find data structure to maintain the connectivity of these index pairs, and sort the characters belonging to the same connected component in lexicographical order.

Finally, we traverse the string. For the character at the current position, we replace it with the smallest character in the connected component, then remove this character from the connected component, and continue to traverse the string.

The time complexity is $O(n \log n + m \alpha(m))$, and the space complexity is $O(n)$, where $n$ and $m$ are the length of the string and the number of index pairs, respectively, and $\alpha$ is the inverse Ackermann function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与索引对 pairs"]) --> A["初始化并查集并合并所有可交换下标"]
    A --> B["按连通分量根节点收集对应字符"]
    B --> C["对每个连通分量的字符列表排序"]
    C --> D["按原下标 i 所属根依次填入最小字符"]
    D --> Z(["返回字典序最小字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1202 Smallest String With Swaps.js](./1202%20Smallest%20String%20With%20Swaps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-string-with-swaps/description/
 */

/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
function smallestStringWithSwaps(s, pairs) {
    const n = s.length;
    const p = new Array(n).fill(0).map((_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    const d = new Array(n).fill(0).map(()=>[]);
    for (const [a, b] of pairs){
        p[find(a)] = find(b);
    }
    for(let i = 0; i < n; ++i){
        d[find(i)].push(s[i]);
    }
    for (const e of d){
        e.sort((a, b)=>b.charCodeAt(0) - a.charCodeAt(0));
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        ans.push(d[find(i)].pop());
    }
    return ans.join('');
}
```

### Go

> 源码：[1202 Smallest String With Swaps.go](./1202%20Smallest%20String%20With%20Swaps.go)

```go
// @desc see:https://leetcode.com/problems/smallest-string-with-swaps/description/

func smallestStringWithSwaps(s string, pairs [][]int) string {
	n := len(s)
	p := make([]int, n)
	d := make([][]byte, n)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	for _, pair := range pairs {
		a, b := pair[0], pair[1]
		p[find(a)] = find(b)
	}
	cs := []byte(s)
	for i, c := range cs {
		j := find(i)
		d[j] = append(d[j], c)
	}
	for i := range d {
		sort.Slice(d[i], func(a, b int) bool { return d[i][a] > d[i][b] })
	}
	for i := range cs {
		j := find(i)
		cs[i] = d[j][len(d[j])-1]
		d[j] = d[j][:len(d[j])-1]
	}
	return string(cs)
}
```

### Rust

> 源码：[1202 Smallest String With Swaps.rs](./1202%20Smallest%20String%20With%20Swaps.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-string-with-swaps/description/

impl Solution {
    #[allow(dead_code)]
    pub fn smallest_string_with_swaps(s: String, pairs: Vec<Vec<i32>>) -> String {
        let n = s.as_bytes().len();
        let s = s.as_bytes();
        let mut disjoint_set: Vec<usize> = vec![0; n];
        let mut str_vec: Vec<Vec<u8>> = vec![Vec::new(); n];
        let mut ret_str = String::new();

        // Initialize the disjoint set
        for i in 0..n {
            disjoint_set[i] = i;
        }

        // Union the pairs
        for pair in pairs {
            Self::union(pair[0] as usize, pair[1] as usize, &mut disjoint_set);
        }

        // Initialize the return vector
        for (i, c) in s.iter().enumerate() {
            let p_c = Self::find(i, &mut disjoint_set);
            str_vec[p_c].push(*c);
        }

        // Sort the return vector in reverse order
        for cur_vec in &mut str_vec {
            cur_vec.sort();
            cur_vec.reverse();
        }

        // Construct the return string
        for i in 0..n {
            let index = Self::find(i, &mut disjoint_set);
            ret_str.push(str_vec[index].last().unwrap().clone() as char);
            str_vec[index].pop();
        }

        ret_str
    }

    #[allow(dead_code)]
    fn find(x: usize, d_set: &mut Vec<usize>) -> usize {
        if d_set[x] != x {
            d_set[x] = Self::find(d_set[x], d_set);
        }
        d_set[x]
    }

    #[allow(dead_code)]
    fn union(x: usize, y: usize, d_set: &mut Vec<usize>) {
        let p_x = Self::find(x, d_set);
        let p_y = Self::find(y, d_set);
        d_set[p_x] = p_y;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1202](https://leetcode.cn/problems/smallest-string-with-swaps/description/) · [LeetCode #1202](https://leetcode.com/problems/smallest-string-with-swaps/description/)。
