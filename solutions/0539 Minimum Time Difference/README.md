# [539. 最小时间差 (Minimum Time Difference)](https://leetcode.cn/problems/minimum-time-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-difference/description/) | 源码：[JavaScript](./539%20Minimum%20Time%20Difference.js) · [Go](./539%20Minimum%20Time%20Difference.go) · [Rust](./539%20Minimum%20Time%20Difference.rs)

## 题目描述

<p>给定一个 24 小时制（小时:分钟 <strong>"HH:MM"</strong>）的时间列表，找出列表中任意两个时间的最小时间差并以分钟数表示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>timePoints = ["23:59","00:00"]
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>timePoints = ["00:00","23:59","00:00"]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= timePoints.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>timePoints[i]</code> 格式为 <strong>"HH:MM"</strong></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 最小时间差出现在排序后的相邻时刻，还要比较「最后一个与第一个跨午夜」的差。时刻只有 $1440$ 种，点数超过 $1440$ 必有重复，差为 $0$。
>
> 化成分钟后排序，再把首元素加 $1440$ 接到末尾，相邻差的最小值即为答案。排序决定总复杂度。

我们注意到，时间点最多只有 $24 \times 60 = 1440$ 个，因此，当 $\textit{timePoints}$ 长度超过 $1440$，说明有重复的时间点，提前返回 $0$。

接下来，我们首先遍历时间列表，将其转换为“分钟制”列表 $\textit{nums}$，比如，对于时间点 `13:14`，将其转换为 $13 \times 60 + 14$。

接着将“分钟制”列表按升序排列，然后将此列表的最小时间 $\textit{nums}[0]$ 加上 $1440$ 追加至列表尾部，用于处理最大值、最小值的差值这种特殊情况。

最后遍历“分钟制”列表，找出相邻两个时间的最小值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为时间点个数。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> The minimum gap is between adjacent times after sorting, plus the wrap from last to first across midnight. Only $1440$ distinct minutes exist, so more than $1440$ points imply a duplicate and answer $0$.
>
> Convert to minutes, sort, append the first value plus $1440$, and take the minimum adjacent difference.

We notice that there can be at most $24 \times 60 = 1440$ distinct time points. Therefore, if the length of $\textit{timePoints}$ exceeds $1440$, it implies there are duplicate time points, and we can return $0$ early.

Next, we iterate through the list of time points and convert it into a list of minutes $\textit{nums}$. For example, for the time point `13:14`, we convert it into $13 \times 60 + 14$.

Then, we sort the list of minutes in ascending order and append the smallest time $\textit{nums}[0]$ plus $1440$ to the end of the list. This step is to handle the special case of the difference between the maximum and minimum values.

Finally, we iterate through the list of minutes to find the minimum difference between any two adjacent times.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of time points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入时间点数组 timePoints"]) --> A{"数组长度是否大于 1440?"}
    A -->|"是"| Z(["必有重复时间点直接返回 0"])
    A -->|"否"| B["将 HH:MM 转化为分钟数并升序排序"]
    B --> C["计算相邻两项最小差值与首尾跨午夜差 m[0]+1440-m[last]"]
    C --> D(["返回全局最小时间差"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[539 Minimum Time Difference.js](./539%20Minimum%20Time%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-difference/description/
 */

/**
 * @param {string[]} timePoints
 * @return {number}
 */
var findMinDifference = function (timePoints) {
  if (timePoints.length > 1440) return 0;
  const minutes = timePoints.map((t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))).sort((a, b) => a - b);
  let best = minutes[0] + 1440 - minutes[minutes.length - 1];
  for (let i = 1; i < minutes.length; i++) best = Math.min(best, minutes[i] - minutes[i - 1]);
  return best;
};
```

### Go

> 源码：[539 Minimum Time Difference.go](./539%20Minimum%20Time%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-difference/description/

func findMinDifference(timePoints []string) int {
	if len(timePoints) > 1440 {
		return 0
	}

	n := len(timePoints)
	nums := make([]int, n+1)
	for i, time := range timePoints {
		parts := strings.Split(time, ":")
		hours, _ := strconv.Atoi(parts[0])
		minutes, _ := strconv.Atoi(parts[1])
		nums[i] = hours*60 + minutes
	}

	sort.Ints(nums[:n])
	nums[n] = nums[0] + 1440

	ans := 1 << 30
	for i := 1; i <= n; i++ {
		ans = min(ans, nums[i]-nums[i-1])
	}

	return ans
}
```

### Rust

> 源码：[539 Minimum Time Difference.rs](./539%20Minimum%20Time%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-difference/description/

impl Solution {
    pub fn find_min_difference(time_points: Vec<String>) -> i32 {
        if time_points.len() > 1440 {
            return 0;
        }

        let n = time_points.len();
        let mut nums: Vec<i32> = Vec::with_capacity(n + 1);

        for time in time_points.iter() {
            let parts: Vec<i32> = time.split(':').map(|s| s.parse().unwrap()).collect();
            let minutes = parts[0] * 60 + parts[1];
            nums.push(minutes);
        }

        nums.sort();
        nums.push(nums[0] + 1440);

        let mut ans = i32::MAX;
        for i in 1..=n {
            ans = ans.min(nums[i] - nums[i - 1]);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #539](https://leetcode.cn/problems/minimum-time-difference/description/) · [LeetCode #539](https://leetcode.com/problems/minimum-time-difference/description/)。
