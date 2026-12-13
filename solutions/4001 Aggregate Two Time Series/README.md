# [4001. 聚合两个时间序列 (Aggregate Two Time Series)](https://leetcode.cn/problems/aggregate-two-time-series/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/aggregate-two-time-series/description/) · [LeetCode 英文题面](https://leetcode.com/problems/aggregate-two-time-series/description/) | 源码：[JavaScript](./4001%20Aggregate%20Two%20Time%20Series.js) · [Go](./4001%20Aggregate%20Two%20Time%20Series.go) · [Rust](./4001%20Aggregate%20Two%20Time%20Series.rs)

## 题目描述

<p>给你两个二维整数数组 <code>series1</code> 和 <code>series2</code>。</p>

<p>两个序列中的每个元素都表示为 <code>[timestamp, value]</code>，其中：</p>

<ul>
	<li><code>timestamp</code> 是表示时间的整数。</li>
	<li><code>value</code> 是表示该时间点对应值的整数。</li>
</ul>

<p>每个数组都按照 <code>timestamp</code> 的<strong>&nbsp;严格递增&nbsp;</strong>顺序排列。</p>

<p>若某个序列中某个时间戳 <strong>缺失</strong>&nbsp;，且该序列中存在更晚的时间戳，则将该缺失时间戳的值设为下一个更晚时间戳对应的值。否则，该时间点的值视为 0。</p>

<p><strong>聚合序列&nbsp;</strong>通过以下方式构造：对于两个序列中出现过的每个时间戳，将两个序列在该时间戳对应的值相加。</p>

<p>返回聚合后的序列，格式为二维整数数组 <code>[timestamp, summedValue]</code>，并按照 <code>timestamp</code> <strong>严格递增&nbsp;</strong>排序。</p>

<p>如果一个数组中的每个元素都严格大于前一个元素，则称该数组为&nbsp;<strong>严格递增&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">series1 = [[1,3],[4,1]], series2 = [[2,2],[5,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1,5],[2,3],[4,3],[5,2]]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">时间戳</th>
			<th style="border: 1px solid black;"><code>series1</code></th>
			<th style="border: 1px solid black;"><code>series2</code></th>
			<th style="border: 1px solid black;"><code>summedValue</code></th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>因此，聚合后的序列为 <code>[[1, 5], [2, 3], [4, 3], [5, 2]]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">series1 = [[1,5],[3,1]], series2 = [[2,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1,7],[2,3],[3,1]]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">时间戳</th>
			<th style="border: 1px solid black;"><code>series1</code></th>
			<th style="border: 1px solid black;"><code>series2</code></th>
			<th style="border: 1px solid black;"><code>summedValue</code></th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">7</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，聚合后的序列为 <code>[[1, 7], [2, 3], [3, 1]]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">series1 = [[1,5]], series2 = [[1000000000,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1,7],[1000000000,2]]</span></p>

<p><strong>解释：</strong></p>

<p>在时间戳 1 处，<code>series2</code> 中下一个可用时间戳是 1000000000，其值为 2。在时间戳 1000000000 处，<code>series1</code> 中不存在更晚的时间戳，因此其值为 0。最终结果只包含至少出现在两个序列之一中的时间戳。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= series1.length, series2.length &lt;= 10<sup>5</sup></code></li>
	<li><code>series1[i].length == series2[i].length == 2</code></li>
	<li><code>1 &lt;= series1[i][0], series2[i][0] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= series1[i][1], series2[i][1] &lt;= 10<sup>9</sup></code></li>
	<li>每个序列都按照 <code>timestamp</code> 严格递增排序。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 两段序列均已按时间戳严格递增，长度可达 $10^5$。若先把时刻丢进哈希表再逐点回填缺失值，既要处理「对端尚未出现」的边界，也多一次随机访问。
>
> 对齐本质是有序归并。双指针同时前进，每次取出较早的时刻，并把另一序列当前指针上的值加到该点；时刻相同则两指针一起前进。
>
> 某一序列耗尽后，对端不再提供新的更新，剩余点按原值追加即可。

两个序列均按时间戳严格递增，可用双指针合并。缺失时间戳取「下一个更晚时间戳」的值，等价于：当前指针指向的值可直接作为该序列在更早缺失时间点上的取值。

设指针 $i$、 $j$ 分别指向两个序列。当两者都未遍历完时：

- 若 $t_1 = t_2$，输出 $[t_1, v_1 + v_2]$，两指针均右移；
- 若 $t_1 < t_2$，输出 $[t_1, v_1 + v_2]$（ $\textit{series2}$ 用当前更晚的 $v_2$），仅 $i$ 右移；
- 若 $t_2 < t_1$，对称处理。

某一序列耗尽后，另一序列的剩余点直接追加（对方已无更晚时间戳，对应值为 $0$）。

时间复杂度 $O(m + n)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别是两个序列的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Both series are strictly increasing in time and can have length $10^5$. Hashing timestamps and then backfilling missing points adds boundary cases and random access we do not need.
>
> Alignment is an ordered merge. Two pointers always emit the earlier timestamp and add the other series' current value; equal timestamps advance both pointers.
>
> After one series ends, the leftover points have no further counterpart update and are appended as-is.

Both series are strictly increasing by timestamp, so they can be merged with two pointers. Taking the value of the next later timestamp for a missing timestamp is equivalent to: the value at the current pointer can be used directly for earlier missing timestamps in that series.

Let pointers $i$ and $j$ point to the two series. While both are not exhausted:

- If $t_1 = t_2$, output $[t_1, v_1 + v_2]$ and advance both pointers;
- If $t_1 < t_2$, output $[t_1, v_1 + v_2]$ (series2 uses the current later $v_2$) and advance only $i$;
- If $t_2 < t_1$, handle symmetrically.

After one series is exhausted, append the remaining points of the other series directly (there is no later timestamp on the opposite side, so its value is $0$).

The time complexity is $O(m + n)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the lengths of the two series.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 series1 与 series2"]) --> A["初始化指针 i=0 j=0 及结果 ans"]
    A --> B{"i 小于 m 且 j 小于 n?"}
    B -->|"否"| F(["原样追加剩余序列并返回 ans"])
    B -->|"是"| C{"比较时间戳 t1 与 t2"}
    C -->|"t1 = t2"| D["记录 t1 对应 v1+v2 且 i,j 同时加 1"]
    C -->|"t1 小于 t2"| E["用 t2 的值填补并记录 t1, i 加 1"]
    C -->|"t1 大于 t2"| G["用 t1 的值填补并记录 t2, j 加 1"]
    D --> B
    E --> B
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4001 Aggregate Two Time Series.js](./4001%20Aggregate%20Two%20Time%20Series.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/aggregate-two-time-series/description/
 */

/**
 * @param {number[][]} series1
 * @param {number[][]} series2
 * @return {number[][]}
 */
function aggregateTimeSeries(series1, series2) {
    const m = series1.length;
    const n = series2.length;
    let i = 0;
    let j = 0;
    const ans = [];
    while(i < m && j < n){
        const [t1, v1] = series1[i];
        const [t2, v2] = series2[j];
        if (t1 === t2) {
            ans.push([
                t1,
                v1 + v2
            ]);
            i++;
            j++;
        } else if (t1 < t2) {
            ans.push([
                t1,
                v1 + v2
            ]);
            i++;
        } else {
            ans.push([
                t2,
                v1 + v2
            ]);
            j++;
        }
    }
    while(i < m){
        ans.push(series1[i]);
        i++;
    }
    while(j < n){
        ans.push(series2[j]);
        j++;
    }
    return ans;
}
```

### Go

> 源码：[4001 Aggregate Two Time Series.go](./4001%20Aggregate%20Two%20Time%20Series.go)

```go
// @desc see:https://leetcode.com/problems/aggregate-two-time-series/description/

func aggregateTimeSeries(series1 [][]int, series2 [][]int) [][]int {
	m, n := len(series1), len(series2)
	i, j := 0, 0
	ans := make([][]int, 0)

	for i < m && j < n {
		t1, v1 := series1[i][0], series1[i][1]
		t2, v2 := series2[j][0], series2[j][1]

		if t1 == t2 {
			ans = append(ans, []int{t1, v1 + v2})
			i++
			j++
		} else if t1 < t2 {
			ans = append(ans, []int{t1, v1 + v2})
			i++
		} else {
			ans = append(ans, []int{t2, v1 + v2})
			j++
		}
	}

	for i < m {
		ans = append(ans, series1[i])
		i++
	}

	for j < n {
		ans = append(ans, series2[j])
		j++
	}

	return ans
}
```

### Rust

> 源码：[4001 Aggregate Two Time Series.rs](./4001%20Aggregate%20Two%20Time%20Series.rs)

```rust
// @desc see:https://leetcode.com/problems/aggregate-two-time-series/description/

use std::cmp::Ordering;

impl Solution {
    pub fn aggregate_time_series(nums1: Vec<Vec<i32>>, nums2: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut result = Vec::with_capacity(nums1.len() + nums2.len());
        let mut iter_1 = nums1.into_iter();
        let mut iter_2 = nums2.into_iter();

        'outer: while let Some(mut left) = iter_1.next() {
            let mut left_slice: &mut [_; 2] = left.as_mut_slice().try_into().ok().unwrap();

            for mut right in iter_2.by_ref() {
                let right_slice: &mut [_; 2] = right.as_mut_slice().try_into().ok().unwrap();

                loop {
                    match u32::cmp(&left_slice[0].cast_unsigned(), &right_slice[0].cast_unsigned()) {
                        Ordering::Less => {
                            left_slice[1] += right_slice[1];
                            result.push(left);

                            if let Some(new_left) = iter_1.next() {
                                left = new_left;
                                left_slice = left.as_mut_slice().try_into().ok().unwrap();
                            } else {
                                result.push(right);

                                break 'outer;
                            }
                        }
                        Ordering::Equal => {
                            left_slice[1] += right_slice[1];
                            result.push(left);

                            continue 'outer;
                        }
                        Ordering::Greater => {
                            right_slice[1] += left_slice[1];
                            result.push(right);

                            break;
                        }
                    }
                }
            }

            iter_2 = iter_1;
            result.push(left);

            break;
        }

        result.extend(iter_2);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4001](https://leetcode.cn/problems/aggregate-two-time-series/description/) · [LeetCode #4001](https://leetcode.com/problems/aggregate-two-time-series/description/)。
