# API 概览

textContent

```shell

```

innerText

```shell
获取元素的文本
用指定文本替换该元素的所有子节点
```

outerText

```shell
获取元素的文本
用指定文本替换该元素本身
```

```shell
# Node: 节点
# RootNode: 根节点

# ancestorNode: 祖先节点
#   0-N 个
#   inclusive ancestor: 包含自身
#   exclusive ancestor: 排除自身

# ParentNode: 父节点
#   0-1 个

# SiblingNode: 兄弟节点
#   0-N 个
#   Index: 当前节点在兄弟节点列表中所处的位置, 从 0 开始
#   previousSibling: 紧邻的前一个兄弟节点
#   nextSibling: 紧邻的后一个兄弟节点

# ChildNode: 子节点
#   0-N 个
#   first child: 开头一个子节点
#   last child: 末尾一个子节点

# descendantNode: 后代节点
#   0-N 个
#   inclusive descendant: 包含自身
#   exclusive descendant: 排除自身



// 节点信息
  // 节点类型
  /*
   *  1: Element, 元素节点(参与主树结构, 常规节点)
   *  2: Attr, 属性节点(特殊地, 不参与主树结构, Element 的附属节点)
   *  3: Text, 文本节点(参与主树结构, 叶子节点), 任意连续字符都被视为一个文本节点(当然不包含元素节点), 即使是单一空白字符
   *  4: CDATASection(参与主树结构, 叶子节点), 例如: <![CDATA[xxxxxxxx]]>, HTML5 视为注释
   *  7: ProcessingInstruction(参与主树结构, 叶子节点), 例如: <?xml-stylesheet type="text/xsl" href="style.xsl"?>, HTML5 视为注释
   *  8: Comment, 注释节点(参与主树结构, 叶子节点)
   *  9: Document, 文档对象节点(参与主树结构, 文档起始点但不等价于根节点)
   * 10: DocumentType, 文档类型节点(参与主树结构, HTML5 下固定为 <!DOCTYPE html>)
   * 11: DocumentFragment, 文档片段节点(参与主树结构)
   */
     // 节点名称
  /*
   * Element 下是标签名称, 例如 p
   * Attr 下是键名, 例如 id
   * Text 下是 #text
   * CDATASection 下是 #cdata-section
   * ProcessingInstruction 下是目标
   * Comment 下是 #comment
   * Document 下是 #document
   * DocumentType 下是(HTML5 下固定为 html)
   * DocumentFragment 下是 #document-fragment
   */
   // 节点关系
  /*
   * ownerDocument: 文档对象, 如果当前节点是文档对象则返回 null
   * getRootNode
   * parentNode
   * parentElement: 父节点必须是元素节点
   * hasChildNodes
   * childNodes
   * firstChild
   * lastChild
   * previousSibling
   * nextSibling
   */
// 节点内容
  /*
   * nodeValue: CharacterData() 节点返回文本, 其他返回 Null
   * textContent: 递归获取文本?
   */
```

## XHR

```shell
Request / Response / Headers

WebSocket

EventSource
```

## setTimeout

## setInterval

## Console

## Fetch

## 滚动相关

```shell
# 滚动容器内的目标元素调用
# 让指定元素出现在视口
scrollIntoView()

# 滚动容器调用
# 绝对坐标
scrollTo() # scroll() 是其别名
# 相对坐标, 相对当前的滚动位置
scrollBy()
```