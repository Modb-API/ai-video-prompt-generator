# 视频分镜提示词生成器 · Video shot planner

按镜头权重分配时长，生成含景别、运镜、动作和连续性约束的镜头表。

[打开工具](https://modb-api.github.io/ai-video-prompt-generator/) · [English](README.en.md) · [ModbAPI 模型和价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=ai-video-prompt-generator&utm_content=readme)

## 示例

总长 12 秒，三个镜头的权重为 1、2、1，得到 3 秒、6 秒、3 秒。若不能整除，按累计比例取整，结尾对齐总长。

## 使用方法

每个镜头至少分到一秒。统一主体、运动方向和光线；镜头表用于创作规划，提交前请核对所选模型的时长和画幅。

下载仓库，直接打开 `index.html`，无需安装依赖或填写密钥。本地计算，输入内容不会上传。

## 配套资源

[模型指南](https://modb-api.github.io/ai-model-guide/) · [Seedance 2.0 与 2.5：20 秒短片怎么拆？](https://modb-api.github.io/ai-model-guide/guide-seedance-length.html) · [seedance2.0](https://modb-api.github.io/ai-model-guide/seedance2.0.html) · [seedance2.5](https://modb-api.github.io/ai-model-guide/seedance2.5.html) · [Seedance API · 分镜工作台](https://modb-api.github.io/seedance-api/) · [SRT 字幕校时器 · Subtitle Timing Editor](https://modb-api.github.io/srt-timing-editor/)
