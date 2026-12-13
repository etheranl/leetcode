# [3695. 交换元素后的最大交替和 (Maximize Alternating Sum Using Swaps)](https://leetcode.cn/problems/maximize-alternating-sum-using-swaps/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`并查集`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-alternating-sum-using-swaps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-alternating-sum-using-swaps/description/) | 源码：[JavaScript](./3695%20Maximize%20Alternating%20Sum%20Using%20Swaps.js) · [Go](./3695%20Maximize%20Alternating%20Sum%20Using%20Swaps.go) · [Rust](./3695%20Maximize%20Alternating%20Sum%20Using%20Swaps.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你希望最大化 <code>nums</code> 的 <strong>交替和</strong>：将偶数下标的元素 <strong>相加</strong>&nbsp;并 <strong>减去</strong> 奇数索引的元素获得的值。即 <code>nums[0] - nums[1] + nums[2] - nums[3]...</code></p>

<p>同时给你一个二维整数数组 <code>swaps</code>，其中 <code>swaps[i] = [p<sub>i</sub>, q<sub>i</sub>]</code>。对于 <code>swaps</code> 中的每对 <code>[p<sub>i</sub>, q<sub>i</sub>]</code>，你可以交换索引 <code>p<sub>i</sub></code> 和 <code>q<sub>i</sub></code> 处的元素。这些交换可以进行任意次数和任意顺序。</p>

<p>返回 <code>nums</code> 可能的最大 <strong>交替和</strong>。</p>

<p>&nbsp;</p>

<p><strong><strong class="example">示例 1:</strong></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3], swaps = [[0,2],[1,2]]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>当 <code>nums</code> 为 <code>[2, 1, 3]</code> 或 <code>[3, 1, 2]</code> 时，可以实现最大交替和。例如，你可以通过以下方式得到 <code>nums = [2, 1, 3]</code>。</p>

<ul>
	<li>交换 <code>nums[0]</code> 和 <code>nums[2]</code>。此时 <code>nums</code> 为 <code>[3, 2, 1]</code>。</li>
	<li>交换 <code>nums[1]</code> 和 <code>nums[2]</code>。此时 <code>nums</code> 为 <code>[3, 1, 2]</code>。</li>
	<li>交换 <code>nums[0]</code> 和 <code>nums[2]</code>。此时 <code>nums</code> 为 <code>[2, 1, 3]</code>。</li>
</ul>
</div>

<p><strong><strong class="example">示例 2:</strong></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3], swaps = [[1,2]]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>不进行任何交换即可实现最大交替和。</p>
</div>

<p><strong><strong class="example">示例 3:</strong></strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1000000000,1,1000000000,1,1000000000], swaps = []</span></p>

<p><span class="example-io"><b>输出：</b>-2999999997</span></p>

<p><strong>解释：</strong></p>

<p>由于我们不能进行任何交换，因此不进行任何交换即可实现最大交替和。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= swaps.length &lt;= 10<sup>5</sup></code></li>
	<li><code>swaps[i] = [p<sub>i</sub>, q<sub>i</sub>]</code></li>
	<li><code>0 &lt;= p<sub>i</sub> &lt; q<sub>i</sub> &lt;= nums.length - 1</code></li>
	<li><code>[p<sub>i</sub>, q<sub>i</sub>] != [p<sub>j</sub>, q<sub>j</sub>]</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 交替和为偶数下标减奇数下标。给定可交换的下标对，同一连通块内的值可以任意重排。
>
> 并查集合并可交换下标。对每个连通块，统计其中偶数下标个数 $e$，把块内最大的 $e$ 个数分给偶数下标，其余分给奇数下标。
>
> 块与块独立，总和即为最大交替和。排序或选择第 $e$ 大可在块内完成分配。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The alternating sum is even indices minus odd indices. Allowed swaps make values interchangeable inside a connected component of indices.
>
> Union-find builds those components. In a component with $e$ even indices, assign the $e$ largest values to even positions and the rest to odd ones.
>
> Components are independent; the total is the maximum alternating sum. A sort (or a selection of the $e$-th largest) implements the assignment.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与可交换对 swaps"]) --> A["用并查集将可交换下标合并为连通块"]
    A --> B["按根节点分组收集块内下标与数值"]
    B --> C["统计每个连通块内偶数下标个数 e"]
    C --> D["块内数值降序排序, 前 e 大取正号其余取负号"]
    D --> E["累加所有连通块的交替和"]
    E --> Z(["返回最大交替和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3695 Maximize Alternating Sum Using Swaps.js](./3695%20Maximize%20Alternating%20Sum%20Using%20Swaps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-alternating-sum-using-swaps/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} swaps
 * @return {number}
 */
var maxAlternatingSum = function(nums, swaps) {
    const n = nums.length;
    const parent = new Int32Array(n);
    const rank = new Int32Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;

    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    for (let i = 0; i < swaps.length; i++) {
        let a = find(swaps[i][0]);
        let b = find(swaps[i][1]);
        if (a !== b) {
            if (rank[a] < rank[b]) {
                parent[a] = b;
            } else if (rank[a] > rank[b]) {
                parent[b] = a;
            } else {
                parent[b] = a;
                rank[a]++;
            }
        }
    }

    const sz = new Int32Array(n);
    for (let i = 0; i < n; i++) sz[find(i)]++;

    let ans = 0;
    const groups = new Map();
    const odds = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        const r = find(i);
        if (sz[r] === 1) {
            ans += (i & 1) ? -nums[i] : nums[i];
        } else {
            if (i & 1) odds[r]++;
            let g = groups.get(r);
            if (!g) {
                g = [];
                groups.set(r, g);
            }
            g.push(nums[i]);
        }
    }

    for (const [r, g] of groups) {
        g.sort((a, b) => a - b);
        const odd = odds[r];
        for (let i = 0; i < odd; i++) ans -= g[i];
        for (let i = odd; i < g.length; i++) ans += g[i];
    }
    return ans;
};
```

### Go

> 源码：[3695 Maximize Alternating Sum Using Swaps.go](./3695%20Maximize%20Alternating%20Sum%20Using%20Swaps.go)

```go
// @desc see:https://leetcode.com/problems/maximize-alternating-sum-using-swaps/description/

import "slices"

func maxAlternatingSum(nums []int, swaps [][]int) int64 {
	n := len(nums)
	parent := make([]int, n)
	rank := make([]int, n)
	for i := 0; i < n; i++ {
		parent[i] = i
	}

	find := func(x int) int {
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}

	for _, sw := range swaps {
		a, b := find(sw[0]), find(sw[1])
		if a != b {
			if rank[a] < rank[b] {
				parent[a] = b
			} else if rank[a] > rank[b] {
				parent[b] = a
			} else {
				parent[b] = a
				rank[a]++
			}
		}
	}

	sz := make([]int, n)
	for i := 0; i < n; i++ {
		sz[find(i)]++
	}

	var ans int64
	groups := make(map[int][]int)
	odds := make([]int, n)
	for i := 0; i < n; i++ {
		r := find(i)
		if sz[r] == 1 {
			if i&1 == 1 {
				ans -= int64(nums[i])
			} else {
				ans += int64(nums[i])
			}
		} else {
			if i&1 == 1 {
				odds[r]++
			}
			groups[r] = append(groups[r], nums[i])
		}
	}

	for r, g := range groups {
		slices.Sort(g)
		odd := odds[r]
		for i := 0; i < odd; i++ {
			ans -= int64(g[i])
		}
		for i := odd; i < len(g); i++ {
			ans += int64(g[i])
		}
	}
	return ans
}
```

### Rust

> 源码：[3695 Maximize Alternating Sum Using Swaps.rs](./3695%20Maximize%20Alternating%20Sum%20Using%20Swaps.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-alternating-sum-using-swaps/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_alternating_sum(nums: Vec<i32>, swaps: Vec<Vec<i32>>) -> i64 {
        let n = nums.len();
        let mut parent: Vec<usize> = (0..n).collect();
        let mut rank = vec![0u32; n];

        let find = |parent: &mut [usize], mut x: usize| -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        };

        for s in swaps {
            let mut a = find(&mut parent, s[0] as usize);
            let mut b = find(&mut parent, s[1] as usize);
            if a != b {
                if rank[a] < rank[b] {
                    std::mem::swap(&mut a, &mut b);
                }
                parent[b] = a;
                if rank[a] == rank[b] {
                    rank[a] += 1;
                }
            }
        }

        let mut sz = vec![0usize; n];
        for i in 0..n {
            let r = find(&mut parent, i);
            sz[r] += 1;
        }

        let mut ans = 0i64;
        let mut groups: HashMap<usize, Vec<i32>> = HashMap::new();
        let mut odds = vec![0usize; n];

        for i in 0..n {
            let r = find(&mut parent, i);
            if sz[r] == 1 {
                if i & 1 == 1 {
                    ans -= nums[i] as i64;
                } else {
                    ans += nums[i] as i64;
                }
            } else {
                if i & 1 == 1 {
                    odds[r] += 1;
                }
                groups.entry(r).or_default().push(nums[i]);
            }
        }

        for (r, mut g) in groups {
            g.sort_unstable();
            let odd = odds[r];
            for &v in &g[..odd] {
                ans -= v as i64;
            }
            for &v in &g[odd..] {
                ans += v as i64;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3695](https://leetcode.cn/problems/maximize-alternating-sum-using-swaps/description/) · [LeetCode #3695](https://leetcode.com/problems/maximize-alternating-sum-using-swaps/description/)。
