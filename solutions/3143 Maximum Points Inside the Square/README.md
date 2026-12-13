# [3143. 正方形中的最多点数 (Maximum Points Inside the Square)](https://leetcode.cn/problems/maximum-points-inside-the-square/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-points-inside-the-square/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-points-inside-the-square/description/) | 源码：[JavaScript](./3143%20Maximum%20Points%20Inside%20the%20Square.js) · [Go](./3143%20Maximum%20Points%20Inside%20the%20Square.go) · [Rust](./3143%20Maximum%20Points%20Inside%20the%20Square.rs)

## 题目描述

<p>给你一个二维数组&nbsp;<code>points</code>&nbsp;和一个字符串&nbsp;<code>s</code>&nbsp;，其中&nbsp;<code>points[i]</code>&nbsp;表示第 <code>i</code>&nbsp;个点的坐标，<code>s[i]</code>&nbsp;表示第 <code>i</code>&nbsp;个点的 <strong>标签</strong>&nbsp;。</p>

<p>如果一个正方形的中心在&nbsp;<code>(0, 0)</code>&nbsp;，所有边都平行于坐标轴，且正方形内&nbsp;<strong>不</strong>&nbsp;存在标签相同的两个点，那么我们称这个正方形是&nbsp;<strong>合法</strong>&nbsp;的。</p>

<p>请你返回 <strong>合法</strong>&nbsp;正方形中可以包含的 <strong>最多</strong>&nbsp;点数。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>如果一个点位于正方形的边上或者在边以内，则认为该点位于正方形内。</li>
	<li>正方形的边长可以为零。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/3708-tc1.png" style="width: 303px; height: 303px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>points = [[2,2],[-1,-2],[-4,4],[-3,1],[3,-3]], s = "abdca"</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>边长为 4 的正方形包含两个点&nbsp;<code>points[0]</code> 和&nbsp;<code>points[1]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/3708-tc2.png" style="width: 302px; height: 302px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>points = [[1,1],[-2,-2],[-2,2]], s = "abb"</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>边长为 2 的正方形包含 1 个点&nbsp;<code>points[0]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>points = [[1,1],[-1,-1],[2,-2]], s = "ccd"</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>任何正方形都无法只包含&nbsp;<code>points[0]</code> 和&nbsp;<code>points[1]</code>&nbsp;中的一个点，所以合法正方形中都不包含任何点。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, points.length &lt;= 10<sup>5</sup></code></li>
	<li><code>points[i].length == 2</code></li>
	<li><code>-10<sup>9</sup> &lt;= points[i][0], points[i][1] &lt;= 10<sup>9</sup></code></li>
	<li><code>s.length == points.length</code></li>
	<li><code>points</code>&nbsp;中的点坐标互不相同。</li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 正方形以原点为中心、边平行坐标轴，内部标签须互异，求最多点数。枚举边长再检查标签，边长取值多达坐标范围。
>
> 点 $(x,y)$ 被边长 $2d$ 的正方形盖住当且仅当 $\max(|x|,|y|)\le d$。按 $d$ 从小到大加入点，一旦出现重复标签便不能再扩大。
>
> 用哈希表按 $d$ 分桶并升序遍历：一层内若有标签已出现则返回此前点数，否则把本层全部加入已见集合。

对于一个点 $(x, y)$，我们可以将其映射到以原点为中心的第一象限，即 $(\max(|x|, |y|), \max(|x|, |y|))$。这样，我们就可以将所有的点映射到第一象限，然后按照点到原点的距离进行排序。

我们可以使用哈希表 $g$ 来存储所有点到原点的距离，然后按照距离进行排序。对于每个距离 $d$，我们将所有距离为 $d$ 的点放在一起，然后遍历这些点，如果有两个点的标签相同，那么这个正方形是不合法的，直接返回答案。否则，我们将这些点加入到答案中。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是点的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> An axis-aligned square centered at the origin must contain distinct labels. Trying every side length and rechecking labels follows the coordinate range.
>
> Point $(x,y)$ lies in the square of half-side $d$ iff $\max(|x|,|y|)\le d$. Adding points by increasing $d$ must stop at the first duplicate label.
>
> Bucket indices by $d$ and walk buckets in order. If a label in the current layer was already seen, return the previous count; otherwise accept the whole layer.

For a point $(x, y)$, we can map it to the first quadrant with the origin as the center, i.e., $(\max(|x|, |y|), \max(|x|, |y|))$. In this way, we can map all points to the first quadrant and then sort them according to the distance from the point to the origin.

We can use a hash table $g$ to store the distance from all points to the origin, and then sort them according to the distance. For each distance $d$, we put all points with a distance of $d$ together, and then traverse these points. If there are two points with the same label, then this square is illegal, and we directly return the answer. Otherwise, we add these points to the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of points.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点坐标 points 与标签 s"]) --> A["计算每个点到原点切比雪夫距离 d = max(|x|, |y|)"]
    A --> B["按距离 d 将点归入哈希桶并按 d 升序遍历"]
    B --> C["检查当前距离层所有标签是否与已见集冲突"]
    C --> D{"存在同层重复或已出现过?"}
    D -->|"是"| Z(["终止扩张并返回之前累计点数"])
    D -->|"否"| E["将本层标签加入已见集并累加本层点数"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3143 Maximum Points Inside the Square.js](./3143%20Maximum%20Points%20Inside%20the%20Square.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-points-inside-the-square/description/
 */

/**
 * @param {number[][]} points
 * @param {string} s
 * @return {number}
 */
function maxPointsInsideSquare(points, s) {
    const n = points.length;
    const g = new Map();
    for(let i = 0; i < n; ++i){
        const [x, y] = points[i];
        const key = Math.max(Math.abs(x), Math.abs(y));
        if (!g.has(key)) {
            g.set(key, []);
        }
        g.get(key).push(i);
    }
    const keys = Array.from(g.keys()).sort((a, b)=>a - b);
    const vis = Array(26).fill(false);
    let ans = 0;
    for (const key of keys){
        const idx = g.get(key);
        for (const i of idx){
            const j = s.charCodeAt(i) - 'a'.charCodeAt(0);
            if (vis[j]) {
                return ans;
            }
            vis[j] = true;
        }
        ans += idx.length;
    }
    return ans;
}
```

### Go

> 源码：[3143 Maximum Points Inside the Square.go](./3143%20Maximum%20Points%20Inside%20the%20Square.go)

```go
// @desc see:https://leetcode.com/problems/maximum-points-inside-the-square/description/

func maxPointsInsideSquare(points [][]int, s string) (ans int) {
	g := map[int][]int{}
	for i, p := range points {
		key := max(p[0], -p[0], p[1], -p[1])
		g[key] = append(g[key], i)
	}
	vis := [26]bool{}
	keys := []int{}
	for k := range g {
		keys = append(keys, k)
	}
	sort.Ints(keys)
	for _, k := range keys {
		idx := g[k]
		for _, i := range idx {
			j := s[i] - 'a'
			if vis[j] {
				return
			}
			vis[j] = true
		}
		ans += len(idx)
	}
	return
}
```

### Rust

> 源码：[3143 Maximum Points Inside the Square.rs](./3143%20Maximum%20Points%20Inside%20the%20Square.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-points-inside-the-square/description/

use std::mem;

impl Solution {
    pub fn partition<T>(values: &mut [T], mut f: impl FnMut(&T) -> bool) -> usize {
        let mut result = 0;
        let mut iter = values.iter_mut();

        'outer: while let Some(left) = iter.next() {
            if !f(left) {
                loop {
                    if let Some(right) = iter.next_back() {
                        if f(right) {
                            mem::swap(left, right);

                            break;
                        }
                    } else {
                        break 'outer;
                    }
                }
            }

            result += 1;
        }

        result
    }

    pub fn max_points_inside_square(points: Vec<Vec<i32>>, s: String) -> i32 {
        let mut points = points
            .into_iter()
            .zip(s.into_bytes())
            .map(|(point, tag)| {
                let [x, y] = point.try_into().unwrap();

                (x.unsigned_abs().max(y.unsigned_abs()), 1 << (tag - b'a'))
            })
            .collect::<Vec<_>>();

        let sort_key = |&(x, _): &_| x;

        if points.len() < 27 {
            points.sort_unstable_by_key(sort_key);
        } else {
            let key = points.select_nth_unstable_by_key(25, sort_key).1.0;
            let n = Self::partition(&mut points[26..], |&(x, _)| x == key);

            points.truncate(26 + n);
            points[..25].sort_unstable_by_key(sort_key);
        }

        points.dedup_by(|right, left| {
            let is_same = left.0 == right.0;

            if is_same {
                if left.1 & right.1 == 0 {
                    left.1 |= right.1;
                } else {
                    left.1 = u32::MAX;
                }
            }

            is_same
        });

        let mut bits = 0;

        for point in points {
            if point.1 != u32::MAX && point.1 & bits == 0 {
                bits |= point.1;
            } else {
                break;
            }
        }

        bits.count_ones().cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3143](https://leetcode.cn/problems/maximum-points-inside-the-square/description/) · [LeetCode #3143](https://leetcode.com/problems/maximum-points-inside-the-square/description/)。
