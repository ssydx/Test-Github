# 概览

```shell
HTML(Hyper Text Markup Language): 即超文本标记语言, 是万维网的核心标记语言
XML(Extensible Markup Language): 即扩展标记语言, 常用于数据和配置
SVG(Scalable Vector Graphics): 即可缩放矢量图形, 常用于无损矢量图片
Markdown: 是一种简易的标记语言, 常用于文档编写
```

解析网站 [Live DOM Viewer](https://software.hixie.ch/utilities/js/live-dom-viewer/)

## 发展历史

参考链接 [HTML Standard](https://html.spec.whatwg.org/#history-2)

```shell
1990-1995 年, HTML 先后由 CERN(Tim Berners-Lee 是创造者) 和 IETF 主持
1995 年, W3C 尝试扩展 HTML3.0, 但未获成功
1997 年, W3C 推出 HTML3.2, 同年完成 HTML4
1998 年, W3C 停止 HTML, 转向 XHTML 开发
2000 年, W3C 推出 XHTML1.0(除新的序列化方式外未增加新特性)
W3C 之后的重点转向 XHTML 模块化, 同时研究 XHTML2(不兼容 HTML/XHTML1.0)
2003 年, XForms (Opera 创造)的发布重新激发对 HTML 继续演进的热情
2004 年, Mozilla 和 Opera 联合在 W3C 提出 HTML5 构想, 但被否决
之后 Apple、Mozilla 和 Opera 联合创建 WHATHG 用于开发 HTML5
2007 年, W3C 开始参与 HTML5 的开发
2011 年, W3C 和 WHATHG 产生分歧, 前者希望发布固化版本的 HTML, WHATHG 则主张维护活跃演进的 HTML
2019 年, W3C 和 WHATHG 达成共识, HTML 将由 WHATHG 负责维护, W3C 对其进行辅助支持

尽管如今 HTML5 为人熟知, 但是严格来说是 HTML Living Standard

# HTML5 曾经具有基于文档大纲算法的宏大构想
# 为此诞生 article/section/nav/aside/header/footer/main 等新标签
# 但浏览器从未实现这套复杂高昂的文档大纲算法
# 这便是如今这批标签定位不明的原因(只能作为纯粹的标签容器, 就像 div)
# nav/main 用途基本达成共识
# header/footer 用途也比较清晰
# aside 常用于侧边栏, 但这其实是误用(aside 原本设计用于和当前文档相关的旁白延伸补充, 而不是目录导航)
# article section 定位最是模糊, 难以达成共识, 且和 div 定位重叠
# hgroup 因文档大纲算法的破产几乎没有实际意义(其在 W3C 终止的 HTML5 标准中被移除, 但仍在 HTML Living Standard 标准中)
# data/time 前者基本被 JSON-LD 取代, 后者则极其常见

字符实体
符号编码
对于布尔型属性, 不写就是false, 只要写了就是 true, 不关心属性值
编辑器
各种文本编辑器或代码编辑器均可编写, 保存为 html 格式, 注意字符编码

元素由开始标签/结束标签/内容及属性构成
```

## 文档类型

```shell
文档类型 <!DOCTYPE html>
```

## 注释方式

```shell
<!--...-->
注释文本不能以字符串 > 或 -> 开头, 不能包含字符串 --> 或 --!>, 也不能以字符串 <!- 结束, 但允许字符串 <! 出现。
不能在 <script>、<style>、<title>、<textarea> 元素内使用
```

## 术语

```shell
视口
  浏览器窗口中可见的部分，用户可以直接看到的内容区域。

页面
  整个文档的内容，即body的全部，包括处在滚动条中的

DOM
  文档对象模型

pixel
  像素

分辨率
  长度方向的像素个数*宽度方向的像素个数

ppi

  每英寸像素数
  逻辑像素为96ppi

  以oppo reno9pro为例
    2412*1080
    长宽比2.23
    ​6.7英寸
    ​6.16英寸*2.74英寸
    ​394ppi

元素的属性，元素的类别，元素的标识符，元素的样式
```

## 语言类型

```shell
zh 中文
  zh-Hans 简中
  zh-Hant 繁中
en 英语
  en-US 美英
  en-UK 英英
fr 法语
de 德语
ja 日语
ru 俄语
```

## 国家(地区)类型

```shell
CN 中
HK 港
MO 澳
TW 台
US 美
GB 英
JP 日
FR 法
DE 德
RU 俄
IN 印
```

## 设备类型

```shell
all 所有
print 打印设备
screen 打印预览
speech 显示器
aural 屏幕阅读器
```

## MIME 类型

```shell
# class/subclass
text
  plain
  html
  xml
  css
  csv
  javascript
image
  jpeg
  png
  gif
  bmp
  webp
  x-icon
  svg+xml
video
  mp4
  x-ms-wmv
audio
  wav
  aac
  mpeg(mp3)
application
  pdf
  msword(doc)
  vnd.ms-excel(xls)
  vnd.ms-powerpoint(ppt)
  vnd.openxmlformats-officedocument.wordprocessingml.document(docx)
  vnd.openxmlformats-officedocument.presentationml.presentation(xlsx)
  vnd.openxmlformats-officedocument.presentationml.presentation(pptx)
  zip
  rar
  rtf
multipart/form-data
```





