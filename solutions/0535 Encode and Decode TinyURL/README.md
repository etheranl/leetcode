# [535. TinyURL 的加密与解密 (Encode and Decode TinyURL)](https://leetcode.cn/problems/encode-and-decode-tinyurl/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`字符串`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/encode-and-decode-tinyurl/description/) · [LeetCode 英文题面](https://leetcode.com/problems/encode-and-decode-tinyurl/description/) | 源码：[JavaScript](./535%20Encode%20and%20Decode%20TinyURL.js) · [Go](./535%20Encode%20and%20Decode%20TinyURL.go) · [Rust](./535%20Encode%20and%20Decode%20TinyURL.rs)

## 题目描述

<p>TinyURL 是一种 URL 简化服务， 比如：当你输入一个 URL&nbsp;<code>https://leetcode.com/problems/design-tinyurl</code>&nbsp;时，它将返回一个简化的URL&nbsp;<code>http://tinyurl.com/4e9iAk</code> 。请你设计一个类来加密与解密 TinyURL 。</p>

<p>加密和解密算法如何设计和运作是没有限制的，你只需要保证一个 URL 可以被加密成一个 TinyURL ，并且这个 TinyURL 可以用解密方法恢复成原本的 URL 。</p>

<p>实现 <code>Solution</code> 类：</p>

<div class="original__bRMd">
<div>
<ul>
	<li><code>Solution()</code> 初始化 TinyURL 系统对象。</li>
	<li><code>String encode(String longUrl)</code> 返回 <code>longUrl</code> 对应的 TinyURL 。</li>
	<li><code>String decode(String shortUrl)</code> 返回 <code>shortUrl</code> 原本的 URL 。题目数据保证给定的 <code>shortUrl</code> 是由同一个系统对象加密的。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>url = "https://leetcode.com/problems/design-tinyurl"
<strong>输出：</strong>"https://leetcode.com/problems/design-tinyurl"

<strong>解释：</strong>
Solution obj = new Solution();
string tiny = obj.encode(url); // 返回加密后得到的 TinyURL 。
string ans = obj.decode(tiny); // 返回解密后得到的原本的 URL 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= url.length &lt;= 10<sup>4</sup></code></li>
	<li>题目数据保证 <code>url</code> 是一个有效的 URL</li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 需要可逆的短链：编码后能解码回原 URL。哈希到固定短串可能碰撞，也要处理冲突表。
>
> 本题不要求短码不可预测，递增整数即可。哈希表保存 `id -> 长链`，短链是域名加上该 id；解码时取最后一段当键。编码、解码都是常数时间。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need a reversible short URL. Hashing to a fixed string can collide and needs a conflict table.
>
> The short code need not be unpredictable, so a monotonic id suffices. A map stores `id -> long URL`; the short form is the domain plus that id, and decode reads the last path segment. Both operations are constant time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化映射数组 urls"]) --> A["encode 阶段将 longUrl 存入数组得索引 id"]
    A --> B["拼接域名前缀与 36 进制编码作为 shortUrl"]
    B --> C["decode 阶段截取 shortUrl 末尾段并解析回索引 id"]
    C --> Z(["查表 urls[id] 返回原始长链接"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[535 Encode and Decode TinyURL.js](./535%20Encode%20and%20Decode%20TinyURL.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/encode-and-decode-tinyurl/description/
 */

const urls = [];

/**
 * Encodes a URL to a shortened URL.
 *
 * @param {string} longUrl
 * @return {string}
 */
var encode = function (longUrl) {
  urls.push(longUrl);
  return 'http://tinyurl.com/' + (urls.length - 1).toString(36);
};

/**
 * Decodes a shortened URL to its original URL.
 *
 * @param {string} shortUrl
 * @return {string}
 */
var decode = function (shortUrl) {
  return urls[parseInt(shortUrl.slice(shortUrl.lastIndexOf('/') + 1), 36)];
};
```

### Go

> 源码：[535 Encode and Decode TinyURL.go](./535%20Encode%20and%20Decode%20TinyURL.go)

```go
// @desc see:https://leetcode.com/problems/encode-and-decode-tinyurl/description/

type Codec struct {
	m   map[int]string
	idx int
}

func Constructor() Codec {
	m := map[int]string{}
	return Codec{m, 0}
}

// Encodes a URL to a shortened URL.
func (this *Codec) encode(longUrl string) string {
	this.idx++
	this.m[this.idx] = longUrl
	return "https://tinyurl.com/" + strconv.Itoa(this.idx)
}

// Decodes a shortened URL to its original URL.
func (this *Codec) decode(shortUrl string) string {
	i := strings.LastIndexByte(shortUrl, '/')
	v, _ := strconv.Atoi(shortUrl[i+1:])
	return this.m[v]
}

/**
 * Your Codec object will be instantiated and called as such:
 * obj := Constructor();
 * url := obj.encode(longUrl);
 * ans := obj.decode(url);
 */
```

### Rust

> 源码：[535 Encode and Decode TinyURL.rs](./535%20Encode%20and%20Decode%20TinyURL.rs)

```rust
// @desc see:https://leetcode.com/problems/encode-and-decode-tinyurl/description/

use std::collections::HashMap;
use std::rc::Rc;

const MIN_CHAR: u8 = b'a';
const MAX_CHAR: u8 = b'z';

pub struct Codec {
    short_to_long: HashMap<Rc<str>, Rc<str>>,
    long_to_short: HashMap<Rc<str>, Rc<str>>,
    prev: Vec<u8>,
}

impl Codec {
    fn new() -> Self {
        Self {
            short_to_long: HashMap::new(),
            long_to_short: HashMap::new(),
            prev: Vec::new(),
        }
    }

    fn next(s: &mut Vec<u8>) {
        for c in s.iter_mut().rev() {
            if *c == MAX_CHAR {
                *c = MIN_CHAR;
            } else {
                *c += 1;

                return;
            }
        }

        s.insert(0, MIN_CHAR);
    }

    fn encode(&mut self, long_url: String) -> String {
        if let Some(short_url) = self.long_to_short.get(long_url.as_str()) {
            short_url.to_string()
        } else {
            Self::next(&mut self.prev);

            let result = String::from_utf8(self.prev.clone()).unwrap();
            let long_url = Rc::<str>::from(long_url);
            let short_url = Rc::<str>::from(result.as_str());

            self.long_to_short.insert(Rc::clone(&long_url), Rc::clone(&short_url));
            self.short_to_long.insert(short_url, long_url);

            result
        }
    }

    fn decode(&self, short_url: String) -> String {
        self.short_to_long[short_url.as_str()].to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #535](https://leetcode.cn/problems/encode-and-decode-tinyurl/description/) · [LeetCode #535](https://leetcode.com/problems/encode-and-decode-tinyurl/description/)。
