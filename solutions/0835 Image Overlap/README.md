# [835. 图像重叠 (Image Overlap)](https://leetcode.cn/problems/image-overlap/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/image-overlap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/image-overlap/description/) · [源码文件](./835%20Image%20Overlap.js)

## 题目描述

<p>给你两个图像 <code>img1</code> 和 <code>img2</code> ，两个图像的大小都是 <code>n x n</code> ，用大小相同的二进制正方形矩阵表示。二进制矩阵仅由若干 <code>0</code> 和若干 <code>1</code> 组成。</p>

<p><strong>转换</strong> 其中一个图像，将所有的 <code>1</code> 向左，右，上，或下滑动任何数量的单位；然后把它放在另一个图像的上面。该转换的 <strong>重叠</strong> 是指两个图像 <strong>都</strong> 具有 <code>1</code> 的位置的数目。</p>

<div class="original__bRMd">
<div>
<p>请注意，转换 <strong>不包括</strong> 向任何方向旋转。越过矩阵边界的 <code>1</code> 都将被清除。</p>

<p>最大可能的重叠数量是多少？</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/overlap1.jpg" style="width: 450px; height: 231px;" />
<pre>
<strong>输入：</strong>img1 = [[1,1,0],[0,1,0],[0,1,0]], img2 = [[0,0,0],[0,1,1],[0,0,1]]
<strong>输出：</strong>3
<strong>解释：</strong>将 img1 向右移动 1 个单位，再向下移动 1 个单位。
<img alt="" src="./images/overlap_step1.jpg" style="width: 450px; height: 105px;" />
两个图像都具有 <code>1</code> 的位置的数目是 3（用红色标识）。
<img alt="" src="./images/overlap_step2.jpg" style="width: 450px; height: 231px;" />
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>img1 = [[1]], img2 = [[1]]
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>img1 = [[0]], img2 = [[0]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == img1.length == img1[i].length</code></li>
	<li><code>n == img2.length == img2[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 30</code></li>
	<li><code>img1[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
	<li><code>img2[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 将 $\textit{img1}$ 平移后与 $\textit{img2}$ 重叠的 $1$ 的个数取最大。 $n\le 30$，枚举平移量再逐格比较可行，但可改为只枚举两图中 $1$ 的点对。
>
> 一对 $1$ 决定一个平移向量，用计数器统计每个向量出现次数，最大值即最大重叠。全零时计数器为空，返回 $0$。

我们可以枚举 $\textit{img1}$ 和 $\textit{img2}$ 的每个 $1$ 的位置，分别记为 $(i, j)$ 和 $(h, k)$。然后我们计算得到偏移量 $(i - h, j - k)$，记为 $(dx, dy)$，用哈希表 $\textit{cnt}$ 记录每个偏移量出现的次数。最后我们遍历哈希表 $\textit{cnt}$，找到出现次数最多的偏移量，即为答案。

时间复杂度 $O(n^4)$，空间复杂度 $O(n^2)$。其中 $n$ 是 $\textit{img1}$ 的边长。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> We slide $\textit{img1}$ over $\textit{img2}$ and maximize the number of overlapping ones. $n\le 30$ allows enumerating shifts, but it is enough to pair ones from the two images.
>
> Each pair of ones determines a shift vector. A counter over vectors yields the largest overlap; an empty counter means the answer is $0$.

We can enumerate each position of $1$ in $\textit{img1}$ and $\textit{img2}$, denoted as $(i, j)$ and $(h, k)$ respectively. Then we calculate the offset $(i - h, j - k)$, denoted as $(dx, dy)$, and use a hash table $\textit{cnt}$ to record the number of occurrences of each offset. Finally, we traverse the hash table $\textit{cnt}$ to find the offset that appears the most, which is the answer.

The time complexity is $O(n^4)$, and the space complexity is $O(n^2)$, where $n$ is the side length of $\textit{img1}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二值方阵 img1 与 img2"]) --> A["初始化平移计数表 cnt 与最大值 ans = 0"]
    A --> B["枚举 img1 中值为 1 的坐标 (i, j)"]
    B --> C["枚举 img2 中值为 1 的坐标 (h, k)"]
    C --> D["统计偏移向量 (i - h, j - k) 的出现次数"]
    D --> E["同步更新最大重叠 1 个数 ans"]
    E --> F{"所有 1 点对枚举完?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最大重叠数 ans"])
```

## 代码实现 / Implementation

> 源码：[835 Image Overlap.js](./835%20Image%20Overlap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/image-overlap/description/
 */

/**
 * @param {number[][]} img1
 * @param {number[][]} img2
 * @return {number}
 */
function largestOverlap(img1, img2) {
    const n = img1.length;
    const cnt = new Map();
    let ans = 0;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (img1[i][j] === 1) {
                for(let h = 0; h < n; ++h){
                    for(let k = 0; k < n; ++k){
                        if (img2[h][k] === 1) {
                            const t = (i - h) * 200 + (j - k);
                            cnt.set(t, (cnt.get(t) ?? 0) + 1);
                            ans = Math.max(ans, cnt.get(t));
                        }
                    }
                }
            }
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #835](https://leetcode.cn/problems/image-overlap/description/) · [LeetCode #835](https://leetcode.com/problems/image-overlap/description/)。
