# [2943. 最大化网格图中正方形空洞的面积 (Maximize Area of Square Hole in Grid)](https://leetcode.cn/problems/maximize-area-of-square-hole-in-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-area-of-square-hole-in-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/description/) | 源码：[JavaScript](./2943%20Maximize%20Area%20of%20Square%20Hole%20in%20Grid.js) · [Go](./2943%20Maximize%20Area%20of%20Square%20Hole%20in%20Grid.go) · [Rust](./2943%20Maximize%20Area%20of%20Square%20Hole%20in%20Grid.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>m</code>，以及两个整数数组 <code>hBars</code> 和 <code>vBars</code>。网格由 <code>n + 2</code> 条水平线和 <code>m + 2</code> 条竖直线组成，形成 1x1 的单元格。网格中的线条从 <code>1</code> 开始编号。</p>

<p>你可以从 <code>hBars</code> 中&nbsp;<strong>删除</strong> 一些水平线条，并从 <code>vBars</code> 中删除一些竖直线条。注意，其他线条是固定的，无法删除。</p>

<p>返回一个整数表示移除一些线条（可以不移除任何线条）后，网格中<strong>&nbsp;正方形空洞的最大面积&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/screenshot-from-2023-11-05-22-40-25.png" style="width: 411px; height: 220px;" /></p>

<div class="example-block">
<p><strong>输入: </strong><span class="example-io">n = 2, m = 1, hBars = [2,3], vBars = [2]</span></p>

<p><strong>输出: </strong><span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>左侧图片展示了网格的初始状态。水平线是 <code>[1,2,3,4]</code>，竖直线是 <code>[1,2,3]</code>。</p>

<p>构造最大正方形空洞的一种方法是移除水平线 2 和竖直线 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/screenshot-from-2023-11-04-17-01-02.png" style="width: 368px; height: 145px;" /></p>

<div class="example-block">
<p><strong>输入: </strong><span class="example-io">n = 1, m = 1, hBars = [2], vBars = [2]</span></p>

<p><strong>输出: </strong><span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>移除水平线 2 和竖直线 2，可以得到最大正方形空洞。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2900-2999/2943.Maximize%20Area%20of%20Square%20Hole%20in%20Grid/images/unsaved-image-2.png" style="width: 648px; height: 218px;" /></p>

<div class="example-block">
<p><strong>输入: </strong><span class="example-io">n = 2, m = 3, hBars = [2,3], vBars = [2,4]</span></p>

<p><strong>输出: </strong><span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>构造最大正方形空洞的一种方法是移除水平线 3 和竖直线 4。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= hBars.length &lt;= 100</code></li>
	<li><code>2 &lt;= hBars[i] &lt;= n + 1</code></li>
	<li><code>1 &lt;= vBars.length &lt;= 100</code></li>
	<li><code>2 &lt;= vBars[i] &lt;= m + 1</code></li>
	<li><code>hBars</code> 中所有值互不相同。</li>
	<li><code>vBars</code> 中所有值互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 正方形空洞的边长受「连续可拆横栏」与「连续可拆纵栏」共同限制，边长为两者最长连续段长度加一后的较小值。 $n,m$ 本身可达 $10^9$，不能按网格模拟；可拆栏数 $\le 100$。
>
> 对 $\textit{hBars}$、 $\textit{vBars}$ 分别排序，扫描相邻差为 $1$ 的最长段，再加 $1$ 得到可形成的空隙格数。取二者最小后平方。

题目实际上要我们找出数组中最长的连续递增子序列的长度，然后再加上 $1$。

我们定义一个函数 $f(\textit{nums})$，表示数组 $\textit{nums}$ 中最长的连续递增子序列的长度。

对于数组 $\textit{nums}$，我们先对其进行排序，然后遍历数组，如果当前元素 $\textit{nums}[i]$ 等于前一个元素 $\textit{nums}[i - 1]$ 加 $1$，则说明当前元素可以加入到连续递增子序列中，否则，说明当前元素不能加入到连续递增子序列中，我们需要重新开始计算连续递增子序列的长度。最后，我们返回连续递增子序列的长度加 $1$。

我们在求出 $\textit{hBars}$ 和 $\textit{vBars}$ 中最长的连续递增子序列的长度之后，我们取两者中的最小值作为正方形的边长，然后再求出正方形的面积即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{hBars}$ 或 $\textit{vBars}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> The square hole is limited by the longest run of consecutive removable horizontal bars and of vertical bars; the side is one plus the shorter of those runs. $n$ and $m$ may be $10^9$, so the grid cannot be simulated; at most $100$ bars are removable.
>
> Sort $\textit{hBars}$ and $\textit{vBars}$, scan the longest adjacent-difference-$1$ run, add one, take the minimum of the two sides, and square it.

The problem essentially asks us to find the length of the longest consecutive increasing subsequence in the array, and then add $1$.

We define a function $f(\textit{nums})$ to represent the length of the longest consecutive increasing subsequence in the array $\textit{nums}$.

For the array $\textit{nums}$, we first sort it, then iterate through the array. If the current element $\textit{nums}[i]$ equals the previous element $\textit{nums}[i - 1]$ plus $1$, it means the current element can be added to the consecutive increasing subsequence. Otherwise, the current element cannot be added to the consecutive increasing subsequence, and we need to restart counting the length of the consecutive increasing subsequence. Finally, we return the length of the consecutive increasing subsequence plus $1$.

After finding the lengths of the longest consecutive increasing subsequences in $\textit{hBars}$ and $\textit{vBars}$, we take the minimum of the two as the side length of the square, and then calculate the area of the square.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{hBars}$ or $\textit{vBars}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 hBars 与 vBars"]) --> A["分别对 hBars 与 vBars 升序排序"]
    A --> B["扫描 hBars 最长连续递增段长度 mh"]
    B --> C["扫描 vBars 最长连续递增段长度 mv"]
    C --> D["正方形边长 side = min(mh, mv) + 1"]
    D --> Z(["返回 side × side"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2943 Maximize Area of Square Hole in Grid.js](./2943%20Maximize%20Area%20of%20Square%20Hole%20in%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} hBars
 * @param {number[]} vBars
 * @return {number}
 */
function maximizeSquareHoleArea(n, m, hBars, vBars) {
    const f = (nums)=>{
        nums.sort((a, b)=>a - b);
        let [ans, cnt] = [
            1,
            1
        ];
        for(let i = 1; i < nums.length; ++i){
            if (nums[i] === nums[i - 1] + 1) {
                ans = Math.max(ans, ++cnt);
            } else {
                cnt = 1;
            }
        }
        return ans + 1;
    };
    return Math.min(f(hBars), f(vBars)) ** 2;
}
```

### Go

> 源码：[2943 Maximize Area of Square Hole in Grid.go](./2943%20Maximize%20Area%20of%20Square%20Hole%20in%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/description/

func maximizeSquareHoleArea(n int, m int, hBars []int, vBars []int) int {
	f := func(nums []int) int {
		sort.Ints(nums)
		ans, cnt := 1, 1
		for i, x := range nums[1:] {
			if x == nums[i]+1 {
				cnt++
				ans = max(ans, cnt)
			} else {
				cnt = 1
			}
		}
		return ans + 1
	}
	x := min(f(hBars), f(vBars))
	return x * x
}
```

### Rust

> 源码：[2943 Maximize Area of Square Hole in Grid.rs](./2943%20Maximize%20Area%20of%20Square%20Hole%20in%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/description/

impl Solution {
    pub fn maximize_square_hole_area(n: i32, m: i32, h_bars: Vec<i32>, v_bars: Vec<i32>) -> i32 {
        let f = |nums: &mut Vec<i32>| -> i32 {
            let mut ans = 1;
            let mut cnt = 1;
            nums.sort();
            for i in 1..nums.len() {
                if nums[i] == nums[i - 1] + 1 {
                    cnt += 1;
                    ans = ans.max(cnt);
                } else {
                    cnt = 1;
                }
            }
            ans + 1
        };

        let mut h_bars = h_bars;
        let mut v_bars = v_bars;
        let x = f(&mut h_bars).min(f(&mut v_bars));
        x * x
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2943](https://leetcode.cn/problems/maximize-area-of-square-hole-in-grid/description/) · [LeetCode #2943](https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/description/)。
