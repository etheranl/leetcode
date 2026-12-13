# [2166. 设计位集 (Design Bitset)](https://leetcode.cn/problems/design-bitset/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/design-bitset/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-bitset/description/) | 源码：[JavaScript](./2166%20Design%20Bitset.js) · [Go](./2166%20Design%20Bitset.go) · [Rust](./2166%20Design%20Bitset.rs)

## 题目描述

<p><strong>位集 Bitset</strong> 是一种能以紧凑形式存储位的数据结构。</p>

<p>请你实现 <code>Bitset</code> 类。</p>

<ul>
	<li><code>Bitset(int size)</code> 用 <code>size</code> 个位初始化 Bitset ，所有位都是 <code>0</code> 。</li>
	<li><code>void fix(int idx)</code> 将下标为 <code>idx</code> 的位上的值更新为 <code>1</code> 。如果值已经是 <code>1</code> ，则不会发生任何改变。</li>
	<li><code>void unfix(int idx)</code> 将下标为 <code>idx</code> 的位上的值更新为 <code>0</code> 。如果值已经是 <code>0</code> ，则不会发生任何改变。</li>
	<li><code>void flip()</code> 翻转 Bitset 中每一位上的值。换句话说，所有值为 <code>0</code> 的位将会变成 <code>1</code> ，反之亦然。</li>
	<li><code>boolean all()</code> 检查&nbsp;Bitset 中 <strong>每一位</strong> 的值是否都是 <code>1</code> 。如果满足此条件，返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
	<li><code>boolean one()</code> 检查&nbsp;Bitset 中 是否&nbsp;<strong>至少一位</strong> 的值是 <code>1</code> 。如果满足此条件，返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
	<li><code>int count()</code> 返回 Bitset 中值为 1 的位的 <strong>总数</strong> 。</li>
	<li><code>String toString()</code> 返回 Bitset 的当前组成情况。注意，在结果字符串中，第 <code>i</code> 个下标处的字符应该与 Bitset 中的第 <code>i</code> 位一致。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["Bitset", "fix", "fix", "flip", "all", "unfix", "flip", "one", "unfix", "count", "toString"]
[[5], [3], [1], [], [], [0], [], [], [0], [], []]
<strong>输出</strong>
[null, null, null, null, false, null, null, true, null, 2, "01010"]

<strong>解释</strong>
Bitset bs = new Bitset(5); // bitset = "00000".
bs.fix(3);     // 将 idx = 3 处的值更新为 1 ，此时 bitset = "00010" 。
bs.fix(1);     // 将 idx = 1 处的值更新为 1 ，此时 bitset = "01010" 。
bs.flip();     // 翻转每一位上的值，此时 bitset = "10101" 。
bs.all();      // 返回 False ，bitset 中的值不全为 1 。
bs.unfix(0);   // 将 idx = 0 处的值更新为 0 ，此时 bitset = "00101" 。
bs.flip();     // 翻转每一位上的值，此时 bitset = "11010" 。
bs.one();      // 返回 True ，至少存在一位的值为 1 。
bs.unfix(0);   // 将 idx = 0 处的值更新为 0 ，此时 bitset = "01010" 。
bs.count();    // 返回 2 ，当前有 2 位的值为 1 。
bs.toString(); // 返回 "01010" ，即 bitset 的当前组成情况。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= size &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= idx &lt;= size - 1</code></li>
	<li>至多调用&nbsp;<code>fix</code>、<code>unfix</code>、<code>flip</code>、<code>all</code>、<code>one</code>、<code>count</code> 和 <code>toString</code> 方法 <strong>总共</strong> <code>10<sup>5</sup></code> 次</li>
	<li>至少调用 <code>all</code>、<code>one</code>、<code>count</code> 或 <code>toString</code> 方法一次</li>
	<li>至多调用&nbsp;<code>toString</code> 方法 <code>5</code> 次</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要支持单点置位、翻转全体、查询全 $1$ / 存在 $1$ / 计数以及输出。朴素数组在频繁 $\texttt{flip}$ 时要扫 $n$ 位， $n$ 与操作次数都可达 $10^5$。
>
> 同时维护当前串 $a$ 与其补串 $b$，翻转改为交换二者，并把计数改成 $n-\textit{cnt}$。单点修改同步更新 $a$、 $b$ 与 $\textit{cnt}$。
>
> $\texttt{toString}$ 直接拼接 $a$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The bitset must fix a bit, flip all bits, and answer all-ones / any-one / count / stringify. Flipping a plain array is $O(n)$ and too slow when both $n$ and the operation count reach $10^5$.
>
> Keep the current string $a$ and its complement $b$. A flip swaps them and replaces $\textit{cnt}$ by $n-\textit{cnt}$. Point updates maintain $a$, $b$, and $\textit{cnt}$ together.
>
> $\texttt{toString}$ joins $a$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化位集 bits、ones = 0 与懒翻转 flipped = false"]) --> A{"当前调用的接口类型?"}
    A -->|"fix / unfix"| B["结合 flipped 修改目标位 bits[idx] 并增减 ones"]
    A -->|"flip"| C["翻转标记 flipped = !flipped 且 ones = size - ones"]
    A -->|"all / one / count"| D["直接根据 ones 与 size 关系 O(1) 返回状态"]
    A -->|"toString"| E["按 flipped 对每位解码还原并拼接为字符串"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2166 Design Bitset.js](./2166%20Design%20Bitset.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-bitset/description/
 */

/**
 * @param {number} size
 */
var Bitset = function(size) {
  this.bits = new Uint8Array(size);
  this.ones = 0;
  this.flipped = false;
};

/**
 * @param {number} idx
 * @return {void}
 */
Bitset.prototype.fix = function(idx) {
  if (this.flipped) {
    if (this.bits[idx] === 1) {
      this.bits[idx] = 0;
      this.ones++;
    }
  } else {
    if (this.bits[idx] === 0) {
      this.bits[idx] = 1;
      this.ones++;
    }
  }
};

/**
 * @param {number} idx
 * @return {void}
 */
Bitset.prototype.unfix = function(idx) {
  if (this.flipped) {
    if (this.bits[idx] === 0) {
      this.bits[idx] = 1;
      this.ones--;
    }
  } else {
    if (this.bits[idx] === 1) {
      this.bits[idx] = 0;
      this.ones--;
    }
  }
};

/**
 * @return {void}
 */
Bitset.prototype.flip = function() {
  this.flipped = !this.flipped;
  this.ones = this.bits.length - this.ones;
};

/**
 * @return {boolean}
 */
Bitset.prototype.all = function() {
  return this.ones === this.bits.length;
};

/**
 * @return {boolean}
 */
Bitset.prototype.one = function() {
  return this.ones > 0;
};

/**
 * @return {number}
 */
Bitset.prototype.count = function() {
  return this.ones;
};

/**
 * @return {string}
 */
Bitset.prototype.toString = function() {
  let result = '';
  for (let i = 0; i < this.bits.length; i++) {
    result += this.flipped ? 1 - this.bits[i] : this.bits[i];
  }
  return result;
};
```

### Go

> 源码：[2166 Design Bitset.go](./2166%20Design%20Bitset.go)

```go
// @desc see:https://leetcode.com/problems/design-bitset/description/

type Bitset struct {
	a   []byte
	b   []byte
	cnt int
}

func Constructor(size int) Bitset {
	a := bytes.Repeat([]byte{'0'}, size)
	b := bytes.Repeat([]byte{'1'}, size)
	return Bitset{a, b, 0}
}

func (this *Bitset) Fix(idx int) {
	if this.a[idx] == '0' {
		this.a[idx] = '1'
		this.cnt++
	}
	this.b[idx] = '0'
}

func (this *Bitset) Unfix(idx int) {
	if this.a[idx] == '1' {
		this.a[idx] = '0'
		this.cnt--
	}
	this.b[idx] = '1'
}

func (this *Bitset) Flip() {
	this.a, this.b = this.b, this.a
	this.cnt = len(this.a) - this.cnt
}

func (this *Bitset) All() bool {
	return this.cnt == len(this.a)
}

func (this *Bitset) One() bool {
	return this.cnt > 0
}

func (this *Bitset) Count() int {
	return this.cnt
}

func (this *Bitset) ToString() string {
	return string(this.a)
}

/**
 * Your Bitset object will be instantiated and called as such:
 * obj := Constructor(size);
 * obj.Fix(idx);
 * obj.Unfix(idx);
 * obj.Flip();
 * param_4 := obj.All();
 * param_5 := obj.One();
 * param_6 := obj.Count();
 * param_7 := obj.ToString();
 */
```

### Rust

> 源码：[2166 Design Bitset.rs](./2166%20Design%20Bitset.rs)

```rust
// @desc see:https://leetcode.com/problems/design-bitset/description/

pub struct Bitset {
    data: Box<[u64]>,
    length: usize,
}

impl Bitset {
    fn new(size: i32) -> Self {
        let length = size.cast_unsigned() as usize;

        Self {
            data: vec![0; length.div_ceil(64)].into_boxed_slice(),
            length,
        }
    }

    fn fix(&mut self, idx: i32) {
        let idx = idx.cast_unsigned() as usize;

        self.data[idx / 64] |= 1 << (idx % 64);
    }

    fn unfix(&mut self, idx: i32) {
        let idx = idx.cast_unsigned() as usize;

        self.data[idx / 64] &= !(1 << (idx % 64));
    }

    fn flip(&mut self) {
        for x in &mut self.data[..self.length / 64] {
            *x = !*x;
        }

        let remainder = self.length % 64;

        if remainder != 0 {
            let mask = (1 << remainder) - 1;
            let last = self.data.last_mut().unwrap();

            *last = !*last & mask;
        }
    }

    fn all(&self) -> bool {
        self.data[..self.length / 64].iter().all(|&x| x == u64::MAX) && {
            let remainder = self.length % 64;

            remainder == 0 || {
                let mask = (1 << remainder) - 1;

                *self.data.last().unwrap() == mask
            }
        }
    }

    fn one(&self) -> bool {
        self.data.iter().any(|&x| x != 0)
    }

    fn count(&self) -> i32 {
        self.data.iter().map(|x| x.count_ones()).sum::<u32>() as _
    }

    #[expect(clippy::inherent_to_string, reason = "required")]
    fn to_string(&self) -> String {
        let mut result = String::with_capacity(self.length);

        for &x in &self.data[..self.length / 64] {
            result.extend((0..64).map(|i| char::from(b'0' + u8::from(x & (1 << i) != 0))));
        }

        let remainder = self.length % 64;

        if remainder != 0 {
            let x = *self.data.last().unwrap();

            result.extend((0..remainder).map(|i| char::from(b'0' + u8::from(x & (1 << i) != 0))));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2166](https://leetcode.cn/problems/design-bitset/description/) · [LeetCode #2166](https://leetcode.com/problems/design-bitset/description/)。
