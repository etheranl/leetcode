# [3848. 阶数数字排列 (Check Digitorial Permutation)](https://leetcode.cn/problems/check-digitorial-permutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/check-digitorial-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-digitorial-permutation/description/) | 源码：[JavaScript](./3848%20Check%20Digitorial%20Permutation.js) · [Go](./3848%20Check%20Digitorial%20Permutation.go) · [Rust](./3848%20Check%20Digitorial%20Permutation.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>如果一个数字的所有位数的&nbsp;<strong>阶乘&nbsp;</strong>之和&nbsp;<strong>等于&nbsp;</strong>数字本身，则称其为&nbsp;<strong>阶数数字</strong>（<strong>digitorial</strong>）。</p>

<p>判断是否存在 <code>n</code> 的&nbsp;<strong>任意排列</strong>（包括原始顺序），可以形成一个&nbsp;<strong>阶数数字</strong>。</p>

<p>如果存在这样的<strong>&nbsp;排列</strong>，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>非负整数 <code>x</code> 的<strong>&nbsp;阶乘</strong>（记作 <code>x!</code>）是所有小于或等于 <code>x</code> 的正整数的<strong>&nbsp;乘积</strong>，且 <code>0! = 1</code>。</li>
	<li><strong>排列</strong>&nbsp;是一个数字所有位数的重新排列，<strong>且不能以零开头</strong>。任何以零开头的排列都是无效的。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 145</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>数字 145 本身是一个阶数数字，因为 <code>1! + 4! + 5! = 1 + 24 + 120 = 145</code>。因此，答案为 <code>true</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong>​​​​​​​</p>

<p>数字 10 不是阶数数字，因为 <code>1! + 0! = 2</code> 不等于 10。同时，排列 <code>"01"</code> 是无效的，因为它以零开头。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 问 $n$ 的某个无前导零排列是否等于其各位阶乘之和。 $n \le 10^9$，枚举排列不可行。
>
> 阶乘和只取决于数位多重集，与排列无关。算出该和 $x$ 后，只需比较 $x$ 与 $n$ 的数位多重集是否相同。
>
> 预处理 $0..9$ 的阶乘，对 $n$ 各位累加，再把两数的十进制串排序比较。
>
> 排序后相等即存在同一多重集的排列；前导零约束由「和与 $n$ 位数集合一致」自然排除非法写法。

根据题目描述，无论如何重新排列数字 $n$ 的位数，阶数数字的阶乘之和都是不变的。因此，我们只需要计算数字 $n$ 的每一位的阶乘之和，判断这个和的位数的排列是否等于 $n$ 的位数的排列即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(d)$。其中 $n$ 是题目给定的整数，而 $d = 10$ 是阶乘的预处理数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We ask whether some leading-zero-free permutation of $n$ equals the sum of its digits' factorials. $n \le 10^9$ forbids listing permutations.
>
> The factorial sum depends only on the digit multiset. After computing that sum $x$, compare the multisets of $x$ and $n$.
>
> Precompute $0..9$ factorials, sum the digits of $n$, and sort both decimal strings.
>
> Equality means a permutation of the same digits exists; a leading-zero writing would not match $n$'s digit collection as a number.

According to the problem description, no matter how the digits of number $n$ are rearranged, the sum of factorials of the digitorial number remains unchanged. Therefore, we only need to calculate the sum of factorials of each digit of number $n$, and check whether the permutation of digits of this sum equals the permutation of digits of $n$.

The time complexity is $O(\log n)$, and the space complexity is $O(d)$, where $n$ is the integer given in the problem, and $d = 10$ is the length of the factorial preprocessing array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数 n"]) --> A["预处理 0 至 9 的阶乘数组 f"]
    A --> B["拆解 n 的每一位十进制数字累加阶乘和得 x"]
    B --> C["将 x 与 n 各自转为字符串并排序字符序列"]
    C --> D{"两排序串是否完全相等?"}
    D -->|"是"| Z(["返回 true"])
    D -->|"否"| E(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3848 Check Digitorial Permutation.js](./3848%20Check%20Digitorial%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-digitorial-permutation/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function isDigitorialPermutation(n) {
    const f = new Array(10);
    f[0] = 1;
    for(let i = 1; i < 10; i++){
        f[i] = f[i - 1] * i;
    }
    let x = 0;
    let y = n;
    while(y > 0){
        x += f[y % 10];
        y = Math.floor(y / 10);
    }
    const a = x.toString().split('').sort().join('');
    const b = n.toString().split('').sort().join('');
    return a === b;
}
```

### Go

> 源码：[3848 Check Digitorial Permutation.go](./3848%20Check%20Digitorial%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/check-digitorial-permutation/description/

func isDigitorialPermutation(n int) bool {
	f := make([]int, 10)
	f[0] = 1
	for i := 1; i < 10; i++ {
		f[i] = f[i-1] * i
	}

	x := 0
	y := n

	for y > 0 {
		x += f[y%10]
		y /= 10
	}

	a := []byte(strconv.Itoa(x))
	b := []byte(strconv.Itoa(n))

	sort.Slice(a, func(i, j int) bool { return a[i] < a[j] })
	sort.Slice(b, func(i, j int) bool { return b[i] < b[j] })

	return string(a) == string(b)
}
```

### Rust

> 源码：[3848 Check Digitorial Permutation.rs](./3848%20Check%20Digitorial%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/check-digitorial-permutation/description/

impl Solution {
    pub fn is_digitorial_permutation(n: i32) -> bool {
        let mut fact = [1i32; 10];
        for i in 1..10 {
            fact[i] = fact[i - 1] * i as i32;
        }
        let mut x = 0;
        let mut y = n;
        while y > 0 {
            x += fact[(y % 10) as usize];
            y /= 10;
        }
        let mut a = x.to_string().into_bytes();
        let mut b = n.to_string().into_bytes();
        a.sort_unstable();
        b.sort_unstable();
        a == b
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3848](https://leetcode.cn/problems/check-digitorial-permutation/description/) · [LeetCode #3848](https://leetcode.com/problems/check-digitorial-permutation/description/)。
