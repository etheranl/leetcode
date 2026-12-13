# [2250. 统计包含每个点的矩形数目 (Count Number of Rectangles Containing Each Point)](https://leetcode.cn/problems/count-number-of-rectangles-containing-each-point/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`数组`、`哈希表`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-rectangles-containing-each-point/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/description/) | 源码：[JavaScript](./2250%20Count%20Number%20of%20Rectangles%20Containing%20Each%20Point.js) · [Go](./2250%20Count%20Number%20of%20Rectangles%20Containing%20Each%20Point.go) · [Rust](./2250%20Count%20Number%20of%20Rectangles%20Containing%20Each%20Point.rs)

## 题目描述

<p>给你一个二维整数数组&nbsp;<code>rectangles</code>&nbsp;，其中&nbsp;<code>rectangles[i] = [l<sub>i</sub>, h<sub>i</sub>]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个矩形长为&nbsp;<code>l<sub>i</sub></code>&nbsp;高为&nbsp;<code>h<sub>i</sub></code>&nbsp;。给你一个二维整数数组&nbsp;<code>points</code>&nbsp;，其中&nbsp;<code>points[j] = [x<sub>j</sub>, y<sub>j</sub>]</code>&nbsp;是坐标为&nbsp;<code>(x<sub>j</sub>, y<sub>j</sub>)</code>&nbsp;的一个点。</p>

<p>第&nbsp;<code>i</code>&nbsp;个矩形的 <strong>左下角</strong>&nbsp;在&nbsp;<code>(0, 0)</code>&nbsp;处，<strong>右上角</strong>&nbsp;在&nbsp;<code>(l<sub>i</sub>, h<sub>i</sub>)</code>&nbsp;。</p>

<p>请你返回一个整数数组<em>&nbsp;</em><code>count</code>&nbsp;，长度为&nbsp;<code>points.length</code>，其中<em>&nbsp;</em><code>count[j]</code>是 <strong>包含</strong> 第<em>&nbsp;</em><code>j</code>&nbsp;个点的矩形数目。</p>

<p>如果&nbsp;<code>0 &lt;= x<sub>j</sub> &lt;= l<sub>i</sub></code> 且&nbsp;<code>0 &lt;= y<sub>j</sub> &lt;= h<sub>i</sub></code>&nbsp;，那么我们说第&nbsp;<code>i</code>&nbsp;个矩形包含第&nbsp;<code>j</code>&nbsp;个点。如果一个点刚好在矩形的 <strong>边上</strong>&nbsp;，这个点也被视为被矩形包含。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1.png" style="width: 300px; height: 509px;"></p>

<pre><b>输入：</b>rectangles = [[1,2],[2,3],[2,5]], points = [[2,1],[1,4]]
<b>输出：</b>[2,1]
<b>解释：</b>
第一个矩形不包含任何点。
第二个矩形只包含一个点 (2, 1) 。
第三个矩形包含点 (2, 1) 和 (1, 4) 。
包含点 (2, 1) 的矩形数目为 2 。
包含点 (1, 4) 的矩形数目为 1 。
所以，我们返回 [2, 1] 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2.png" style="width: 300px; height: 312px;"></p>

<pre><b>输入：</b>rectangles = [[1,1],[2,2],[3,3]], points = [[1,3],[1,1]]
<b>输出：</b>[1,3]
<strong>解释：
</strong>第一个矩形只包含点 (1, 1) 。
第二个矩形只包含点 (1, 1) 。
第三个矩形包含点 (1, 3) 和 (1, 1) 。
包含点 (1, 3) 的矩形数目为 1 。
包含点 (1, 1) 的矩形数目为 3 。
所以，我们返回 [1, 3] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= rectangles.length, points.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>rectangles[i].length == points[j].length == 2</code></li>
	<li><code>1 &lt;= l<sub>i</sub>, x<sub>j</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= h<sub>i</sub>, y<sub>j</sub> &lt;= 100</code></li>
	<li>所有&nbsp;<code>rectangles</code>&nbsp;<strong>互不相同</strong>&nbsp;。</li>
	<li>所有&nbsp;<code>points</code> <strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分

> **思考**
>
> 矩形从原点出发，问每个点被多少矩形包含。矩形与询问均达 $5\times 10^4$，高只有 $100$，宽可达 $10^9$。对每个点扫描全部矩形不可行。高度很小，可按高度分组。
>
> 把矩形宽度按高度放入列表并排序。询问点 $(x,y)$ 能被高度 $h \ge y$ 且宽度 $\ge x$ 的矩形盖住，于是对 $h$ 从 $y$ 到 $100$ 做一次下界查找。单点 $O(H \log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Axis-aligned rectangles start at the origin; we count how many contain each query point. Both lists can have $5\times 10^4$ entries, heights are at most $100$, widths up to $10^9$. Scanning every rectangle per point is too slow. The tiny height range lets us bucket by height.
>
> Store widths of rectangles of each height in a sorted list. A point $(x,y)$ is covered by height $h \ge y$ and width $\ge x$, so we lower-bound each list from $h=y$ to $100$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 rectangles 与 points"]) --> A["按高度 h 分桶存宽度 x 并桶内升序"]
    A --> B["遍历每个查询点 (x, y)"]
    B --> C["枚举高度 h 从 y 到 100"]
    C --> D["在桶 h 中二分查找 ≥ x 的矩形数"]
    D --> E["累加各高度覆盖数记入结果"]
    E --> B
    B -->|"查询结束"| Z(["返回计数数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2250 Count Number of Rectangles Containing Each Point.js](./2250%20Count%20Number%20of%20Rectangles%20Containing%20Each%20Point.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/description/
 */

/**
 * @param {number[][]} rectangles
 * @param {number[][]} points
 * @return {number[]}
 */
function countRectangles(rectangles, points) {
    const n = 101;
    let ymap = Array.from({
        length: n
    }, (v)=>[]);
    for (let [x, y] of rectangles){
        ymap[y].push(x);
    }
    for (let nums of ymap){
        nums.sort((a, b)=>a - b);
    }
    let ans = [];
    for (let [x, y] of points){
        let count = 0;
        for(let h = y; h < n; h++){
            const nums = ymap[h];
            let left = 0, right = nums.length;
            while(left < right){
                let mid = left + right >> 1;
                if (x > nums[mid]) {
                    left = mid + 1;
                } else {
                    right = mid;
                }
            }
            count += nums.length - right;
        }
        ans.push(count);
    }
    return ans;
}
```

### Go

> 源码：[2250 Count Number of Rectangles Containing Each Point.go](./2250%20Count%20Number%20of%20Rectangles%20Containing%20Each%20Point.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/description/

func countRectangles(rectangles [][]int, points [][]int) []int {
	n := 101
	d := make([][]int, 101)
	for _, r := range rectangles {
		d[r[1]] = append(d[r[1]], r[0])
	}
	for _, v := range d {
		sort.Ints(v)
	}
	var ans []int
	for _, p := range points {
		x, y := p[0], p[1]
		cnt := 0
		for h := y; h < n; h++ {
			xs := d[h]
			left, right := 0, len(xs)
			for left < right {
				mid := (left + right) >> 1
				if xs[mid] >= x {
					right = mid
				} else {
					left = mid + 1
				}
			}
			cnt += len(xs) - left
		}
		ans = append(ans, cnt)
	}
	return ans
}
```

### Rust

> 源码：[2250 Count Number of Rectangles Containing Each Point.rs](./2250%20Count%20Number%20of%20Rectangles%20Containing%20Each%20Point.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/description/

impl Solution {
    pub fn count_rectangles(rectangles: Vec<Vec<i32>>, points: Vec<Vec<i32>>) -> Vec<i32> {
        let parse_point = |point| <[_; 2]>::try_from(point).ok().unwrap().map(i32::cast_unsigned);
        let mut rectangles = rectangles.into_iter().map(parse_point).collect::<Vec<_>>();

        rectangles.sort_unstable_by_key(|&[w, _]| w);

        let mut cache = Vec::with_capacity(rectangles.len());
        let mut state = (rectangles[0][0], [0_u16; 100]);

        for [w, h] in rectangles {
            if w != state.0 {
                cache.push(state);
                state = (w, [0; 100]);
            }

            state.1[h as usize - 1] += 1;
        }

        cache.push(state);

        let mut prev = &[0; 100];

        for (_, state) in cache.iter_mut().rev() {
            let mut top = 0;

            for (target, &right) in state.iter_mut().zip(prev).rev() {
                top += *target;
                *target = top + right;
            }

            prev = state;
        }

        points
            .into_iter()
            .map(|point| {
                let [x, y] = parse_point(point);
                let i = cache.partition_point(|&(w, _)| w < x);

                i32::from(cache.get(i).map_or(0, |(_, counts)| counts[y as usize - 1]))
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2250](https://leetcode.cn/problems/count-number-of-rectangles-containing-each-point/description/) · [LeetCode #2250](https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/description/)。
