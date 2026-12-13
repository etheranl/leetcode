# [2709. 最大公约数遍历 (Greatest Common Divisor Traversal)](https://leetcode.cn/problems/greatest-common-divisor-traversal/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`数学`、`最大公约数`、`数论`、`质因数分解`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/greatest-common-divisor-traversal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/greatest-common-divisor-traversal/description/) | 源码：[JavaScript](./2709%20Greatest%20Common%20Divisor%20Traversal.js) · [Go](./2709%20Greatest%20Common%20Divisor%20Traversal.go) · [Rust](./2709%20Greatest%20Common%20Divisor%20Traversal.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，你可以在一些下标之间遍历。对于两个下标&nbsp;<code>i</code>&nbsp;和&nbsp;<code>j</code>（<code>i != j</code>），当且仅当&nbsp;<code>gcd(nums[i], nums[j]) &gt; 1</code>&nbsp;时，我们可以在两个下标之间通行，其中&nbsp;<code>gcd</code>&nbsp;是两个数的 <strong>最大公约数</strong>&nbsp;。</p>

<p>你需要判断 <code>nums</code>&nbsp;数组中&nbsp;<strong>任意&nbsp;</strong>两个满足 <code>i &lt; j</code>&nbsp;的下标&nbsp;<code>i</code>&nbsp;和&nbsp;<code>j</code> ，是否存在若干次通行可以从 <code>i</code>&nbsp;遍历到 <code>j</code>&nbsp;。</p>

<p>如果任意满足条件的下标对都可以遍历，那么返回 <code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,3,6]
<b>输出：</b>true
<b>解释：</b>这个例子中，总共有 3 个下标对：(0, 1) ，(0, 2) 和 (1, 2) 。
从下标 0 到下标 1 ，我们可以遍历 0 -&gt; 2 -&gt; 1 ，我们可以从下标 0 到 2 是因为 gcd(nums[0], nums[2]) = gcd(2, 6) = 2 &gt; 1 ，从下标 2 到 1 是因为 gcd(nums[2], nums[1]) = gcd(6, 3) = 3 &gt; 1 。
从下标 0 到下标 2 ，我们可以直接遍历，因为 gcd(nums[0], nums[2]) = gcd(2, 6) = 2 &gt; 1 。同理，我们也可以从下标 1 到 2 因为 gcd(nums[1], nums[2]) = gcd(3, 6) = 3 &gt; 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [3,9,5]
<b>输出：</b>false
<b>解释：</b>我们没法从下标 0 到 2 ，所以返回 false 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [4,3,12,8]
<b>输出：</b>true
<b>解释：</b>总共有 6 个下标对：(0, 1) ，(0, 2) ，(0, 3) ，(1, 2) ，(1, 3) 和 (2, 3) 。所有下标对之间都存在可行的遍历，所以返回 true 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两下标可通行当且仅当对应值的最大公因数大于 $1$，问整张图是否连通。 $n$ 与值域均为 $10^5$，两两求 $\gcd$ 不可行。
>
> 共享质因数的下标落在同一连通块。预处理每个数的质因子，把下标 $i$ 与因子 $p$ 对应的虚点合并；全部下标若同属一个并查集根，则任意两点可达。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Indices $i$ and $j$ are adjacent iff $\gcd(\textit{nums}[i], \textit{nums}[j])>1$, and we ask whether the whole graph is connected. Both $n$ and the value bound are $10^5$, so pairwise gcds are impossible.
>
> Indices that share a prime factor lie in the same component. After listing prime factors, union index $i$ with a virtual node for each factor $p$. If every index shares one root, every pair is reachable.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A{"数组长度 == 1?"}
    A -->|"是"| Z1(["直接返回 true"])
    A -->|"否"| B["初始化并查集与质因子首次出现映射"]
    B --> C["遍历 nums[i] 并分解质因子 p"]
    C --> D["将下标 i 与质因子 p 对应集合合并"]
    D --> E{"所有元素均属同一连通分量?"}
    E -->|"是"| Z2(["返回 true"])
    E -->|"否"| Z3(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2709 Greatest Common Divisor Traversal.js](./2709%20Greatest%20Common%20Divisor%20Traversal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/greatest-common-divisor-traversal/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canTraverseAllPairs = function(nums) {
  if (nums.length === 1) return true;
  const n = nums.length;
  const maxNum = Math.max(...nums);
  const parent = new Array(maxNum + 1).fill().map((_, i) => i);
  const rank = new Array(maxNum + 1).fill(0);

  const primeToIndex = new Map();
  for (let i = 0; i < n; i++) {
    if (nums[i] === 1) return false;
    const factors = getPrimeFactors(nums[i]);
    for (const prime of factors) {
      if (primeToIndex.has(prime)) {
        union(primeToIndex.get(prime), i);
      } else {
        primeToIndex.set(prime, i);
      }
    }
  }

  const root = find(0);
  for (let i = 1; i < n; i++) {
    if (find(i) !== root) return false;
  }

  return true;

  function find(x) {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x, y) {
    const px = find(x);
    const py = find(y);
    if (px === py) return;
    if (rank[px] < rank[py]) {
      parent[px] = py;
    } else if (rank[px] > rank[py]) {
      parent[py] = px;
    } else {
      parent[py] = px;
      rank[px]++;
    }
  }

  function getPrimeFactors(num) {
    const factors = [];
    for (let i = 2; i * i <= num; i++) {
      if (num % i === 0) {
        factors.push(i);
        while (num % i === 0) num /= i;
      }
    }
    if (num > 1) factors.push(num);
    return factors;
  }
};
```

### Go

> 源码：[2709 Greatest Common Divisor Traversal.go](./2709%20Greatest%20Common%20Divisor%20Traversal.go)

```go
// @desc see:https://leetcode.com/problems/greatest-common-divisor-traversal/description/

const mx = 100010

var p = make([][]int, mx)

func init() {
	for x := 1; x < mx; x++ {
		v := x
		i := 2
		for i <= v/i {
			if v%i == 0 {
				p[x] = append(p[x], i)
				for v%i == 0 {
					v /= i
				}
			}
			i++
		}
		if v > 1 {
			p[x] = append(p[x], v)
		}
	}
}

type unionFind struct {
	p, size []int
}

func newUnionFind(n int) *unionFind {
	p := make([]int, n)
	size := make([]int, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	return &unionFind{p, size}
}

func (uf *unionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *unionFind) union(a, b int) bool {
	pa, pb := uf.find(a), uf.find(b)
	if pa == pb {
		return false
	}
	if uf.size[pa] > uf.size[pb] {
		uf.p[pb] = pa
		uf.size[pa] += uf.size[pb]
	} else {
		uf.p[pa] = pb
		uf.size[pb] += uf.size[pa]
	}
	return true
}

func canTraverseAllPairs(nums []int) bool {
	m := slices.Max(nums)
	n := len(nums)
	uf := newUnionFind(m + n + 1)
	for i, x := range nums {
		for _, j := range p[x] {
			uf.union(i, j+n)
		}
	}
	s := map[int]bool{}
	for i := 0; i < n; i++ {
		s[uf.find(i)] = true
	}
	return len(s) == 1
}
```

### Rust

> 源码：[2709 Greatest Common Divisor Traversal.rs](./2709%20Greatest%20Common%20Divisor%20Traversal.rs)

```rust
// @desc see:https://leetcode.com/problems/greatest-common-divisor-traversal/description/

impl Solution {
    pub fn can_traverse_all_pairs(nums: Vec<i32>) -> bool {
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2709](https://leetcode.cn/problems/greatest-common-divisor-traversal/description/) · [LeetCode #2709](https://leetcode.com/problems/greatest-common-divisor-traversal/description/)。
