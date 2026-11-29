# 在 html 中该如何引入外部的 css 或 js

## 引入 JS

> 另请参阅：[`<script>` HTML 脚本元素](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/script)。

你可以使用以下代码来引入外部 JS 代码：

```html
<script src="指向JS代码的链接"></script>
```

请注意: 虽然他和直接在 html 中写 JS 代码看起来差不多，但他 **不能同时执行两者**：

```html
<script src="指向某个JS代码">
    console.log("导入外部JS代码"); // 这句代码将不会被执行
</script>
```

### 其他参数:
| 参数 | 说明 | 适用 |
|-----|-----|-----|
| `async` | 这个参数告诉浏览器立即下载脚本文件，并在下载完成后立即执行，但 **不阻止页面渲染** 。使用这个参数后脚本的 **执行顺序不能被保证** | 用于 **不需要按顺序执行的** 独立脚本。 |
| `defer` | 这个参数告诉浏览器立即下载脚本文件，但 **延迟执行脚本直到文档解析完成** 。脚本的执行顺序与它们在文档中的顺序相同 | 用于**依赖于页面内容的**脚本。 |
| `type` | 这个参数用于 **指定脚本文件的 MIME 类型** 。大多数情况下， **可以省略** 这个参数，因为浏览器会自动识别 JavaScript 文件的 MIME 类型。 *常见的值是 `text/javascript` 或 `application/javascript`* | / |
| `charset` | 这个参数用于 **指定脚本文件的字符编码** | 使用 **非默认的字符编码的** 脚本。 |
| `integrity` | 这个参数用于 **提供子资源完整性校验** ，以确保下载的文件与预期的文件内容一致，防止文件被篡改。 *你需要提供一个基于文件内容的哈希值。* | / |
| `crossorigin` |  这个参数用于指示是否使用跨域资源共享（CORS）机制来获取文件。 *常见的值包括 `"anonymous"`（允许匿名访问）和 `"use-credentials"`（使用凭证进行访问）* | / |

这些参数可以单独使用，也可以组合使用，具体取决于你的需求和场景。  

## 引入 CSS

> 另请参阅：[`<link>`：外部资源链接元素](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Reference/Elements/link)。

你可以使用以下代码来引入外部 CSS 样式：

```html
<link rel="stylesheet" type="text/css" href="指向CSS样式文件的链接">
```

> [!NOTE]
> 在上面的代码中，`rel`与`href`参数是必须的。`type`参数可选。
>
> 引入 CSS样式 时不像引入 JS脚本 一样和直接在 html 中写时差不多，即你 **不可以使用像`<style src="指向样式文件的链接"></style>`这样的代码来引入 CSS样式文件** 。
