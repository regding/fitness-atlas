# 动起来 · 健身图鉴

免部署的静态健身 Web，托管在 GitHub Pages，打开链接就能用：

**在线访问：https://regding.github.io/fitness-atlas/**

## 功能

- **分场景选动作**：家里 / 健身房 / 办公室 / 户外 / 宿舍小空间 / 旅行酒店
- **分部位选动作**：胸 / 背 / 肩 / 手臂 / 腿臀 / 核心 / 全身·心肺，可与场景叠加筛选，另有难度、关键词搜索与收藏
- **真人形体动图**：每个动作都有起始/结束双帧真实形体图，交叉淡入形成动图效果（图片来自 Open Exercise Illustrations，CC0 公共领域，经 jsDelivr CDN 加载）
- **动作详解**：步骤、建议组数次数、呼吸、关节与肌肉的身体动态、常见错误、退阶/进阶
- **人体肌肉图**：正/背面可点击的肌肉区域图
- **肌肉详解**：16 块主要肌肉的位置、起止点、功能、运动动态、训练方法、发力感与注意事项
- **今日计划**：按场景/部位/时长一键生成计划，可勾选完成、保存在浏览器本地；附组间休息计时器
- **一周参考安排**与训练基本原则；支持深浅色主题与移动端

## 技术

纯静态单文件站点：全部样式、数据与交互都在 `index.html` 里，零构建、零后端，打开即可用。
无构建、无后端、无第三方依赖，GitHub Pages 直接托管。

本地预览：在仓库目录起任意静态服务器即可，例如 `python3 -m http.server` 后打开 http://localhost:8000 。
（直接双击 `index.html` 也能打开，但部分浏览器对本地文件的限制可能影响收藏/计划的本地存储。）

## 发布方式

推送到 `main` 分支后，`.github/workflows/pages.yml` 会自动把仓库根目录发布到 GitHub Pages。
首次使用若 Pages 未启用：仓库 Settings → Pages → Source 选择 **GitHub Actions**。

## 说明

内容为一般健身科普，不构成医疗建议。有伤病或特殊健康情况请先咨询医生或专业教练。
动作图为起始/结束双帧示意，请结合文字要点练习。图片来源：[Open Exercise Illustrations](https://github.com/hitmanrepo/open-exercise-illustrations)（CC0 1.0 公共领域）。

## License

MIT
