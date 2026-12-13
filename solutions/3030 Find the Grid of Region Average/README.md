# [3030. 找出网格的区域平均强度 (Find the Grid of Region Average)](https://leetcode.cn/problems/find-the-grid-of-region-average/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-grid-of-region-average/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-grid-of-region-average/description/) | 源码：[JavaScript](./3030%20Find%20the%20Grid%20of%20Region%20Average.js) · [Go](./3030%20Find%20the%20Grid%20of%20Region%20Average.go) · [Rust](./3030%20Find%20the%20Grid%20of%20Region%20Average.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、大小为 <code>m x n</code> 的网格 <code>image</code> ，表示一个灰度图像，其中 <code>image[i][j]</code> 表示在范围 <code>[0..255]</code> 内的某个像素强度。另给你一个<strong> 非负 </strong>整数 <code>threshold</code> 。</p>

<p>如果 <code>image[a][b]</code> 和 <code>image[c][d]</code> 满足 <code>|a - c| + |b - d| == 1</code> ，则称这两个像素是<strong> 相邻像素</strong> 。</p>

<p><strong>区域 </strong>是一个 <code>3 x 3</code> 的子网格，且满足区域中任意两个 <strong>相邻</strong> 像素之间，像素强度的<strong> 绝对差 </strong><strong> 小于或等于 </strong><code>threshold</code> 。</p>

<p><strong>区域</strong> 内的所有像素都认为属于该区域，而一个像素 <strong>可以 </strong>属于 <strong>多个</strong> 区域。</p>

<p>你需要计算一个下标从 <strong>0</strong> 开始、大小为 <code>m x n</code> 的网格 <code>result</code> ，其中 <code>result[i][j]</code> 是 <code>image[i][j]</code> 所属区域的 <strong>平均 </strong>强度，<strong>向下取整 </strong>到最接近的整数。如果 <code>image[i][j]</code> 属于多个区域，<code>result[i][j]</code> 是这些区域的<strong> </strong><strong>“取整后的平均强度”</strong> 的<strong> 平均值</strong>，也 <strong>向下取整 </strong>到最接近的整数。如果 <code>image[i][j]</code> 不属于任何区域，则 <code>result[i][j]</code><strong> 等于 </strong><code>image[i][j]</code> 。</p>

<p>返回网格 <code>result</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/example0corrected.png" style="width: 832px; height: 275px;" />
<pre>
<strong>输入：</strong>image = [[5,6,7,10],[8,9,10,10],[11,12,13,10]], threshold = 3
<strong>输出：</strong>[[9,9,9,9],[9,9,9,9],[9,9,9,9]]
<strong>解释：</strong>图像中存在两个区域，如图片中的阴影区域所示。第一个区域的平均强度为 9 ，而第二个区域的平均强度为 9.67 ，向下取整为 9 。两个区域的平均强度为 (9 + 9) / 2 = 9 。由于所有像素都属于区域 1 、区域 2 或两者，因此 result 中每个像素的强度都为 9 。
注意，在计算多个区域的平均值时使用了向下取整的值，因此使用区域 2 的平均强度 9 来进行计算，而不是 9.67 。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/example1corrected.png" style="width: 805px; height: 377px;" />
<pre>
<strong>输入：</strong>image = [[10,20,30],[15,25,35],[20,30,40],[25,35,45]], threshold = 12
<strong>输出：</strong>[[25,25,25],[27,27,27],[27,27,27],[30,30,30]]
<strong>解释：</strong>图像中存在两个区域，如图片中的阴影区域所示。第一个区域的平均强度为 25 ，而第二个区域的平均强度为 30 。两个区域的平均强度为 (25 + 30) / 2 = 27.5 ，向下取整为 27 。图像中第 0 行的所有像素属于区域 1 ，因此 result 中第 0 行的所有像素为 25 。同理，result 中第 3 行的所有像素为 30 。图像中第 1 行和第 2 行的像素属于区域 1 和区域 2 ，因此它们在 result 中的值为 27 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>image = [[5,6,7],[8,9,10],[11,12,13]], threshold = 1
<strong>输出：</strong>[[5,6,7],[8,9,10],[11,12,13]]
<strong>解释：</strong>图像中不存在任何区域，因此对于所有像素，result[i][j] == image[i][j] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n, m &lt;= 500</code></li>
	<li><code>0 &lt;= image[i][j] &lt;= 255</code></li>
	<li><code>0 &lt;= threshold &lt;= 255</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个 $3 \times 3$ 区域在相邻差不超过阈值时成为合法区域，格子取所有覆盖它的区域平均值。 $n,m \le 500$，枚举所有区域为 $O(nm)$。
>
> 区域是否合法只取决于内部 $12$ 条邻边。合法则把九格均值累加到结果，并给覆盖计数加一。
>
> 最后对每个格子：计数为零则保留原值，否则用累加和除以计数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A $3 \times 3$ block is a region when every adjacent pair differs by at most the threshold; a cell becomes the average of the regions that cover it. $n,m \le 500$, so enumerating blocks is $O(nm)$.
>
> Legality depends on the twelve interior edges. A valid block adds its mean to every cell and increments a cover count.
>
> A cell with count zero keeps its original value; otherwise we divide the accumulated sum by the count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 image 与 threshold"]) --> A["初始化累加矩阵 ans 与覆盖计数 ct"]
    A --> B["枚举所有 3x3 区域左上角 (i, j)"]
    B --> C{"区域内横竖邻格差均 ≤ threshold?"}
    C -->|"是"| D["求 9 格整数均值 avg, 累加至区域内 ans 与 ct"]
    C -->|"否"| E["忽略该区域"]
    D --> F{"枚举完所有 3x3 区域?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["逐格输出: ct 大于 0 取 ans/ct, 否则取原值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3030 Find the Grid of Region Average.js](./3030%20Find%20the%20Grid%20of%20Region%20Average.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-grid-of-region-average/description/
 */

/**
 * @param {number[][]} image
 * @param {number} threshold
 * @return {number[][]}
 */
function resultGrid(image, threshold) {
    const n = image.length;
    const m = image[0].length;
    const ans = new Array(n).fill(0).map(()=>new Array(m).fill(0));
    const ct = new Array(n).fill(0).map(()=>new Array(m).fill(0));
    for(let i = 0; i + 2 < n; ++i){
        for(let j = 0; j + 2 < m; ++j){
            let region = true;
            for(let k = 0; k < 3; ++k){
                for(let l = 0; l < 2; ++l){
                    region &&= Math.abs(image[i + k][j + l] - image[i + k][j + l + 1]) <= threshold;
                }
            }
            for(let k = 0; k < 2; ++k){
                for(let l = 0; l < 3; ++l){
                    region &&= Math.abs(image[i + k][j + l] - image[i + k + 1][j + l]) <= threshold;
                }
            }
            if (region) {
                let tot = 0;
                for(let k = 0; k < 3; ++k){
                    for(let l = 0; l < 3; ++l){
                        tot += image[i + k][j + l];
                    }
                }
                for(let k = 0; k < 3; ++k){
                    for(let l = 0; l < 3; ++l){
                        ct[i + k][j + l]++;
                        ans[i + k][j + l] += Math.floor(tot / 9);
                    }
                }
            }
        }
    }
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < m; ++j){
            if (ct[i][j] === 0) {
                ans[i][j] = image[i][j];
            } else {
                ans[i][j] = Math.floor(ans[i][j] / ct[i][j]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3030 Find the Grid of Region Average.go](./3030%20Find%20the%20Grid%20of%20Region%20Average.go)

```go
// @desc see:https://leetcode.com/problems/find-the-grid-of-region-average/description/

func resultGrid(image [][]int, threshold int) [][]int {
	n := len(image)
	m := len(image[0])
	ans := make([][]int, n)
	ct := make([][]int, n)
	for i := range ans {
		ans[i] = make([]int, m)
		ct[i] = make([]int, m)
	}
	for i := 0; i+2 < n; i++ {
		for j := 0; j+2 < m; j++ {
			region := true
			for k := 0; k < 3; k++ {
				for l := 0; l < 2; l++ {
					region = region && abs(image[i+k][j+l]-image[i+k][j+l+1]) <= threshold
				}
			}
			for k := 0; k < 2; k++ {
				for l := 0; l < 3; l++ {
					region = region && abs(image[i+k][j+l]-image[i+k+1][j+l]) <= threshold
				}
			}
			if region {
				tot := 0
				for k := 0; k < 3; k++ {
					for l := 0; l < 3; l++ {
						tot += image[i+k][j+l]
					}
				}
				for k := 0; k < 3; k++ {
					for l := 0; l < 3; l++ {
						ct[i+k][j+l]++
						ans[i+k][j+l] += tot / 9
					}
				}
			}
		}
	}
	for i := 0; i < n; i++ {
		for j := 0; j < m; j++ {
			if ct[i][j] == 0 {
				ans[i][j] = image[i][j]
			} else {
				ans[i][j] /= ct[i][j]
			}
		}
	}
	return ans
}
func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3030 Find the Grid of Region Average.rs](./3030%20Find%20the%20Grid%20of%20Region%20Average.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-grid-of-region-average/description/

impl Solution {
    pub fn result_grid(image: Vec<Vec<i32>>, threshold: i32) -> Vec<Vec<i32>> {
        let n = image.len();
        let m = image[0].len();
        let mut ans = vec![vec![0; m]; n];
        let mut ct = vec![vec![0; m]; n];
        for i in 0..n.saturating_sub(2) {
            for j in 0..m.saturating_sub(2) {
                let mut region = true;
                for k in 0..3 {
                    for l in 0..2 {
                        if (image[i + k][j + l] - image[i + k][j + l + 1]).abs() > threshold {
                            region = false;
                        }
                    }
                }
                for k in 0..2 {
                    for l in 0..3 {
                        if (image[i + k][j + l] - image[i + k + 1][j + l]).abs() > threshold {
                            region = false;
                        }
                    }
                }
                if region {
                    let mut tot = 0;
                    for k in 0..3 {
                        for l in 0..3 {
                            tot += image[i + k][j + l];
                        }
                    }
                    let avg = tot / 9;
                    for k in 0..3 {
                        for l in 0..3 {
                            ct[i + k][j + l] += 1;
                            ans[i + k][j + l] += avg;
                        }
                    }
                }
            }
        }
        for i in 0..n {
            for j in 0..m {
                if ct[i][j] == 0 {
                    ans[i][j] = image[i][j];
                } else {
                    ans[i][j] /= ct[i][j];
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3030](https://leetcode.cn/problems/find-the-grid-of-region-average/description/) · [LeetCode #3030](https://leetcode.com/problems/find-the-grid-of-region-average/description/)。
