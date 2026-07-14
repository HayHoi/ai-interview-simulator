# 图片生成提示词清单

> 本项目所有图标与图片均通过图片生成 API 动态生成，**未使用任何 Emoji 字符**。
> API 地址：`https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image`

## API 调用格式

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt={URL_ENCODED_PROMPT}&image_size={IMAGE_SIZE}
```

**image_size 可选值：**

| 值 | 比例 | 适用场景 |
| --- | --- | --- |
| `square_hd` | 1:1 高清 | 图标、小尺寸配图 |
| `square` | 1:1 | 正方形图片 |
| `portrait_4_3` | 4:3 竖版 | 人物肖像 |
| `portrait_16_9` | 16:9 竖版 | 竖版大图 |
| `landscape_4_3` | 4:3 横版 | 横版配图 |
| `landscape_16_9` | 16:9 横版 | 宽幅背景图 |

---

## 全局图片库（data.js → APP_DATA.images）

### 1. AI 面试官肖像

| 属性 | 值 |
| --- | --- |
| **键名** | `aiInterviewer` |
| **Prompt** | `Professional corporate interviewer, business attire, confident expression, clean office background, photorealistic, high-end corporate photography style` |
| **image_size** | `portrait_4_3` |
| **使用位置** | 落地首页 Hero 区右侧形象图、模拟面试页左侧边栏头像、对话流中 AI 气泡头像 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Professional%20corporate%20interviewer%2C%20business%20attire%2C%20confident%20expression%2C%20clean%20office%20background%2C%20photorealistic%2C%20high-end%20corporate%20photography%20style&image_size=portrait_4_3
```

### 2. JD 智能解析图标

| 属性 | 值 |
| --- | --- |
| **键名** | `jdParse` |
| **Prompt** | `Minimalist flat icon of document with magnifying glass, blue color scheme #0369A1, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 落地首页四大能力卡片 —「JD 智能解析」 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20document%20with%20magnifying%20glass%2C%20blue%20color%20scheme%20%230369A1%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 3. 对话式追问图标

| 属性 | 值 |
| --- | --- |
| **键名** | `dialogue` |
| **Prompt** | `Minimalist flat icon of chat conversation bubbles, blue color scheme #0369A1, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 落地首页四大能力卡片 —「对话式追问」 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20chat%20conversation%20bubbles%2C%20blue%20color%20scheme%20%230369A1%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 4. 多维评分图标

| 属性 | 值 |
| --- | --- |
| **键名** | `scoring` |
| **Prompt** | `Minimalist flat icon of radar chart with four axes, blue and green color scheme, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 落地首页四大能力卡片 —「多维评分」、落地首页使用场景卡片 —「模拟结束后」 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20radar%20chart%20with%20four%20axes%2C%20blue%20and%20green%20color%20scheme%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 5. 进步追踪图标

| 属性 | 值 |
| --- | --- |
| **键名** | `progress` |
| **Prompt** | `Minimalist flat icon of upward growth arrow with chart bars, blue and green color scheme, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 落地首页四大能力卡片 —「进步追踪」、落地首页使用场景卡片 —「求职焦虑时」 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20upward%20growth%20arrow%20with%20chart%20bars%2C%20blue%20and%20green%20color%20scheme%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 6. 麦克风图标

| 属性 | 值 |
| --- | --- |
| **键名** | `microphone` |
| **Prompt** | `Minimalist flat icon of microphone, blue color scheme #0369A1, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 落地首页使用场景卡片 —「每天睡前 15 分钟」 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20microphone%2C%20blue%20color%20scheme%20%230369A1%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 7. 分析报告图标

| 属性 | 值 |
| --- | --- |
| **键名** | `report` |
| **Prompt** | `Minimalist flat icon of analytics report document with chart, blue color scheme, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 落地首页使用场景卡片 —「收到面试通知后」 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20analytics%20report%20document%20with%20chart%2C%20blue%20color%20scheme%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 8. 奖杯成就图标

| 属性 | 值 |
| --- | --- |
| **键名** | `trophy` |
| **Prompt** | `Minimalist flat icon of trophy award, gold and blue color scheme, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 预留（可用于成就/奖励展示） |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20trophy%20award%2C%20gold%20and%20blue%20color%20scheme%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 9. Hero 背景图

| 属性 | 值 |
| --- | --- |
| **键名** | `heroBg` |
| **Prompt** | `Modern corporate office interview room, professional business environment, soft blue tones, depth of field, premium quality` |
| **image_size** | `landscape_16_9` |
| **使用位置** | 落地首页 Hero 区背景（预留） |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Modern%20corporate%20office%20interview%20room%2C%20professional%20business%20environment%2C%20soft%20blue%20tones%2C%20depth%20of%20field%2C%20premium%20quality&image_size=landscape_16_9
```

### 10. 历史时钟图标

| 属性 | 值 |
| --- | --- |
| **键名** | `historyClock` |
| **Prompt** | `Minimalist flat icon of clock with history timeline, blue color scheme #0369A1, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 历史记录页（预留） |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20clock%20with%20history%20timeline%2C%20blue%20color%20scheme%20%230369A1%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 11. 品牌 Logo 图标

| 属性 | 值 |
| --- | --- |
| **键名** | `logo` |
| **Prompt** | `Minimalist flat logo icon of AI robot head with briefcase, blue and green color scheme, white background, professional brand identity` |
| **image_size** | `square_hd` |
| **使用位置** | 顶部导航栏品牌标识 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20logo%20icon%20of%20AI%20robot%20head%20with%20briefcase%2C%20blue%20and%20green%20color%20scheme%2C%20white%20background%2C%20professional%20brand%20identity&image_size=square_hd
```

---

## 岗位模板图标（data.js → APP_DATA.jobs[].icon）

### 12. 前端工程师模板图标

| 属性 | 值 |
| --- | --- |
| **关联岗位** | `frontend`（前端工程师） |
| **Prompt** | `Minimalist flat icon of code brackets with browser window, blue color scheme #0369A1, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 岗位设置页模板选择卡片 —「前端工程师」 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20code%20brackets%20with%20browser%20window%2C%20blue%20color%20scheme%20%230369A1%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 13. 产品经理模板图标

| 属性 | 值 |
| --- | --- |
| **关联岗位** | `pm`（产品经理） |
| **Prompt** | `Minimalist flat icon of product roadmap with target, blue color scheme #0369A1, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 岗位设置页模板选择卡片 —「产品经理」 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20product%20roadmap%20with%20target%2C%20blue%20color%20scheme%20%230369A1%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

### 14. 数据分析师模板图标

| 属性 | 值 |
| --- | --- |
| **关联岗位** | `analyst`（数据分析师） |
| **Prompt** | `Minimalist flat icon of bar chart with magnifying glass, blue color scheme #0369A1, white background, professional business style` |
| **image_size** | `square_hd` |
| **使用位置** | 岗位设置页模板选择卡片 —「数据分析师」 |

```
https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minimalist%20flat%20icon%20of%20bar%20chart%20with%20magnifying%20glass%2C%20blue%20color%20scheme%20%230369A1%2C%20white%20background%2C%20professional%20business%20style&image_size=square_hd
```

---

## 汇总统计

| 统计项 | 数量 |
| --- | --- |
| 全局图片库 | 11 张 |
| 岗位模板图标 | 3 张 |
| **合计唯一图片** | **14 张** |
| 图片尺寸分布 | `square_hd` ×12、`portrait_4_3` ×1、`landscape_16_9` ×1 |
| 设计风格 | 极简扁平图标 + 商务写实肖像，统一蓝绿色系（#0369A1 / #16A34A） |
| Emoji 使用量 | **0**（全部通过 API 生成） |

## Prompt 设计规范

所有提示词遵循以下规范以确保视觉一致性：

1. **图标类**：`Minimalist flat icon of {主体描述}, {色彩方案}, white background, professional business style`
   - 统一使用 "Minimalist flat icon" 前缀
   - 色彩方案绑定品牌色 `#0369A1` 或蓝绿组合
   - 白色背景确保与卡片无缝融合
2. **肖像类**：`Professional corporate {角色}, {着装}, {表情}, {背景}, photorealistic, high-end corporate photography style`
   - 写实风格，高端商务摄影质感
3. **背景类**：`Modern corporate {场景}, professional business environment, soft blue tones, depth of field, premium quality`
   - 柔和蓝色调，景深效果，高级感
