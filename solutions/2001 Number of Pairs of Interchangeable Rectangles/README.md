# [2001. 可互换矩形的组数 (Number of Pairs of Interchangeable Rectangles)](https://leetcode.cn/problems/number-of-pairs-of-interchangeable-rectangles/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-pairs-of-interchangeable-rectangles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/description/) · [源码文件](./2001%20Number%20of%20Pairs%20of%20Interchangeable%20Rectangles.js)

## 题目描述

<p>用一个下标从 <strong>0</strong> 开始的二维整数数组&nbsp;<code>rectangles</code> 来表示 <code>n</code> 个矩形，其中 <code>rectangles[i] = [width<sub>i</sub>, height<sub>i</sub>]</code> 表示第 <code>i</code> 个矩形的宽度和高度。</p>

<p>如果两个矩形 <code>i</code> 和 <code>j</code>（<code>i &lt; j</code>）的宽高比相同，则认为这两个矩形 <strong>可互换</strong> 。更规范的说法是，两个矩形满足&nbsp;<code>width<sub>i</sub>/height<sub>i</sub> == width<sub>j</sub>/height<sub>j</sub></code>（使用实数除法而非整数除法），则认为这两个矩形 <strong>可互换</strong> 。</p>

<p>计算并返回&nbsp;<code>rectangles</code> 中有多少对 <strong>可互换 </strong>矩形。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>rectangles = [[4,8],[3,6],[10,20],[15,30]]
<strong>输出：</strong>6
<strong>解释：</strong>下面按下标（从 0 开始）列出可互换矩形的配对情况：
- 矩形 0 和矩形 1 ：4/8 == 3/6
- 矩形 0 和矩形 2 ：4/8 == 10/20
- 矩形 0 和矩形 3 ：4/8 == 15/30
- 矩形 1 和矩形 2 ：3/6 == 10/20
- 矩形 1 和矩形 3 ：3/6 == 15/30
- 矩形 2 和矩形 3 ：10/20 == 15/30
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rectangles = [[4,5],[7,8]]
<strong>输出：</strong>0
<strong>解释：</strong>不存在成对的可互换矩形。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == rectangles.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>rectangles[i].length == 2</code></li>
	<li><code>1 &lt;= width<sub>i</sub>, height<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 哈希表

> **思考**
>
> 可互换当且仅当宽高比相同。 $n \le 10^5$，两两比较比值会达到平方级，难以接受。
>
> 浮点除法存在精度误差，不能直接用 $w/h$ 作为键。将 $(w,h)$ 除以 $\gcd(w,h)$ 后，同一最简分数对应同一对整数。
>
> 为此用哈希表统计每个最简对出现次数；每读入一个矩形，先累加已有同比例个数，再写入计数，避免组合数的二次扫描。

为了能够唯一表示矩形，我们需要将矩形的宽高比化简为最简分数。因此，我们可以求出每个矩形的宽高比的最大公约数，然后将宽高比化简为最简分数。接下来，我们使用哈希表统计每个最简分数的矩形数量，然后计算每个最简分数的矩形数量的组合数，即可得到答案。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n)$。其中 $n$ 和 $M$ 分别是矩形的数量和矩形的最大边长。

## Solution Explanation (English)

### Solution 1: Mathematics + Hash Table

> **Thinking**
>
> Two rectangles are interchangeable iff they share a width-to-height ratio. With $n \le 10^5$, pairwise comparison is quadratic.
>
> Floating-point $w/h$ is unsafe as a key. Dividing $(w,h)$ by $\gcd(w,h)$ maps each ratio to a unique integer pair.
>
> A hash table therefore counts each reduced pair; for every rectangle we add the current count, then increment, so combinations accumulate in one pass.

In order to uniquely represent a rectangle, we need to simplify the width-to-height ratio of the rectangle to a simplest fraction. Therefore, we can find the greatest common divisor of the width-to-height ratio of each rectangle, and then simplify the width-to-height ratio to the simplest fraction. Next, we use a hash table to count the number of rectangles for each simplest fraction, and then calculate the combination of the number of rectangles for each simplest fraction to get the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(n)$, where $n$ and $M$ are the number of rectangles and the maximum side length of the rectangles, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩形数组 rectangles"]) --> A["初始化比例频次哈希表 cnt 与答案 ans = 0"]
    A --> B["遍历每个矩形 [w, h]"]
    B --> C["求最大公约数 g = gcd(w, h) 并化简为最简分数 (w/g, h/g)"]
    C --> D["编码最简对为键 key，累加已有同比例数 ans += cnt[key]"]
    D --> E["更新哈希表频次 cnt[key] 加 1"]
    E --> B
    B -->|"遍历结束"| Z(["返回可互换组数 ans"])
```

## 代码实现 / Implementation

> 源码：[2001 Number of Pairs of Interchangeable Rectangles.js](./2001%20Number%20of%20Pairs%20of%20Interchangeable%20Rectangles.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/description/
 */

/**
 * @param {number[][]} rectangles
 * @return {number}
 */
var interchangeableRectangles = function (rectangles) {
    const cnt = new Map();
    let ans = 0;
    for (let [w, h] of rectangles) {
        const g = gcd(w, h);
        w = Math.floor(w / g);
        h = Math.floor(h / g);
        const x = w * 100001 + h;
        ans += cnt.get(x) | 0;
        cnt.set(x, (cnt.get(x) | 0) + 1);
    }
    return ans;
};

function gcd(a, b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2001](https://leetcode.cn/problems/number-of-pairs-of-interchangeable-rectangles/description/) · [LeetCode #2001](https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/description/)。
