# [1090. 受标签影响的最大值 (Largest Values From Labels)](https://leetcode.cn/problems/largest-values-from-labels/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-values-from-labels/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-values-from-labels/description/) | 源码：[JavaScript](./1090%20Largest%20Values%20From%20Labels.js) · [Go](./1090%20Largest%20Values%20From%20Labels.go) · [Rust](./1090%20Largest%20Values%20From%20Labels.rs)

## 题目描述

<p>以两个整数数组 &nbsp;<code>values</code>&nbsp;和 <code>labels</code>&nbsp;给定&nbsp;<code>n</code>&nbsp;个项的值和标签，并且给出两个整数&nbsp;<code>numWanted</code>&nbsp;和 <code>useLimit</code> 。</p>

<p>你的任务是从这些项中找到一个值的和 <strong>最大</strong> 的子集使得：</p>

<ul>
	<li>项的数量 <strong>最多</strong> 为&nbsp;<code>numWanted</code>。</li>
	<li>相同标签的项的数量&nbsp;<strong>最多 </strong>为&nbsp;<code>useLimit</code>。</li>
</ul>

<p>返回最大的和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">values = [5,4,3,2,1], labels = [1,1,2,2,3], numWanted = 3, useLimit = 1</span></p>

<p><strong>输出：</strong><span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>选择的子集是第一个、第三个和第五个项，其值之和为 5 + 3 + 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">values = [5,4,3,2,1], labels = [1,3,3,3,2], numWanted = 3, useLimit = 2</span></p>

<p><strong>输出：</strong><span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p>选择的子集是第一个、第二个和第三个项，其值之和为 5 + 4 + 3。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">values = [9,8,8,7,6], labels = [0,0,0,1,1], numWanted = 3, useLimit = 1</span></p>

<p><strong>输出：</strong><span class="example-io">16</span></p>

<p><strong>解释：</strong></p>

<p>选择的子集是第一个和第四个项，其值之和为 9 + 7。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == values.length == labels.length</code></li>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= values[i], labels[i] &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= numWanted, useLimit &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序 + 哈希表

> **思考**
>
> 子集大小不超过 $\textit{numWanted}$，同一标签至多 $\textit{useLimit}$ 次，要值和最大。应优先取数值大的项，并用计数卡住标签配额。 $n\le 2\times 10^4$，排序后线性挑选即可。
>
> 把 $(\textit{value},\textit{label})$ 按值降序，扫描时若该标签未达上限则选入，直到选满 $\textit{numWanted}$。
>
> 哈希表 $\textit{cnt}$ 记录各标签已用次数。

根据题目描述，我们需要从 $n$ 个元素的集合中选出一个子集，子集元素个数不超过 $\textit{numWanted}$，且子集中最多有相同标签的 $\textit{useLimit}$ 项，使得子集的值之和最大。因此，我们应该贪心地选择集合中值较大的元素，同时记录每个标签出现的次数，当某个标签出现的次数达到 $\textit{useLimit}$ 时，我们就不能再选择该标签对应的元素了。

具体地，我们先将集合中的元素按照值从大到小进行排序，然后从前向后遍历排序后的元素。在遍历的过程中，我们使用一个哈希表 $\textit{cnt}$ 记录每个标签出现的次数，如果某个标签出现的次数达到了 $\textit{useLimit}$，那么我们就跳过该元素，否则我们就将该元素的值加到最终的答案中，并将该标签出现的次数加 $1$。同时，我们用一个变量 $\textit{num}$ 记录当前子集中的元素个数，当 $\textit{num}$ 达到 $\textit{numWanted}$ 时，我们就可以结束遍历了。

遍历结束后，我们就得到了最大的分数。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是集合中的元素个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subset of size at most $\textit{numWanted}$ may take a label at most $\textit{useLimit}$ times and should maximize the value sum. Larger values come first; a counter enforces the per-label cap. $n\le 2\times 10^4$ allows a sort then a linear pick.
>
> Sort $(\textit{value},\textit{label})$ descending and take an item when its label is still under the limit, until $\textit{numWanted}$ items are chosen.
>
> $\textit{cnt}$ stores how often each label has been used.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 values, labels, numWanted, useLimit"]) --> A["打包 (value, label) 并按 value 降序排序"]
    A --> B["初始化标签计数 cnt、选数 count = 0、和 ans = 0"]
    B --> C["依次遍历配对 (val, lab)"]
    C --> D{"cnt[lab] 小于 useLimit 且 count 小于 numWanted?"}
    D -->|"是"| E["累加 ans += val，cnt[lab] 与 count 各加 1"]
    D -->|"否"| C
    E -->|"继续"| C
    C -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1090 Largest Values From Labels.js](./1090%20Largest%20Values%20From%20Labels.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-values-from-labels/description/
 */

/**
 * @param {number[]} values
 * @param {number[]} labels
 * @param {number} numWanted
 * @param {number} useLimit
 * @return {number}
 */
function largestValsFromLabels(values, labels, numWanted, useLimit) {
    const n = values.length;
    const pairs = new Array(n);
    for(let i = 0; i < n; ++i){
        pairs[i] = [
            values[i],
            labels[i]
        ];
    }
    pairs.sort((a, b)=>b[0] - a[0]);
    const cnt = new Map();
    let ans = 0;
    for(let i = 0, num = 0; i < n && num < numWanted; ++i){
        const [v, l] = pairs[i];
        if ((cnt.get(l) || 0) < useLimit) {
            cnt.set(l, (cnt.get(l) || 0) + 1);
            ++num;
            ans += v;
        }
    }
    return ans;
}
```

### Go

> 源码：[1090 Largest Values From Labels.go](./1090%20Largest%20Values%20From%20Labels.go)

```go
// @desc see:https://leetcode.com/problems/largest-values-from-labels/description/

func largestValsFromLabels(values []int, labels []int, numWanted int, useLimit int) (ans int) {
	n := len(values)
	pairs := make([][2]int, n)
	for i := 0; i < n; i++ {
		pairs[i] = [2]int{values[i], labels[i]}
	}
	sort.Slice(pairs, func(i, j int) bool { return pairs[i][0] > pairs[j][0] })
	cnt := map[int]int{}
	for i, num := 0, 0; i < n && num < numWanted; i++ {
		v, l := pairs[i][0], pairs[i][1]
		if cnt[l] < useLimit {
			cnt[l]++
			num++
			ans += v
		}
	}
	return
}
```

### Rust

> 源码：[1090 Largest Values From Labels.rs](./1090%20Largest%20Values%20From%20Labels.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-values-from-labels/description/

use std::cmp::Ordering;
use std::collections::hash_map::Entry;
use std::collections::{BinaryHeap, HashMap};

struct Item {
    value: u32,
    label: u32,
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        Ord::cmp(self, other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(Ord::cmp(self, other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        Ord::cmp(&self.value, &other.value)
    }
}

impl Solution {
    pub fn largest_vals_from_labels(values: Vec<i32>, labels: Vec<i32>, num_wanted: i32, use_limit: i32) -> i32 {
        let use_limit = use_limit.cast_unsigned();

        let mut queue = values
            .into_iter()
            .zip(labels)
            .map(|(value, label)| Item {
                value: value.cast_unsigned(),
                label: label.cast_unsigned(),
            })
            .collect::<BinaryHeap<_>>();

        let mut score = 0;
        let mut label_used = HashMap::new();
        let mut total_used = 0;

        while let Some(item) = queue.pop() {
            match label_used.entry(item.label) {
                Entry::Occupied(entry) => {
                    if *entry.get() < use_limit {
                        *entry.into_mut() += 1;
                    } else {
                        continue;
                    }
                }
                Entry::Vacant(entry) => {
                    entry.insert(1);
                }
            }

            score += item.value;
            total_used += 1;

            if total_used == num_wanted {
                break;
            }
        }

        score as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1090](https://leetcode.cn/problems/largest-values-from-labels/description/) · [LeetCode #1090](https://leetcode.com/problems/largest-values-from-labels/description/)。
