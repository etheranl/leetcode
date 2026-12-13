# [2121. 相同元素的间隔之和 (Intervals Between Identical Elements)](https://leetcode.cn/problems/intervals-between-identical-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/intervals-between-identical-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/intervals-between-identical-elements/description/) | 源码：[JavaScript](./2121%20Intervals%20Between%20Identical%20Elements.js) · [Go](./2121%20Intervals%20Between%20Identical%20Elements.go) · [Rust](./2121%20Intervals%20Between%20Identical%20Elements.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、由 <code>n</code> 个整数组成的数组 <code>arr</code> 。</p>

<p><code>arr</code> 中两个元素的 <strong>间隔</strong> 定义为它们下标之间的 <strong>绝对差</strong> 。更正式地，<code>arr[i]</code> 和 <code>arr[j]</code> 之间的间隔是 <code>|i - j|</code> 。</p>

<p>返回一个长度为 <code>n</code> 的数组&nbsp;<code>intervals</code> ，其中 <code>intervals[i]</code> 是<em> </em><code>arr[i]</code><em> </em>和<em> </em><code>arr</code><em> </em>中每个相同元素（与 <code>arr[i]</code> 的值相同）的 <strong>间隔之和</strong> <em>。</em></p>

<p><strong>注意：</strong><code>|x|</code> 是 <code>x</code> 的绝对值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [2,1,3,1,2,3,3]
<strong>输出：</strong>[4,2,7,2,4,4,5]
<strong>解释：</strong>
- 下标 0 ：另一个 2 在下标 4 ，|0 - 4| = 4
- 下标 1 ：另一个 1 在下标 3 ，|1 - 3| = 2
- 下标 2 ：另两个 3 在下标 5 和 6 ，|2 - 5| + |2 - 6| = 7
- 下标 3 ：另一个 1 在下标 1 ，|3 - 1| = 2
- 下标 4 ：另一个 2 在下标 0 ，|4 - 0| = 4
- 下标 5 ：另两个 3 在下标 2 和 6 ，|5 - 2| + |5 - 6| = 4
- 下标 6 ：另两个 3 在下标 2 和 5 ，|6 - 2| + |6 - 5| = 5
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [10,5,10,10]
<strong>输出：</strong>[5,0,3,4]
<strong>解释：</strong>
- 下标 0 ：另两个 10 在下标 2 和 3 ，|0 - 2| + |0 - 3| = 5
- 下标 1 ：只有这一个 5 在数组中，所以到相同元素的间隔之和是 0
- 下标 2 ：另两个 10 在下标 0 和 3 ，|2 - 0| + |2 - 3| = 3
- 下标 3 ：另两个 10 在下标 0 和 2 ，|3 - 0| + |3 - 2| = 4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == arr.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10<sup>5</sup></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>本题与&nbsp;<a href="https://leetcode.cn/problems/sum-of-distances/">2615. 等值距离和</a>&nbsp;相同。</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对每个下标 $i$，需要所有 $j$ 满足 $\textit{arr}[j]=\textit{arr}[i]$ 的 $|i-j|$ 之和。按值分组后，朴素对组内两两求和是 $O(n^2)$，在 $n\le 10^5$ 时不可行。
>
> 同一值的下标有序，记为 $v_0,\ldots,v_{m-1}$。相邻两项的差 $\Delta$ 会使左侧 $i$ 个点各增加 $\Delta$、右侧 $m-i$ 个点各减少 $\Delta$，因而可以从「全部相对第一个下标的距离和」递推到组内每一个位置。
>
> 按值收集下标，先算 $\sum v-v_0\cdot m$，再沿组扫一遍按上式更新并写入答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For each $i$ we need $\sum_j |i-j|$ over indices with the same value. Grouping by value and summing pairs is $O(n^2)$ and fails for $n\le 10^5$.
>
> Indices of one value are sorted, $v_0,\ldots,v_{m-1}$. Moving from $v_{i-1}$ to $v_i$ by $\Delta$ increases the $i$ left positions by $\Delta$ and decreases the $m-i$ right positions by $\Delta$, so the all-pairs distance can be rolled from the sum relative to $v_0$.
>
> Collect indices by value, start from $\sum v-v_0\cdot m$, then sweep the group with that recurrence.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr, 用哈希表按值分组收集有序下标"]) --> A["遍历某值对应的下标列表 idx (长 m)"]
    A --> B["计算首项 idx[0] 到组内其余位置距离和 s"]
    B --> C["从 k = 1 遍历组内下标, 差值 delta = idx[k] - idx[k - 1]"]
    C --> D["递推 s += (2 × k - m) × delta 并写入 ans[idx[k]]"]
    D --> E{"所有值组遍历完成?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回间隔和数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2121 Intervals Between Identical Elements.js](./2121%20Intervals%20Between%20Identical%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/intervals-between-identical-elements/description/
 */

/**
 * @param {number[]} arr
 * @return {number[]}
 */
var getDistances = function(arr) {
  const valueIndices = new Map();
  const result = new Array(arr.length).fill(0);

  for (let i = 0; i < arr.length; i++) {
    if (!valueIndices.has(arr[i])) {
      valueIndices.set(arr[i], []);
    }
    valueIndices.get(arr[i]).push(i);
  }

  for (const indices of valueIndices.values()) {
    let prefixSum = 0;
    for (let i = 1; i < indices.length; i++) {
      prefixSum += indices[i] - indices[0];
    }

    result[indices[0]] = prefixSum;

    for (let i = 1; i < indices.length; i++) {
      const diff = indices[i] - indices[i - 1];
      prefixSum += diff * (i - (indices.length - i));
      result[indices[i]] = prefixSum;
    }
  }

  return result;
};
```

### Go

> 源码：[2121 Intervals Between Identical Elements.go](./2121%20Intervals%20Between%20Identical%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/intervals-between-identical-elements/description/

func getDistances(arr []int) []int64 {
	d := make(map[int][]int)
	n := len(arr)
	for i, v := range arr {
		d[v] = append(d[v], i)
	}
	ans := make([]int64, n)
	for _, v := range d {
		m := len(v)
		val := 0
		for _, e := range v {
			val += e
		}
		val -= m * v[0]
		for i, p := range v {
			delta := 0
			if i >= 1 {
				delta = v[i] - v[i-1]
			}
			val += i*delta - (m-i)*delta
			ans[p] = int64(val)
		}
	}
	return ans
}
```

### Rust

> 源码：[2121 Intervals Between Identical Elements.rs](./2121%20Intervals%20Between%20Identical%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/intervals-between-identical-elements/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::ptr;

impl Solution {
    fn address(value: &i64) -> usize {
        ptr::from_ref(value) as _
    }

    pub fn get_distances(arr: Vec<i32>) -> Vec<i64> {
        let mut result = vec![0; arr.len()];
        let mut indices = HashMap::<_, Vec<_>>::new();

        for (num, target) in arr.into_iter().zip(&mut result) {
            match indices.entry(num) {
                Entry::Occupied(entry) => entry.into_mut().push(target),
                Entry::Vacant(entry) => {
                    entry.insert(vec![target]);
                }
            }
        }

        for targets in indices.values_mut() {
            let mut sum = targets.iter().fold(0, |sum, index| sum + Self::address(index) as u64);
            let mut count_diff = (targets.len() as u64).wrapping_neg();
            let mut prev = 0;

            for target in targets {
                let target = &mut **target;
                let address = Self::address(target) as u64;

                sum = sum.wrapping_add((address - prev).wrapping_mul(count_diff));
                count_diff = count_diff.wrapping_add(2);
                prev = address;

                *target = (sum / (u64::from(usize::BITS / 8))) as _;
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
- 题目来源：[力扣中文 #2121](https://leetcode.cn/problems/intervals-between-identical-elements/description/) · [LeetCode #2121](https://leetcode.com/problems/intervals-between-identical-elements/description/)。
