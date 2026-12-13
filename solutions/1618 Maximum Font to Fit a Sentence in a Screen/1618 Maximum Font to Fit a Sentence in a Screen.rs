// @desc see:https://leetcode.com/problems/maximum-font-to-fit-a-sentence-in-a-screen/description/

pub struct FontInfo;
impl FontInfo {
    pub fn get_width(&self, _font_size: i32, _ch: char) -> i32 {
        0
    }
    pub fn get_height(&self, _font_size: i32) -> i32 {
        0
    }
}

impl Solution {
    pub fn max_font(
        text: String,
        w: i32,
        h: i32,
        fonts: Vec<i32>,
        font_info: &FontInfo,
    ) -> i32 {
        if fonts.is_empty() {
            return -1;
        }
        let check = |size: i32| -> bool {
            if font_info.get_height(size) > h {
                return false;
            }
            let mut width: i64 = 0;
            for c in text.chars() {
                width += font_info.get_width(size, c) as i64;
                if width > w as i64 {
                    return false;
                }
            }
            width <= w as i64
        };

        let mut left = 0usize;
        let mut right = fonts.len() - 1;
        while left < right {
            let mid = (left + right + 1) / 2;
            if check(fonts[mid]) {
                left = mid;
            } else {
                right = mid - 1;
            }
        }
        if check(fonts[left]) { fonts[left] } else { -1 }
    }
}
