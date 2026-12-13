# [986. 区间列表的交集 (Interval List Intersections)](https://leetcode.cn/problems/interval-list-intersections/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`扫描线`
>
> [力扣中文题面](https://leetcode.cn/problems/interval-list-intersections/description/) · [LeetCode 英文题面](https://leetcode.com/problems/interval-list-intersections/description/) | 源码：[JavaScript](./986%20Interval%20List%20Intersections.js) · [Go](./986%20Interval%20List%20Intersections.go) · [Rust](./986%20Interval%20List%20Intersections.rs)

## 题目描述

<p>给定两个由一些<strong> 闭区间 </strong>组成的列表，<code>firstList</code> 和 <code>secondList</code> ，其中 <code>firstList[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 而 <code>secondList[j] = [start<sub>j</sub>, end<sub>j</sub>]</code> 。每个区间列表都是成对 <strong>不相交</strong> 的，并且 <strong>已经排序</strong> 。</p>

<p>返回这 <strong>两个区间列表的交集</strong> 。</p>

<p>形式上，<strong>闭区间</strong> <code>[a, b]</code>（其中 <code>a <= b</code>）表示实数 <code>x</code> 的集合，而 <code>a <= x <= b</code> 。</p>

<p>两个闭区间的 <strong>交集</strong> 是一组实数，要么为空集，要么为闭区间。例如，<code>[1, 3]</code> 和 <code>[2, 4]</code> 的交集为 <code>[2, 3]</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/interval1.png" style="width: 700px; height: 194px;" />
<pre>
<strong>输入：</strong>firstList = [[0,2],[5,10],[13,23],[24,25]], secondList = [[1,5],[8,12],[15,24],[25,26]]
<strong>输出：</strong>[[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>firstList = [[1,3],[5,9]], secondList = []
<strong>输出：</strong>[]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>firstList = [], secondList = [[4,8],[10,12]]
<strong>输出：</strong>[]
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>firstList = [[1,7]], secondList = [[3,10]]
<strong>输出：</strong>[[3,7]]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 <= firstList.length, secondList.length <= 1000</code></li>
	<li><code>firstList.length + secondList.length >= 1</code></li>
	<li><code>0 <= start<sub>i</sub> < end<sub>i</sub> <= 10<sup>9</sup></code></li>
	<li><code>end<sub>i</sub> < start<sub>i+1</sub></code></li>
	<li><code>0 <= start<sub>j</sub> < end<sub>j</sub> <= 10<sup>9</sup> </code></li>
	<li><code>end<sub>j</sub> < start<sub>j+1</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 两份闭区间列表各自已按端点排序且内部不相交，求所有交集。双指针指向当前区间，交集为 $[\max(s_1,s_2),\min(e_1,e_2)]$，若左端不超过右端则记录。结束较早的那条指针前进。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Two lists of closed intervals are each sorted and internally disjoint; we want every intersection. Two pointers hold the current intervals. Their overlap is $[\max(s_1,s_2),\min(e_1,e_2)]$ and is recorded when nonempty. Advance the pointer whose interval ends first.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 firstList 与 secondList"]) --> A["双指针 i = 0, j = 0"]
    A --> B{"i 小于 n 且 j 小于 m?"}
    B -->|"否"| Z(["返回交集列表 res"])
    B -->|"是"| C["计算交集区间 [max(s1,s2), min(e1,e2)]"]
    C --> D{"左端 ≤ 右端?"}
    D -->|"是"| E["加入交集并比较右端点"]
    D -->|"否"| F["跳过并比较右端点"]
    E --> G["若 e1 小于 e2 则 i++, 否则 j++"]
    F --> G
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[986 Interval List Intersections.js](./986%20Interval%20List%20Intersections.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/interval-list-intersections/description/
 */

/**
 * @param {number[][]} firstList
 * @param {number[][]} secondList
 * @return {number[][]}
 */
function intervalIntersection(firstList, secondList) {
    const n = firstList.length;
    const m = secondList.length;
    const res = [];
    let i = 0;
    let j = 0;
    while(i < n && j < m){
        const start = Math.max(firstList[i][0], secondList[j][0]);
        const end = Math.min(firstList[i][1], secondList[j][1]);
        if (start <= end) {
            res.push([
                start,
                end
            ]);
        }
        if (firstList[i][1] < secondList[j][1]) {
            i++;
        } else {
            j++;
        }
    }
    return res;
}
```

### Go

> 源码：[986 Interval List Intersections.go](./986%20Interval%20List%20Intersections.go)

```go
// @desc see:https://leetcode.com/problems/interval-list-intersections/description/

func intervalIntersection(firstList [][]int, secondList [][]int) [][]int {
	m, n := len(firstList), len(secondList)
	var ans [][]int
	for i, j := 0, 0; i < m && j < n; {
		l := max(firstList[i][0], secondList[j][0])
		r := min(firstList[i][1], secondList[j][1])
		if l <= r {
			ans = append(ans, []int{l, r})
		}
		if firstList[i][1] < secondList[j][1] {
			i++
		} else {
			j++
		}
	}
	return ans
}
```

### Rust

> 源码：[986 Interval List Intersections.rs](./986%20Interval%20List%20Intersections.rs)

```rust
// @desc see:https://leetcode.com/problems/interval-list-intersections/description/

impl Solution {
    pub fn interval_intersection(
        first_list: Vec<Vec<i32>>,
        second_list: Vec<Vec<i32>>,
    ) -> Vec<Vec<i32>> {
        let n = first_list.len();
        let m = second_list.len();
        let mut res = Vec::new();
        let (mut i, mut j) = (0, 0);
        while i < n && j < m {
            let start = first_list[i][0].max(second_list[j][0]);
            let end = first_list[i][1].min(second_list[j][1]);
            if start <= end {
                res.push(vec![start, end]);
            }
            if first_list[i][1] < second_list[j][1] {
                i += 1;
            } else {
                j += 1;
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #986](https://leetcode.cn/problems/interval-list-intersections/description/) · [LeetCode #986](https://leetcode.com/problems/interval-list-intersections/description/)。
