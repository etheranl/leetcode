# [1268. 搜索推荐系统 (Search Suggestions System)](https://leetcode.cn/problems/search-suggestions-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`、`二分查找`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/search-suggestions-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/search-suggestions-system/description/) | 源码：[JavaScript](./1268%20Search%20Suggestions%20System.js) · [Go](./1268%20Search%20Suggestions%20System.go) · [Rust](./1268%20Search%20Suggestions%20System.rs)

## 题目描述

<p>给你一个产品数组&nbsp;<code>products</code>&nbsp;和一个字符串&nbsp;<code>searchWord</code>&nbsp;，<code>products</code>&nbsp; 数组中每个产品都是一个字符串。</p>

<p>请你设计一个推荐系统，在依次输入单词&nbsp;<code>searchWord</code> 的每一个字母后，推荐&nbsp;<code>products</code> 数组中前缀与&nbsp;<code>searchWord</code> 相同的最多三个产品。如果前缀相同的可推荐产品超过三个，请按字典序返回最小的三个。</p>

<p>请你以二维列表的形式，返回在输入&nbsp;<code>searchWord</code>&nbsp;每个字母后相应的推荐产品的列表。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>products = [&quot;mobile&quot;,&quot;mouse&quot;,&quot;moneypot&quot;,&quot;monitor&quot;,&quot;mousepad&quot;], searchWord = &quot;mouse&quot;
<strong>输出：</strong>[
[&quot;mobile&quot;,&quot;moneypot&quot;,&quot;monitor&quot;],
[&quot;mobile&quot;,&quot;moneypot&quot;,&quot;monitor&quot;],
[&quot;mouse&quot;,&quot;mousepad&quot;],
[&quot;mouse&quot;,&quot;mousepad&quot;],
[&quot;mouse&quot;,&quot;mousepad&quot;]
]
<strong>解释：</strong>按字典序排序后的产品列表是 [&quot;mobile&quot;,&quot;moneypot&quot;,&quot;monitor&quot;,&quot;mouse&quot;,&quot;mousepad&quot;]
输入 m 和 mo，由于所有产品的前缀都相同，所以系统返回字典序最小的三个产品 [&quot;mobile&quot;,&quot;moneypot&quot;,&quot;monitor&quot;]
输入 mou， mous 和 mouse 后系统都返回 [&quot;mouse&quot;,&quot;mousepad&quot;]
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>products = [&quot;havana&quot;], searchWord = &quot;havana&quot;
<strong>输出：</strong>[[&quot;havana&quot;],[&quot;havana&quot;],[&quot;havana&quot;],[&quot;havana&quot;],[&quot;havana&quot;],[&quot;havana&quot;]]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>products = [&quot;bags&quot;,&quot;baggage&quot;,&quot;banner&quot;,&quot;box&quot;,&quot;cloths&quot;], searchWord = &quot;bags&quot;
<strong>输出：</strong>[[&quot;baggage&quot;,&quot;bags&quot;,&quot;banner&quot;],[&quot;baggage&quot;,&quot;bags&quot;,&quot;banner&quot;],[&quot;baggage&quot;,&quot;bags&quot;],[&quot;bags&quot;]]
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>products = [&quot;havana&quot;], searchWord = &quot;tatiana&quot;
<strong>输出：</strong>[[],[],[],[],[],[],[]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= products.length &lt;= 1000</code></li>
	<li><code>1 &lt;= &Sigma; products[i].length &lt;= 2 * 10^4</code></li>
	<li><code>products[i]</code>&nbsp;中所有的字符都是小写英文字母。</li>
	<li><code>1 &lt;= searchWord.length &lt;= 1000</code></li>
	<li><code>searchWord</code>&nbsp;中所有字符都是小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 前缀树

> **思考**
>
> 每多输入一个字母，要给出当前前缀下字典序最小的三个商品。商品数 $1000$，可先排序再插入前缀树，使每个节点按插入顺序最多留下三个下标，它们即该前缀的前三名。
>
> 沿 $\textit{searchWord}$ 走树，把途经节点上的下标表映射回商品名。排序保证插入顺序即字典序，前缀树保证按前缀定位。

题目要求在输入 $\textit{searchWord}$ 的每一个字母后，推荐 `products` 数组中前缀与 $\textit{searchWord}$ 相同的最多三个产品。如果前缀相同的可推荐产品超过三个，按字典序返回最小的三个。

找前缀相同的产品，可以使用前缀树；而要返回字典序最小的三个产品，我们可以先对 `products` 数组进行排序，然后将排序后的数组下标存入前缀树中。

前缀树的每个节点维护以下信息：

- `children`：这是一个长度为 $26$ 的数组，用于存储当前节点的子节点，`children[i]` 表示当前节点的子节点中字符为 `i + 'a'` 的节点。
- `v`：这是一个数组，用于存储当前节点的子节点中的字符在 `products` 数组中的下标，最多存储三个下标。

搜索时，我们从前缀树的根节点开始，找到每一个前缀对应的下标数组，将其存入结果数组中。最后只需要将每个下标数组中的下标对应到 `products` 数组中即可。

时间复杂度 $O(L \log n + m)$，空间复杂度 $O(L)$。其中 $L$ 是 $\textit{products}$ 数组所有字符串的长度之和，而 $n$ 和 $m$ 分别是 $\textit{products}$ 数组的长度和 $\textit{searchWord}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Trie

> **Thinking**
>
> After each extra letter we want the three lexicographically smallest products with that prefix. There are $1000$ products: sort, then insert into a trie, each node keeping at most three indices in insertion order — the top three for that prefix.
>
> Walking $\textit{searchWord}$ maps those index lists back to names. Sorting makes insertion order lexicographic; the trie locates prefixes.

The problem requires that after each letter of the input $\textit{searchWord}$, recommend up to three products from the `products` array that have the same prefix as $\textit{searchWord}$. If there are more than three products with the same prefix that can be recommended, return the three with the smallest lexicographic order.

To find products with the same prefix, we can use a trie; to return the three products with the smallest lexicographic order, we can first sort the `products` array, and then store the indices of the sorted array in the trie.

Each node of the trie maintains the following information:

- `children`: This is an array of length $26$, used to store the child nodes of the current node. `children[i]` represents the node whose character is `i + 'a'` among the child nodes of the current node.
- `v`: This is an array, used to store the indices of the characters in the `products` array among the child nodes of the current node, storing up to three indices.

During the search, we start from the root node of the trie, find the index array corresponding to each prefix, and store it in the result array. Finally, we only need to map each index in the index array to the `products` array.

The time complexity is $O(L \log n + m)$, and the space complexity is $O(L)$, where $L$ is the sum of the lengths of all strings in the $\textit{products}$ array, and $n$ and $m$ are the lengths of the $\textit{products}$ array and $\textit{searchWord}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 products 与 searchWord"]) --> A["products 按字典序排序"]
    A --> B["依次插入 Trie 节点并各保留前 3 个下标"]
    B --> C["沿 searchWord 逐字符走 Trie"]
    C --> D{"当前前缀节点存在?"}
    D -->|"是"| E["取出节点下标映射为商品名列表"]
    D -->|"否"| F["该步及后续填入空列表"]
    E --> G(["收集完所有前缀返回二维结果"])
    F --> G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1268 Search Suggestions System.js](./1268%20Search%20Suggestions%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/search-suggestions-system/description/
 */

/**
 * @param {string[]} products
 * @param {string} searchWord
 * @return {string[][]}
 */
var suggestedProducts = function(products, searchWord) {
  products.sort();
  const result = new Array(searchWord.length);
  for (let i = 0; i < searchWord.length; i++) {
    products = products.filter((word) => word[i] === searchWord[i]);
    result[i] = products.slice(0, 3);
  }
  return result;
};
```

### Go

> 源码：[1268 Search Suggestions System.go](./1268%20Search%20Suggestions%20System.go)

```go
// @desc see:https://leetcode.com/problems/search-suggestions-system/description/

type Trie struct {
	children [26]*Trie
	v        []int
}

func newTrie() *Trie {
	return &Trie{}
}
func (this *Trie) insert(w string, i int) {
	node := this
	for _, c := range w {
		c -= 'a'
		if node.children[c] == nil {
			node.children[c] = newTrie()
		}
		node = node.children[c]
		if len(node.v) < 3 {
			node.v = append(node.v, i)
		}
	}
}

func (this *Trie) search(w string) [][]int {
	node := this
	n := len(w)
	ans := make([][]int, n)
	for i, c := range w {
		c -= 'a'
		if node.children[c] == nil {
			break
		}
		node = node.children[c]
		ans[i] = node.v
	}
	return ans
}

func suggestedProducts(products []string, searchWord string) (ans [][]string) {
	sort.Strings(products)
	trie := newTrie()
	for i, w := range products {
		trie.insert(w, i)
	}
	for _, v := range trie.search(searchWord) {
		t := []string{}
		for _, i := range v {
			t = append(t, products[i])
		}
		ans = append(ans, t)
	}
	return
}
```

### Rust

> 源码：[1268 Search Suggestions System.rs](./1268%20Search%20Suggestions%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/search-suggestions-system/description/

use std::ops::ControlFlow;

struct Node {
    children: [usize; 26],
    has_value: bool,
}

impl Default for Node {
    fn default() -> Self {
        Self {
            children: [usize::MAX; 26],
            has_value: false,
        }
    }
}

impl Solution {
    fn dfs(
        nodes: &[Node],
        node: &Node,
        base: &mut Vec<u8>,
        f: &mut impl FnMut(Vec<u8>) -> ControlFlow<()>,
    ) -> ControlFlow<()> {
        if node.has_value {
            f(base.clone())?;
        }

        for (c, child) in (b'a'..)
            .zip(&node.children)
            .filter_map(|(c, &child)| nodes.get(child).map(|child| (c, child)))
        {
            base.push(c);
            Self::dfs(nodes, child, base, f)?;
            base.pop();
        }

        ControlFlow::Continue(())
    }

    pub fn suggested_products(products: Vec<String>, search_word: String) -> Vec<Vec<String>> {
        let mut nodes = vec![Node::default()];

        for product in &products {
            let mut node = 0;

            for c in product.bytes() {
                let nodes_length = nodes.len();
                let child = &mut nodes[node].children[usize::from(c) - usize::from(b'a')];

                if *child < nodes_length {
                    node = *child;
                } else {
                    *child = nodes_length;
                    node = nodes_length;
                    nodes.push(Node::default());
                }
            }

            nodes[node].has_value = true;
        }

        let mut node = nodes.first().unwrap();
        let mut buffer = Vec::new();
        let mut result = Vec::with_capacity(search_word.len());

        for c in search_word.bytes() {
            if let Some(child) = nodes.get(node.children[usize::from(c) - usize::from(b'a')]) {
                buffer.push(c);

                let mut suggestions = Vec::with_capacity(3);
                let length = buffer.len();

                _ = Self::dfs(&nodes, child, &mut buffer, &mut |item| {
                    suggestions.push(String::from_utf8(item).unwrap());

                    if suggestions.len() < 3 {
                        ControlFlow::Continue(())
                    } else {
                        ControlFlow::Break(())
                    }
                });

                result.push(suggestions);
                buffer.truncate(length);
                node = child;
            } else {
                result.resize_with(search_word.len(), Vec::new);

                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1268](https://leetcode.cn/problems/search-suggestions-system/description/) · [LeetCode #1268](https://leetcode.com/problems/search-suggestions-system/description/)。
