# [2015. 每段建筑物的平均高度 (Average Height of Buildings in Each Segment) 🔒](https://leetcode.cn/problems/average-height-of-buildings-in-each-segment/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/average-height-of-buildings-in-each-segment/description/) · [LeetCode 英文题面](https://leetcode.com/problems/average-height-of-buildings-in-each-segment/description/) | 源码：[JavaScript](./2015%20Average%20Height%20of%20Buildings%20in%20Each%20Segment.js) · [Go](./2015%20Average%20Height%20of%20Buildings%20in%20Each%20Segment.go) · [Rust](./2015%20Average%20Height%20of%20Buildings%20in%20Each%20Segment.rs)

## 题目描述

<p>一条完全笔直的街道由一条数字线表示。街道上有建筑物，由二维整数阵列&nbsp;<code>buildings</code> 表示，其中 <code>buildings[i] = [start<sub>i</sub>, end<sub>i</sub>, height<sub>i</sub>]</code>。这意味着在 <strong>半封闭的位置</strong><code>[starti，endi)</code>&nbsp;有一座高度为&nbsp;<code>height<sub>i</sub></code>&nbsp;的建筑。<br />
你想用 <strong>最少</strong> 数量的非重叠 <strong>部分</strong> 来 <strong>描述</strong> 街道上建筑物的高度。街道可以用2D整数数组&nbsp;<code>street</code>&nbsp;来表示，其中&nbsp;<code>street[j] = [left<sub>j</sub>, right<sub>j</sub>, average<sub>j</sub>]</code>&nbsp;描述了道路的 <strong>半封闭区域</strong>&nbsp;<code>[left<sub>j</sub>, right<sub>j</sub>)</code>&nbsp;，该段中建筑物的 <strong>平均</strong> 高度为&nbsp;<code>average<sub>j</sub></code> 。</p>

<ul>
	<li>例如，如果&nbsp;<code>buildings = [[1,5,2],[3,10,4]]</code>&nbsp;，&nbsp;<code>street = [[1,3,2],[3,5,3],[5,10,4]]</code>&nbsp;可以表示街道，因为：
    <ul>
    	<li>从 1 到 3 ，只有第一栋建筑的平均高度为 <code>2 / 1 = 2</code> 。</li>
    	<li>从 3 到 5 ，第一和第二栋建筑的平均高度均为&nbsp;<code>（2+4） / 2 = 3 </code>。</li>
    	<li>从 5 到 10 ，只有第二栋建筑的平均高度为 <code>4 / 1 = 4</code> 。</li>
    </ul>
    </li>
</ul>

<p>给定&nbsp;<code>buildings</code> ，返回如上所述的二维整数矩阵<em>&nbsp;</em><code>street</code><em>&nbsp;</em>（ <strong>不包括</strong> 街道上没有建筑物的任何区域）。您可以按 <strong>任何顺序</strong> 返回数组。<br />
<code>n</code> 个元素的 <strong>平均值</strong> 是 <code>n</code> 个元素除以&nbsp;<code>n</code> 的 <strong>总和</strong> （<strong>整数除法</strong>）。<br />
<strong>半闭合段</strong>&nbsp;<code>[a, b)</code>&nbsp;是点&nbsp;<code>a</code>&nbsp;和 <code>b</code> 之间的数字线的截面，<strong>包括</strong> 点 <code>a</code> ，<strong>不包括&nbsp;</strong>点 <code>b</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例1：</strong></p>
<img src="./images/image-20210921224001-2.png" />
<pre>
<strong>输入:</strong> buildings = [[1,4,2],[3,9,4]]
<strong>输出:</strong> [[1,3,2],[3,4,3],[4,9,4]]
<strong>解释:</strong>
从 1 到 3 ，只有第一栋建筑的平均高度为 2 / 1 = 2。
从 3 到 4 ，第一和第二栋建筑的平均高度均为（2+4）/ 2 = 3。
从 4 到 9 ，只有第二栋建筑的平均高度为 4 / 1 = 4。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> buildings = [[1,3,2],[2,5,3],[2,8,3]]
<strong>输出:</strong> [[1,3,2],[3,8,3]]
<strong>解释:</strong>
从 1 到 2 ，只有第一栋建筑的平均高度为 2 / 1 = 2。
从 2 到 3 ，这三座建筑的平均高度均为 （2+3+3） / 3 = 2。
从 3 到 5 ，第二和第三栋楼都在那里，平均高度为 （3+3） / 2 = 3。
从 5 到 8 ，只有最后一栋建筑的平均高度为 3 / 1 = 3。
从 1 到 3 的平均高度是相同的，所以我们可以把它们分成一个部分。
从 3 到 8 的平均高度是相同的，所以我们可以把它们分成一个部分。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> buildings = [[1,2,1],[5,6,1]]
<strong>输出:</strong> [[1,2,1],[5,6,1]]
<strong>解释:</strong>
从 1 到 2 ，只有第一栋建筑的平均高度为 1 / 1 = 1。
从 2 到 5 ，没有建筑物，因此不包括在输出中。
从 5 到 6 ，只有第二栋建筑的平均高度为 1 / 1 = 1。
我们无法将这些部分组合在一起，因为没有建筑的空白空间将这些部分隔开。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= buildings.length &lt;= 10<sup>5</sup></code></li>
	<li><code>buildings[i].length == 3</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt; end<sub>i</sub> &lt;= 10<sup>8</sup></code></li>
	<li><code>1 &lt;= height<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分思想 + 哈希表

> **思考**
>
> 建筑物左右端点稀疏， $n$ 不大但坐标范围可能很宽，不能开真实差分数组。每个区间对起点加高度、对终点减高度，并对建筑物个数做同样的差分。
>
> 按坐标排序扫过去，维护当前高度和 $s$ 与栋数 $m$，平均为 $s//m$。相邻段平均相同则合并端点。
>
> 哈希表记录变更，排序键值后一次扫描输出。

我们可以利用差分思想，用一个哈希表 $\textit{cnt}$ 记录每个位置的建筑物数量变化，用另一个哈希表 $d$ 记录每个位置的高度变化。

接下来，我们对哈希表 $d$ 按照键值进行排序，用一个变量 $s$ 记录当前位置的高度和，用一个变量 $m$ 记录当前位置的建筑物数量。

然后遍历哈希表 $d$，对于每个位置，如果 $m$ 不为 0，说明此前有建筑物，我们计算出平均高度，如果当前位置的建筑物与上个建筑物的平均高度相同，则合并，否则加入结果集。

最后返回结果集即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为建筑物数量。

## Solution Explanation (English)

### Solution 1: Difference Array + Hash Table

> **Thinking**
>
> Endpoints are sparse, so a dense difference array is wasteful. Each building adds height at start and subtracts at end, and the same for building counts.
>
> Sweep sorted coordinates, keep height sum $s$ and count $m$, and average $s//m$. Merge adjacent segments with the same average.
>
> Hash maps store deltas; one sorted pass emits the answer.

We can use the difference array concept, utilizing a hash table $\textit{cnt}$ to record the change in the number of buildings at each position, and another hash table $d$ to record the change in height at each position.

Next, we sort the hash table $d$ by its keys, use a variable $s$ to record the current total height, and a variable $m$ to record the current number of buildings.

Then, we traverse the hash table $d$. For each position, if $m$ is not 0, it means there are buildings at the previous positions. We calculate the average height. If the average height of the buildings at the current position is the same as that of the previous buildings, we merge them; otherwise, we add the current position to the result set.

Finally, we return the result set.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of buildings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入建筑物区间 [start, end, height]"]) --> A["用哈希表 cnt 与 d 差分记录各端点的栋数与高度变化"]
    A --> B["收集所有变更坐标并按升序排序"]
    B --> C["扫描排序后坐标，维护当前高度和 s 与栋数 m"]
    C --> D["若 m 大于 0 则本段平均高 avg = floor(s / m)"]
    D --> E{"相邻两段均非空且 avg 相等?"}
    E -->|"是"| F["合并当前段到上一段的右端点"]
    E -->|"否"| G["开启新段并累加当前坐标的差分变化"]
    F --> C
    G --> C
    C -->|"扫描结束"| Z(["返回合并后的分段平均高度列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2015 Average Height of Buildings in Each Segment.js](./2015%20Average%20Height%20of%20Buildings%20in%20Each%20Segment.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/average-height-of-buildings-in-each-segment/description/
 */

function averageHeightOfBuildings(buildings) {
    const cnt = new Map();
    const d = new Map();
    for (const [start, end, height] of buildings){
        cnt.set(start, (cnt.get(start) || 0) + 1);
        cnt.set(end, (cnt.get(end) || 0) - 1);
        d.set(start, (d.get(start) || 0) + height);
        d.set(end, (d.get(end) || 0) - height);
    }
    let [s, m] = [
        0,
        0
    ];
    let last = -1;
    const ans = [];
    const sortedKeys = Array.from(d.keys()).sort((a, b)=>a - b);
    for (const k of sortedKeys){
        const v = d.get(k);
        if (m > 0) {
            const avg = Math.floor(s / m);
            if (ans.length > 0 && ans.at(-1)[2] === avg && ans.at(-1)[1] === last) {
                ans[ans.length - 1][1] = k;
            } else {
                ans.push([
                    last,
                    k,
                    avg
                ]);
            }
        }
        s += v;
        m += cnt.get(k);
        last = k;
    }
    return ans;
}
```

### Go

> 源码：[2015 Average Height of Buildings in Each Segment.go](./2015%20Average%20Height%20of%20Buildings%20in%20Each%20Segment.go)

```go
// @desc see:https://leetcode.com/problems/average-height-of-buildings-in-each-segment/description/

func averageHeightOfBuildings(buildings [][]int) [][]int {
	cnt := make(map[int]int)
	d := make(map[int]int)

	for _, e := range buildings {
		start, end, height := e[0], e[1], e[2]
		cnt[start]++
		cnt[end]--
		d[start] += height
		d[end] -= height
	}

	s, m := 0, 0
	last := -1
	var ans [][]int

	keys := make([]int, 0, len(d))
	for k := range d {
		keys = append(keys, k)
	}
	sort.Ints(keys)

	for _, k := range keys {
		v := d[k]
		if m > 0 {
			avg := s / m
			if len(ans) > 0 && ans[len(ans)-1][2] == avg && ans[len(ans)-1][1] == last {
				ans[len(ans)-1][1] = k
			} else {
				ans = append(ans, []int{last, k, avg})
			}
		}
		s += v
		m += cnt[k]
		last = k
	}

	return ans
}
```

### Rust

> 源码：[2015 Average Height of Buildings in Each Segment.rs](./2015%20Average%20Height%20of%20Buildings%20in%20Each%20Segment.rs)

```rust
// @desc see:https://leetcode.com/problems/average-height-of-buildings-in-each-segment/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn average_height_of_buildings(buildings: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut events: BTreeMap<i32, (i64, i64)> = BTreeMap::new();
        for b in buildings {
            let (start, end, h) = (b[0], b[1], b[2] as i64);
            let e1 = events.entry(start).or_insert((0, 0));
            e1.0 += 1;
            e1.1 += h;
            let e2 = events.entry(end).or_insert((0, 0));
            e2.0 -= 1;
            e2.1 -= h;
        }
        let mut sum_h = 0i64;
        let mut cnt = 0i64;
        let mut last = -1;
        let mut ans: Vec<Vec<i32>> = Vec::new();
        for (k, (dc, dh)) in events {
            if cnt > 0 {
                let avg = (sum_h / cnt) as i32;
                if let Some(prev) = ans.last_mut()
                    && prev[2] == avg
                    && prev[1] == last
                {
                    prev[1] = k;
                } else {
                    ans.push(vec![last, k, avg]);
                }
            }
            cnt += dc;
            sum_h += dh;
            last = k;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2015](https://leetcode.cn/problems/average-height-of-buildings-in-each-segment/description/) · [LeetCode #2015](https://leetcode.com/problems/average-height-of-buildings-in-each-segment/description/)。
