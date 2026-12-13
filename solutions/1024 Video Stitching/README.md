# [1024. 视频拼接 (Video Stitching)](https://leetcode.cn/problems/video-stitching/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/video-stitching/description/) · [LeetCode 英文题面](https://leetcode.com/problems/video-stitching/description/) | 源码：[JavaScript](./1024%20Video%20Stitching.js) · [Go](./1024%20Video%20Stitching.go) · [Rust](./1024%20Video%20Stitching.rs)

## 题目描述

<p>你将会获得一系列视频片段，这些片段来自于一项持续时长为&nbsp;<code>time</code>&nbsp;秒的体育赛事。这些片段可能有所重叠，也可能长度不一。</p>

<p>使用数组&nbsp;<code>clips</code> 描述所有的视频片段，其中 <code>clips[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示：某个视频片段开始于&nbsp;<code>start<sub>i</sub></code>&nbsp;并于&nbsp;<code>end<sub>i</sub></code>&nbsp;结束。</p>

<p>甚至可以对这些片段自由地再剪辑：</p>

<ul>
	<li>例如，片段&nbsp;<code>[0, 7]</code>&nbsp;可以剪切成&nbsp;<code>[0, 1] +&nbsp;[1, 3] + [3, 7]</code>&nbsp;三部分。</li>
</ul>

<p>我们需要将这些片段进行再剪辑，并将剪辑后的内容拼接成覆盖整个运动过程的片段（<code>[0, time]</code>）。返回所需片段的最小数目，如果无法完成该任务，则返回&nbsp;<code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>clips = [[0,2],[4,6],[8,10],[1,9],[1,5],[5,9]], time = 10
<strong>输出：</strong>3
<strong>解释：</strong>
选中 [0,2], [8,10], [1,9] 这三个片段。
然后，按下面的方案重制比赛片段：
将 [1,9] 再剪辑为 [1,2] + [2,8] + [8,9] 。
现在手上的片段为 [0,2] + [2,8] + [8,10]，而这些覆盖了整场比赛 [0, 10]。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>clips = [[0,1],[1,2]], time = 5
<strong>输出：</strong>-1
<strong>解释：</strong>
无法只用 [0,1] 和 [1,2] 覆盖 [0,5] 的整个过程。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>clips = [[0,1],[6,8],[0,2],[5,6],[0,4],[0,3],[6,7],[1,3],[4,7],[1,4],[2,5],[2,6],[3,4],[4,5],[5,7],[6,9]], time = 9
<strong>输出：</strong>3
<strong>解释： </strong>
选取片段 [0,4], [4,7] 和 [6,9] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= clips.length &lt;= 100</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt;= end<sub>i</sub> &lt;= 100</code></li>
	<li><code>1 &lt;= time &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 区间数量与时间上界均不超过 $100$，枚举子集可以覆盖 $[0,\textit{time}]$，但子集数为指数。同一起点只需保留右端最远的片段，问题化成「从当前位置能跳到的最远覆盖」。
>
> 这与跳跃游戏相同：记下每个起点的最远终点 $\textit{last}[i]$，从左扫描维护当前可达 $mx$；若 $mx$ 停在 $i$，则无法前进。每越过上一段的右端 $\textit{pre}$ 就增加一段。
>
> 一遍扫描得到最少片段数，或在断开时返回 $-1$。

注意到，如果相同起点的子区间有多个，那么选择右端点最大的那个子区间是最优的。

因此，我们可以预处理所有子区间，对于每一个位置 $i$，算出所有以 $i$ 为起点的子区间中，右端点最大的那个位置，记录在数组 $\textit{last}[i]$ 中。

我们定义变量 `mx` 表示当前能够到达的最远位置，变量 `ans` 表示当前需要的最少子区间数，变量 $\textit{pre}$ 表示上一个被使用的子区间的右端点。

接下来，我们从 $0$ 开始枚举所有位置 $i$，用 $\textit{last}[i]$ 来更新 `mx`。如果更新后 $mx = i$，说明无法覆盖下一个位置，因此无法完成任务，返回 $-1$。

同时我们记录上一个被使用的子区间的右端点 $\textit{pre}$，如果 $\textit{pre} = i$，说明需要使用一个新的子区间，因此我们将 `ans` 加 $1$，并将 $\textit{pre}$ 更新为 `mx`。

遍历结束后，返回 `ans` 即可。

时间复杂度 $O(n+m)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别是数组 $\textit{clips}$ 的长度和 $\textit{time}$ 的值。

相似题目：

- [45. 跳跃游戏 II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0045.Jump%20Game%20II/README.md)
- [55. 跳跃游戏](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0055.Jump%20Game/README.md)
- [1326. 灌溉花园的最少水龙头数目](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1326.Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden/README.md)

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Both the number of clips and the time bound are at most $100$, so a subset search could cover $[0,\textit{time}]$, but there are exponentially many subsets. For a fixed start we only need the clip with the farthest end, which is the jump-game setting.
>
> Store the farthest end $\textit{last}[i]$ of clips starting at $i$. A left-to-right scan keeps the reachable $mx$; if $mx$ stalls at $i$, coverage is impossible. Crossing the previous segment end $\textit{pre}$ costs one extra clip.
>
> The scan yields the minimum number of clips or $-1$.

Note that if there are multiple sub-intervals with the same starting point, it is optimal to choose the one with the largest right endpoint.

Therefore, we can preprocess all sub-intervals. For each position $i$, calculate the largest right endpoint among all sub-intervals starting at $i$, and record it in the array $\textit{last}[i]$.

We define a variable `mx` to represent the farthest position that can currently be reached, a variable `ans` to represent the current minimum number of sub-intervals needed, and a variable $\textit{pre}$ to represent the right endpoint of the last used sub-interval.

Next, we start enumerating all positions $i$ from $0$, using $\textit{last}[i]$ to update `mx`. If after updating, $mx = i$, it means that the next position cannot be covered, so the task cannot be completed, return $-1$.

At the same time, we record the right endpoint $\textit{pre}$ of the last used sub-interval. If $\textit{pre} = i$, it means that a new sub-interval needs to be used, so we add $1$ to `ans` and update $\textit{pre}$ to `mx`.

After the traversal is over, return `ans`.

The time complexity is $O(n+m)$, and the space complexity is $O(m)$, where $n$ and $m$ are the lengths of the $\textit{clips}$ array and the value of $\textit{time}$, respectively.

Similar problems:

- [45. Jump Game II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0045.Jump%20Game%20II/README_EN.md)
- [55. Jump Game](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0055.Jump%20Game/README_EN.md)
- [1326. Minimum Number of Taps to Open to Water a Garden](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1326.Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入片段数组 clips 与 time"]) --> A["按左端点升序排序 clips"]
    A --> B["初始化 currentEnd = 0 与计数 count = 0"]
    B --> C{"currentEnd 小于 time?"}
    C -->|"否"| Z(["返回 count"])
    C -->|"是"| D["在左端点 ≤ currentEnd 的片段中找最大右端 nextEnd"]
    D --> E{"nextEnd 等于 currentEnd?"}
    E -->|"是"| F(["无法继续覆盖返回 -1"])
    E -->|"否"| G["count++ 且更新 currentEnd = nextEnd"]
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1024 Video Stitching.js](./1024%20Video%20Stitching.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/video-stitching/description/
 */

/**
 * @param {number[][]} clips
 * @param {number} time
 * @return {number}
 */
var videoStitching = function(clips, time) {
  let count = 0;
  let currentEnd = 0;
  let nextEnd = 0;

  clips.sort((a, b) => a[0] - b[0]);

  for (let i = 0; i < clips.length && currentEnd < time;) {
    count++;
    while (i < clips.length && clips[i][0] <= currentEnd) {
      nextEnd = Math.max(nextEnd, clips[i][1]);
      i++;
    }
    if (nextEnd === currentEnd) return -1;
    currentEnd = nextEnd;
  }

  return currentEnd >= time ? count : -1;
};
```

### Go

> 源码：[1024 Video Stitching.go](./1024%20Video%20Stitching.go)

```go
// @desc see:https://leetcode.com/problems/video-stitching/description/

func videoStitching(clips [][]int, time int) int {
	last := make([]int, time)
	for _, v := range clips {
		a, b := v[0], v[1]
		if a < time {
			last[a] = max(last[a], b)
		}
	}
	ans, mx, pre := 0, 0, 0
	for i, v := range last {
		mx = max(mx, v)
		if mx <= i {
			return -1
		}
		if pre == i {
			ans++
			pre = mx
		}
	}
	return ans
}
```

### Rust

> 源码：[1024 Video Stitching.rs](./1024%20Video%20Stitching.rs)

```rust
// @desc see:https://leetcode.com/problems/video-stitching/description/

impl Solution {
    pub fn video_stitching(clips: Vec<Vec<i32>>, time: i32) -> i32 {
        let mut clips = clips
            .into_iter()
            .map(|clip| {
                let [start, end] = <[_; 2]>::try_from(clip).ok().unwrap();

                (start.cast_unsigned(), end.cast_unsigned())
            })
            .collect::<Vec<_>>();

        let time = time.cast_unsigned();

        clips.sort_unstable_by_key(|&(start, _)| start);

        let mut max_end_1 = 0;
        let mut max_end_2 = 0;
        let mut result = 0;

        for (start, end) in clips {
            if start > max_end_2 {
                return -1;
            } else if end >= time {
                return result + if start <= max_end_1 { 1 } else { 2 };
            }

            if start > max_end_1 {
                max_end_1 = max_end_2;
                result += 1;
            }

            max_end_2 = max_end_2.max(end);
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1024](https://leetcode.cn/problems/video-stitching/description/) · [LeetCode #1024](https://leetcode.com/problems/video-stitching/description/)。
