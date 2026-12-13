# [3245. 交替组 III (Alternating Groups III)](https://leetcode.cn/problems/alternating-groups-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`数组`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/alternating-groups-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/alternating-groups-iii/description/) | 源码：[JavaScript](./3245%20Alternating%20Groups%20III.js) · [Go](./3245%20Alternating%20Groups%20III.go) · [Rust](./3245%20Alternating%20Groups%20III.rs)

## 题目描述

<p>给你一个整数数组 <code>colors</code> 和一个二维整数数组 <code>queries</code> 。<code>colors</code>表示一个由红色和蓝色瓷砖组成的环，第 <code>i</code>&nbsp;块瓷砖的颜色为&nbsp;<code>colors[i]</code>&nbsp;：</p>

<ul>
	<li><code>colors[i] == 0</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;块瓷砖的颜色是 <strong>红色</strong>&nbsp;。</li>
	<li><code>colors[i] == 1</code>&nbsp;表示第 <code>i</code>&nbsp;块瓷砖的颜色是 <strong>蓝色</strong>&nbsp;。</li>
</ul>

<p>环中连续若干块瓷砖的颜色如果是 <strong>交替</strong>&nbsp;颜色（也就是说这组瓷砖中除了第一块和最后一块瓷砖以外，中间瓷砖的颜色与它<strong>&nbsp;左边</strong>&nbsp;和 <strong>右边</strong>&nbsp;的颜色都不同），那么它被称为一个 <strong>交替组</strong>。</p>

<p>你需要处理两种类型的查询：</p>

<ul>
	<li><code>queries[i] = [1, size<sub>i</sub>]</code>，确定大小为<code>size<sub>i</sub></code>的<strong> </strong><strong>交替组</strong> 的数量。</li>
	<li><code>queries[i] = [2, index<sub>i</sub>, color<sub>i</sub>]</code>，将<code>colors[index<sub>i</sub>]</code>更改为<code>color<sub>i</sub></code>。</li>
</ul>

<p>返回数组 <code>answer</code>，数组中按顺序包含第一种类型查询的结果。</p>

<p><b>注意</b>&nbsp;，由于&nbsp;<code>colors</code>&nbsp;表示一个 <strong>环</strong>&nbsp;，<strong>第一块</strong>&nbsp;瓷砖和 <strong>最后一块</strong>&nbsp;瓷砖是相邻的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">colors = [0,1,1,0,1], queries = [[2,1,0],[1,4]]</span></p>

<p><strong>输出：</strong><span class="example-io">[2]</span></p>

<p><strong>解释：</strong></p>

<p>第一次查询：</p>

<p>将 <code>colors[1]</code> 改为 0。</p>

<p><img alt="" data-darkreader-inline-bgcolor="" data-darkreader-inline-bgimage="" src="./images/screenshot-from-2024-06-03-20-20-25.png" style="width: 150px; height: 150px; padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; --darkreader-inline-bgimage: initial; --darkreader-inline-bgcolor: #181a1b;" /></p>

<p>第二次查询：</p>

<p>统计大小为 4 的交替组的数量：</p>

<p><img alt="" data-darkreader-inline-bgcolor="" data-darkreader-inline-bgimage="" src="./images/screenshot-from-2024-06-03-20-25-02-2.png" style="width: 150px; height: 150px; padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; --darkreader-inline-bgimage: initial; --darkreader-inline-bgcolor: #181a1b;" /><img alt="" data-darkreader-inline-bgcolor="" data-darkreader-inline-bgimage="" src="./images/screenshot-from-2024-06-03-20-24-12.png" style="width: 150px; height: 150px; padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; --darkreader-inline-bgimage: initial; --darkreader-inline-bgcolor: #181a1b;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">colors = [0,0,1,0,1,1], queries = [[1,3],[2,3,0],[1,5]]</span></p>

<p><strong>输出：</strong><span class="example-io">[2,0]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" data-darkreader-inline-bgcolor="" data-darkreader-inline-bgimage="" src="./images/screenshot-from-2024-06-03-20-35-50.png" style="width: 150px; height: 150px; padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; --darkreader-inline-bgimage: initial; --darkreader-inline-bgcolor: #181a1b;" /></p>

<p>第一次查询：</p>

<p>统计大小为 3 的交替组的数量。</p>

<p><img alt="" data-darkreader-inline-bgcolor="" data-darkreader-inline-bgimage="" src="./images/screenshot-from-2024-06-03-20-37-13.png" style="width: 150px; height: 150px; padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; --darkreader-inline-bgimage: initial; --darkreader-inline-bgcolor: #181a1b;" /><img alt="" data-darkreader-inline-bgcolor="" data-darkreader-inline-bgimage="" src="./images/screenshot-from-2024-06-03-20-36-40.png" style="width: 150px; height: 150px; padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; --darkreader-inline-bgimage: initial; --darkreader-inline-bgcolor: #181a1b;" /></p>

<p>第二次查询：<code>colors</code>不变。</p>

<p>第三次查询：不存在大小为 5 的交替组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= colors.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= colors[i] &lt;= 1</code></li>
	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>queries[i][0] == 1</code> 或 <code>queries[i][0] == 2</code></li>
	<li>对于所有的<code>i</code>：
	<ul>
		<li><code>queries[i][0] == 1</code>： <code>queries[i].length == 2</code>, <code>3 &lt;= queries[i][1] &lt;= colors.length - 1</code></li>
		<li><code>queries[i][0] == 2</code>： <code>queries[i].length == 3</code>, <code>0 &lt;= queries[i][1] &lt;= colors.length - 1</code>, <code>0 &lt;= queries[i][2] &lt;= 1</code></li>
	</ul>
	</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 环上要支持改色，并查询长度为 $\textit{size}$ 的交替组个数。 $n,q\le 5\times 10^4$，每次按 I/II 的线性扫描会超时。交替组由极大交替段决定，改一点只影响邻近两段的拆合。
>
> 用有序集合维护段，并用树状数组按段长统计「长度为 $x$ 的段有多少」。查询 $\textit{size}$ 时，段长 $\ell$ 贡献 $\max(\ell-\textit{size}+1,0)$ 个组，前缀即可回答。题面暂无实现代码，思考依此段树/树状数组框架。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> On a ring we recolor tiles and count alternating groups of a given size. $n,q\le 5\times 10^4$, so a linear scan per query as in I/II is too slow. Groups are determined by maximal alternating runs; a recolor only splits or merges nearby runs.
>
> An ordered set stores runs and a Fenwick tree counts how many runs have each length. A query of size $s$ sums $\max(\ell-s+1,0)$ over run lengths, which a prefix can answer. There is no implementation in the tree yet; the reasoning follows this run plus Fenwick outline.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环形数组 colors 与 queries"]) --> A["识别极大连续交替色段存入有序集合"]
    A --> B["双树状数组按段长维护段数与长度和"]
    B --> C["遍历操作请求"]
    C --> D{"是否为改色操作?"}
    D -->|"是"| E["拆分或合并邻近交替段并更新集合与树状数组"]
    D -->|"否"| F["树状数组前缀查段长 ≥ size 的组数贡献"]
    E --> C
    F --> C
    C -->|"操作结束"| Z(["返回所有查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3245 Alternating Groups III.js](./3245%20Alternating%20Groups%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/alternating-groups-iii/description/
 */

/**
 * @param {number[]} colors
 * @param {number[][]} queries
 * @return {number[]}
 */
var numberOfAlternatingGroups = function(colors, queries) {
  const n = colors.length;
  const col = colors.slice();

  const bit1 = new Int32Array(n + 1);
  const bit2 = new Int32Array(n + 1);
  const setTree = new Int32Array(n + 1);
  let maxBit = 1;
  while ((maxBit << 1) <= n) maxBit <<= 1;

  function bitAdd(tree, i, val) {
    while (i <= n) {
      tree[i] += val;
      i += i & -i;
    }
  }

  function bitSum(tree, i) {
    let s = 0;
    while (i > 0) {
      s += tree[i];
      i -= i & -i;
    }
    return s;
  }

  function kth(k) {
    let idx = 0;
    for (let b = maxBit; b > 0; b >>= 1) {
      const next = idx + b;
      if (next <= n && setTree[next] < k) {
        idx = next;
        k -= setTree[next];
      }
    }
    return idx + 1;
  }

  let totalBreaks = 0;

  function update(i, d) {
    if (d === 1) {
      bitAdd(setTree, i + 1, 1);
      totalBreaks++;
      if (totalBreaks === 1) {
        bitAdd(bit1, n, 1);
        bitAdd(bit2, n, n);
        return;
      }
    }
    if (totalBreaks !== 1) {
      const rank = bitSum(setTree, i + 1);
      const prv = (rank === 1 ? kth(totalBreaks) : kth(rank - 1)) - 1;
      const nxt = (rank === totalBreaks ? kth(1) : kth(rank + 1)) - 1;
      const lOld = (nxt - prv + n - 1) % n + 1;
      const l1 = (i - prv + n) % n;
      const l2 = (nxt - i + n) % n;
      bitAdd(bit1, lOld, -d);
      bitAdd(bit2, lOld, -d * lOld);
      bitAdd(bit1, l1, d);
      bitAdd(bit2, l1, d * l1);
      bitAdd(bit1, l2, d);
      bitAdd(bit2, l2, d * l2);
    }
    if (d === -1) {
      if (totalBreaks === 1) {
        bitAdd(bit1, n, -1);
        bitAdd(bit2, n, -n);
      }
      bitAdd(setTree, i + 1, -1);
      totalBreaks--;
    }
  }

  for (let i = 0; i < n; i++) {
    if (col[i] === col[(i + 1) % n]) {
      update(i, 1);
    }
  }

  const res = [];
  for (let qIdx = 0; qIdx < queries.length; qIdx++) {
    const q = queries[qIdx];
    if (q[0] === 1) {
      const l = q[1];
      if (totalBreaks === 0) {
        res.push(n);
      } else {
        const cnt = bitSum(bit1, n) - bitSum(bit1, l - 1);
        const sum = bitSum(bit2, n) - bitSum(bit2, l - 1);
        res.push(sum - (l - 1) * cnt);
      }
    } else {
      const i = q[1];
      const c = q[2];
      if (col[i] === c) continue;
      col[i] = c;
      const prev = (i - 1 + n) % n;
      const next = (i + 1) % n;
      update(prev, col[i] === col[prev] ? 1 : -1);
      update(i, col[i] === col[next] ? 1 : -1);
    }
  }
  return res;
};
```

### Go

> 源码：[3245 Alternating Groups III.go](./3245%20Alternating%20Groups%20III.go)

```go
// @desc see:https://leetcode.com/problems/alternating-groups-iii/description/

func numberOfAlternatingGroups(colors []int, queries [][]int) []int {
	n := len(colors)
	col := make([]int, n)
	copy(col, colors)

	bit1 := make([]int, n+1)
	bit2 := make([]int, n+1)
	setTree := make([]int, n+1)
	maxBit := 1
	for (maxBit << 1) <= n {
		maxBit <<= 1
	}

	bitAdd := func(tree []int, i, val int) {
		for i <= n {
			tree[i] += val
			i += i & -i
		}
	}

	bitSum := func(tree []int, i int) int {
		s := 0
		for i > 0 {
			s += tree[i]
			i -= i & -i
		}
		return s
	}

	kth := func(k int) int {
		idx := 0
		for b := maxBit; b > 0; b >>= 1 {
			next := idx + b
			if next <= n && setTree[next] < k {
				idx = next
				k -= setTree[next]
			}
		}
		return idx + 1
	}

	totalBreaks := 0
	update := func(i, d int) {
		if d == 1 {
			bitAdd(setTree, i+1, 1)
			totalBreaks++
			if totalBreaks == 1 {
				bitAdd(bit1, n, 1)
				bitAdd(bit2, n, n)
				return
			}
		}
		if totalBreaks != 1 {
			rank := bitSum(setTree, i+1)
			var prv, nxt int
			if rank == 1 {
				prv = kth(totalBreaks) - 1
			} else {
				prv = kth(rank-1) - 1
			}
			if rank == totalBreaks {
				nxt = kth(1) - 1
			} else {
				nxt = kth(rank+1) - 1
			}
			lOld := (nxt-prv+n-1)%n + 1
			l1 := (i - prv + n) % n
			l2 := (nxt - i + n) % n
			bitAdd(bit1, lOld, -d)
			bitAdd(bit2, lOld, -d*lOld)
			bitAdd(bit1, l1, d)
			bitAdd(bit2, l1, d*l1)
			bitAdd(bit1, l2, d)
			bitAdd(bit2, l2, d*l2)
		}
		if d == -1 {
			if totalBreaks == 1 {
				bitAdd(bit1, n, -1)
				bitAdd(bit2, n, -n)
			}
			bitAdd(setTree, i+1, -1)
			totalBreaks--
		}
	}

	for i := 0; i < n; i++ {
		if col[i] == col[(i+1)%n] {
			update(i, 1)
		}
	}

	var res []int
	for _, q := range queries {
		if q[0] == 1 {
			l := q[1]
			if totalBreaks == 0 {
				res = append(res, n)
			} else {
				cnt := bitSum(bit1, n) - bitSum(bit1, l-1)
				sum := bitSum(bit2, n) - bitSum(bit2, l-1)
				res = append(res, sum-(l-1)*cnt)
			}
		} else {
			i, c := q[1], q[2]
			if col[i] == c {
				continue
			}
			col[i] = c
			prev := (i - 1 + n) % n
			next := (i + 1) % n
			if col[i] == col[prev] {
				update(prev, 1)
			} else {
				update(prev, -1)
			}
			if col[i] == col[next] {
				update(i, 1)
			} else {
				update(i, -1)
			}
		}
	}
	return res
}
```

### Rust

> 源码：[3245 Alternating Groups III.rs](./3245%20Alternating%20Groups%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/alternating-groups-iii/description/

impl Solution {
    pub fn number_of_alternating_groups(mut colors: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = colors.len();
        let mut max_bit = 1usize;
        while (max_bit << 1) <= n {
            max_bit <<= 1;
        }

        struct FenwickState {
            n: usize,
            max_bit: usize,
            bit1: Vec<i32>,
            bit2: Vec<i32>,
            set_tree: Vec<i32>,
            total_breaks: usize,
        }

        impl FenwickState {
            fn add(tree: &mut [i32], mut i: usize, val: i32) {
                while i < tree.len() {
                    tree[i] += val;
                    i += i & i.wrapping_neg();
                }
            }

            fn sum(tree: &[i32], mut i: usize) -> i32 {
                let mut s = 0;
                while i > 0 {
                    s += tree[i];
                    i -= i & i.wrapping_neg();
                }
                s
            }

            fn kth(&self, mut k: i32) -> usize {
                let mut idx = 0;
                let mut b = self.max_bit;
                while b > 0 {
                    let next = idx + b;
                    if next <= self.n && self.set_tree[next] < k {
                        idx = next;
                        k -= self.set_tree[next];
                    }
                    b >>= 1;
                }
                idx + 1
            }

            fn update(&mut self, i: usize, d: i32) {
                if d == 1 {
                    Self::add(&mut self.set_tree, i + 1, 1);
                    self.total_breaks += 1;
                    if self.total_breaks == 1 {
                        Self::add(&mut self.bit1, self.n, 1);
                        Self::add(&mut self.bit2, self.n, self.n as i32);
                        return;
                    }
                }
                if self.total_breaks != 1 {
                    let rank = Self::sum(&self.set_tree, i + 1) as usize;
                    let prv = if rank == 1 {
                        self.kth(self.total_breaks as i32)
                    } else {
                        self.kth((rank - 1) as i32)
                    } - 1;
                    let nxt = if rank == self.total_breaks {
                        self.kth(1)
                    } else {
                        self.kth((rank + 1) as i32)
                    } - 1;
                    let l_old = (nxt + self.n - prv - 1) % self.n + 1;
                    let l1 = (i + self.n - prv) % self.n;
                    let l2 = (nxt + self.n - i) % self.n;
                    Self::add(&mut self.bit1, l_old, -d);
                    Self::add(&mut self.bit2, l_old, -d * l_old as i32);
                    Self::add(&mut self.bit1, l1, d);
                    Self::add(&mut self.bit2, l1, d * l1 as i32);
                    Self::add(&mut self.bit1, l2, d);
                    Self::add(&mut self.bit2, l2, d * l2 as i32);
                }
                if d == -1 {
                    if self.total_breaks == 1 {
                        Self::add(&mut self.bit1, self.n, -1);
                        Self::add(&mut self.bit2, self.n, -(self.n as i32));
                    }
                    Self::add(&mut self.set_tree, i + 1, -1);
                    self.total_breaks -= 1;
                }
            }
        }

        let mut st = FenwickState {
            n,
            max_bit,
            bit1: vec![0; n + 1],
            bit2: vec![0; n + 1],
            set_tree: vec![0; n + 1],
            total_breaks: 0,
        };

        for i in 0..n {
            if colors[i] == colors[(i + 1) % n] {
                st.update(i, 1);
            }
        }

        let mut res = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let l = q[1] as usize;
                if st.total_breaks == 0 {
                    res.push(n as i32);
                } else {
                    let cnt = FenwickState::sum(&st.bit1, n) - FenwickState::sum(&st.bit1, l - 1);
                    let sum = FenwickState::sum(&st.bit2, n) - FenwickState::sum(&st.bit2, l - 1);
                    res.push(sum - (l as i32 - 1) * cnt);
                }
            } else {
                let i = q[1] as usize;
                let c = q[2];
                if colors[i] == c {
                    continue;
                }
                colors[i] = c;
                let prev = (i + n - 1) % n;
                let next = (i + 1) % n;
                st.update(prev, if colors[i] == colors[prev] { 1 } else { -1 });
                st.update(i, if colors[i] == colors[next] { 1 } else { -1 });
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3245](https://leetcode.cn/problems/alternating-groups-iii/description/) · [LeetCode #3245](https://leetcode.com/problems/alternating-groups-iii/description/)。
