# [952. 按公因数计算最大组件大小 (Largest Component Size by Common Factor)](https://leetcode.cn/problems/largest-component-size-by-common-factor/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`哈希表`、`数学`、`数论`、`质因数分解`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-component-size-by-common-factor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-component-size-by-common-factor/description/) | 源码：[JavaScript](./952%20Largest%20Component%20Size%20by%20Common%20Factor.js) · [Go](./952%20Largest%20Component%20Size%20by%20Common%20Factor.go) · [Rust](./952%20Largest%20Component%20Size%20by%20Common%20Factor.rs)

## 题目描述

<p>给定一个由不同正整数的组成的非空数组&nbsp;<code>nums</code> ，考虑下面的图：</p>

<ul>
	<li>有&nbsp;<code>nums.length</code>&nbsp;个节点，按从&nbsp;<code>nums[0]</code>&nbsp;到&nbsp;<code>nums[nums.length - 1]</code>&nbsp;标记；</li>
	<li>只有当&nbsp;<code>nums[i]</code>&nbsp;和&nbsp;<code>nums[j]</code>&nbsp;共用一个大于 1 的公因数时，<code>nums[i]</code>&nbsp;和&nbsp;<code>nums[j]</code>之间才有一条边。</li>
</ul>

<p>返回 <em>图中最大连通组件的大小</em> 。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<p><img src="./images/ex1.png" style="height: 97px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>nums = [4,6,15,35]
<strong>输出：</strong>4
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/ex2.png" style="height: 85px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>nums = [20,50,9,63]
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<p><img src="./images/ex3.png" style="height: 260px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>nums = [2,3,6,7,4,12,21,39]
<strong>输出：</strong>8
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code>&nbsp;中所有值都 <strong>不同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 并查集

> **思考**
>
> 有公因数大于 $1$ 的数相连，求最大连通块。两两求 $\gcd$ 为平方级， $n\le 2\times 10^4$ 不可行。把每个数与其所有因数在并查集中合并，同一因数的数自然连通。最后统计各数根结点的频数最大值。

利用“试除法”，对 $\textit{nums}$ 中的每个数 $v$ 分解因数，然后将每个因数 $i$ 与 $v$ 合并， $v / i$ 与 $v$ 合并。此过程用并查集来维护连通分量。

最后，遍历 $\textit{nums}$ 中每个数 $v$，找出所在的连通分量，出现次数最多的连通分量就是所求的答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Numbers sharing a factor greater than $1$ are connected; we want the largest component. Pairwise $\gcd$ is quadratic and too slow for $n\le 2\times 10^4$. Union each value with all of its factors so numbers that share a factor meet. The answer is the highest frequency among the roots of the input values.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["按最大值初始化并查集"]
    A --> B["遍历每个数 v, 试除法枚举因数 d (2..√v)"]
    B --> C{"v 能被 d 整除?"}
    C -->|"是"| D["在并查集中合并 v 与 d 及 v/d"]
    C -->|"否"| B
    D --> E["遍历 nums 统计各数所在根的频次"]
    E --> Z(["返回最大连通组件大小"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[952 Largest Component Size by Common Factor.js](./952%20Largest%20Component%20Size%20by%20Common%20Factor.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-component-size-by-common-factor/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var largestComponentSize = function(nums) {
  const max = Math.max(...nums);
  const parent = new Array(max + 1).fill().map((_, i) => i);
  const rank = new Array(max + 1).fill(0);

  for (const num of nums) {
    for (let factor = 2; factor * factor <= num; factor++) {
      if (num % factor === 0) {
        union(parent, rank, num, factor);
        union(parent, rank, num, num / factor);
      }
    }
  }

  const map = new Map();
  let result = 0;

  for (const num of nums) {
    const root = find(parent, num);
    map.set(root, (map.get(root) || 0) + 1);
    result = Math.max(result, map.get(root));
  }

  return result;

  function find(parent, x) {
    if (parent[x] !== x) {
      parent[x] = find(parent, parent[x]);
    }
    return parent[x];
  }

  function union(parent, rank, x, y) {
    const rootX = find(parent, x);
    const rootY = find(parent, y);
    if (rootX !== rootY) {
      if (rank[rootX] < rank[rootY]) {
        parent[rootX] = rootY;
      } else if (rank[rootX] > rank[rootY]) {
        parent[rootY] = rootX;
      } else {
        parent[rootY] = rootX;
        rank[rootX]++;
      }
    }
  }
};
```

### Go

> 源码：[952 Largest Component Size by Common Factor.go](./952%20Largest%20Component%20Size%20by%20Common%20Factor.go)

```go
// @desc see:https://leetcode.com/problems/largest-component-size-by-common-factor/description/

func largestComponentSize(nums []int) int {
	m := slices.Max(nums)
	p := make([]int, m+1)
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
	union := func(a, b int) {
		pa, pb := find(a), find(b)
		if pa != pb {
			p[pa] = pb
		}
	}
	for _, v := range nums {
		i := 2
		for i <= v/i {
			if v%i == 0 {
				union(v, i)
				union(v, v/i)
			}
			i++
		}
	}
	cnt := make([]int, m+1)
	for _, v := range nums {
		t := find(v)
		cnt[t]++
	}
	return slices.Max(cnt)
}
```

### Rust

> 源码：[952 Largest Component Size by Common Factor.rs](./952%20Largest%20Component%20Size%20by%20Common%20Factor.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-component-size-by-common-factor/description/

use std::cmp::Ordering;
use std::collections::HashMap;
use std::num::{NonZeroU16, NonZeroU32};

macro_rules! primes_list {
    ($($x:expr,)*) => { [$(NonZeroU16::new($x).unwrap(),)*] };
}

impl Solution {
    fn get_prime_factors(mut value: u32, mut f: impl FnMut(u32)) {
        let primes = primes_list![
            2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103,
            107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223,
            227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313,
        ];

        for &prime in &primes {
            let prime = NonZeroU32::from(prime);

            if prime.get() <= value {
                if value % prime == 0 {
                    f(prime.get());

                    value /= prime;

                    while value % prime == 0 {
                        value /= prime;
                    }
                }
            } else {
                break;
            }
        }

        if value != 1 {
            f(value);
        }
    }

    fn find_root(nodes: &mut [(u16, u16, u16)], node: u16) -> (u16, u16, u16) {
        let (parent, rank, size) = nodes[usize::from(node)];

        if parent == u16::MAX {
            (node, rank, size)
        } else {
            let (root, root_rank, root_size) = Self::find_root(nodes, parent);

            nodes[usize::from(node)].0 = root;

            (root, root_rank, root_size)
        }
    }

    pub fn largest_component_size(nums: Vec<i32>) -> i32 {
        // Build relations.

        let n = nums.len();
        let mut numbers_by_factors = HashMap::new();

        for (id, num) in (0..).zip(nums) {
            Self::get_prime_factors(num.cast_unsigned(), |factor| {
                numbers_by_factors
                    .entry(factor)
                    .and_modify(|numbers| Vec::push(numbers, id))
                    .or_insert_with(|| vec![id]);
            });
        }

        // Union find.

        let mut nodes = vec![(u16::MAX, 0_u16, 1_u16); n]; // [(parent, rank, size)];
        let mut result = 1;

        for numbers in numbers_by_factors.values() {
            let (&x, rest) = numbers.split_first().unwrap();
            let (mut x_root, mut x_rank, mut x_size) = Self::find_root(&mut nodes, x);

            for &y in rest {
                let (y_root, y_rank, y_size) = Self::find_root(&mut nodes, y);

                if y_root != x_root {
                    match y_rank.cmp(&x_rank) {
                        Ordering::Less => {
                            nodes[usize::from(y_root)].0 = x_root;
                            nodes[usize::from(x_root)].2 += y_size;
                        }
                        Ordering::Equal => {
                            nodes[usize::from(y_root)].0 = x_root;

                            let x_node = &mut nodes[usize::from(x_root)];

                            x_node.1 += 1;
                            x_node.2 += y_size;
                            x_rank += 1;
                        }
                        Ordering::Greater => {
                            nodes[usize::from(x_root)].0 = y_root;
                            nodes[usize::from(y_root)].2 += x_size;

                            x_root = y_root;
                            x_rank = y_rank;
                        }
                    }

                    x_size += y_size;
                }
            }

            result = result.max(x_size);
        }

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #952](https://leetcode.cn/problems/largest-component-size-by-common-factor/description/) · [LeetCode #952](https://leetcode.com/problems/largest-component-size-by-common-factor/description/)。
