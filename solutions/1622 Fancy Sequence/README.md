# [1622. 奇妙序列 (Fancy Sequence)](https://leetcode.cn/problems/fancy-sequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`线段树`、`数学`、`数论`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/fancy-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fancy-sequence/description/) | 源码：[JavaScript](./1622%20Fancy%20Sequence.js) · [Go](./1622%20Fancy%20Sequence.go) · [Rust](./1622%20Fancy%20Sequence.rs)

## 题目描述

<p>请你实现三个 API <code>append</code>，<code>addAll</code> 和 <code>multAll</code> 来实现奇妙序列。</p>

<p>请实现 <code>Fancy</code> 类 ：</p>

<ul>
	<li><code>Fancy()</code> 初始化一个空序列对象。</li>
	<li><code>void append(val)</code> 将整数 <code>val</code> 添加在序列末尾。</li>
	<li><code>void addAll(inc)</code> 将所有序列中的现有数值都增加 <code>inc</code> 。</li>
	<li><code>void multAll(m)</code> 将序列中的所有现有数值都乘以整数 <code>m</code> 。</li>
	<li><code>int getIndex(idx)</code> 得到下标为 <code>idx</code> 处的数值（下标从 0 开始），并将结果对 <code>10<sup>9</sup> + 7</code> 取余。如果下标大于等于序列的长度，请返回 <code>-1</code> 。</li>
</ul>

<p> </p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["Fancy", "append", "addAll", "append", "multAll", "getIndex", "addAll", "append", "multAll", "getIndex", "getIndex", "getIndex"]
[[], [2], [3], [7], [2], [0], [3], [10], [2], [0], [1], [2]]
<strong>输出：</strong>
[null, null, null, null, null, 10, null, null, null, 26, 34, 20]

<strong>解释：</strong>
Fancy fancy = new Fancy();
fancy.append(2);   // 奇妙序列：[2]
fancy.addAll(3);   // 奇妙序列：[2+3] -> [5]
fancy.append(7);   // 奇妙序列：[5, 7]
fancy.multAll(2);  // 奇妙序列：[5*2, 7*2] -> [10, 14]
fancy.getIndex(0); // 返回 10
fancy.addAll(3);   // 奇妙序列：[10+3, 14+3] -> [13, 17]
fancy.append(10);  // 奇妙序列：[13, 17, 10]
fancy.multAll(2);  // 奇妙序列：[13*2, 17*2, 10*2] -> [26, 34, 20]
fancy.getIndex(0); // 返回 26
fancy.getIndex(1); // 返回 34
fancy.getIndex(2); // 返回 20
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= val, inc, m <= 100</code></li>
	<li><code>0 <= idx <= 10<sup>5</sup></code></li>
	<li>总共最多会有 <code>10<sup>5</sup></code> 次对 <code>append</code>，<code>addAll</code>，<code>multAll</code> 和 <code>getIndex</code> 的调用。</li>
</ul>

## 解题思路（中文）

### 方法一：线段树

> **思考**
>
> 题目要在序列末尾不断加入新数，还要对当前所有数一起做加法或乘法，再查某一个位置。操作最多 $10^5$ 次，每次把整个序列扫一遍会超时。
>
> 加法和乘法都作用在「已经加入的那一段」上，查询又只问一个点，可以用线段树来做区间修改。每个结点记下这段的和，以及还没传给子结点的乘法和加法；真正往下走时再传下去。
>
> 序列最长 $10^5$，按 $[1,10^5]$ 动态开点即可。`append` 改一个点，`addAll` 和 `multAll` 改当前前缀，`getIndex` 查一个点，答案对 $10^9+7$ 取模。

根据题目描述，`append` 在序列末尾加入一个数，`addAll` 给当前所有数加上同一个值，`multAll` 给当前所有数乘上同一个值，`getIndex` 查询某个位置的数。这就是区间加、区间乘和单点查询，可以用线段树维护。

我们给每个结点记录以下信息：

- `v`：这个区间里所有数的和；
- `mul`：还没下传给子结点的乘法，初始为 $1$；
- `add`：还没下传给子结点的加法，初始为 $0$。

这两个标记的含义是：区间里每个数都要先乘上 `mul`，再加上 `add`。如果同一段上先后做了两次修改，不必真的改到叶子，可以把标记合并成一次。设第一次是「乘 $m_1$ 再加 $a_1$」，第二次是「乘 $m_2$ 再加 $a_2$」，那么：

$$
(x \cdot m_1 + a_1)\cdot m_2 + a_2 = x\cdot (m_1 m_2) + (a_1 m_2 + a_2)
$$

也就是新的乘法是 $m_1 m_2$，新的加法是 $a_1 m_2 + a_2$。

因此，给一段乘上 $m$ 时，结点的 `v`、`mul`、`add` 都乘上 $m$；给一段加上 $\textit{inc}$ 时，`v` 加上「区间长度 $\times \textit{inc}$」，`add` 加上 $\textit{inc}$。下传给左右儿子时，按同样的规则先乘后加。代码里把加和乘写成同一次操作：只加相当于「乘 $1$ 再加 $\textit{inc}$」，只乘相当于「乘 $m$ 再加 $0$」。

下标从 $1$ 开始，序列长度不超过 $10^5$，我们按 $[1,10^5]$ 动态开点（用到某个结点时再创建）。`append` 时先让 $n$ 加一，再在位置 $n$ 上加上 $\textit{val}$；`addAll` 和 `multAll` 修改区间 $[1,n]$；`getIndex` 查询位置 $\textit{idx}+1$。所有运算对 $10^9+7$ 取模。

时间复杂度 $O(m \log n)$，空间复杂度 $O(m \log n)$。其中 $m$ 为操作次数， $n$ 为序列长度的上界 $10^5$。

## Solution Explanation (English)

### Solution 1: Segment Tree

> **Thinking**
>
> We keep appending values, then add or multiply every value already in the sequence, and query one index. There are up to $10^5$ operations, so scanning the whole sequence each time is too slow.
>
> Both updates hit the prefix that is already present, and a query asks for a single position, so a segment tree fits. Each node stores the range sum and the pending multiply and add that have not been pushed to its children.
>
> The length is at most $10^5$, so we create nodes on demand over $[1,10^5]$. `append` updates one point, `addAll` and `multAll` update the current prefix, and `getIndex` reads one point, all modulo $10^9+7$.

By the problem statement, `append` inserts a number at the end, `addAll` adds the same value to every current number, `multAll` multiplies every current number by the same value, and `getIndex` reads one position. That is range add, range multiply, and a point query, which a segment tree can maintain.

Each node stores:

- `v`: the sum of the numbers in this range;
- `mul`: a pending multiply not yet pushed to the children, initially $1$;
- `add`: a pending add not yet pushed to the children, initially $0$.

The two tags mean: every number in the range should first be multiplied by `mul`, then increased by `add`. If two updates land on the same range, we merge the tags instead of walking to the leaves. After “multiply by $m_1$ then add $a_1$” and “multiply by $m_2$ then add $a_2$”:

$$
(x \cdot m_1 + a_1)\cdot m_2 + a_2 = x\cdot (m_1 m_2) + (a_1 m_2 + a_2)
$$

so the new multiply is $m_1 m_2$ and the new add is $a_1 m_2 + a_2$.

Hence, multiplying a range by $m$ multiplies the node’s `v`, `mul`, and `add` by $m$; adding $\textit{inc}$ increases `v` by $\textit{length} \times \textit{inc}$ and `add` by $\textit{inc}$. Pushing down applies the same “multiply then add” rule to both children. In the code, add and multiply are one operation: add-only is “multiply by $1$ then add $\textit{inc}$”, and multiply-only is “multiply by $m$ then add $0$”.

Indices are $1$-based and the length is at most $10^5$, so we create nodes over $[1,10^5]$ on demand. `append` increments $n$ and adds $\textit{val}$ at position $n$; `addAll` and `multAll` update $[1,n]$; `getIndex` queries position $\textit{idx}+1$. All arithmetic is modulo $10^9+7$.

The time complexity is $O(m \log n)$, and the space complexity is $O(m \log n)$, where $m$ is the number of operations and $n \le 10^5$ is the length bound.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["接收操作序列"]) --> A["建区间 [1, 1e5+1] 动态开点线段树与懒标记 mul, add"]
    A --> B{"判断当前操作类型"}
    B -->|"append(val)"| C["长度 len 加 1 并单点写入 val"]
    B -->|"addAll(inc)"| D["对前缀 [1, len] 更新加法懒标记"]
    B -->|"multAll(m)"| E["对前缀 [1, len] 乘以 m 并同步缩放 add"]
    B -->|"getIndex(idx)"| F["下传懒标记并单点查询返回结果模 M"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1622 Fancy Sequence.js](./1622%20Fancy%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/fancy-sequence/description/
 */

const mod = BigInt(1e9 + 7);
class Node {
    left = null;
    right = null;
    l;
    r;
    mid;
    v = 0n;
    add = 0n;
    mul = 1n;
    constructor(l, r){
        this.l = l;
        this.r = r;
        this.mid = l + r >> 1;
    }
}
class SegmentTree {
    root = new Node(1, 1e5 + 1);
    modify(l, r, mul, add, node = this.root) {
        if (l > r) {
            return;
        }
        if (node.l >= l && node.r <= r) {
            this.apply(node, mul, add);
            return;
        }
        this.pushdown(node);
        if (l <= node.mid) {
            this.modify(l, r, mul, add, node.left);
        }
        if (r > node.mid) {
            this.modify(l, r, mul, add, node.right);
        }
        this.pushup(node);
    }
    query(l, r, node = this.root) {
        if (l > r) {
            return 0n;
        }
        if (node.l >= l && node.r <= r) {
            return node.v;
        }
        this.pushdown(node);
        let v = 0n;
        if (l <= node.mid) {
            v = (v + this.query(l, r, node.left)) % mod;
        }
        if (r > node.mid) {
            v = (v + this.query(l, r, node.right)) % mod;
        }
        return v;
    }
    apply(node, mul, add) {
        node.v = (node.v * mul + BigInt(node.r - node.l + 1) * add) % mod;
        node.add = (node.add * mul + add) % mod;
        node.mul = node.mul * mul % mod;
    }
    pushup(node) {
        node.v = (node.left.v + node.right.v) % mod;
    }
    pushdown(node) {
        node.left ??= new Node(node.l, node.mid);
        node.right ??= new Node(node.mid + 1, node.r);
        if (node.add !== 0n || node.mul !== 1n) {
            this.apply(node.left, node.mul, node.add);
            this.apply(node.right, node.mul, node.add);
            node.add = 0n;
            node.mul = 1n;
        }
    }
}
class Fancy {
    n = 0;
    tree = new SegmentTree();
    append(val) {
        this.n++;
        this.tree.modify(this.n, this.n, 1n, BigInt(val));
    }
    addAll(inc) {
        this.tree.modify(1, this.n, 1n, BigInt(inc));
    }
    multAll(m) {
        this.tree.modify(1, this.n, BigInt(m), 0n);
    }
    getIndex(idx) {
        return idx >= this.n ? -1 : Number(this.tree.query(idx + 1, idx + 1));
    }
}
```

### Go

> 源码：[1622 Fancy Sequence.go](./1622%20Fancy%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/fancy-sequence/description/

const mod int64 = 1e9 + 7

type node struct {
	left, right *node
	l, r, mid   int
	v, add, mul int64
}

func newNode(l, r int) *node {
	return &node{l: l, r: r, mid: (l + r) >> 1, mul: 1}
}

type segmentTree struct{ root *node }

func newSegmentTree() *segmentTree {
	return &segmentTree{root: newNode(1, 100001)}
}

func (t *segmentTree) modify(l, r int, mul, add int64, o *node) {
	if l > r {
		return
	}
	if o.l >= l && o.r <= r {
		t.apply(o, mul, add)
		return
	}
	t.pushdown(o)
	if l <= o.mid {
		t.modify(l, r, mul, add, o.left)
	}
	if r > o.mid {
		t.modify(l, r, mul, add, o.right)
	}
	t.pushup(o)
}

func (t *segmentTree) query(l, r int, o *node) int64 {
	if l > r {
		return 0
	}
	if o.l >= l && o.r <= r {
		return o.v
	}
	t.pushdown(o)
	var v int64
	if l <= o.mid {
		v = (v + t.query(l, r, o.left)) % mod
	}
	if r > o.mid {
		v = (v + t.query(l, r, o.right)) % mod
	}
	return v
}

func (t *segmentTree) apply(o *node, mul, add int64) {
	o.v = (o.v*mul + int64(o.r-o.l+1)*add) % mod
	o.add = (o.add*mul + add) % mod
	o.mul = o.mul * mul % mod
}

func (t *segmentTree) pushup(o *node) {
	o.v = (o.left.v + o.right.v) % mod
}

func (t *segmentTree) pushdown(o *node) {
	if o.left == nil {
		o.left = newNode(o.l, o.mid)
	}
	if o.right == nil {
		o.right = newNode(o.mid+1, o.r)
	}
	if o.add != 0 || o.mul != 1 {
		t.apply(o.left, o.mul, o.add)
		t.apply(o.right, o.mul, o.add)
		o.add, o.mul = 0, 1
	}
}

type Fancy struct {
	n    int
	tree *segmentTree
}

func Constructor() Fancy {
	return Fancy{tree: newSegmentTree()}
}

func (f *Fancy) Append(val int) {
	f.n++
	f.tree.modify(f.n, f.n, 1, int64(val), f.tree.root)
}

func (f *Fancy) AddAll(inc int) {
	f.tree.modify(1, f.n, 1, int64(inc), f.tree.root)
}

func (f *Fancy) MultAll(m int) {
	f.tree.modify(1, f.n, int64(m), 0, f.tree.root)
}

func (f *Fancy) GetIndex(idx int) int {
	if idx >= f.n {
		return -1
	}
	return int(f.tree.query(idx+1, idx+1, f.tree.root))
}
```

### Rust

> 源码：[1622 Fancy Sequence.rs](./1622%20Fancy%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/fancy-sequence/description/

struct State {
    val: u32,
    acc_index: u32,
    acc_mul: u32,
    acc_inc: u32,
}

pub struct Fancy {
    states: Vec<State>,
    mul: u32,
    inc: u32,
    stack_buffer: Vec<u32>,
}

impl Fancy {
    const MODULUS: u64 = 1_000_000_007;

    fn new() -> Self {
        Self {
            states: Vec::new(),
            mul: 1,
            inc: 0,
            stack_buffer: Vec::new(),
        }
    }

    fn append(&mut self, val: i32) {
        let index = self.states.len() as u32 + 1;

        self.states.push(State {
            val: val.cast_unsigned(),
            acc_index: index,
            acc_mul: self.mul,
            acc_inc: self.inc,
        });

        self.mul = 1;
        self.inc = 0;
    }

    fn add_all(&mut self, inc: i32) {
        let modulus = Self::MODULUS as _;

        self.inc += inc.cast_unsigned();

        if self.inc >= modulus {
            self.inc -= modulus;
        }
    }

    fn mult_all(&mut self, m: i32) {
        let m = u64::from(m.cast_unsigned());

        self.mul = (u64::from(self.mul) * m % Self::MODULUS) as _;
        self.inc = (u64::from(self.inc) * m % Self::MODULUS) as _;
    }

    fn get_index(&mut self, idx: i32) -> i32 {
        let states = self.states.as_mut_slice();
        let latest_acc_index = states.len() as _;
        let idx = idx.cast_unsigned() as usize;

        if let Some(value) = states.get(idx).map(|state| u64::from(state.val)) {
            let mut op_index = idx + 1;

            let result = if let Some(mut state) = states.get_mut(op_index) {
                let stack = &mut self.stack_buffer;
                let mut acc_mul;
                let mut acc_inc;

                'outer: loop {
                    if state.acc_index < latest_acc_index {
                        stack.push(op_index as _);

                        op_index = state.acc_index as _;
                        state = &mut states[op_index];
                    } else {
                        loop {
                            acc_mul = u64::from(state.acc_mul);
                            acc_inc = u64::from(state.acc_inc);

                            if let Some(top_index) = stack.pop() {
                                op_index = top_index as _;
                                state = &mut states[op_index];

                                state.acc_index = latest_acc_index;
                                state.acc_mul = (u64::from(state.acc_mul) * acc_mul % Self::MODULUS) as _;
                                state.acc_inc = ((u64::from(state.acc_inc) * acc_mul + acc_inc) % Self::MODULUS) as _;
                            } else {
                                break 'outer;
                            }
                        }
                    }
                }

                (value * acc_mul + acc_inc) % Self::MODULUS
            } else {
                value
            };

            ((result * u64::from(self.mul) + u64::from(self.inc)) % Self::MODULUS) as _
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1622](https://leetcode.cn/problems/fancy-sequence/description/) · [LeetCode #1622](https://leetcode.com/problems/fancy-sequence/description/)。
