# [3899. 三角形的内角度数 (Angles of a Triangle)](https://leetcode.cn/problems/angles-of-a-triangle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/angles-of-a-triangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/angles-of-a-triangle/description/) | 源码：[JavaScript](./3899%20Angles%20of%20a%20Triangle.js) · [Go](./3899%20Angles%20of%20a%20Triangle.go) · [Rust](./3899%20Angles%20of%20a%20Triangle.rs)

## 题目描述

<p>给你一个长度为 3 的正整数数组 <code>sides</code>。</p>

<p>判断是否能够由 <code>sides</code> 中的三个元素作为边长，构成一个&nbsp;<strong>面积为正&nbsp;</strong>的三角形。</p>

<p>如果可以构成这样的三角形，返回一个包含 3 个浮点数的数组，表示该三角形的三个<strong>&nbsp;内角</strong>（单位为<strong>&nbsp;度</strong>），并按&nbsp;<strong>非递减顺序&nbsp;</strong>排序。否则，返回一个空数组。</p>

<p>与真实答案的误差在 <code>10<sup>-5</sup></code> 以内的结果都将被视为正确。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">sides = [3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[36.86990,53.13010,90.00000]</span></p>

<p><strong>解释：</strong></p>

<p>边长为 3、4、5 时，可以构成一个直角三角形。该三角形的三个内角分别约为 36.869897646°、53.130102354° 和 90°。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">sides = [2,4,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<p>边长为 2、4、2 时，无法构成一个面积为正的三角形。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>sides.length == 3</code></li>
	<li><code>1 &lt;= sides[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 数学

> **思考**
>
> 三边能否构成正面积三角形；能则返回三个内角（度）的非降序列。
>
> 排序后 $a+b \le c$ 则无法构成。否则余弦定理求两角，第三角由 $180^\circ$ 补出。
>
> 排序边后对角也按对应边从小到大，自然非降。
>
> 反余弦与角度换算的误差在题目允许范围内。

我们先将数组 $\textit{sides}$ 从小到大排序，设三条边分别为 $a$、 $b$ 和 $c$，其中 $a \le b \le c$。

首先根据三角形的性质，如果 $a + b \le c$，则这三条边无法构成一个面积为正的三角形，直接返回空数组。

否则，这三条边可以构成一个三角形。根据余弦定理，有：

$$
\cos A = \frac{b^2 + c^2 - a^2}{2bc}
$$

$$
\cos B = \frac{a^2 + c^2 - b^2}{2ac}
$$

因此我们可以分别求出角 $A$ 和角 $B$ 的大小。最后利用三角形内角和为 $180^\circ$，得到：

$$
C = 180^\circ - A - B
$$

最后返回三个内角即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Sorting + Math

> **Thinking**
>
> Decide whether three sides form a positive-area triangle; if so, return the interior angles in degrees, nondecreasing.
>
> After sorting, $a+b \le c$ fails. Otherwise the law of cosines gives two angles and the third is $180^\circ$ minus those.
>
> Sorting the sides also orders the opposite angles, so the triple is already nondecreasing.
>
> Inverse cosine converted to degrees stays within the allowed error.

We first sort the array $\textit{sides}$ in non-decreasing order, and denote the three side lengths as $a$, $b$, and $c$, where $a \le b \le c$.

According to the triangle inequality, if $a + b \le c$, then these three sides cannot form a triangle with positive area, so we return an empty array directly.

Otherwise, the three sides can form a valid triangle. By the law of cosines, we have:

$$
\cos A = \frac{b^2 + c^2 - a^2}{2bc}
$$

$$
\cos B = \frac{a^2 + c^2 - b^2}{2ac}
$$

Therefore, we can compute angles $A$ and $B$ separately. Finally, using the fact that the sum of the internal angles of a triangle is $180^\circ$, we get:

$$
C = 180^\circ - A - B
$$

Finally, we return the three internal angles.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三边长度 sides"]) --> A["升序排序三边为 a ≤ b ≤ c"]
    A --> B{"a + b ≤ c?"}
    B -->|"是"| C(["无法构成正面积三角形，返回 []"])
    B -->|"否"| D["用余弦定理与反余弦求出内角 A 与 B 并转为度数"]
    D --> E["计算第三角 C = 180 - A - B"]
    E --> Z(["返回升序内角度数 [A, B, C]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3899 Angles of a Triangle.js](./3899%20Angles%20of%20a%20Triangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/angles-of-a-triangle/description/
 */

/**
 * @param {number[]} sides
 * @return {number[]}
 */
function internalAngles(sides) {
    sides.sort((a, b)=>a - b);
    const [a, b, c] = sides;
    if (a + b <= c) {
        return [];
    }
    const A = Math.acos((b * b + c * c - a * a) / (2 * b * c)) * 180 / Math.PI;
    const B = Math.acos((a * a + c * c - b * b) / (2 * a * c)) * 180 / Math.PI;
    const C = 180 - A - B;
    return [
        A,
        B,
        C
    ];
}
```

### Go

> 源码：[3899 Angles of a Triangle.go](./3899%20Angles%20of%20a%20Triangle.go)

```go
// @desc see:https://leetcode.com/problems/angles-of-a-triangle/description/

func internalAngles(sides []int) []float64 {
	sort.Ints(sides)
	a, b, c := sides[0], sides[1], sides[2]
	if a+b <= c {
		return []float64{}
	}
	A := math.Acos(float64(b*b+c*c-a*a)/float64(2*b*c)) * 180 / math.Pi
	B := math.Acos(float64(a*a+c*c-b*b)/float64(2*a*c)) * 180 / math.Pi
	C := 180 - A - B
	return []float64{A, B, C}
}
```

### Rust

> 源码：[3899 Angles of a Triangle.rs](./3899%20Angles%20of%20a%20Triangle.rs)

```rust
// @desc see:https://leetcode.com/problems/angles-of-a-triangle/description/

use std::f64::consts;

impl Solution {
    pub fn internal_angles(sides: Vec<i32>) -> Vec<f64> {
        const RAD_TO_DEG: f64 = 180.0 * consts::FRAC_1_PI;

        let mut sides = <[_; 3]>::try_from(sides).ok().unwrap().map(i32::cast_unsigned);

        sides.sort_unstable();

        let [x, y, z] = sides;
        let x_squared = x * x;
        let y_squared = y * y;
        let z_squared = z * z;
        let z_doubled = z * 2;

        if z < x + y {
            let angle_1 = (f64::from(y_squared + z_squared - x_squared) / f64::from(y * z_doubled)).acos() * RAD_TO_DEG;
            let angle_2 = (f64::from(x_squared + z_squared - y_squared) / f64::from(x * z_doubled)).acos() * RAD_TO_DEG;
            let angle_3 = 180.0 - (angle_1 + angle_2);

            vec![angle_1, angle_2, angle_3]
        } else {
            Vec::new()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3899](https://leetcode.cn/problems/angles-of-a-triangle/description/) · [LeetCode #3899](https://leetcode.com/problems/angles-of-a-triangle/description/)。
