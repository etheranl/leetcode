// @desc see:https://leetcode.com/problems/design-video-sharing-platform/description/

use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

struct Video {
    content: String,
    views: i32,
    likes: i32,
    dislikes: i32,
}

pub struct VideoSharingPlatform {
    videos: HashMap<i32, Video>,
    available_ids: BinaryHeap<Reverse<i32>>,
    next_id: i32,
}

impl VideoSharingPlatform {
    pub fn new() -> Self {
        Self {
            videos: HashMap::new(),
            available_ids: BinaryHeap::new(),
            next_id: 0,
        }
    }

    pub fn upload(&mut self, video: String) -> i32 {
        let video_id = match self.available_ids.pop() {
            Some(Reverse(id)) => id,
            None => {
                let id = self.next_id;
                self.next_id += 1;
                id
            }
        };
        self.videos.insert(
            video_id,
            Video {
                content: video,
                views: 0,
                likes: 0,
                dislikes: 0,
            },
        );
        video_id
    }

    pub fn remove(&mut self, video_id: i32) {
        if self.videos.remove(&video_id).is_some() {
            self.available_ids.push(Reverse(video_id));
        }
    }

    pub fn watch(&mut self, video_id: i32, start_minute: i32, end_minute: i32) -> String {
        match self.videos.get_mut(&video_id) {
            Some(v) => {
                v.views += 1;
                let start = start_minute.max(0) as usize;
                let end = end_minute.max(0) as usize;
                if start >= v.content.len() || start > end {
                    return String::new();
                }
                let actual_end = end.min(v.content.len() - 1);
                v.content[start..=actual_end].to_string()
            }
            None => "-1".to_string(),
        }
    }

    pub fn like(&mut self, video_id: i32) {
        if let Some(v) = self.videos.get_mut(&video_id) {
            v.likes += 1;
        }
    }

    pub fn dislike(&mut self, video_id: i32) {
        if let Some(v) = self.videos.get_mut(&video_id) {
            v.dislikes += 1;
        }
    }

    pub fn get_likes_and_dislikes(&self, video_id: i32) -> Vec<i32> {
        match self.videos.get(&video_id) {
            Some(v) => vec![v.likes, v.dislikes],
            None => vec![-1],
        }
    }

    pub fn get_views(&self, video_id: i32) -> i32 {
        match self.videos.get(&video_id) {
            Some(v) => v.views,
            None => -1,
        }
    }
}
