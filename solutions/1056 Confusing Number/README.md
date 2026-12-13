# [1056. 易混淆数 (Confusing Number) 🔒](https://leetcode.cn/problems/confusing-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/confusing-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/confusing-number/description/) | 源码：[JavaScript](./1056%20Confusing%20Number.js) · [Go](./1056%20Confusing%20Number.go) · [Rust](./1056%20Confusing%20Number.rs)

## 题目描述

<p>给定一个数字 <code>N</code>，当它满足以下条件的时候返回 <code>true</code>：</p>

<p>原数字旋转 180° 以后可以得到新的数字。</p>

<p>如 0, 1, 6, 8, 9 旋转 180° 以后，得到了新的数字 0, 1, 9, 8, 6 。</p>

<p>2, 3, 4, 5, 7 旋转 180° 后，得到的<strong>不是</strong>数字。</p>

<p>易混淆数&nbsp;(confusing number) 在旋转180°以后，可以得到和原来<strong>不同</strong>的数，且新数字的每一位都是有效的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1268_1.png" style="height: 90px; width: 180px;" /></p>

<pre>
<strong>输入：</strong>6
<strong>输出：</strong>true
<strong>解释： 
</strong>把 6 旋转 180° 以后得到 9，9 是有效数字且 9!=6 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/1268_2.png" style="height: 90px; width: 180px;" /></p>

<pre>
<strong>输入：</strong>89
<strong>输出：</strong>true
<strong>解释: 
</strong>把 89 旋转 180° 以后得到 68，<span style="text-wrap: wrap;">68</span> 是有效数字且 89!=68 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/1268_3.png" style="height: 121px; width: 301px;" /></p>

<pre>
<strong>输入：</strong>11
<strong>输出：</strong>false
<strong>解释：
</strong>把 11 旋转 180° 以后得到 11，11 是有效数字但是值保持不变，所以 11 不是易混淆数字。 
</pre>

<p><strong>示例 4：</strong></p>

<p><img alt="" src="./images/1268_4.png" style="height: 90px; width: 180px;" /></p>

<pre>
<strong>输入：</strong>25
<strong>输出：</strong>false
<strong>解释：</strong>
把 25 旋转 180° 以后得到的不是数字。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>0 &lt;= N &lt;= 10^9</code></li>
	<li>可以忽略掉旋转后得到的前导零，例如，如果我们旋转后得到 <code>0008</code> 那么该数字就是 <code>8</code> 。</li>
</ol>

## 解题思路（中文）

### 方法一

> **思考**
>
> 旋转后可得到合法数字的数位只有 $0,1,6,8,9$，且 $6$ 与 $9$ 互换。从低到高检查并同时构造旋转结果，即可判断是否「易混淆」。
>
> 映射表 $d$ 给出每位旋转后的值，非法位立即失败。把映射值从低到高拼成 $y$，相当于把原数旋转 $180^\circ$。
>
> $y\neq n$ 时成立；前导零自然消在整数里。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Only digits $0,1,6,8,9$ survive a $180^\circ$ rotation, and $6$ swaps with $9$. Checking digits from low to high while building the rotated number decides whether it is confusing.
>
> A table $d$ maps each digit; an illegal digit fails at once. Appending mapped digits into $y$ is the rotation.
>
> The number is confusing iff $y\neq n$. Leading zeros vanish in the integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["建旋转表 0→0, 1→1, 6→9, 8→8, 9→6"]
    A --> B["从低位到高位逐位检查数位 d"]
    B --> C{"d 在旋转表中?"}
    C -->|"否"| D(["返回 false"])
    C -->|"是"| E["拼接旋转数 y = y * 10 + map[d]"]
    E -->|"还有数位"| B
    B -->|"处理完毕"| Z(["返回 y ≠ n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1056 Confusing Number.js](./1056%20Confusing%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/confusing-number/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var confusingNumber = function(n) {
  const rotationMap = { '0': '0', '1': '1', '6': '9', '8': '8', '9': '6' };
  const digits = n.toString();

  let rotated = '';
  for (let i = digits.length - 1; i >= 0; i--) {
    if (!(digits[i] in rotationMap)) {
      return false;
    }
    rotated += rotationMap[digits[i]];
  }

  return parseInt(rotated, 10) !== n;
};
```

### Go

> 源码：[1056 Confusing Number.go](./1056%20Confusing%20Number.go)

```go
// @desc see:https://leetcode.com/problems/confusing-number/description/

func confusingNumber(n int) bool {
	d := []int{0, 1, -1, -1, -1, -1, 9, -1, 8, 6}
	x, y := n, 0
	for x > 0 {
		v := x % 10
		if d[v] < 0 {
			return false
		}
		y = y*10 + d[v]
		x /= 10
	}
	return y != n
}
```

### Rust

> 源码：[1056 Confusing Number.rs](./1056%20Confusing%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/confusing-number/description/

impl Solution {
    pub fn rotate(d: i32) -> Option<i32> {
        match d {
            0 => Some(0),
            1 => Some(1),
            6 => Some(9),
            8 => Some(8),
            9 => Some(6),
            _ => None,
        }
    }

    fn confusing_number(mut n: i32) -> bool {
        let num = n;
        let mut rev = 0;
        while n > 0 {
            let d = n % 10;
            if let Some(t) = Self::rotate(d) {
                rev *= 10;
                rev += t;
                n /= 10;
            } else {
                return false;
            }
        }
        rev != num
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1056](https://leetcode.cn/problems/confusing-number/description/) · [LeetCode #1056](https://leetcode.com/problems/confusing-number/description/)。
