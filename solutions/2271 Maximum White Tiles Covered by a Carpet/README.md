# [2271. 毯子覆盖的最多白色砖块数 (Maximum White Tiles Covered by a Carpet)](https://leetcode.cn/problems/maximum-white-tiles-covered-by-a-carpet/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`前缀和`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-white-tiles-covered-by-a-carpet/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/description/) | 源码：[JavaScript](./2271%20Maximum%20White%20Tiles%20Covered%20by%20a%20Carpet.js) · [Go](./2271%20Maximum%20White%20Tiles%20Covered%20by%20a%20Carpet.go) · [Rust](./2271%20Maximum%20White%20Tiles%20Covered%20by%20a%20Carpet.rs)

## 题目描述

<p>给你一个二维整数数组&nbsp;<code>tiles</code>&nbsp;，其中&nbsp;<code>tiles[i] = [l<sub>i</sub>, r<sub>i</sub>]</code>&nbsp;，表示所有在&nbsp;<code>l<sub>i</sub> &lt;= j &lt;= r<sub>i</sub></code>&nbsp;之间的每个瓷砖位置 <code>j</code>&nbsp;都被涂成了白色。</p>

<p>同时给你一个整数&nbsp;<code>carpetLen</code>&nbsp;，表示可以放在&nbsp;<strong>任何位置</strong>&nbsp;的一块毯子的长度。</p>

<p>请你返回使用这块毯子，<strong>最多</strong>&nbsp;可以盖住多少块白色瓷砖。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1drawio3.png" style="width: 644px; height: 158px;" /></p>

<pre>
<b>输入：</b>tiles = [[1,5],[10,11],[12,18],[20,25],[30,32]], carpetLen = 10
<b>输出：</b>9
<b>解释：</b>将毯子从瓷砖 10 开始放置。
总共覆盖 9 块瓷砖，所以返回 9 。
注意可能有其他方案也可以覆盖 9 块瓷砖。
可以看出，瓷砖无法覆盖超过 9 块瓷砖。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2drawio.png" style="width: 231px; height: 168px;" /></p>

<pre>
<strong>输入：</strong>tiles = [[10,11],[1,1]], carpetLen = 2
<b>输出：</b>2
<b>解释：</b>将毯子从瓷砖 10 开始放置。
总共覆盖 2 块瓷砖，所以我们返回 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= tiles.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>tiles[i].length == 2</code></li>
	<li><code>1 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= carpetLen &lt;= 10<sup>9</sup></code></li>
	<li><code>tiles</code>&nbsp;互相 <strong>不会重叠</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序 + 滑动窗口

> **思考**
>
> 地毯长度为 $\textit{carpetLen}$，砖块是若干互不相交的区间。地毯左端若停在某段中间，覆盖不会优于把它对齐到某一段的左端。因此只需枚举「地毯左端贴在 $\textit{tiles}[i]$ 的左端」。
>
> 砖块先按左端排序。指针 $j$ 维护右端仍被整段盖住的最远砖块，并用 $s$ 记下这些整段的白砖数。若下一段被部分盖住，再补上 $li+\textit{carpetLen}-\textit{tiles}[j][0]$。 $j$ 只前进，总时间 $O(n \log n)$。

直觉上，毯子的左端点一定与某块瓷砖的左端点重合，这样才能使得毯子覆盖的瓷砖最多。

我们可以来简单证明一下。

如果毯子落在某块瓷砖的中间某个位置，将毯子右移一个，毯子覆盖的瓷砖数量可能减少，也可能不变，但不可能增加；将毯子左移一个，毯子覆盖的瓷砖数量可能不变，也可能增加，但不可能减少。

也就是说，将毯子左移至某块瓷砖的左端点，一定可以使得毯子覆盖的瓷砖数量最多。

因此，我们可以将所有瓷砖按照左端点从小到大排序，然后枚举每块瓷砖的左端点，计算出以该左端点为起点的毯子覆盖的瓷砖数量，取最大值即可。

为了计算以某块瓷砖的左端点为起点的毯子覆盖的瓷砖数量，我们可以使用滑动窗口的思想，维护一个右端点不断右移的窗口，窗口内的瓷砖数量即为毯子覆盖的瓷砖数量。

时间复杂度 $O(n \log n)$。其中 $n$ 为瓷砖的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A carpet of length $\textit{carpetLen}$ covers disjoint tile intervals. Placing the left end inside a tile never beats aligning it with some tile's left endpoint, so we only try those placements.
>
> Sort tiles by left end. A pointer $j$ keeps the farthest fully covered tile and $s$ their total length. A partially covered next tile adds $li+\textit{carpetLen}-\textit{tiles}[j][0]$. $j$ only moves forward.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 tiles 与毯长 carpetLen"]) --> A["将砖块区间按左端点升序排列"]
    A --> B["枚举毯子左端对齐第 i 块左端"]
    B --> C["右指针 j 前移累加完全盖住的整段砖块"]
    C --> D["加上第 j 块部分覆盖的尾部砖块数"]
    D --> E["更新最大覆盖数并扣去第 i 块长度"]
    E --> B
    B -->|"枚举完成"| Z(["返回最多覆盖白砖数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2271 Maximum White Tiles Covered by a Carpet.js](./2271%20Maximum%20White%20Tiles%20Covered%20by%20a%20Carpet.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/description/
 */

/**
 * @param {number[][]} tiles
 * @param {number} carpetLen
 * @return {number}
 */
var maximumWhiteTiles = function(tiles, carpetLen) {
  tiles.sort((a, b) => a[0] - b[0]);

  let result = 0;
  let covered = 0;
  let j = 0;

  for (let i = 0; i < tiles.length; i++) {
    const carpetEnd = tiles[i][0] + carpetLen - 1;

    while (j < tiles.length && tiles[j][0] <= carpetEnd) {
      if (tiles[j][1] <= carpetEnd) {
        covered += tiles[j][1] - tiles[j][0] + 1;
        j++;
      } else {
        covered += carpetEnd - tiles[j][0] + 1;
        result = Math.max(result, covered);
        covered -= carpetEnd - tiles[j][0] + 1;
        break;
      }
    }

    result = Math.max(result, covered);

    if (j === tiles.length) break;

    covered -= tiles[i][1] - tiles[i][0] + 1;
  }

  return result;
};
```

### Go

> 源码：[2271 Maximum White Tiles Covered by a Carpet.go](./2271%20Maximum%20White%20Tiles%20Covered%20by%20a%20Carpet.go)

```go
// @desc see:https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/description/

func maximumWhiteTiles(tiles [][]int, carpetLen int) int {
	sort.Slice(tiles, func(i, j int) bool { return tiles[i][0] < tiles[j][0] })
	n := len(tiles)
	s, ans := 0, 0
	for i, j := 0, 0; i < n; i++ {
		for j < n && tiles[j][1]-tiles[i][0]+1 <= carpetLen {
			s += tiles[j][1] - tiles[j][0] + 1
			j++
		}
		if j < n && tiles[i][0]+carpetLen > tiles[j][0] {
			ans = max(ans, s+tiles[i][0]+carpetLen-tiles[j][0])
		} else {
			ans = max(ans, s)
		}
		s -= (tiles[i][1] - tiles[i][0] + 1)
	}
	return ans
}
```

### Rust

> 源码：[2271 Maximum White Tiles Covered by a Carpet.rs](./2271%20Maximum%20White%20Tiles%20Covered%20by%20a%20Carpet.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/description/

impl Solution {
    pub fn maximum_white_tiles(tiles: Vec<Vec<i32>>, carpet_len: i32) -> i32 {
        let mut tiles = tiles
            .into_iter()
            .map(|tile| {
                let [start, end] = <[_; 2]>::map(tile.as_slice().try_into().ok().unwrap(), i32::cast_unsigned);

                (start, end + 1)
            })
            .collect::<Vec<_>>();

        let carpet_len = carpet_len.cast_unsigned();
        let mut start_index = 0;
        let mut covered = 0;
        let mut result = 0;

        tiles.sort_unstable_by_key(|&(start, _)| start);

        for &(right_start, right_end) in &tiles {
            let (mut left_start, mut left_end);

            loop {
                (left_start, left_end) = tiles[start_index];

                if left_end + carpet_len <= right_end {
                    covered -= left_end - left_start;
                    start_index += 1;
                } else {
                    break;
                }
            }

            covered += right_end - right_start;

            let candidate = covered - right_end.saturating_sub(left_start + carpet_len);

            if candidate == carpet_len {
                return candidate as _;
            }

            result = result.max(candidate);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2271](https://leetcode.cn/problems/maximum-white-tiles-covered-by-a-carpet/description/) · [LeetCode #2271](https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/description/)。
