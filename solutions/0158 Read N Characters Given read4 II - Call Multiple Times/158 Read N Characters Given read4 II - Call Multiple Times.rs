// @desc see:https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/description/

use std::cell::RefCell;

pub struct Solution {
    file: Vec<char>,
    file_idx: RefCell<usize>,
    cache: RefCell<[char; 4]>,
    cache_idx: RefCell<usize>,
    cache_size: RefCell<usize>,
}

impl Solution {
    pub fn new(file: String) -> Self {
        Self {
            file: file.chars().collect(),
            file_idx: RefCell::new(0),
            cache: RefCell::new(['\0'; 4]),
            cache_idx: RefCell::new(0),
            cache_size: RefCell::new(0),
        }
    }

    fn read4(&self, buf4: &mut [char]) -> i32 {
        let mut idx = self.file_idx.borrow_mut();
        let mut count = 0;
        while count < 4 && *idx < self.file.len() {
            buf4[count] = self.file[*idx];
            *idx += 1;
            count += 1;
        }
        count as i32
    }

    pub fn read(&self, buf: &mut [char], n: i32) -> i32 {
        let target = n.max(0) as usize;
        let mut chars_read = 0;
        let mut cache = self.cache.borrow_mut();
        let mut cache_idx = self.cache_idx.borrow_mut();
        let mut cache_size = self.cache_size.borrow_mut();

        while chars_read < target {
            if *cache_idx >= *cache_size {
                *cache_size = self.read4(&mut *cache) as usize;
                *cache_idx = 0;
                if *cache_size == 0 {
                    break;
                }
            }
            buf[chars_read] = cache[*cache_idx];
            chars_read += 1;
            *cache_idx += 1;
        }

        chars_read as i32
    }
}
