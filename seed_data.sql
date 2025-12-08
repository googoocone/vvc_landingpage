-- Insert Initial Services
INSERT INTO services (title, description, emoji, bg_color) VALUES
('留学咨询', '专业顾问一对一指导，为您量身定制最适合的留学方案', '📋', 'bg-orange-50'),
('院校申请', '覆盖韩国top100高校，助您申请理想大学', '🎓', 'bg-purple-50'),
('签证办理', '全程协助签证材料准备，确保顺利获签', '✈️', 'bg-blue-50'),
('奖学金申请', '帮助您获取各类奖学金，减轻经济负担', '💰', 'bg-yellow-50'),
('语言培训', 'TOPIK考试辅导，快速提升韩语水平', '🗣️', 'bg-indigo-50'),
('生活安置', '协助解决住宿、保险等生活事宜', '🏠', 'bg-green-50');

-- Insert Initial Blog Posts
INSERT INTO posts (title, description, category, date, gradient) VALUES
('2026年中国大学入学申请完全指南', '想要进入中国名牌大学吗？为您整理最新招生简章、主要日程及注意事项。', '入学指南', '2024-11-20', 'from-indigo-500 to-purple-500'),
('中国政府奖学金申请方法 A to Z', '公开留学生最青睐的中国政府奖学金申请资格、流程及录取秘籍。', '奖学金', '2024-11-18', 'from-pink-500 to-rose-500'),
('中国留学生活：出国前必知的一切', '从宿舍、饮食到文化适应！为准留学生准备的生动当地生活指南。', '留学生活', '2024-11-15', 'from-cyan-400 to-blue-500');
