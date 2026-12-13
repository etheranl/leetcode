# [1086. 前五科的均分 (High Five) 🔒](https://leetcode.cn/problems/high-five/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/high-five/description/) · [LeetCode 英文题面](https://leetcode.com/problems/high-five/description/) | 源码：[JavaScript](./1086%20High%20Five.js) · [Go](./1086%20High%20Five.go) · [Rust](./1086%20High%20Five.rs)

## 题目描述

<p>给你一个不同学生的分数列表 <code>items</code>，其中 <code>items[i] = [ID<sub>i</sub>, score<sub>i</sub>]</code> 表示 <code>ID<sub>i</sub></code> 的学生的一科分数，你需要计算每个学生 <strong>最高的五科 </strong>成绩的 <strong>平均分</strong>。</p>

<p>返回答案 <code>result</code> 以数对数组形式给出<em>，</em>其中<em> </em><code>result[j] = [ID<sub>j</sub>, topFiveAverage<sub>j</sub>]</code><em> </em>表示<em> </em><code>ID<sub>j</sub></code><em> </em>的学生和他 <strong>最高的五科 </strong>成绩的 <strong>平均分</strong><em>。</em><code>result</code><em> </em>需要按<em> </em><code>ID<sub>j</sub></code><em>  </em>递增的 <strong>顺序排列</strong> 。</p>

<p>学生 <strong>最高的五科 </strong>成绩的 <strong>平均分 </strong>的计算方法是将最高的五科分数相加，然后用 <strong>整数除法</strong> 除以 5 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>items = [[1,91],[1,92],[2,93],[2,97],[1,60],[2,77],[1,65],[1,87],[1,100],[2,100],[2,76]]
<strong>输出：</strong>[[1,87],[2,88]]
<strong>解释：</strong>
ID = 1 的学生分数为 91、92、60、65、87 和 100 。前五科的平均分 (100 + 92 + 91 + 87 + 65) / 5 = 87
ID = 2 的学生分数为 93、97、77、100 和 76 。前五科的平均分 (100 + 97 + 93 + 77 + 76) / 5 = 88.6，但是由于使用整数除法，结果转换为 88
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>items = [[1,100],[7,100],[1,100],[7,100],[1,100],[7,100],[1,100],[7,100],[1,100],[7,100]]
<strong>输出：</strong>[[1,100],[7,100]]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= items.length <= 1000</code></li>
	<li><code>items[i].length == 2</code></li>
	<li><code>1 <= ID<sub>i</sub> <= 1000</code></li>
	<li><code>0 <= score<sub>i</sub> <= 100</code></li>
	<li>对于每个 <code>ID<sub>i</sub></code>，<strong>至少</strong> 存在五个分数</li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 每名学生至少五门成绩，要最高五门的整数平均，并按编号升序输出。先按人收集分数再取最大的五门即可。
>
> 哈希表存各人的分数列表，扫到的最大编号为 $m$。从 $1$ 到 $m$ 依序对存在的列表用 `nlargest(5)` 求和整除 $5$。
>
> 空编号自然跳过，输出已按编号有序。

我们先用一个哈希表或数组 $d$ 记录每个学生的分数列表，然后从小到大遍历学生的编号，对于每个学生，我们将他的分数列表排序，然后取最高的五个分数求平均值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是学生的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each student has at least five scores; we need the integer average of the top five, ordered by id. Collect scores per student and take the five largest.
>
> A map stores the lists and $m$ is the largest id seen. For each existing id in $1..m$, `nlargest(5)` is summed and divided by $5$.
>
> Missing ids are skipped, so the output is already sorted.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入成绩列表 items"]) --> A["按学生 ID 将分数存入桶数组 d[id]"]
    A --> B["按学生 ID 从小到大遍历"]
    B --> C{"d[id] 非空?"}
    C -->|"是"| D["对 d[id] 降序排序并取前 5 科之和整除 5"]
    D --> E["将 [id, 均分] 写入答案列表"]
    C -->|"否"| B
    E -->|"继续遍历"| B
    B -->|"遍历完成"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1086 High Five.js](./1086%20High%20Five.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/high-five/description/
 */

function highFive(items) {
    const d = Array(1001).fill(0).map(()=>Array(0));
    for (const [i, x] of items){
        d[i].push(x);
    }
    const ans = [];
    for(let i = 1; i <= 1000; ++i){
        if (d[i].length > 0) {
            d[i].sort((a, b)=>b - a);
            const s = d[i].slice(0, 5).reduce((a, b)=>a + b);
            ans.push([
                i,
                Math.floor(s / 5)
            ]);
        }
    }
    return ans;
}
```

### Go

> 源码：[1086 High Five.go](./1086%20High%20Five.go)

```go
// @desc see:https://leetcode.com/problems/high-five/description/

func highFive(items [][]int) (ans [][]int) {
	d := make([][]int, 1001)
	for _, item := range items {
		i, x := item[0], item[1]
		d[i] = append(d[i], x)
	}
	for i := 1; i <= 1000; i++ {
		if len(d[i]) > 0 {
			sort.Ints(d[i])
			s := 0
			for j := len(d[i]) - 1; j >= len(d[i])-5; j-- {
				s += d[i][j]
			}
			ans = append(ans, []int{i, s / 5})
		}
	}
	return ans
}
```

### Rust

> 源码：[1086 High Five.rs](./1086%20High%20Five.rs)

```rust
// @desc see:https://leetcode.com/problems/high-five/description/

use std::cmp::Reverse;
use std::collections::BTreeMap;
use std::collections::BinaryHeap;

impl Solution {
    pub fn high_five(items: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut btm: BTreeMap<i32, (BinaryHeap<Reverse<i32>>, i32)> = BTreeMap::new();
        let mut res = vec![];
        for item in items {
            let id = item[0];
            let score = item[1];
            let (pq, sum) = btm.entry(id).or_default();
            pq.push(Reverse(score));
            *sum += score;
            if pq.len() > 5 {
                *sum -= pq.pop().unwrap().0;
            }
        }
        for (id, (_, sum)) in btm {
            res.push(vec![id, sum / 5]);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1086](https://leetcode.cn/problems/high-five/description/) · [LeetCode #1086](https://leetcode.com/problems/high-five/description/)。
