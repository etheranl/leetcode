# [2213. 由单个字符重复的最长子字符串 (Longest Substring of One Repeating Character)](https://leetcode.cn/problems/longest-substring-of-one-repeating-character/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`字符串`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-substring-of-one-repeating-character/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-substring-of-one-repeating-character/description/) | 源码：[JavaScript](./2213%20Longest%20Substring%20of%20One%20Repeating%20Character.js) · [Go](./2213%20Longest%20Substring%20of%20One%20Repeating%20Character.go) · [Rust](./2213%20Longest%20Substring%20of%20One%20Repeating%20Character.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>s</code> 。另给你一个下标从 <strong>0</strong> 开始、长度为 <code>k</code> 的字符串 <code>queryCharacters</code> ，一个下标从 <code>0</code> 开始、长度也是 <code>k</code> 的整数 <strong>下标</strong> 数组&nbsp;<code>queryIndices</code> ，这两个都用来描述 <code>k</code> 个查询。</p>

<p>第 <code>i</code> 个查询会将 <code>s</code> 中位于下标 <code>queryIndices[i]</code> 的字符更新为 <code>queryCharacters[i]</code> 。</p>

<p>返回一个长度为 <code>k</code> 的数组 <code>lengths</code> ，其中 <code>lengths[i]</code> 是在执行第 <code>i</code> 个查询 <strong>之后</strong> <code>s</code> 中仅由 <strong>单个字符重复</strong> 组成的 <strong>最长子字符串</strong> 的 <strong>长度</strong> <em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "babacc", queryCharacters = "bcb", queryIndices = [1,3,3]
<strong>输出：</strong>[3,3,4]
<strong>解释：</strong>
- 第 1 次查询更新后 s = "<em>b<strong>b</strong>b</em>acc" 。由单个字符重复组成的最长子字符串是 "bbb" ，长度为 3 。
- 第 2 次查询更新后 s = "bbb<em><strong>c</strong>cc</em>" 。由单个字符重复组成的最长子字符串是 "bbb" 或 "ccc"，长度为 3 。
- 第 3 次查询更新后 s = "<em>bbb<strong>b</strong></em>cc" 。由单个字符重复组成的最长子字符串是 "bbbb" ，长度为 4 。
因此，返回 [3,3,4] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abyzz", queryCharacters = "aa", queryIndices = [2,1]
<strong>输出：</strong>[2,3]
<strong>解释：</strong>
- 第 1 次查询更新后 s = "ab<strong>a</strong><em>zz</em>" 。由单个字符重复组成的最长子字符串是 "zz" ，长度为 2 。
- 第 2 次查询更新后 s = "<em>a<strong>a</strong>a</em>zz" 。由单个字符重复组成的最长子字符串是 "aaa" ，长度为 3 。
因此，返回 [2,3] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
	<li><code>k == queryCharacters.length == queryIndices.length</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>queryCharacters</code> 由小写英文字母组成</li>
	<li><code>0 &lt;= queryIndices[i] &lt; s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 每次单点改写后都要回答整串中「同一字符连续段」的最大长度。 $|s|$ 与询问次数均为 $10^5$，每次重扫或重建游程都会超时。单点修改只影响邻近游程，需要能在对数时间内合并左右信息。
>
> 线段树每个节点维护区间左端连续长 $\textit{lmx}$、右端连续长 $\textit{rmx}$、以及区间内最长连续长 $mx$。向上合并时，若左右子区间在中缝处字符相同，则可以拼出跨越中点的新段，并在整段被同字符填满时延长前缀或后缀。
>
> 修改落到叶子后沿路径 $\textit{pushup}$，再查询根节点的 $mx$。单次 $O(\log n)$，总时间 $O((n+q) \log n)$。

线段树将整个区间分割为多个不连续的子区间，子区间的数量不超过 $\log(\textit{width})$。更新某个元素的值，只需要更新 $\log(\textit{width})$ 个区间，并且这些区间都包含在一个包含该元素的大区间内。区间修改时，需要使用**懒标记**保证效率。

- 线段树的每个节点代表一个区间；
- 线段树具有唯一的根节点，代表的区间是整个统计范围，如 $[1, n]$；
- 线段树的每个叶子节点代表一个长度为 $1$ 的元区间 $[x, x]$；
- 对于每个内部节点 $[l, r]$，它的左儿子是 $[l, \textit{mid}]$，右儿子是 $[\textit{mid} + 1, r]$, 其中 $\textit{mid} = \frac{l + r}{2}$；

对于本题，线段树节点维护的信息有：

1. 前缀最长连续字符个数 $\textit{lmx}$；
1. 后缀最长连续字符个数 $\textit{rmx}$；
1. 区间最长连续字符个数 $mx$。
1. 区间左端点 $l$ 和右端点 $r$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n \log n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> After each single-character update we must report the longest run of the same letter. Both $|s|$ and the query count are $10^5$, so rescan or rebuild runs every time is too slow. An update only changes nearby runs; we need to merge left and right information in logarithmic time.
>
> Each segment-tree node stores the longest prefix run $\textit{lmx}$, suffix run $\textit{rmx}$, and interior run $mx$. When the characters at the middle seam match, a new run can cross the midpoint, and a fully uniform child can extend the parent's prefix or suffix.
>
> An update writes the leaf and $\textit{pushup}$ along the path; the answer is the root's $mx$. Each operation is $O(\log n)$.

The segment tree divides the entire interval into multiple non-continuous sub-intervals, and the number of sub-intervals does not exceed $\log(\textit{width})$. To update the value of an element, you only need to update $\log(\textit{width})$ intervals, and these intervals are all contained in a large interval that contains the element. When modifying the interval, you need to use **lazy tags** to ensure efficiency.

- Each node of the segment tree represents an interval;
- The segment tree has a unique root node, which represents the entire statistical range, such as $[1, n]$;
- Each leaf node of the segment tree represents an elementary interval of length $1$, $[x, x]$;
- For each internal node $[l, r]$, its left child is $[l, \textit{mid}]$, and the right child is $[\textit{mid} + 1, r]$, where $\textit{mid} = \frac{l + r}{2}$;

For this problem, the information maintained by the segment tree node includes:

1. The number of longest consecutive characters in the prefix, $\textit{lmx}$;
2. The number of longest consecutive characters in the suffix, $\textit{rmx}$;
3. The number of longest consecutive characters in the interval, $mx$.
4. The left endpoint $l$ and the right endpoint $r$ of the interval.

The time complexity is $O(n \log n)$, and the space complexity is $O(n \log n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与修改序列"]) --> A["构建线段树，节点维护 lmx、rmx 与区间最长 mx"]
    A --> B["读取单点修改 (idx, ch)，更新 s[idx] 并递归到叶子"]
    B --> C["回溯 pushup 合并左右子区间"]
    C --> D{"中缝字符 s[mid] = s[mid+1]?"}
    D -->|"是"| E["跨中点拼接更新 lmx、rmx 与 mx"]
    D -->|"否"| F["取左右区间 mx 较大值"]
    E --> G["记录根节点 tr[1].mx 到答案"]
    F --> G
    G --> B
    B -->|"全部查询完成"| Z(["返回每次修改后的答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2213 Longest Substring of One Repeating Character.js](./2213%20Longest%20Substring%20of%20One%20Repeating%20Character.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-substring-of-one-repeating-character/description/
 */

class Node {
    l;
    r;
    lmx;
    rmx;
    mx;
    constructor(l, r){
        this.l = l;
        this.r = r;
        this.lmx = 1;
        this.rmx = 1;
        this.mx = 1;
    }
}
class SegmentTree {
    s;
    tr;
    constructor(s){
        this.s = s.split('');
        this.tr = Array(s.length * 4).fill(null).map(()=>new Node(0, 0));
        this.build(1, 1, s.length);
    }
    build(u, l, r) {
        this.tr[u] = new Node(l, r);
        if (l === r) {
            return;
        }
        const mid = l + r >> 1;
        this.build(u << 1, l, mid);
        this.build(u << 1 | 1, mid + 1, r);
        this.pushup(u);
    }
    modify(u, x, v) {
        if (this.tr[u].l === x && this.tr[u].r === x) {
            this.s[x - 1] = v;
            return;
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        if (x <= mid) {
            this.modify(u << 1, x, v);
        } else {
            this.modify(u << 1 | 1, x, v);
        }
        this.pushup(u);
    }
    query(u, l, r) {
        if (this.tr[u].l >= l && this.tr[u].r <= r) {
            return this.tr[u].mx;
        }
        const mid = this.tr[u].l + this.tr[u].r >> 1;
        let ans = 0;
        if (r <= mid) {
            ans = this.query(u << 1, l, r);
        } else if (l > mid) {
            ans = Math.max(ans, this.query(u << 1 | 1, l, r));
        } else {
            ans = Math.max(this.query(u << 1, l, r), this.query(u << 1 | 1, l, r));
        }
        return ans;
    }
    pushup(u) {
        const root = this.tr[u];
        const left = this.tr[u << 1];
        const right = this.tr[u << 1 | 1];
        root.mx = Math.max(left.mx, right.mx);
        root.lmx = left.lmx;
        root.rmx = right.rmx;
        const a = left.r - left.l + 1;
        const b = right.r - right.l + 1;
        if (this.s[left.r - 1] === this.s[right.l - 1]) {
            if (left.lmx === a) {
                root.lmx += right.lmx;
            }
            if (right.rmx === b) {
                root.rmx += left.rmx;
            }
            root.mx = Math.max(root.mx, left.rmx + right.lmx);
        }
    }
}
/**
 * @param {string} s
 * @param {string} queryCharacters
 * @param {number[]} queryIndices
 * @return {number[]}
 */
function longestRepeating(s, queryCharacters, queryIndices) {
    const tree = new SegmentTree(s);
    const k = queryIndices.length;
    const ans = new Array(k);
    const n = s.length;
    for(let i = 0; i < k; ++i){
        const x = queryIndices[i] + 1;
        const v = queryCharacters[i];
        tree.modify(1, x, v);
        ans[i] = tree.query(1, 1, n);
    }
    return ans;
}
```

### Go

> 源码：[2213 Longest Substring of One Repeating Character.go](./2213%20Longest%20Substring%20of%20One%20Repeating%20Character.go)

```go
// @desc see:https://leetcode.com/problems/longest-substring-of-one-repeating-character/description/

type Node struct {
	l, r         int
	lmx, rmx, mx int
}

type SegmentTree struct {
	s  []byte
	tr []*Node
}

func NewNode(l, r int) *Node {
	return &Node{l: l, r: r, lmx: 1, rmx: 1, mx: 1}
}

func NewSegmentTree(s string) *SegmentTree {
	n := len(s)
	tree := &SegmentTree{s: []byte(s), tr: make([]*Node, n<<2)}
	tree.build(1, 1, n)
	return tree
}

func (tree *SegmentTree) build(u, l, r int) {
	tree.tr[u] = NewNode(l, r)
	if l == r {
		return
	}
	mid := (l + r) >> 1
	tree.build(u<<1, l, mid)
	tree.build(u<<1|1, mid+1, r)
	tree.pushup(u)
}

func (tree *SegmentTree) modify(u, x int, v byte) {
	if tree.tr[u].l == x && tree.tr[u].r == x {
		tree.s[x-1] = v
		return
	}
	mid := (tree.tr[u].l + tree.tr[u].r) >> 1
	if x <= mid {
		tree.modify(u<<1, x, v)
	} else {
		tree.modify(u<<1|1, x, v)
	}
	tree.pushup(u)
}

func (tree *SegmentTree) query(u, l, r int) int {
	if tree.tr[u].l >= l && tree.tr[u].r <= r {
		return tree.tr[u].mx
	}
	mid := (tree.tr[u].l + tree.tr[u].r) >> 1
	ans := 0
	if r <= mid {
		ans = tree.query(u<<1, l, r)
	} else if l > mid {
		ans = max(ans, tree.query(u<<1|1, l, r))
	} else {
		ans = max(tree.query(u<<1, l, r), tree.query(u<<1|1, l, r))
	}
	return ans
}

func (tree *SegmentTree) pushup(u int) {
	root := tree.tr[u]
	left := tree.tr[u<<1]
	right := tree.tr[u<<1|1]
	root.mx = max(left.mx, right.mx)
	root.lmx = left.lmx
	root.rmx = right.rmx
	a := left.r - left.l + 1
	b := right.r - right.l + 1
	if tree.s[left.r-1] == tree.s[right.l-1] {
		if left.lmx == a {
			root.lmx += right.lmx
		}
		if right.rmx == b {
			root.rmx += left.rmx
		}
		root.mx = max(root.mx, left.rmx+right.lmx)
	}
}

func longestRepeating(s string, queryCharacters string, queryIndices []int) (ans []int) {
	tree := NewSegmentTree(s)
	n := len(s)
	for i, v := range queryCharacters {
		x := queryIndices[i] + 1
		tree.modify(1, x, byte(v))
		ans = append(ans, tree.query(1, 1, n))
	}
	return
}
```

### Rust

> 源码：[2213 Longest Substring of One Repeating Character.rs](./2213%20Longest%20Substring%20of%20One%20Repeating%20Character.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-substring-of-one-repeating-character/description/

impl Solution {
    pub fn longest_repeating(
        s: String,
        query_characters: String,
        query_indices: Vec<i32>,
    ) -> Vec<i32> {
        struct Node {
            l: usize,
            r: usize,
            lmx: i32,
            rmx: i32,
            mx: i32,
        }

        struct SegmentTree {
            s: Vec<u8>,
            tr: Vec<Node>,
        }

        impl SegmentTree {
            fn new(s: String) -> Self {
                let n = s.len();
                let mut tree = Self {
                    s: s.into_bytes(),
                    tr: (0..n * 4 + 5)
                        .map(|_| Node {
                            l: 0,
                            r: 0,
                            lmx: 0,
                            rmx: 0,
                            mx: 0,
                        })
                        .collect(),
                };
                tree.build(1, 1, n);
                tree
            }

            fn build(&mut self, u: usize, l: usize, r: usize) {
                self.tr[u] = Node {
                    l,
                    r,
                    lmx: 1,
                    rmx: 1,
                    mx: 1,
                };

                if l == r {
                    return;
                }

                let mid = (l + r) >> 1;
                self.build(u << 1, l, mid);
                self.build(u << 1 | 1, mid + 1, r);
                self.pushup(u);
            }

            fn modify(&mut self, u: usize, x: usize, v: u8) {
                if self.tr[u].l == self.tr[u].r {
                    self.s[x - 1] = v;
                    return;
                }

                let mid = (self.tr[u].l + self.tr[u].r) >> 1;

                if x <= mid {
                    self.modify(u << 1, x, v);
                } else {
                    self.modify(u << 1 | 1, x, v);
                }

                self.pushup(u);
            }

            fn pushup(&mut self, u: usize) {
                let left = u << 1;
                let right = u << 1 | 1;

                let left_lmx = self.tr[left].lmx;
                let left_rmx = self.tr[left].rmx;
                let left_mx = self.tr[left].mx;
                let right_lmx = self.tr[right].lmx;
                let right_rmx = self.tr[right].rmx;
                let right_mx = self.tr[right].mx;

                self.tr[u].lmx = left_lmx;
                self.tr[u].rmx = right_rmx;
                self.tr[u].mx = left_mx.max(right_mx);

                let left_len = self.tr[left].r - self.tr[left].l + 1;
                let right_len = self.tr[right].r - self.tr[right].l + 1;

                if self.s[self.tr[left].r - 1] == self.s[self.tr[right].l - 1] {
                    if left_lmx as usize == left_len {
                        self.tr[u].lmx += right_lmx;
                    }

                    if right_rmx as usize == right_len {
                        self.tr[u].rmx += left_rmx;
                    }

                    self.tr[u].mx = self.tr[u].mx.max(left_rmx + right_lmx);
                }
            }

            fn query(&self) -> i32 {
                self.tr[1].mx
            }
        }

        let mut tree = SegmentTree::new(s);
        let mut ans = Vec::with_capacity(query_indices.len());

        for (x, v) in query_indices.iter().zip(query_characters.bytes()) {
            tree.modify(1, *x as usize + 1, v);
            ans.push(tree.query());
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2213](https://leetcode.cn/problems/longest-substring-of-one-repeating-character/description/) · [LeetCode #2213](https://leetcode.com/problems/longest-substring-of-one-repeating-character/description/)。
