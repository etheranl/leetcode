# [2001. 可互换矩形的组数 (Number of Pairs of Interchangeable Rectangles)](https://leetcode.cn/problems/number-of-pairs-of-interchangeable-rectangles/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-pairs-of-interchangeable-rectangles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/description/) | 源码：[JavaScript](./2001%20Number%20of%20Pairs%20of%20Interchangeable%20Rectangles.js) · [Go](./2001%20Number%20of%20Pairs%20of%20Interchangeable%20Rectangles.go) · [Rust](./2001%20Number%20of%20Pairs%20of%20Interchangeable%20Rectangles.rs)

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

### JavaScript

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

### Go

> 源码：[2001 Number of Pairs of Interchangeable Rectangles.go](./2001%20Number%20of%20Pairs%20of%20Interchangeable%20Rectangles.go)

```go
// @desc see:https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/description/

func interchangeableRectangles(rectangles [][]int) int64 {
	ans := 0
	cnt := map[int]int{}
	for _, e := range rectangles {
		w, h := e[0], e[1]
		g := gcd(w, h)
		w, h = w/g, h/g
		x := w*100001 + h
		ans += cnt[x]
		cnt[x]++
	}
	return int64(ans)
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2001 Number of Pairs of Interchangeable Rectangles.rs](./2001%20Number%20of%20Pairs%20of%20Interchangeable%20Rectangles.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::hash::{Hash, Hasher};
use std::num::NonZeroU32;

struct Ratio {
    numerator: u32,
    denominator: u32,
}

impl PartialEq for Ratio {
    fn eq(&self, other: &Self) -> bool {
        u64::from(self.numerator) * u64::from(other.denominator)
            == u64::from(other.numerator) * u64::from(self.denominator)
    }
}

impl Eq for Ratio {}

impl Hash for Ratio {
    fn hash<H: Hasher>(&self, state: &mut H) {
        let Self {
            mut numerator,
            mut denominator,
        } = *self;

        while let Some(non_zero_denominator) = NonZeroU32::new(denominator) {
            let quotient = numerator / non_zero_denominator;
            let remainder = numerator % non_zero_denominator;

            quotient.hash(state);

            numerator = denominator;
            denominator = remainder;
        }
    }
}

impl Solution {
    pub fn interchangeable_rectangles(rectangles: Vec<Vec<i32>>) -> i64 {
        let mut counts = HashMap::<_, u32>::new();
        let mut result = 0_u64;

        for rectangle in rectangles {
            let [width, height] = rectangle.try_into().ok().unwrap();

            match counts.entry(Ratio {
                numerator: width.cast_unsigned(),
                denominator: height.cast_unsigned(),
            }) {
                Entry::Occupied(entry) => {
                    let count = entry.into_mut();

                    result += u64::from(*count);

                    *count += 1;
                }
                Entry::Vacant(entry) => {
                    entry.insert(1);
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2001](https://leetcode.cn/problems/number-of-pairs-of-interchangeable-rectangles/description/) · [LeetCode #2001](https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/description/)。
