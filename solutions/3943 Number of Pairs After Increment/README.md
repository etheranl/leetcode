# [3943. 递增后的数对数量 (Number of Pairs After Increment)](https://leetcode.cn/problems/number-of-pairs-after-increment/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`分治`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-pairs-after-increment/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-pairs-after-increment/description/) | 源码：[JavaScript](./3943%20Number%20of%20Pairs%20After%20Increment.js) · [Go](./3943%20Number%20of%20Pairs%20After%20Increment.go) · [Rust](./3943%20Number%20of%20Pairs%20After%20Increment.rs)

## 题目描述

<p>给你两个整数数组 <code>nums1</code> 和 <code>nums2</code>，以及一个二维整数数组 <code>queries</code>。</p>

<p>每个 <code>queries[i]</code> 都属于以下两种类型之一：</p>

<ul>
	<li><code>[1, x, y, val]</code>：将 <code>nums2[x..y]</code> 中的每个元素都&nbsp;<strong>增加</strong>&nbsp;<code>val</code>。</li>
	<li><code>[2, tot]</code>：<strong>计算</strong>&nbsp;满足 <code>nums1[j] + nums2[k] == tot</code> 的数对 <code>(j, k)</code> 的数量。</li>
</ul>

<p>返回一个整数数组 <code>answer</code>，其中 <code>answer[j]</code> 表示第 <code>j<sup>th</sup></code> 个类型 2 查询的数对数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [1,2], nums2 = [3,4], queries = [[2,5],[1,0,0,2],[2,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>queries[0] = [2, 5]</code>：有效数对为 <code>nums1[0] + nums2[1] = 1 + 4 = 5</code> 和 <code>nums1[1] + nums2[0] = 2 + 3 = 5</code>。</li>
	<li><code>queries[1] = [1, 0, 0, 2]</code>：将 <code>nums2[0]</code> 增加 2，得到 <code>nums2 = [5, 4]</code>。</li>
	<li><code>queries[2] = [2, 5]</code>：有效数对为 <code>nums1[0] + nums2[1] = 1 + 4 = 5</code>。</li>
	<li>因此，<code>answer = [2, 1]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [1,1], nums2 = [2,2,3], queries = [[2,4],[1,0,1,1],[2,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,6]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>queries[0] = [2, 4]</code>：有效数对为 <code>nums1[0] + nums2[2] = 1 + 3</code> 和 <code>nums1[1] + nums2[2] = 1 + 3</code>。</li>
	<li><code>queries[1] = [1, 0, 1, 1]</code>：将 <code>nums2[0]</code> 和 <code>nums2[1]</code> 各增加 1，得到 <code>nums2 = [3, 3, 3]</code>。</li>
	<li><code>queries[2] = [2, 4]</code>：<code>nums1 = [1, 1]</code> 中的每个元素都可以与 <code>nums2 = [3, 3, 3]</code> 中的每个元素配对，因为 <code>1 + 3 = 4</code>，总共有 <code>2 × 3 = 6</code> 个数对。</li>
	<li>因此，<code>answer = [2, 6]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [2,5,8,4], nums2 = [1,3,8], queries = [[2,9],[1,1,2,1],[2,10]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>queries[0] = [2, 9]</code>：唯一有效数对为 <code>nums1[2] + nums2[0] = 8 + 1 = 9</code>。</li>
	<li><code>queries[1] = [1, 1, 2, 1]</code>：将 <code>nums2[1]</code> 和 <code>nums2[2]</code> 各增加 1，得到 <code>nums2 = [1, 4, 9]</code>。</li>
	<li><code>queries[2] = [2, 10]</code>：没有数对的和为 <code>10</code>。</li>
	<li>因此，<code>answer = [1, 0]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length &lt;= 5</code></li>
	<li><code>1 &lt;= nums2.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>queries[i].length == 2 or 4</code>
	<ul>
		<li><code>queries[i] == [1, x, y, val]</code>，或</li>
		<li><code>queries[i] == [2, tot]</code></li>
		<li><code>0 &lt;= x &lt;= y &lt; nums2.length</code></li>
		<li><code>1 &lt;= val &lt;= 10<sup>5</sup></code></li>
		<li><code>1 &lt;= tot &lt;= 10<sup>9</sup></code></li>
	</ul>
	</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $\textit{nums1}$ 长度至多 $5$，区间加与配对询问却达 $5\times 10^4$。暴力对每次类型 $2$ 枚举两数组可以过 $\textit{nums1}$ 一侧，但仍需快速统计 $\textit{nums2}$ 中等于 $\textit{tot}-a$ 的个数，并支持区间加。
>
> 对 $\textit{nums2}$ 用树状数组或线段树维护值域计数，区间加可用懒标记或差分把计数整体平移。因 $\textit{nums1}$ 极短，每次询问对其中每个 $a$ 查询 $\textit{tot}-a$ 的出现次数。
>
> 仓库中该题尚无实现代码，思考止于「短数组枚举 + 长数组可区间加的频次结构」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $\textit{nums1}$ has length at most $5$, yet there are $5\times 10^4$ range-adds and pair-count queries. Enumerating $\textit{nums1}$ per type-$2$ query is fine; we still need the number of $\textit{nums2}$ entries equal to $\textit{tot}-a$ under range increments.
>
> Maintain a frequency structure on $\textit{nums2}$ (Fenwick or segment tree) that supports range add — lazy tags or a shifting difference. Each query walks the short array and looks up $\textit{tot}-a$.
>
> This directory has no implemented solution yet; the walkthrough stops at “enumerate the short array plus a range-add frequency map”.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入短数组 nums1、nums2 与查询"]) --> A["哈希表统计 nums1 各值出现频次"]
    A --> B["维护支持区间加与单值频次查询的 nums2 结构"]
    B --> C{"当前操作类型?"}
    C -->|"区间递增"| D["对 nums2 指定区间加上增量并更新计数"]
    C -->|"求和配对"| E["枚举 nums1 中值 a 查 nums2 中 tot-a 频次并乘积累加"]
    D --> B
    E --> B
    B -->|"处理结束"| Z(["返回全部配对查询结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3943 Number of Pairs After Increment.js](./3943%20Number%20of%20Pairs%20After%20Increment.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-pairs-after-increment/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
var numberOfPairs = function(nums1, nums2, queries) {
  const cnt1Map = new Map();
  for (let i = 0; i < nums1.length; i++) {
    cnt1Map.set(nums1[i], (cnt1Map.get(nums1[i]) || 0) + 1);
  }
  const vals1 = [];
  const freq1 = [];
  for (const [val, freq] of cnt1Map) {
    vals1.push(val);
    freq1.push(freq);
  }
  const k1 = vals1.length;

  const m = nums2.length;
  const arr = Float64Array.from(nums2);
  const B = Math.floor(Math.sqrt(k1 * m)) + 1;
  const nb = Math.ceil(m / B);
  const cnt2 = Array.from({ length: nb }, () => new Map());
  for (let i = 0; i < nb; i++) {
    const map = cnt2[i];
    const start = i * B;
    const end = Math.min(start + B, m);
    for (let j = start; j < end; j++) {
      const v = arr[j];
      map.set(v, (map.get(v) || 0) + 1);
    }
  }
  const lazy = new Float64Array(nb);

  const updateRange = (map, left, right, val) => {
    for (let i = left; i <= right; i++) {
      const oldV = arr[i];
      const c = map.get(oldV) - 1;
      if (c === 0) map.delete(oldV);
      else map.set(oldV, c);
      const newV = oldV + val;
      arr[i] = newV;
      map.set(newV, (map.get(newV) || 0) + 1);
    }
  };

  const result = [];
  for (let qi = 0; qi < queries.length; qi++) {
    const q = queries[qi];
    if (q[0] === 2) {
      const tot = q[1];
      let total = 0;
      for (let j = 0; j < k1; j++) {
        const target = tot - vals1[j];
        const c1 = freq1[j];
        for (let i = 0; i < nb; i++) {
          const c2 = cnt2[i].get(target - lazy[i]);
          if (c2 !== undefined) total += c2 * c1;
        }
      }
      result.push(total);
    } else {
      const x = q[1], y = q[2], val = q[3];
      const bx = Math.floor(x / B);
      const by = Math.floor(y / B);
      if (bx === by) {
        updateRange(cnt2[bx], x, y, val);
      } else {
        updateRange(cnt2[bx], x, (bx + 1) * B - 1, val);
        for (let i = bx + 1; i < by; i++) {
          lazy[i] += val;
        }
        updateRange(cnt2[by], by * B, y, val);
      }
    }
  }
  return result;
};
```

### Go

> 源码：[3943 Number of Pairs After Increment.go](./3943%20Number%20of%20Pairs%20After%20Increment.go)

```go
// @desc see:https://leetcode.com/problems/number-of-pairs-after-increment/description/

import "math"

func numberOfPairs(nums1 []int, nums2 []int, queries [][]int) []int {
	cnt1Map := make(map[int]int)
	for _, v := range nums1 {
		cnt1Map[v]++
	}
	vals1 := make([]int64, 0, len(cnt1Map))
	freq1 := make([]int, 0, len(cnt1Map))
	for val, freq := range cnt1Map {
		vals1 = append(vals1, int64(val))
		freq1 = append(freq1, freq)
	}
	k1 := len(vals1)

	m := len(nums2)
	arr := make([]int64, m)
	for i, v := range nums2 {
		arr[i] = int64(v)
	}
	B := int(math.Sqrt(float64(k1*m))) + 1
	nb := (m + B - 1) / B
	cnt2 := make([]map[int64]int, nb)
	for i := 0; i < nb; i++ {
		mp := make(map[int64]int)
		start := i * B
		end := start + B
		if end > m {
			end = m
		}
		for j := start; j < end; j++ {
			mp[arr[j]]++
		}
		cnt2[i] = mp
	}
	lazy := make([]int64, nb)

	updateRange := func(mp map[int64]int, left, right int, val int64) {
		for i := left; i <= right; i++ {
			oldV := arr[i]
			c := mp[oldV] - 1
			if c == 0 {
				delete(mp, oldV)
			} else {
				mp[oldV] = c
			}
			newV := oldV + val
			arr[i] = newV
			mp[newV]++
		}
	}

	result := make([]int, 0)
	for _, q := range queries {
		if q[0] == 2 {
			tot := int64(q[1])
			total := 0
			for j := 0; j < k1; j++ {
				target := tot - vals1[j]
				c1 := freq1[j]
				for i := 0; i < nb; i++ {
					if c2, ok := cnt2[i][target-lazy[i]]; ok {
						total += c2 * c1
					}
				}
			}
			result = append(result, total)
		} else {
			x, y, val := q[1], q[2], int64(q[3])
			bx := x / B
			by := y / B
			if bx == by {
				updateRange(cnt2[bx], x, y, val)
			} else {
				updateRange(cnt2[bx], x, (bx+1)*B-1, val)
				for i := bx + 1; i < by; i++ {
					lazy[i] += val
				}
				updateRange(cnt2[by], by*B, y, val)
			}
		}
	}
	return result
}
```

### Rust

> 源码：[3943 Number of Pairs After Increment.rs](./3943%20Number%20of%20Pairs%20After%20Increment.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-pairs-after-increment/description/

use std::collections::HashMap;

impl Solution {
    pub fn number_of_pairs(nums1: Vec<i32>, nums2: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut cnt1_map: HashMap<i64, i64> = HashMap::new();
        for x in nums1 {
            *cnt1_map.entry(x as i64).or_insert(0) += 1;
        }
        let vals1: Vec<i64> = cnt1_map.keys().copied().collect();
        let freq1: Vec<i64> = vals1.iter().map(|v| cnt1_map[v]).collect();
        let k1 = vals1.len();

        let m = nums2.len();
        let mut arr: Vec<i64> = nums2.into_iter().map(|x| x as i64).collect();
        let b = ((k1 * m) as f64).sqrt() as usize + 1;
        let nb = m.div_ceil(b);

        let mut cnt2: Vec<HashMap<i64, i64>> = (0..nb)
            .map(|i| {
                let mut map = HashMap::new();
                let start = i * b;
                let end = (start + b).min(m);
                for &v in &arr[start..end] {
                    *map.entry(v).or_insert(0) += 1;
                }
                map
            })
            .collect();
        let mut lazy = vec![0i64; nb];

        fn update_range(
            map: &mut HashMap<i64, i64>,
            arr: &mut [i64],
            left: usize,
            right: usize,
            val: i64,
        ) {
            for item in &mut arr[left..=right] {
                let old_v = *item;
                if let Some(c) = map.get_mut(&old_v) {
                    *c -= 1;
                    if *c == 0 {
                        map.remove(&old_v);
                    }
                }
                let new_v = old_v + val;
                *item = new_v;
                *map.entry(new_v).or_insert(0) += 1;
            }
        }

        let mut result = Vec::new();
        for q in queries {
            if q[0] == 2 {
                let tot = q[1] as i64;
                let mut total = 0i64;
                for j in 0..k1 {
                    let target = tot - vals1[j];
                    let c1 = freq1[j];
                    for i in 0..nb {
                        if let Some(&c2) = cnt2[i].get(&(target - lazy[i])) {
                            total += c2 * c1;
                        }
                    }
                }
                result.push(total as i32);
            } else {
                let x = q[1] as usize;
                let y = q[2] as usize;
                let val = q[3] as i64;
                let bx = x / b;
                let by = y / b;
                if bx == by {
                    update_range(&mut cnt2[bx], &mut arr, x, y, val);
                } else {
                    update_range(&mut cnt2[bx], &mut arr, x, (bx + 1) * b - 1, val);
                    for l in &mut lazy[(bx + 1)..by] {
                        *l += val;
                    }
                    update_range(&mut cnt2[by], &mut arr, by * b, y, val);
                }
            }
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3943](https://leetcode.cn/problems/number-of-pairs-after-increment/description/) · [LeetCode #3943](https://leetcode.com/problems/number-of-pairs-after-increment/description/)。
