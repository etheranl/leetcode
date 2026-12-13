# [3378. 统计最小公倍数图中的连通块数目 (Count Connected Components in LCM Graph)](https://leetcode.cn/problems/count-connected-components-in-lcm-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`哈希表`、`数学`、`最大公约数`、`数论`、`欧几里得算法`、`最小公倍数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-connected-components-in-lcm-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-connected-components-in-lcm-graph/description/) | 源码：[JavaScript](./3378%20Count%20Connected%20Components%20in%20LCM%20Graph.js) · [Go](./3378%20Count%20Connected%20Components%20in%20LCM%20Graph.go) · [Rust](./3378%20Count%20Connected%20Components%20in%20LCM%20Graph.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>正</strong>&nbsp;整数&nbsp;<code>threshold</code>&nbsp;。</p>

<p>有一张 <code>n</code>&nbsp;个节点的图，其中第&nbsp;<code>i</code>&nbsp;个节点的值为&nbsp;<code>nums[i]</code>&nbsp;。如果两个节点对应的值满足&nbsp;<code>lcm(nums[i], nums[j]) &lt;= threshold</code>&nbsp;，那么这两个节点在图中有一条&nbsp;<strong>无向</strong>&nbsp;边连接。</p>

<p>请你返回这张图中 <strong>连通块</strong>&nbsp;的数目。</p>

<p>一个 <strong>连通块</strong>&nbsp;指的是一张图中的一个子图，子图中任意两个节点都存在路径相连，且子图中没有任何一个节点与子图以外的任何节点有边相连。</p>

<p><code>lcm(a, b)</code>&nbsp;的意思是 <code>a</code>&nbsp;和 <code>b</code>&nbsp;的 <strong>最小公倍数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,4,8,3,9], threshold = 5</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/example0.png" style="width: 250px; height: 251px;" /></p>

<p>&nbsp;</p>

<p>四个连通块分别为&nbsp;<code>(2, 4)</code>&nbsp;，<code>(3)</code>&nbsp;，<code>(8)</code>&nbsp;，<code>(9)</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,4,8,3,9,12], threshold = 10</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/example1.png" style="width: 250px; height: 252px;" /></p>

<p>两个连通块分别为&nbsp;<code>(2, 3, 4, 8, 9)</code>&nbsp;和&nbsp;<code>(12)</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code>&nbsp;中所有元素互不相同。</li>
	<li><code>1 &lt;= threshold &lt;= 2 * 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 两数 $\textit{lcm} \le \textit{threshold}$ 则连边，求连通块数。 $n \le 10^5$ 且 $\textit{threshold} \le 2 \times 10^5$，不能枚举数对。
>
> 若 $a,b$ 的倍数都落在阈值内，它们会通过这些倍数相通。把每个 $\textit{num}$ 与其不超过阈值的倍数合并即可。
>
> 大于阈值的数无法与任何数连边，各自成块。对剩余数取并查集根的去重个数。

## Solution Explanation (English)

### Solution 1: Union Find

> **Thinking**
>
> Two values are joined when their LCM is at most $\textit{threshold}$. With $n \le 10^5$ and $\textit{threshold} \le 2 \times 10^5$ we cannot try every pair.
>
> Numbers that share a multiple inside the threshold become connected through that multiple. Union each $\textit{num}$ with every multiple up to the threshold.
>
> Values larger than the threshold have no edge and form singleton components. The remaining answer is the number of distinct DSU roots.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 threshold"]) --> A["初始化大小 threshold+1 的并查集"]
    A --> B["过滤大于阈值的数并直接累加为独立块"]
    B --> C["对其余每个 x 遍历其不超过阈值的倍数 m"]
    C --> D["合并 x 与倍数 m 所在连通分量"]
    D --> E["统计小于等于阈值元素的不同根节点数"]
    E --> Z(["返回根节点数与独立块数之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3378 Count Connected Components in LCM Graph.js](./3378%20Count%20Connected%20Components%20in%20LCM%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-connected-components-in-lcm-graph/description/
 */

/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var countComponents = function(nums, threshold) {
  const parent = new Int32Array(threshold + 1);
  const rank = new Uint8Array(threshold + 1);
  for (let i = 0; i <= threshold; i++) parent[i] = i;

  function find(x) {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }

  function union(a, b) {
    a = find(a);
    b = find(b);
    if (a === b) return;
    if (rank[a] < rank[b]) {
      parent[a] = b;
    } else if (rank[a] > rank[b]) {
      parent[b] = a;
    } else {
      parent[b] = a;
      rank[a]++;
    }
  }

  let isolated = 0;
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    if (num > threshold) {
      isolated++;
      continue;
    }
    for (let j = num * 2; j <= threshold; j += num) {
      union(num, j);
    }
  }

  const seen = new Uint8Array(threshold + 1);
  let comps = isolated;
  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    if (num <= threshold) {
      const r = find(num);
      if (!seen[r]) {
        seen[r] = 1;
        comps++;
      }
    }
  }
  return comps;
};
```

### Go

> 源码：[3378 Count Connected Components in LCM Graph.go](./3378%20Count%20Connected%20Components%20in%20LCM%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/count-connected-components-in-lcm-graph/description/

type DSU struct {
	parent map[int]int
	rank   map[int]int
}

func NewDSU(n int) *DSU {
	dsu := &DSU{
		parent: make(map[int]int),
		rank:   make(map[int]int),
	}
	for i := 0; i <= n; i++ {
		dsu.parent[i] = i
		dsu.rank[i] = 0
	}
	return dsu
}

func (dsu *DSU) Find(x int) int {
	if dsu.parent[x] != x {
		dsu.parent[x] = dsu.Find(dsu.parent[x])
	}
	return dsu.parent[x]
}

func (dsu *DSU) Union(u, v int) {
	uRoot := dsu.Find(u)
	vRoot := dsu.Find(v)
	if uRoot != vRoot {
		if dsu.rank[uRoot] < dsu.rank[vRoot] {
			uRoot, vRoot = vRoot, uRoot
		}
		dsu.parent[vRoot] = uRoot
		if dsu.rank[uRoot] == dsu.rank[vRoot] {
			dsu.rank[uRoot]++
		}
	}
}

func countComponents(nums []int, threshold int) int {
	dsu := NewDSU(threshold)

	for _, num := range nums {
		for j := num; j <= threshold; j += num {
			dsu.Union(num, j)
		}
	}

	uniqueParents := make(map[int]struct{})
	for _, num := range nums {
		if num > threshold {
			uniqueParents[num] = struct{}{}
		} else {
			uniqueParents[dsu.Find(num)] = struct{}{}
		}
	}

	return len(uniqueParents)
}
```

### Rust

> 源码：[3378 Count Connected Components in LCM Graph.rs](./3378%20Count%20Connected%20Components%20in%20LCM%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/count-connected-components-in-lcm-graph/description/

use std::collections::HashSet;

impl Solution {
    pub fn count_components(nums: Vec<i32>, threshold: i32) -> i32 {
        let t = threshold as usize;
        let mut parent: Vec<usize> = (0..=t).collect();
        let mut rank = vec![0usize; t + 1];

        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        for &num in &nums {
            if num > threshold {
                continue;
            }
            let u = num as usize;
            let mut j = u;
            while j <= t {
                let mut rx = find(&mut parent, u);
                let mut ry = find(&mut parent, j);
                if rx != ry {
                    if rank[rx] < rank[ry] {
                        std::mem::swap(&mut rx, &mut ry);
                    }
                    parent[ry] = rx;
                    if rank[rx] == rank[ry] {
                        rank[rx] += 1;
                    }
                }
                j += u;
            }
        }

        let mut roots = HashSet::new();
        for num in nums {
            if num > threshold {
                roots.insert(num);
            } else {
                roots.insert(find(&mut parent, num as usize) as i32);
            }
        }
        roots.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3378](https://leetcode.cn/problems/count-connected-components-in-lcm-graph/description/) · [LeetCode #3378](https://leetcode.com/problems/count-connected-components-in-lcm-graph/description/)。
