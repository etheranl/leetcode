# [2345. 寻找可见山的数量 (Finding the Number of Visible Mountains) 🔒](https://leetcode.cn/problems/finding-the-number-of-visible-mountains/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/finding-the-number-of-visible-mountains/description/) · [LeetCode 英文题面](https://leetcode.com/problems/finding-the-number-of-visible-mountains/description/) | 源码：[JavaScript](./2345%20Finding%20the%20Number%20of%20Visible%20Mountains.js) · [Go](./2345%20Finding%20the%20Number%20of%20Visible%20Mountains.go) · [Rust](./2345%20Finding%20the%20Number%20of%20Visible%20Mountains.rs)

## 题目描述

<p>给定一个 <strong>下标从 0 开始&nbsp;</strong>的二维整数数组 <code>peaks</code>，其中 <code>peaks[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 表示山 <code>i</code> 在坐标 <code>(x<sub>i</sub>, y<sub>i</sub>)</code>&nbsp;处有一个峰值。山可以被描述为一个直角等腰三角形，它的底部沿着 <code>x</code>&nbsp;轴，山峰处有一个直角。更正式地说，上山和下山的&nbsp;<strong>梯度&nbsp;</strong>分别为 <code>1</code>&nbsp;和 <code>-1</code>。</p>

<p>一座山如果它的顶峰不在另一座山 (包括其他山的边界) 之内，那么它被认为是&nbsp;<strong>可见&nbsp;</strong>的。</p>

<p data-group="1-1">返回<em>可见山的数量。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img alt="" src="./images/ex1.png" style="width: 402px; height: 210px;" />
<pre>
<strong>输入:</strong> peaks = [[2,2],[6,3],[5,4]]
<strong>输出:</strong> 2
<strong>解释:</strong> 上面的图表显示了山脉。
- 山 0 是可见的，因为它的峰值不在另一座山的里面或另一座山的边界。
- 山 1 是不可见的，因为它的顶峰在山 2 的边界。
- 山 2 是可见的，因为它的峰值不在另一座山的里面或另一座山的边界。
有 2 座山是可见的。</pre>

<p><strong class="example">示例 2:</strong></p>
<img alt="" src="./images/ex2new1.png" style="width: 300px; height: 180px;" />
<pre>
<strong>输入:</strong> peaks = [[1,3],[1,3]]
<strong>输出:</strong> 0
<strong>解释:</strong> 上面的图表显示了这些山 (它们完全重叠)。
两座山都看不见，因为它们的山峰在彼此里面。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= peaks.length &lt;= 10<sup>5</sup></code></li>
	<li><code>peaks[i].length == 2</code></li>
	<li><code>1 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：区间排序 + 遍历

> **思考**
>
> 一座山可见当且仅当它不被另一座完全包含。峰 $(x,y)$ 覆盖区间 $(x-y,x+y)$。完全重合的峰互相遮挡，均不可见。
>
> 按左端升序、右端降序排列后扫一遍：右端无法超过当前最右则被包含。仅当该区间出现一次且扩张了最右边界时计入。

我们先将每座山 $(x, y)$ 转换成横坐标的区间 $(x - y, x + y)$，然后对区间按照左端点升序排序，右端点降序排序。

接下来，初始化当前区间的右端点为 $-\infty$，遍历每座山，如果当前山的右端点小于等于当前区间的右端点，则跳过该山，否则更新当前区间的右端点为当前山的右端点，如果当前山的区间只出现一次，则答案加一。

遍历结束后返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为山的数量。

## Solution Explanation (English)

### Solution 1: Interval Sorting + Traversal

> **Thinking**
>
> A peak is visible iff no other peak contains it. Peak $(x,y)$ covers $(x-y,x+y)$. Identical intervals hide each other.
>
> Sort by left ascending and right descending, then scan: a right end that does not beat the current maximum is contained. Count an interval only if it is unique and extends that maximum.

We first convert each mountain $(x, y)$ into a horizontal interval $(x - y, x + y)$, then sort the intervals by left endpoint in ascending order and right endpoint in descending order.

Next, we initialize the right endpoint of the current interval as $-\infty$. We traverse each mountain. If the right endpoint of the current mountain is less than or equal to the right endpoint of the current interval, we skip this mountain. Otherwise, we update the right endpoint of the current interval to the right endpoint of the current mountain. If the interval of the current mountain appears only once, we increment the answer.

Finally, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of mountains.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入山峰坐标 peaks"]) --> A["将每座山转为底部区间 (x-y, x+y)"]
    A --> B["按左端升序, 右端降序对区间排序"]
    B --> C["初始化 maxEnd = -∞, 遍历每个区间"]
    C --> D{"右端 大于 maxEnd 且非完全重合?"}
    D -->|"是"| E["可见山计数加 1, 更新 maxEnd"]
    D -->|"否"| F["被前山遮挡或重合, 更新 maxEnd 后跳过"]
    E --> C
    F --> C
    C -->|"遍历完成"| Z(["返回可见山数量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2345 Finding the Number of Visible Mountains.js](./2345%20Finding%20the%20Number%20of%20Visible%20Mountains.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/finding-the-number-of-visible-mountains/description/
 */

/**
 * @param {number[][]} peaks
 * @return {number}
 */
var visibleMountains = function(peaks) {
  const n = peaks.length;

  peaks.sort((a, b) => {
    const leftA = a[0] - a[1];
    const leftB = b[0] - b[1];
    if (leftA === leftB) {
      return (b[0] + b[1]) - (a[0] + a[1]);
    }
    return leftA - leftB;
  });

  let result = 0;
  let maxEnd = -Infinity;

  for (let i = 0; i < n; i++) {
    const [x, y] = peaks[i];
    const rightIntercept = x + y;

    if (rightIntercept > maxEnd) {
      maxEnd = rightIntercept;
      if (i < n - 1 && peaks[i][0] === peaks[i + 1][0] && peaks[i][1] === peaks[i + 1][1]) {
        continue;
      }
      result++;
    }
  }

  return result;
};
```

### Go

> 源码：[2345 Finding the Number of Visible Mountains.go](./2345%20Finding%20the%20Number%20of%20Visible%20Mountains.go)

```go
// @desc see:https://leetcode.com/problems/finding-the-number-of-visible-mountains/description/

func visibleMountains(peaks [][]int) (ans int) {
	n := len(peaks)
	type pair struct{ l, r int }
	arr := make([]pair, n)
	for _, p := range peaks {
		x, y := p[0], p[1]
		arr = append(arr, pair{x - y, x + y})
	}
	sort.Slice(arr, func(i, j int) bool { return arr[i].l < arr[j].l || (arr[i].l == arr[j].l && arr[i].r > arr[j].r) })
	cur := math.MinInt32
	for i, e := range arr {
		l, r := e.l, e.r
		if r <= cur {
			continue
		}
		cur = r
		if !(i < n-1 && l == arr[i+1].l && r == arr[i+1].r) {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2345 Finding the Number of Visible Mountains.rs](./2345%20Finding%20the%20Number%20of%20Visible%20Mountains.rs)

```rust
// @desc see:https://leetcode.com/problems/finding-the-number-of-visible-mountains/description/

impl Solution {
    pub fn visible_mountains(peaks: Vec<Vec<i32>>) -> i32 {
        let n = peaks.len();
        let mut arr: Vec<(i32, i32)> = peaks
            .iter()
            .map(|p| (p[0] - p[1], p[0] + p[1]))
            .collect();
        arr.sort_unstable_by(|a, b| a.0.cmp(&b.0).then_with(|| b.1.cmp(&a.1)));
        let mut cur = i32::MIN;
        let mut ans = 0;
        for i in 0..n {
            let (l, r) = arr[i];
            if r <= cur {
                continue;
            }
            cur = r;
            if !(i + 1 < n && l == arr[i + 1].0 && r == arr[i + 1].1) {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2345](https://leetcode.cn/problems/finding-the-number-of-visible-mountains/description/) · [LeetCode #2345](https://leetcode.com/problems/finding-the-number-of-visible-mountains/description/)。
