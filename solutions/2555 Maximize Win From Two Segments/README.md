# [2555. 两个线段获得的最多奖品 (Maximize Win From Two Segments)](https://leetcode.cn/problems/maximize-win-from-two-segments/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-win-from-two-segments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-win-from-two-segments/description/) | 源码：[JavaScript](./2555%20Maximize%20Win%20From%20Two%20Segments.js) · [Go](./2555%20Maximize%20Win%20From%20Two%20Segments.go) · [Rust](./2555%20Maximize%20Win%20From%20Two%20Segments.rs)

## 题目描述

<p>在 <strong>X轴</strong>&nbsp;上有一些奖品。给你一个整数数组&nbsp;<code>prizePositions</code>&nbsp;，它按照 <strong>非递减</strong>&nbsp;顺序排列，其中&nbsp;<code>prizePositions[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;件奖品的位置。数轴上一个位置可能会有多件奖品。再给你一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>你可以同时选择两个端点为整数的线段。每个线段的长度都必须是 <code>k</code>&nbsp;。你可以获得位置在任一线段上的所有奖品（包括线段的两个端点）。注意，两个线段可能会有相交。</p>

<ul>
	<li>比方说&nbsp;<code>k = 2</code>&nbsp;，你可以选择线段&nbsp;<code>[1, 3]</code> 和&nbsp;<code>[2, 4]</code>&nbsp;，你可以获得满足&nbsp;<code>1 &lt;= prizePositions[i] &lt;= 3</code> 或者&nbsp;<code>2 &lt;= prizePositions[i] &lt;= 4</code>&nbsp;的所有奖品 i 。</li>
</ul>

<p>请你返回在选择两个最优线段的前提下，可以获得的 <strong>最多</strong>&nbsp;奖品数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>prizePositions = [1,1,2,2,3,3,5], k = 2
<b>输出：</b>7
<b>解释：</b>这个例子中，你可以选择线段 [1, 3] 和 [3, 5] ，获得 7 个奖品。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>prizePositions = [1,2,3,4], k = 0
<b>输出：</b>2
<b>解释：</b>这个例子中，一个选择是选择线段 <code>[3, 3]</code> 和 <code>[4, 4]</code> ，获得 2 个奖品。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= prizePositions.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= prizePositions[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>9</sup> </code></li>
	<li><code>prizePositions</code>&nbsp;有序非递减。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 二分查找

> **思考**
>
> 两条长不超过 $k$ 的线段覆盖奖品坐标，求最多覆盖个数，线段可重叠。枚举两条线段的端点是四次方级。
>
> 奖品坐标已有序。固定第二条线段右端为第 $i$ 个奖品时，左端由 $\textit{bisect}$ 得到，覆盖 $i-j$ 个。第一条必须完全落在这 $j$ 个奖品之前，其最优值由前缀 $dp$ $f[j]$ 给出。边扫边更新 $f[i]$ 为“右端不超过 $i$ 的单条线段最优”。

我们定义 $f[i]$ 表示在前 $i$ 个奖品中，选择一个长度为 $k$ 的线段，可以获得的最多奖品数目。初始时 $f[0] = 0$。定义答案变量 $\textit{ans} = 0$。

接下来，我们枚举每个奖品的位置 $x$，通过二分查找，找到最左边的奖品下标 $j$，使得 $\textit{prizePositions}[j] \geq x - k$。此时，我们更新答案 $\textit{ans} = \max(\textit{ans}, f[j] + i - j)$，并更新 $f[i] = \max(f[i - 1], i - j)$。

最后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为奖品数目。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Binary Search

> **Thinking**
>
> Two segments of length at most $k$ cover prize positions; they may overlap. Enumerating both endpoints is too slow.
>
> Positions are sorted. Fix the second segment's right end at prize $i$; binary search gives the leftmost prize still inside length $k$, covering $i-j$ prizes. The first segment must lie entirely among the first $j$ prizes, whose best is the prefix DP $f[j]$. While scanning, $f[i]$ stores the best single segment whose right end is at most $i$.

We define $f[i]$ as the maximum number of prizes that can be obtained by selecting a segment of length $k$ from the first $i$ prizes. Initially, $f[0] = 0$. We define the answer variable as $\textit{ans} = 0$.

Next, we enumerate the position $x$ of each prize, and use binary search to find the leftmost prize index $j$ such that $\textit{prizePositions}[j] \geq x - k$. At this point, we update the answer $\textit{ans} = \max(\textit{ans}, f[j] + i - j)$, and update $f[i] = \max(f[i - 1], i - j)$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of prizes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序奖品坐标 prizePositions 与段长 k"]) --> A["初始化前缀单段最优数组 f，f[0]=0"]
    A --> B["枚举第二条线段的右端点下标 i"]
    B --> C["二分查找满足坐标 ≥ pos[i] - k 的最左下标 j"]
    C --> D["当前段 i - j + 1 联合前段 f[j] 更新 ans"]
    D --> E["更新前缀最优 f[i+1] = max(f[i], i - j + 1)"]
    E --> B
    B --> Z(["遍历完成返回两线段最多奖品数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2555 Maximize Win From Two Segments.js](./2555%20Maximize%20Win%20From%20Two%20Segments.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-win-from-two-segments/description/
 */

/**
 * @param {number[]} prizePositions
 * @param {number} k
 * @return {number}
 */
function maximizeWin(prizePositions, k) {
    const n = prizePositions.length;
    const f = Array(n + 1).fill(0);
    let ans = 0;
    const search = (x)=>{
        let left = 0;
        let right = n;
        while(left < right){
            const mid = left + right >> 1;
            if (prizePositions[mid] >= x) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        return left;
    };
    for(let i = 1; i <= n; ++i){
        const x = prizePositions[i - 1];
        const j = search(x - k);
        ans = Math.max(ans, f[j] + i - j);
        f[i] = Math.max(f[i - 1], i - j);
    }
    return ans;
}
```

### Go

> 源码：[2555 Maximize Win From Two Segments.go](./2555%20Maximize%20Win%20From%20Two%20Segments.go)

```go
// @desc see:https://leetcode.com/problems/maximize-win-from-two-segments/description/

func maximizeWin(prizePositions []int, k int) (ans int) {
	n := len(prizePositions)
	f := make([]int, n+1)
	for i, x := range prizePositions {
		j := sort.Search(n, func(h int) bool { return prizePositions[h] >= x-k })
		ans = max(ans, f[j]+i-j+1)
		f[i+1] = max(f[i], i-j+1)
	}
	return
}
```

### Rust

> 源码：[2555 Maximize Win From Two Segments.rs](./2555%20Maximize%20Win%20From%20Two%20Segments.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-win-from-two-segments/description/

impl Solution {
    pub fn maximize_win(prize_positions: Vec<i32>, k: i32) -> i32 {
        let prize_positions = prize_positions.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut cache = vec![0_u32; prize_positions.len()].into_boxed_slice();
        let k = k.cast_unsigned();
        let mut start = 0;
        let mut result = 0;
        let mut max_segment = 0;

        for (i, &prize_position) in prize_positions.iter().enumerate() {
            while prize_positions[start] + k < prize_position {
                start += 1;
            }

            let score = (i + 1 - start) as u32;

            result = result.max(cache.get(start.wrapping_sub(1)).copied().unwrap_or(0) + score);
            max_segment = max_segment.max(score);
            cache[i] = max_segment;
        }

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2555](https://leetcode.cn/problems/maximize-win-from-two-segments/description/) · [LeetCode #2555](https://leetcode.com/problems/maximize-win-from-two-segments/description/)。
