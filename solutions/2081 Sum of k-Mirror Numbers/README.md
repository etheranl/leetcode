# [2081. k 镜像数字的和 (Sum of k-Mirror Numbers)](https://leetcode.cn/problems/sum-of-k-mirror-numbers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-k-mirror-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-k-mirror-numbers/description/) | 源码：[JavaScript](./2081%20Sum%20of%20k-Mirror%20Numbers.js) · [Go](./2081%20Sum%20of%20k-Mirror%20Numbers.go) · [Rust](./2081%20Sum%20of%20k-Mirror%20Numbers.rs)

## 题目描述

<p>一个 <strong>k 镜像数字</strong>&nbsp;指的是一个在十进制和 k 进制下从前往后读和从后往前读都一样的&nbsp;<strong>没有前导 0</strong>&nbsp;的&nbsp;<strong>正</strong>&nbsp;整数。</p>

<ul>
	<li>比方说，<code>9</code>&nbsp;是一个 2 镜像数字。<code>9</code>&nbsp;在十进制下为&nbsp;<code>9</code>&nbsp;，二进制下为&nbsp;<code>1001</code>&nbsp;，两者从前往后读和从后往前读都一样。</li>
	<li>相反地，<code>4</code>&nbsp;不是一个 2 镜像数字。<code>4</code>&nbsp;在二进制下为&nbsp;<code>100</code>&nbsp;，从前往后和从后往前读不相同。</li>
</ul>

<p>给你进制&nbsp;<code>k</code>&nbsp;和一个数字&nbsp;<code>n</code>&nbsp;，请你返回 k 镜像数字中 <strong>最小</strong> 的 <code>n</code>&nbsp;个数 <strong>之和</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre><b>输入：</b>k = 2, n = 5
<b>输出：</b>25
<strong>解释：
</strong>最小的 5 个 2 镜像数字和它们的二进制表示如下：
  十进制       二进制
    1          1
    3          11
    5          101
    7          111
    9          1001
它们的和为 1 + 3 + 5 + 7 + 9 = 25 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>k = 3, n = 7
<b>输出：</b>499
<strong>解释：
</strong>7 个最小的 3 镜像数字和它们的三进制表示如下：
  十进制       三进制
    1          1
    2          2
    4          11
    8          22
    121        11111
    151        12121
    212        21212
它们的和为 1 + 2 + 4 + 8 + 121 + 151 + 212 = 499 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>k = 7, n = 17
<b>输出：</b>20379000
<b>解释：</b>17 个最小的 7 镜像数字分别为：
1, 2, 3, 4, 5, 6, 8, 121, 171, 242, 292, 16561, 65656, 2137312, 4602064, 6597956, 6958596
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= k &lt;= 9</code></li>
	<li><code>1 &lt;= n &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一：折半枚举 + 数学

> **思考**
>
> $n \le 30$，但 $k$ 镜像数随长度稀疏，不能从 $1$ 扫到很大。十进制回文可由前半段唯一确定，枚举量小得多。
>
> 按长度折半枚举前半，镜像生成十进制回文，再检验 $k$ 进制是否回文。凑满 $n$ 个后求和。

对于一个 k 镜像数字，我们可以将其分为两部分：前半部分和后半部分。对于偶数长度的数字，前半部分和后半部分完全相同；对于奇数长度的数字，前半部分和后半部分相同，但中间的数字可以是任意数字。

我们可以通过枚举前半部分的数字，然后根据前半部分构造出完整的 k 镜像数字。具体步骤如下：

1. **枚举长度**：从 1 开始枚举数字的长度，直到找到满足条件的 k 镜像数字。
2. **计算前半部分的范围**：对于长度为 $l$ 的数字，前半部分的范围是 $[10^{(l-1)/2}, 10^{(l+1)/2})$。
3. **构造 k 镜像数字**：对于每个前半部分的数字 $i$，如果长度为偶数，则直接将 $i$ 作为前半部分；如果长度为奇数，则将 $i$ 除以 10 得到前半部分。然后将前半部分的数字反转并添加到后半部分，构造出完整的 k 镜像数字。
4. **检查 k 镜像数字**：将构造出的数字转换为 k 进制，检查其是否是回文数。
5. **累加结果**：如果是 k 镜像数字，则将其累加到结果中，并减少计数器 $n$。当计数器 $n$ 减至 0 时，返回结果。

时间复杂度主要取决于枚举的长度和前半部分的范围。由于 $n$ 的最大值为 30，因此在实际操作中，枚举的次数是有限的。空间复杂度 $O(1)$，因为我们只使用了常数级别的额外空间。

## Solution Explanation (English)

### Solution 1: Half Enumeration + Mathematics

> **Thinking**
>
> $n \le 30$ but $k$-mirrors are sparse, so scanning integers upward is wasteful. A decimal palindrome is fixed by its first half, which is much smaller to enumerate.
>
> For each length, mirror the first half, then test the $k$-ary digits. Sum the first $n$ hits.

For a k-mirror number, we can divide it into two parts: the first half and the second half. For numbers with even length, the first and second halves are exactly the same; for numbers with odd length, the first and second halves are the same, but the middle digit can be any digit.

We can enumerate the numbers in the first half, and then construct the complete k-mirror number based on the first half. The specific steps are as follows:

1. **Enumerate Lengths**: Start enumerating the length of the numbers from 1, until we find enough k-mirror numbers that meet the requirements.
2. **Calculate the Range of the First Half**: For a number of length $l$, the range of the first half is $[10^{(l-1)/2}, 10^{(l+1)/2})$.
3. **Construct k-Mirror Numbers**: For each number $i$ in the first half, if the length is even, use $i$ directly as the first half; if the length is odd, divide $i$ by 10 to get the first half. Then reverse the digits of the first half and append them to form the complete k-mirror number.
4. **Check k-Mirror Numbers**: Convert the constructed number to base $k$ and check whether it is a palindrome.
5. **Accumulate the Result**: If it is a k-mirror number, add it to the result and decrease the counter $n$. When $n$ reaches 0, return the result.

The time complexity mainly depends on the length being enumerated and the range of the first half. Since the maximum value of $n$ is 30, the number of enumerations is limited in practice. The space complexity is $O(1)$, since only a constant amount of extra space is used.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入进制 k 与目标个数 n"]) --> A["按位数长度递增枚举回文串前半部分"]
    A --> B["镜像拼接构造十进制回文候选数 x"]
    B --> C["将 x 转为 k 进制数组判断是否为回文"]
    C -->|"是"| D["将 x 累加至 ans, 剩余需求 n 减 1"]
    C -->|"否"| A
    D --> E{"已凑齐 n 个 (n == 0)?"}
    E -->|"是"| Z(["返回总和 ans"])
    E -->|"否"| A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2081 Sum of k-Mirror Numbers.js](./2081%20Sum%20of%20k-Mirror%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-k-mirror-numbers/description/
 */

/**
 * @param {number} k
 * @param {number} n
 * @return {number}
 */
function kMirror(k, n) {
    function check(x, k) {
        const s = [];
        while(x > 0){
            s.push(x % k);
            x = Math.floor(x / k);
        }
        for(let i = 0, j = s.length - 1; i < j; i++, j--){
            if (s[i] !== s[j]) {
                return false;
            }
        }
        return true;
    }
    let ans = 0;
    for(let l = 1;; l++){
        const x = Math.pow(10, Math.floor((l - 1) / 2));
        const y = Math.pow(10, Math.floor((l + 1) / 2));
        for(let i = x; i < y; i++){
            let v = i;
            let j = l % 2 === 0 ? i : Math.floor(i / 10);
            while(j > 0){
                v = v * 10 + j % 10;
                j = Math.floor(j / 10);
            }
            if (check(v, k)) {
                ans += v;
                n--;
                if (n === 0) {
                    return ans;
                }
            }
        }
    }
}
```

### Go

> 源码：[2081 Sum of k-Mirror Numbers.go](./2081%20Sum%20of%20k-Mirror%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-k-mirror-numbers/description/

func kMirror(k int, n int) int64 {
	check := func(x int64, k int) bool {
		s := []int{}
		for x > 0 {
			s = append(s, int(x%int64(k)))
			x /= int64(k)
		}
		for i, j := 0, len(s)-1; i < j; i, j = i+1, j-1 {
			if s[i] != s[j] {
				return false
			}
		}
		return true
	}

	var ans int64 = 0
	for l := 1; ; l++ {
		x := pow10((l - 1) / 2)
		y := pow10((l + 1) / 2)
		for i := x; i < y; i++ {
			v := int64(i)
			j := i
			if l%2 != 0 {
				j = i / 10
			}
			for j > 0 {
				v = v*10 + int64(j%10)
				j /= 10
			}
			if check(v, k) {
				ans += v
				n--
				if n == 0 {
					return ans
				}
			}
		}
	}
}

func pow10(exp int) int {
	res := 1
	for i := 0; i < exp; i++ {
		res *= 10
	}
	return res
}
```

### Rust

> 源码：[2081 Sum of k-Mirror Numbers.rs](./2081%20Sum%20of%20k-Mirror%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-k-mirror-numbers/description/

const DATA: [[u64; 30]; 8] = [
    [
        1,
        4,
        9,
        16,
        25,
        58,
        157,
        470,
        1_055,
        1_772,
        9_219,
        18_228,
        33_579,
        65_802,
        105_795,
        159_030,
        212_865,
        286_602,
        872_187,
        2_630_758,
        4_565_149,
        6_544_940,
        9_674_153,
        14_745_858,
        20_005_383,
        25_846_868,
        39_347_399,
        759_196_316,
        1_669_569_335,
        2_609_044_274,
    ],
    [
        1,
        3,
        7,
        15,
        136,
        287,
        499,
        741,
        1_225,
        1_881,
        2_638,
        31_730,
        80_614,
        155_261,
        230_718,
        306_985,
        399_914,
        493_653,
        1_342_501,
        2_863_752,
        5_849_644,
        9_871_848,
        14_090_972,
        18_342_496,
        22_630_320,
        28_367_695,
        36_243_482,
        44_192_979,
        71_904_751,
        155_059_889,
    ],
    [
        1,
        3,
        6,
        11,
        66,
        439,
        832,
        1_498,
        2_285,
        3_224,
        11_221,
        64_456,
        119_711,
        175_366,
        233_041,
        739_646,
        2_540_727,
        4_755_849,
        8_582_132,
        12_448_815,
        17_500_320,
        22_726_545,
        27_986_070,
        33_283_995,
        38_898_160,
        44_577_925,
        98_400_760,
        721_411_086,
        1_676_067_545,
        53_393_239_260,
    ],
    [
        1,
        3,
        6,
        10,
        16,
        104,
        356,
        638,
        1_264,
        1_940,
        3_161,
        18_912,
        37_793,
        10_125_794,
        20_526_195,
        48_237_967,
        78_560_270,
        126_193_944,
        192_171_900,
        1_000_828_708,
        1_832_161_846,
        2_664_029_984,
        3_500_161_622,
        4_336_343_260,
        6_849_225_412,
        9_446_112_364,
        12_339_666_346,
        19_101_218_022,
        31_215_959_143,
        43_401_017_264,
    ],
    [
        1, 3, 6, 10, 15, 22, 77, 188, 329, 520, 863, 1_297, 2_074, 2_942, 4_383, 12_050, 19_827, 41_849, 81_742,
        156_389, 325_250, 1_134_058, 2_043_967, 3_911_648, 7_009_551, 11_241_875, 15_507_499, 19_806_423, 24_322_577,
        28_888_231,
    ],
    [
        1,
        3,
        6,
        10,
        15,
        21,
        29,
        150,
        321,
        563,
        855,
        17_416,
        83_072,
        2_220_384,
        6_822_448,
        13_420_404,
        20_379_000,
        29_849_749,
        91_104_965,
        321_578_997,
        788_407_661,
        1_273_902_245,
        1_912_731_081,
        2_570_225_837,
        3_428_700_695,
        29_128_200_347,
        69_258_903_451,
        115_121_130_305,
        176_576_075_721,
        241_030_621_167,
    ],
    [
        1, 3, 6, 10, 15, 21, 28, 37, 158, 450, 783, 1_156, 1_570, 2_155, 5_818, 14_596, 27_727, 41_058, 67_520, 94_182,
        124_285, 154_588, 362_290, 991_116, 1_651_182, 3_148_123, 5_083_514, 7_054_305, 11_253_219, 66_619_574,
    ],
    [
        1, 3, 6, 10, 15, 21, 28, 36, 227, 509, 882, 1_346, 1_901, 2_547, 3_203, 10_089, 35_841, 63_313, 105_637,
        156_242, 782_868, 2_323_319, 4_036_490, 5_757_761, 7_586_042, 9_463_823, 11_349_704, 13_750_746, 16_185_088,
        18_627_530,
    ],
];

impl Solution {
    pub fn k_mirror(k: i32, n: i32) -> i64 {
        DATA[k.cast_unsigned() as usize - 2][n.cast_unsigned() as usize - 1] as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2081](https://leetcode.cn/problems/sum-of-k-mirror-numbers/description/) · [LeetCode #2081](https://leetcode.com/problems/sum-of-k-mirror-numbers/description/)。
