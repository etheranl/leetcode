# [1383. 最大的团队表现值 (Maximum Performance of a Team)](https://leetcode.cn/problems/maximum-performance-of-a-team/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-performance-of-a-team/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-performance-of-a-team/description/) | 源码：[JavaScript](./1383%20Maximum%20Performance%20of%20a%20Team.js) · [Go](./1383%20Maximum%20Performance%20of%20a%20Team.go) · [Rust](./1383%20Maximum%20Performance%20of%20a%20Team.rs)

## 题目描述

<p>给定两个整数 <code>n</code> 和 <code>k</code>，以及两个长度为 <code>n</code> 的整数数组 <code>speed</code> 和<code> efficiency</code>。现有 <code>n</code> 名工程师，编号从 <code>1</code> 到 <code>n</code>。其中 <code>speed[i]</code>&nbsp;和 <code>efficiency[i]</code>&nbsp;分别代表第 <code>i</code>&nbsp;位工程师的速度和效率。</p>

<p>从这 <code>n</code> 名工程师中最多选择 <code>k</code> 名不同的工程师，使其组成的团队具有最大的团队表现值。</p>

<p><strong>团队表现值</strong>&nbsp;的定义为：一个团队中「所有工程师速度的和」乘以他们「效率值中的最小值」。</p>

<p>请你返回该团队的​​​​​​最大团队表现值，由于答案可能很大，请你返回结果对 <code>10^9 + 7</code> 取余后的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 6, speed = [2,10,3,1,5,8], efficiency = [5,4,3,9,7,2], k = 2
<strong>输出：</strong>60
<strong>解释：</strong>
我们选择工程师 2（speed=10 且 efficiency=4）和工程师 5（speed=5 且 efficiency=7）。他们的团队表现值为 performance = (10 + 5) * min(4, 7) = 60 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 6, speed = [2,10,3,1,5,8], efficiency = [5,4,3,9,7,2], k = 3
<strong>输出：</strong>68
<strong>解释：
</strong>此示例与第一个示例相同，除了 k = 3 。我们可以选择工程师 1 ，工程师 2 和工程师 5 得到最大的团队表现值。表现值为 performance = (2 + 10 + 5) * min(5, 4, 7) = 68 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 6, speed = [2,10,3,1,5,8], efficiency = [5,4,3,9,7,2], k = 4
<strong>输出：</strong>72
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= n &lt;= 10^5</code></li>
	<li><code>speed.length == n</code></li>
	<li><code>efficiency.length == n</code></li>
	<li><code>1 &lt;= speed[i] &lt;= 10^5</code></li>
	<li><code>1 &lt;= efficiency[i] &lt;= 10^8</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（小根堆）

> **思考**
>
> 至多 $k$ 人，表现值为速度和乘以效率最小值。 $n \le 10^5$，枚举子集不可行。按效率从高到低加入：当前效率即团队效率下界，只需在已加入的人中保留速度最大的至多 $k$ 个。小根堆在人数达到 $k$ 时弹出最慢者，同时维护速度和，用和乘当前效率更新答案。

本题是求“速度和”与“效率最小值”乘积的最大值。变量有两个，我们可以从大到小枚举 `efficiency[i]` 作为效率最小值，在所有效率大于等于 `efficiency[i]` 的工程师中选取不超过 $k-1$ 个，让他们速度和最大。

时间复杂度 $O(n \log n)$。

相似题目：

- [857. 雇佣 K 名工人的最低成本](https://github.com/doocs/leetcode/blob/main/solution/0800-0899/0857.Minimum%20Cost%20to%20Hire%20K%20Workers/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A team of at most $k$ people scores (sum of speeds) times (minimum efficiency). $n \le 10^5$ forbids subsets. Scanning engineers from high efficiency to low makes the current efficiency the team's floor; we only keep the $k$ fastest so far. A min-heap drops the slowest when the size hits $k$, and the speed sum times the current efficiency updates the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入速度 speed、效率 efficiency 与 k"]) --> A["按效率降序对工程师排序"]
    A --> B["小根堆维护已选人员速度, 维护速度和 totalSpeed"]
    B --> C["枚举工程师作为当前效率下界 e"]
    C --> D{"堆内人数超过 k?"}
    D -->|"是"| E["弹出堆顶最小速度并从 totalSpeed 减去"]
    D -->|"否"| F["用 totalSpeed * e 更新最大表现值 ans"]
    E --> F
    F --> Z(["返回 ans 对 1e9+7 取模"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1383 Maximum Performance of a Team.js](./1383%20Maximum%20Performance%20of%20a%20Team.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-performance-of-a-team/description/
 */

/**
 * @param {number} n
 * @param {number[]} speed
 * @param {number[]} efficiency
 * @param {number} k
 * @return {number}
 */
var maxPerformance = function(n, speed, efficiency, k) {
  const engineers = Array.from({ length: n }, (_, i) => [efficiency[i], speed[i]])
    .sort((a, b) => b[0] - a[0]);
  const speedHeap = [];
  let totalSpeed = 0n;
  let maxPerf = 0n;
  const MOD = 1000000007n;

  function insertSpeed(val) {
    speedHeap.push(val);
    let i = speedHeap.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (speedHeap[parent] <= speedHeap[i]) break;
      [speedHeap[i], speedHeap[parent]] = [speedHeap[parent], speedHeap[i]];
      i = parent;
    }
  }

  function removeMinSpeed() {
    const min = speedHeap[0];
    speedHeap[0] = speedHeap.pop();
    let i = 0;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let smallest = i;
      if (left < speedHeap.length && speedHeap[left] < speedHeap[smallest]) {
        smallest = left;
      }
      if (right < speedHeap.length && speedHeap[right] < speedHeap[smallest]) {
        smallest = right;
      }
      if (smallest === i) break;
      [speedHeap[i], speedHeap[smallest]] = [speedHeap[smallest], speedHeap[i]];
      i = smallest;
    }
    return min;
  }

  for (const [eff, spd] of engineers) {
    insertSpeed(spd);
    totalSpeed += BigInt(spd);

    if (speedHeap.length > k) {
      totalSpeed -= BigInt(removeMinSpeed());
    }

    maxPerf = maxPerf > totalSpeed * BigInt(eff) ? maxPerf : totalSpeed * BigInt(eff);
  }

  return Number(maxPerf % MOD);
};
```

### Go

> 源码：[1383 Maximum Performance of a Team.go](./1383%20Maximum%20Performance%20of%20a%20Team.go)

```go
// @desc see:https://leetcode.com/problems/maximum-performance-of-a-team/description/

func maxPerformance(n int, speed []int, efficiency []int, k int) int {
	t := make([][]int, n)
	for i, s := range speed {
		t[i] = []int{s, efficiency[i]}
	}
	sort.Slice(t, func(i, j int) bool { return t[i][1] > t[j][1] })
	var mod int = 1e9 + 7
	ans, tot := 0, 0
	pq := hp{}
	for _, x := range t {
		s, e := x[0], x[1]
		tot += s
		ans = max(ans, tot*e)
		heap.Push(&pq, s)
		if pq.Len() == k {
			tot -= heap.Pop(&pq).(int)
		}
	}
	return ans % mod
}

type hp struct{ sort.IntSlice }

func (h *hp) Push(v any) { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
func (h *hp) Less(i, j int) bool { return h.IntSlice[i] < h.IntSlice[j] }
```

### Rust

> 源码：[1383 Maximum Performance of a Team.rs](./1383%20Maximum%20Performance%20of%20a%20Team.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-performance-of-a-team/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn max_performance(n: i32, speed: Vec<i32>, efficiency: Vec<i32>, k: i32) -> i32 {
        let _ = n;
        let k = k.cast_unsigned() as usize;

        let mut items = speed
            .into_iter()
            .zip(efficiency)
            .map(|(s, e)| (s.cast_unsigned(), e.cast_unsigned()))
            .collect::<Vec<_>>();

        items.sort_unstable_by_key(|&(_, e)| Reverse(e));

        let (left, right) = items.split_at(k);
        let mut result = 0;
        let mut heap = Vec::new();
        let mut speed_sum = 0;

        for &(speed, efficiency) in left {
            heap.push(Reverse(speed));
            speed_sum += u64::from(speed);
            result = result.max(speed_sum * u64::from(efficiency));
        }

        let mut heap = BinaryHeap::from(heap);

        for &(speed, efficiency) in right {
            let mut top = heap.peek_mut().unwrap();

            if speed > top.0 {
                speed_sum += u64::from(speed - top.0);
                top.0 = speed;

                drop(top);

                result = result.max(speed_sum * u64::from(efficiency));
            }
        }

        (result % 1_000_000_007) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1383](https://leetcode.cn/problems/maximum-performance-of-a-team/description/) · [LeetCode #1383](https://leetcode.com/problems/maximum-performance-of-a-team/description/)。
