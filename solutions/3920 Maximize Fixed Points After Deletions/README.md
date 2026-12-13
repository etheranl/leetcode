# [3920. 删除元素后最大固定点数目 (Maximize Fixed Points After Deletions)](https://leetcode.cn/problems/maximize-fixed-points-after-deletions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-fixed-points-after-deletions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-fixed-points-after-deletions/description/) | 源码：[JavaScript](./3920%20Maximize%20Fixed%20Points%20After%20Deletions.js) · [Go](./3920%20Maximize%20Fixed%20Points%20After%20Deletions.go) · [Rust](./3920%20Maximize%20Fixed%20Points%20After%20Deletions.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果 <code>nums[i] == i</code>，则位置 <code>i</code> 被称为 <strong>固定点</strong>。</p>

<p>允许你从数组中删除 <strong>任意</strong> 数量的元素（包括零个）。在每次删除后，剩余元素 <strong>向左移动</strong>，并且下标从 0 开始重新分配。</p>

<p>返回一个整数，表示在执行任意次数的删除操作后，可以获得的 <strong>最大</strong> 固定点数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>删除 <code>nums[1] = 2</code>。数组变为 <code>[0, 1]</code>。</li>
	<li>现在，<code>nums[0] = 0</code> 且 <code>nums[1] = 1</code>，因此两个下标都是固定点。</li>
	<li>因此，答案为 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>不删除任何元素。数组保持为 <code>[3, 1, 2]</code>。</li>
	<li>此时，<code>nums[1] = 1</code> 且 <code>nums[2] = 2</code>，因此这些下标是固定点。</li>
	<li>因此，答案为 2。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>删除 <code>nums[0] = 1</code>。数组变为 <code>[0, 1, 2]</code>。</li>
	<li>现在，<code>nums[0] = 0</code>，<code>nums[1] = 1</code>，且 <code>nums[2] = 2</code>，因此所有下标都是固定点。</li>
	<li>因此，答案为 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 删除会改变后续下标，枚举删除集合的时间为指数级， $n\le 10^5$ 下不可行。一个值 $x$ 最终成为固定点，当且仅当它被放到下标 $x$，这要求其左侧恰好留下 $x$ 个元素。
>
> 因此每个 $x$ 至多贡献一个固定点，且候选必须满足 $\textit{nums}[i]\ge$ 最终下标。问题转化为：在不破坏「更小固定点所需前缀长度」的前提下，尽量多地选出满足 $\textit{nums}[i]\le i'$ 的位置。
>
> 仓库中该题尚无实现代码，思考止于「固定点与最终下标一一对应、须控制删除后的前缀长度」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Deletions shift later indices, so enumerating deletion sets is exponential and impossible for $n\le 10^5$. A value $x$ becomes a fixed point only if it is placed at index $x$, which means exactly $x$ elements remain to its left.
>
> Hence each $x$ contributes at most one fixed point, and a candidate must satisfy $\textit{nums}[i]$ being large enough for its final index. The task is to keep as many such placements as possible without breaking the prefix length required by smaller fixed points.
>
> This directory has no implemented solution yet; the walkthrough stops at that index-to-value correspondence.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["收集满足所需删数 d = i - nums[i] ≥ 0 的二元组 (d, nums[i])"]
    A --> B["按 d 升序、同 d 再按 nums[i] 升序排序"]
    B --> C["遍历排序后的目标固定点值 val = nums[i]"]
    C --> D["在数组 tails 中二分查找首个大于 val 的位置并替换或追加"]
    D --> C
    C -->|"全部候选处理完毕"| Z(["返回最长兼容链长度 tails.length"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3920 Maximize Fixed Points After Deletions.js](./3920%20Maximize%20Fixed%20Points%20After%20Deletions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-fixed-points-after-deletions/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFixedPoints = function(nums) {
  const pairs = [];
  for (let i = 0; i < nums.length; i++) {
    const d = i - nums[i];
    if (d >= 0) {
      pairs.push([d, nums[i]]);
    }
  }
  pairs.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const tails = [];
  for (let i = 0; i < pairs.length; i++) {
    const x = pairs[i][1];
    let l = 0, r = tails.length;
    while (l < r) {
      const mid = (l + r) >> 1;
      if (tails[mid] >= x) {
        r = mid;
      } else {
        l = mid + 1;
      }
    }
    if (l === tails.length) {
      tails.push(x);
    } else {
      tails[l] = x;
    }
  }
  return tails.length;
};
```

### Go

> 源码：[3920 Maximize Fixed Points After Deletions.go](./3920%20Maximize%20Fixed%20Points%20After%20Deletions.go)

```go
// @desc see:https://leetcode.com/problems/maximize-fixed-points-after-deletions/description/

import (
	"cmp"
	"slices"
	"sort"
)
// 354. 俄罗斯套娃信封问题
func maxEnvelopes(envelopes [][2]int) int {
	slices.SortFunc(envelopes, func(a, b [2]int) int {
		return cmp.Or(a[0]-b[0], b[1]-a[1])
	})

	g := []int{}
	for _, e := range envelopes {
		h := e[1]
		j := sort.SearchInts(g, h+1) // 允许 LIS 相邻元素相等
		if j < len(g) {
			g[j] = h
		} else {
			g = append(g, h)
		}
	}
	return len(g)
}

func maxFixedPoints(nums []int) int {
	a := [][2]int{}
	for i, x := range nums {
		if i >= x {
			a = append(a, [2]int{x, i - x})
		}
	}
	return maxEnvelopes(a)
}
```

### Rust

> 源码：[3920 Maximize Fixed Points After Deletions.rs](./3920%20Maximize%20Fixed%20Points%20After%20Deletions.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-fixed-points-after-deletions/description/

impl Solution {
    pub fn max_fixed_points(nums: Vec<i32>) -> i32 {
        let mut envelopes: Vec<(i64, i64)> = nums
            .into_iter()
            .enumerate()
            .filter_map(|(i, x)| {
                let i = i as i64;
                let x = x as i64;
                if i >= x {
                    Some((x, i - x))
                } else {
                    None
                }
            })
            .collect();

        envelopes.sort_unstable_by(|a, b| a.0.cmp(&b.0).then(b.1.cmp(&a.1)));

        let mut g: Vec<i64> = Vec::new();
        for (_, h) in envelopes {
            let j = g.partition_point(|&v| v <= h);
            if j < g.len() {
                g[j] = h;
            } else {
                g.push(h);
            }
        }
        g.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3920](https://leetcode.cn/problems/maximize-fixed-points-after-deletions/description/) · [LeetCode #3920](https://leetcode.com/problems/maximize-fixed-points-after-deletions/description/)。
