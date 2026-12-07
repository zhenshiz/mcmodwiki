<h1 id="mod-introduction" data-toc-id="mod-introduction">Mod introduction</h1>
<p>This is a dialog similar to Gal, designed for the creators of integration packs or maps. You can use packets to write the topic style and dialogue text for the dialog box, and provide some events for KubeJS to use.</p>
<h2 id="instructions" data-toc-id="instructions">Instructions</h2>
<p>ChatBox adds custom commands, allowing developers to interact with mods using them.</p>
<ul>
  <li>
    <p>
      <code>/chatbox skip &lt;数据包路径: ResourceLocation&gt; &lt;组名: String&gt; &lt;序号: int&gt; &lt;目标实体: Target1 Target2 Target3 ...&gt;</code>
      Jump to the specified conversation</p>
    <ul>
      <li>
        <p><strong>Packet path</strong>: Location of the dialogue text file</p>
      </li>
      <li>
        <p><strong>Group name</strong>: The identifier for a conversation within a dialogue text file</p>
      </li>
      <li>
        <p><strong>Serial number</strong>(Optional, default is 0): The sequence number of a dialogue in a segment</p>
      </li>
      <li>
        <p>
          <strong>Target entity</strong>(Optional): Specify the target entity of the dialogue, separated by spaces, used to reference the attributes of the target entity in dialogue text or commands (<strong>See details for details</strong><a
            href="?file=&quot;Features.Placeholders&quot;"><strong>Placeholders</strong></a>) or interact.
        </p>
      </li>
    </ul>
  </li>
  <li>
    <p><code>/chatbox theme &lt;数据包路径: ResourceLocation&gt;</code> Switch the dialog box theme</p>
  </li>
  <li>
    <p><code>/chatbox open</code> Open the most recent conversation</p>
  </li>
  <li>
    <p>
      <code>/chatbox maxTriggerCount &lt;数据包路径: ResourceLocation&gt; &lt;最大访问次数:int&gt;</code>
      Set the maximum number of visits for a conversation</p>
    <ul>
      <li>
        <p><strong>Maximum number of visits</strong>:-1 indicates unlimited access, 0 means inaccess, and non-0 sets the maximum number of accesses</p>
      </li>
    </ul>
  </li>
  <li>
    <p><code>/chatbox maxTriggerCount reset</code> Reset the maximum number of accesses</p>
  </li>
  <li>
    <p><code>/chatbox command nextDialogue</code> Jump to the next sentence</p>
  </li>
  <li>
    <p><code>/chatbox command autoPlay &lt;开关：Boolean&gt;</code> Turn on and off automatic conversation</p>
  </li>
  <li>
    <p><code>/chatbox command isScreen &lt;开关：Boolean&gt;</code>
      true is the screen theme mode, which offers dialogue and is more immersive. You can select options with the mouse; false is the rendering theme mode, where players can interact normally by using the mouse and keys to interact with the dialog box (theme settings can prevent players from freely jumping to the next dialogue; see details).<a
        href="#key-prompts">Key prompts</a>）</p>
  </li>
  <li>
    <p><code>/chatbox mvelTest &lt;表达式：String&gt; &lt;在服务端：Boolean&gt;</code>
      Test the execution of a piece of mvel code. The last parameter is set to true to mean execution on the server side, false means it runs on the client. The return value of the execution code is sent to the player. If an error occurs, the log will show error messages (to avoid polluting the log, other places where mvel functionality is used will not output errors).
    </p>
  </li>
  <li>
    <p><code>/chatbox group</code> Dialogue group settings. Its only effect is that members automatically sync the dialogue progress of the group leader</p>
    <ul>
      <li>
        <p><code>add &lt;组长：一个玩家&gt; &lt;成员：多个玩家&gt;</code> Create a new group or append members to an existing group
        </p>
      </li>
      <li>
        <p><code>remove &lt;一个玩家&gt;</code> If the player is the group leader, the whole group is removed; otherwise the player is removed from the group</p>
      </li>
      <li>
        <p><code>setLeader &lt;一个玩家&gt;</code> Directly set the player as the leader of their group</p>
      </li>
      <li>
        <p><code>clear</code> Remove all group information (since groups for this feature are not expected to last long, a one-click clear is convenient)</p>
      </li>
    </ul>
  </li>
  <li>
    <p>
      <code>/chatbox playVideo &quot;视频地址&quot; &lt;能否控制视频进度&gt; &lt;循环播放&gt; &lt;参数：json文本&gt;</code>
      Play a video. By default the video progress cannot be controlled, it does not loop, Esc is always allowed to exit, and it exits automatically after the video finishes playing</p>
    <div type="important" data-type="admonition" data-admo-type="important">
      <div data-type="admonition-title">IMPORTANT</div>
      <div data-type="admonition-content">
        <p>Video playback requires ApricityMedia or a compatible version of <a href="https://modrinth.com/mod/watermedia" target="_blank" rel="noopener noreferrer nofollow">WATERMeDIA</a> 3.x. ChatBox uses ApricityMedia when both are installed.</p>
      </div>
    </div>
    <ul>
      <li>
        <p>
          <strong>Video URL</strong>: Required, <strong>note that it must be wrapped in double quotes</strong>. You can directly fill in the url of an online video (for example, <code>&quot;https://www.bilibili.com/video/BV1vs411W7iK&quot;</code>. In particular, for Bilibili videos you can directly fill in<code>BV1vs411W7iK</code>), or the path of a local file. It can be an absolute path (e.g.<code>&quot;D:/games/MC/.minecraft/versions/1.21.1/resourcepacks/video.mp4&quot;</code>), or a relative path starting from the current game version root directory (the path above can be written as<code>&quot;resourcepacks/video.mp4&quot;</code>); using a relative path is recommended.
        </p>
      </li>
    </ul>
    <ul>
      <li>
        <p>The final argument uses the <a href="#video">video settings</a> and accepts an optional <code>title</code> text component. For example, <code>/chatbox playVideo "BV1vs411W7iK" true true {"title":{"text":"天ノ弱","color":"red","bold":true},"x":25,"y":25,"width":50,"height":50}</code>.</p>
      </li>
    </ul>
  </li>
</ul>
<h2 id="packet-path" data-toc-id="packet-path">Packet path</h2>
<p>ChatBox will automatically load the JSON file corresponding to the path in the dialog box.</p>
<p>
  The file path for the dialog box topic is<code>data/&lt;命名空间&gt;/chatbox/theme/&lt;文件名&gt;.json</code>, the file path of the dialog text is <code>data/&lt;命名空间&gt;/chatbox/dialogues/&lt;文件名&gt;.json</code>。
  All these documents can be approved<code>/reload</code>command to reload, and after reloading, it jumps to a new dialogue line that takes effect.</p>
<h2 id="package-writing" data-toc-id="package-writing">Package writing</h2>
<p>You can find it in the jar package of this mod<a
    href="https://github.com/zhenshiz/chatbox/tree/1.21/src/main/resources/data/test/chatbox"
    target="_blank" rel="noopener noreferrer nofollow">Data pack example</a>Reference and study.</p>
<div type="warning" data-type="admonition" data-admo-type="warning">
  <div data-type="admonition-title">WARNING</div>
  <div data-type="admonition-content">
    <p>Note that the built-in data files in the mod are not standard format data packs. If you need to copy and modify them, remember to rename them!</p>
    <p>Note that the built-in data files in the mod are not standard format data packs. If you need to copy and modify them, remember to add pack.mcmeta!</p>
    <p>Note that the built-in data files in the mod are not standard data packs. If you need to copy and modify them, remember to rename the file and add pack.mcmeta!</p>
  </div>
</div>
<p>First, you need to create a data pack for specific reference<a
    href="https://zh.minecraft.wiki/w/%E6%95%B0%E6%8D%AE%E5%8C%85"
    target="_blank"
    rel="noopener noreferrer nofollow">MCwiki</a>Introduction to data packs. Based on the above packet path introduction, create a JSON for dialog box text and a JSON for dialog box topic in the corresponding file path. A dialog box mainly consists of the following components: dialog box, options, function buttons, and portrait. Theme files mainly configure their material, position, size, etc., while text files mainly configure text, interactions, and so on.
</p>
<p>
  Next, I'll introduce two types of data packs. Before that, you need to understand the three requirements for the fields: required (must be filled; missing it may cause the game to crash), recommended (not filling in won't cause the game crash, but in certain situations it might help meet your needs), and optional (the mod provides default values or extension features, so it's fine if you don't fill them in).
</p>
<h3 id="dialogue-topic" data-toc-id="dialogue-topic">Dialogue Topic</h3>
<p>The infrastructure is as follows:</p><pre language="json" isclosed="false"><code class="language-json">{
  "portrait": {},
  "option": {},
  "dialogBox": {},
  "functionalButton": {},
  "keyPrompt": {},
  "customAnimation": {}
}</code></pre>
<h4 id="components" data-toc-id="components">Components</h4>
<p>The dialog box, options, history button, and portraits are all interface components. They share the position and size settings described here. For dialogue content and formatting, see <a href="#text-components">Text components</a>.</p>
<p>The basic parameters of the components are as follows:</p>
<ul>
  <li>
    <p><code>x</code>:
      The x-axis of a component, measured as a percentage relative to the window width, 0 is the left side of the window, 100 is the right side of the window. Anything beyond this range will not be displayed in the window (completely).</p>
  </li>
  <li>
    <p><code>y</code>:
      The vertical axis of a component, measured as a percentage relative to the window height, 0 is the top of the window, 100 is the bottom of the window. Anything beyond this range will not be displayed in the window (in full).</p>
  </li>
  <li>
    <p><code>width</code>: The width of the component,<strong>The unit is related to the next parameter</strong>。</p>
  </li>
  <li>
    <p><code>widthReference</code>:
      Width reference, default value is <code>screen_width</code>。 Optional values include:<code>screen_width</code>(Percentage relative to window width),<code>screen_height</code>(Percentage relative to window height),<code>pixel</code>(Absolute pixel values, not recommended).
    </p>
  </li>
  <li>
    <p><code>height</code>: The height of the component,<strong>The unit is related to the next parameter</strong>。</p>
  </li>
  <li>
    <p><code>heightReference</code>:
      Height reference, default value is <code>screen_height</code>。 Optional values are the same<code>widthReference</code>Parameters.</p>
  </li>
  <li>
    <p><code>scale</code>: The component's scaling ratio is set to 1 by default. Render using the component's<strong>Center location</strong>Scale as the reference.
    </p>
  </li>
  <li>
    <p><code>alignX</code>:
      The component's horizontal alignment mode has a default value of <code>left</code>。 The optional value is<code>left，center，right</code>。</p>
  </li>
  <li>
    <p><code>alignY</code>:
      The vertical alignment of components has a default value of <code>top</code>。 The optional value is<code>top，center，bottom</code>。</p>
  </li>
  <li>
    <p><code>renderOrder</code>:
      The rendering order of components: the higher the value, the higher the rendering layer. You can think of it as a layer, where components with a higher value are rendered above the smaller component. Different components have different default rendering order, which will be explained separately later.
    </p>
  </li>
  <li>
    <p><code>brightness</code>:
      The component's brightness has a default value of <code>100</code>, with units expressed as percentages. The range is 0-100; when it's 0, the component looks pitch black.</p>
  </li>
  <li>
    <p><code>opacity</code>:
      The transparency of the component, with the default value is <code>100</code>, with units expressed as percentages. The range is 0-100; at 0, the module is completely transparent; at 100, the module is completely opaque.</p>
  </li>
  <li>
    <p><code>angle</code>:
      The rotation angle of the component, with a default value of <code>0</code>, with units in degrees. Render using the component's<strong>Center location</strong>Rotate clockwise to the reference point.</p>
  </li>
  <li>
    <p><code>hidden</code>: Whether components are hidden, the default value is <code>false</code>。 Used in conjunction with component rendering events, generally not needed.</p>
  </li>
  <li>
    <p><code>renderEvents</code>: Component rendering event,<strong>See details for details</strong><a
        href="?file=&quot;Features.Component-Render-Events&quot;">Component rendering event</a>。</p>
  </li>
</ul>
<div type="info" data-type="admonition" data-admo-type="info">
  <div data-type="admonition-title">INFO</div>
  <div data-type="admonition-content">
    <p>
      If the component has additional rendered text,<code>scale, brightness, opacity, angle</code>These parameters also affect text rendering.
    </p>
  </div>
</div>
<h4 id="character-illustration" data-toc-id="character-illustration">Character illustration</h4>
<p>Here, the character illustration is a default state, and the character identifier will be called when writing dialogue text. There are four types of portraits, each with slightly different parameters. Without further ado, here's an example:</p><pre language="json" isclosed="false"><code class="language-json">{
  "portrait": {
    "pic": {
      "type": "texture",
      "texture": "chatbox:textures/portrait/authors.png",
      "isLock": false,
      "animation": "BOUNCE",
      "x": 0, "y": 0, "width": 10, "height": 10, "alignX": "left", "alignY": "bottom",
      "brightness": 100,
      "opacity": 100,
      "scale": 1,
      "renderOrder": 20,
      "angle": 0,
      "attachment": [
        {
          "type": "text",
          "value": "Ciallo～(∠·ω&lt; )⌒★",
          "x": 3, "y": 3
        }
      ]
    },
    "head": {
      "type": "player_head",
      "texture": "@s",
      "x": 0, "y": 0, "width": 10, "height": 10, "alignX": "left", "alignY": "bottom",
      "opacity": 100,
      "scale": 1,
      "renderOrder": 20,
      "angle": 0,
      "customAnimation": [
        {"time": 50, "x": 20, "easing": "EASE_OUT_SINE"},
        {"time": 50, "scale": 1.2, "opacity": 0, "easing": "EASE_OUT_SINE"}
      ]
    },
    "item": {
      "type": "item",
      "texture": "diamond", "hoverTexture": "coal",
      "isLock": true, "lockTexture": "barrier",
      "renderEvents": [
        {"trigger": "check", "condition": ["player.hasItem('diamond')"], "type": "set_normal", "value": ["@s"]}
      ],
      "itemCount": 64,
      "customItemData": 114514,
      "scale": 1,
      "x": 0, "y": 0, "alignX": "left", "alignY": "bottom",
      "opacity": 100,
      "renderOrder": 20,
      "angle": 0,
      "customAnimation": [
        {"time": 50},
        {"time": 50, "angle": 360}
      ]
    },
    "player": {
      "type": "entity", "texture": "@s",
      "alignX": "center", "alignY": "center",
      "x": -30, "y": -4, "width": 80, "height": 120,
      "yOffset": 0,
      "stareAt": "point", "stareAtX": 50, "stareAtY": 50
    }
  }
}</code></pre>
<p>The above example includes all the parameters included in the three types of portraits. Next, let's introduce each one one by one:</p>
<p>
  First<code>pic head item player</code>These are unique identifiers. You can also think of them as the name of the portrait. These identifiers can only appear once, but you can choose any name you want to use in the dialog text.
</p>
<ul>
  <li>
    <p>
      <code>type</code>(Optional, default value is <code>texture</code>): Type of character illustration, optional values include<code>texture, player_head, item, entity</code>。<code>texture</code>Indicates images using resource packs,<code>player_head</code>Indicates that the avatar using the player's skin<code>item</code>Indicates the use of item textures,<code>entity</code>Refers to biological entity rendering, which is quite special; see additional introduction.
    </p>
  </li>
</ul>
<div type="important" data-type="admonition" data-admo-type="important">
  <div data-type="admonition-title">IMPORTANT</div>
  <div data-type="admonition-content">
    <p>
      For player avatars, since the rendering width and height of player avatars must be consistent, the settings are based on this setting<code>width</code>And<code>height</code>After calculating together, you get the side length of the avatar
      = width * screen width + height * screen height (note that width and height have a default value of 10).</p>
    <p>For item texture types, width and height parameters are invalid; the actual rendered width and height are 16 pixels, but you can modify them<code>scale</code>Parameter resizing.</p>
  </div>
</div>
<ul>
  <li>
    <p>
      <code>texture</code>(Required): The material of the character illustration. If so<code>texture</code>type, the path to the image you need to fill in; If so<code>player_head</code>type, you need to enter the official player's name or UUID, or use it<code>@s</code>Indicates the current player; If so<code>item</code>type, and you need to enter the item's ID.
    </p>
  </li>
  <li>
    <p><code>hoverTexture</code>(Optional): The material when hovering over the portrait, written the same as above.</p>
  </li>
  <li>
    <p>
      <code>isLock</code>(Optional): Whether the character is locked; if locked, the locked material will be displayed (specified).<code>lockTexture</code>), suggest pairing<code>renderEvents</code>Usage<span data-type="hidden-text">(Otherwise, what does it mean if you can't unlock it?)</span>。 For example, the item portrait in the example will show as diamond (unlocked) when the player has diamonds, otherwise as a barrier (locked).
    </p>
  </li>
  <li>
    <p>
      <code>lockTexture</code>(Optional): Character illustration<code>isLock</code>Yes<code>true</code>The material displayed at that time is written the same way<code>texture</code>。
    </p>
  </li>
  <li>
    <p><code>attachment</code>(Optional): Used to add some extra rendering to the character painting, forming a whole.<strong>See details for details</strong><a
        href="?file=&quot;Features.Rendering-Attachments&quot;">Rendering components</a>。</p>
  </li>
  <li>
    <p><code>itemCount</code>(Optional, default value is 1): Number of items, only correct<code>item</code>Type portraits are effective.</p>
  </li>
  <li>
    <p>
      <code>customItemData</code>(Optional): Custom item model data (nbt key).<code>CustomModelData</code>), only correct<code>item</code>Type portraits are valid, deprecated in version 1.21.2+.
    </p>
  </li>
  <li>
    <p><code>renderOrder</code>(Optional): The default rendering order for character portraits is 20.</p>
  </li>
  <li>
    <p>
      <code>animation</code>(Optional): Preset animations, which directly retrieve and apply the corresponding animations from preset animations in the theme file. The mod comes with three built-in animations that can be used directly:<code>FADE_IN</code>gradually taking effect,<code>SLIDE_IN_FROM_BOTTOM</code>Slide in from the bottom,<code>BOUNCE</code>Bounce. You can also preset new animations in the theme file yourself,<strong>See details for details</strong><a
        href="?file=&quot;Features.Animation&quot;">Animation</a>。</p>
  </li>
  <li>
    <p>
      <code>customAnimation</code>(Optional): Custom animation uses keyframe animation configuration.<strong>See details for details</strong><a
        href="?file=&quot;Features.Animation&quot;">Animation</a>。</p>
  </li>
  <li>
    <p><code>loop</code>(Optional, default value.)<code>false</code>): Whether to loop the animation.</p>
  </li>
</ul>
<div type="info" data-type="admonition" data-admo-type="info">
  <div data-type="admonition-title">INFO</div>
  <div data-type="admonition-content">
    <p>If one character illustration is filled out at the same time<code>animation</code> And<code>customAnimation</code>
      Fields, then only<code>customAnimation</code> It will take effect.</p>
  </div>
</div>
<h5 id="rendering-of-biological-entities" data-toc-id="rendering-of-biological-entities">Rendering of biological entities</h5>
<p>Although solid rendering is one type of portrait, many of its parameters differ from the portrait effect, so they will be introduced separately here. The subtype designed to be written in JSON files is easy to write.</p>
<ul>
  <li>
    <p>
      <code>texture</code>(Required): The creature to render,<strong>It must be a living being</strong>Ender crystals, shot arrows, and other non-living entities cannot be rendered. Currently supports filling<code>@s</code>Represents the player themselves; If the opened dialogue specifies a sufficient number of dialogue targets, it can be filled in<code>target1</code>Represents the first target entity (1 can be omitted), fill in<code>target2</code>Represents the second target entity, and so on.
    </p>
  </li>
  <li>
    <p><code>alignX, alignY, x, y, scale</code>: The effect is the same as other components.</p>
  </li>
  <li>
    <p>
      <code>width, height</code>(Recommended): The area rendered by the entity, measured in pixels. Similar to rendering objects, width and height are originally ineffective, but here they can be used to limit the size of the rendering area.
    </p>
  </li>
  <li>
    <p><code>yOffset</code>(Optional): Vertical offset. For example, if you only want to render the player's upper body, you can set this value to a suitable positive value (move it down).</p>
  </li>
  <li>
    <p>
      <code>stareAt</code>(Optional): Option for the position where the entity looks toward the window. Fill<code>mouse</code>Refers to the mouse (available only in Screen mode); Fill<code>point</code>It is to look toward a fixed position; Otherwise, it defaults to looking straight ahead.
    </p>
  </li>
  <li>
    <p>
      <code>stareAtX, stareAtY</code>(Optional):<code>stareAt</code>Yes<code>point</code>Valid at the time, with units expressed as percentages.
    </p>
  </li>
  <li>
    <p><strong>All other parameters are invalid!</strong></p>
  </li>
</ul>
<h4 id="options" data-toc-id="options">Options</h4><pre language="json" isclosed="false"><code class="language-json">{
  "option":{
    "texture": "chatbox:textures/options/default_no_checked_option.png",
    "hoverTexture": "chatbox:textures/options/default_checked_option.png",
    "lockTexture": "chatbox:textures/options/default_lock_checked_option.png",
    "optionChatX": 0, "optionChatY": 0, "textAlign": "left",
    "x": 0, "y": 0, "width": 10, "height": 10, "alignX": "left", "alignY": "bottom",
    "opacity": 100,
    "renderOrder": 10
  }
}</code></pre>
<ul>
  <li>
    <p><code>texture</code>(Recommended): Default texture in the options.</p>
  </li>
  <li>
    <p><code>hoverTexture</code>(Suggested): Texture of the mouse while hovering.</p>
  </li>
  <li>
    <p><code>lockTexture</code>(Recommended): The texture when the option is locked.</p>
  </li>
  <li>
    <p><code>optionChatX</code>(Optional, default 0): Option text is offset horizontally.</p>
  </li>
  <li>
    <p><code>optionChatY</code>(Optional, default 0): Options text is vertically offset.</p>
  </li>
  <li>
    <p>
      <code>textAlign</code>(Optional, default left alignment): Text alignment, optional parameters:<code>LEFT, CENTER, RIGHT</code>
      。</p>
  </li>
  <li>
    <p><code>renderOrder</code>(Optional): The default rendering order of options is 10.</p>
  </li>
</ul>
<h4 id="dialog-box" data-toc-id="dialog-box">Dialog box</h4><pre language="json" isclosed="false"><code class="language-json">{
  "dialogBox": {
    "texture": "chatbox:textures/chatbox/default_dialog_box.png",
    "lineWidth": 70,
    "nameX": 0, "nameY": 0, "textX": 0, "textY": 0, "textAlign": "left",
    "x": 0, "y": 0, "width": 10, "height": 10, "alignX": "left", "alignY": "bottom",
    "opacity": 100,
    "renderOrder": 0
  }
}</code></pre>
<ul>
  <li>
    <p><code>texture</code>(Recommended): Dialog box texture.</p>
  </li>
  <li>
    <p><code>lineWidth</code>(Required): The width of one line of text, in percentage of the MC window width.</p>
  </li>
  <li>
    <p><code>nameX</code>(Optional, default 0): The horizontal position of the name from the left border.</p>
  </li>
  <li>
    <p><code>nameY</code>(Optional, default 0): Name distance from the vertical position of the border on the texture.</p>
  </li>
  <li>
    <p><code>textX</code>(Optional, default 0): The text is at a horizontal position on the left border.</p>
  </li>
  <li>
    <p><code>textY</code>(Optional, default 0): The vertical position of the text from the border on the texture.</p>
  </li>
  <li>
    <p>
      <code>textAlign</code>(Optional, default left alignment): Text alignment, which affects the alignment of names and text. Optional parameters:<code>LEFT, CENTER, RIGHT</code>
      。</p>
  </li>
  <li>
    <p><code>renderOrder</code>(Optional): The default rendering order of the dialog box is 0.</p>
  </li>
</ul>
<h4 id="function-button" data-toc-id="function-button">Function button</h4>
<div type="important" data-type="admonition" data-admo-type="important">
  <div data-type="admonition-title">IMPORTANT</div>
  <div data-type="admonition-content">
    <p>The configuration of function buttons is an array, with each element configured as a function button. If you do not specify the configuration of a function button, that function button will not be displayed, and the corresponding function of the button will not be available.
    </p>
  </div>
</div><pre language="json" isclosed="false"><code class="language-json">{
  "functionalButton":[
    {
      "type": "LOG",
      "texture": "chatbox:textures/button/default_log.png",
      "hoverTexture": "chatbox:textures/button/default_hover_log.png",
      "x": 0, "y": 0, "width": 5, "height": 8, "alignX": "right", "alignY": "bottom",
      "opacity": 100, "renderOrder": 30
    },
    {
      "type": "FASTFORWARD",
      "texture": "chatbox:textures/button/default_fastforward.png",
      "hoverTexture": "chatbox:textures/button/default_hover_fastforward.png",
      "x": -5, "y": 0, "width": 5, "height": 8, "alignX": "right", "alignY": "bottom",
      "opacity": 100, "renderOrder": 30
    },
    {
      "type": "AUTOPLAY",
      "texture": "chatbox:textures/button/default_autoplay.png",
      "hoverTexture": "chatbox:textures/button/default_hover_autoplay.png",
      "x": -10, "y": 0, "width": 5, "height": 8, "alignX": "right", "alignY": "bottom",
      "opacity": 100, "renderOrder": 30
    }
  ]
}</code></pre>
<ul>
  <li>
    <p>
      <code>type</code>(Required) The type of button is currently supported<code>LOG</code>History Button,<code>FASTFORWARD</code>fast-forward button,<code>AUTOPLAY</code>Autoplay button.
    </p>
  </li>
  <li>
    <p><code>texture</code>(Suggested): Texture.</p>
  </li>
  <li>
    <p><code>hoverTexture</code>(Recommended): Texture when the mouse is hovering or when the function is activated.</p>
  </li>
  <li>
    <p><code>renderOrder</code>(Optional): The default rendering order for function buttons is 30.</p>
  </li>
</ul>
<div type="info" data-type="admonition" data-admo-type="info">
  <div data-type="admonition-title">INFO</div>
  <div data-type="admonition-content">
    <p>
      Autoplay mechanism: If a dialogue is set to voice (<code>sound</code>Defined sound effects,<code>command</code>Command sound effects are not included), the next sentence will be inserted one second after the voice plays; If no sound is set, it will be displayed one second after all text is displayed (default, can be accessed via the dialogue file's field).<code>autoPlayTick</code>Edit) Proceed to the next sentence.
    </p>
  </div>
</div>
<h4 id="key-prompts" data-toc-id="key-prompts">Key prompts</h4>
<div type="important" data-type="admonition" data-admo-type="important">
  <div data-type="admonition-title">IMPORTANT</div>
  <div data-type="admonition-content">
    <p>Key prompts appear in render-layer mode. In screen mode, press F3 to see enabled prompts while debugging. Use <code>scale</code>, <code>brightness</code>, and <code>opacity</code> to adjust their appearance.</p>
  </div>
</div><pre language="json" isclosed="false"><code class="language-json">{
  "keyPrompt": {
    "visible": true,
    "mouseTextureWidth": 16, "mouseTextureHeight": 16,
    "rightClickTexture": "chatbox:textures/key/right_mouse.png",
    "scrollTexture": "chatbox:textures/key/scroll_mouse.png",
    "x": 0, "y": 0, "alignX": "left", "alignY": "bottom", "renderOrder": 40
  }
}</code></pre>
<ul>
  <li>
    <p><code>visible</code> defaults to <code>true</code>. Turning it off in render-layer mode disables ordinary right-click advancement. Players can still choose dialogue options.</p>
  </li>
  <li>
    <p><code>mouseTextureWidth</code>(Optional, default 16): Mouse material width, per pixel.</p>
  </li>
  <li>
    <p><code>mouseTextureHeight</code>(Optional, default 16): Mouse material height, per pixel.</p>
  </li>
  <li>
    <p><code>rightClickTexture</code>(Optional): Right-click mouse material.</p>
  </li>
  <li>
    <p><code>scrollTexture</code>(Optional): Scroll wheel mouse material.</p>
  </li>
  <li>
    <p><code>renderOrder</code>(Optional): The default rendering order for key prompts is 40.</p>
  </li>
</ul>
<h5 id="textures-included-in-the-mod-resource-pack" data-toc-id="textures-included-in-the-mod-resource-pack">Textures included in the mod resource pack</h5>
<p>This mod comes with some dialog-related textures. If you find making a whole set of dialogs a bit troublesome, you can use the built-in textures in this mod.</p>
<blockquote>
  <p>Dialog box materials:</p>
  <p>chatbox:textures/chatbox/default_dialog_box.png</p>
  <p>chatbox:textures/chatbox/gal_dialog_box.png</p>
  <p>Optional materials:</p>
  <p>chatbox:textures/options/default_checked_option.png</p>
  <p>chatbox:textures/options/default_lock_checked_option.png</p>
  <p>chatbox:textures/options/default_no_checked_option.png</p>
  <p>chatbox:textures/options/gal_checked_option.png</p>
  <p>chatbox:textures/options/gal_no_checked_option.png</p>
  <p>Function buttons:</p>
  <p>chatbox:textures/button/default_log.png</p>
  <p>chatbox:textures/button/default_hover_log.png</p>
  <p>chatbox:textures/button/default_fastforward.png</p>
  <p>chatbox:textures/button/default_hover_fastforward.png</p>
  <p>chatbox:textures/button/default_autoplay.png</p>
  <p>chatbox:textures/button/default_hover_autoplay.png</p>
</blockquote>
<h5 id="a-detailed-breakdown-of-some-parameters" data-toc-id="a-detailed-breakdown-of-some-parameters">A detailed breakdown of some parameters</h5>
<p>Q：<code>renderOrder</code>What exactly is the purpose of this spec?</p>
<p>
  A: This parameter determines the rendering order of the component on the page. When you actually use the dialog boxes of other mods, you might encounter this issue: I can't display the character portrait below the dialog box and options. This may be because these mods lock the rendering order. The rendered dialog box and options first, then the character portrait, at this point, will definitely be on the upper layer. And<code>renderOrder</code>This is to solve this problem. By default, the dialog box is set to 0, the options to 10, the portrait to 20, and the chat history button to 30.
</p>
<p>The image below clearly shows the character illustration<code>renderOrder</code>This is the difference between 0 and -1. This is the function of this argument:</p><img
  src="https://github.com/zhenshiz/picx-images-hosting/raw/master/1.et03f5o6r.gif" alt="Portrait layering relative to the dialog box with renderOrder set to 0 and -1">
<p>
  When right-clicking to hide a dialog box, the portrait above the dialog box will also be automatically hidden, meaning all portraits will be hidden<code>renderOrder</code>Compare the dialog box<code>renderOrder</code>Hidden values are considered within the mod, distinguishing between background portraits and dialog box portraits.
</p>
<p></p>
<p>Q: Can some parameter enumeration strings be lowercase?</p>
<p>A: All enumeration string parameters are case-agnostic; you can select any one to be recognized.</p>
<h3 id="dialogue-text" data-toc-id="dialogue-text">Dialogue text</h3>
<p>Before introducing the architecture of the dialogue file, let me first introduce my architectural design for the dialogue section, which will help you understand why this file was written this way. To summarize my dialogue structure, it looks like this:</p>
<div code="graph TD
    A[Dialogue 1] --&gt; B[Branch 1]
    A --&gt; C [Branch 2]
    B --&gt; D [Dialogue 2]
    C --&gt; D" hidecode="false" class="mermaid-render-container"
  data-type="mermaid">
  <div class="mermaid">graph TD
    A[Dialogue 1] --&gt; B[Branch 1]
    A --&gt; C [Branch 2]
    B --&gt; D [Dialogue 2]
    C --&gt; D</div>
</div>
<p>
  I divided all conversations into modules and groups, with each module having a unique identifier. That's why I need a group name and a numeric number to enter a conversation. The advantage of this architecture is that it can effectively support multi-branch scripts without causing a large number of conversations to pile up and become chaotic.
</p>
<h4 id="text-components" data-toc-id="text-components">Text components</h4>
<p>Dialogue names and text, option labels, and text attachments accept a translation key as a string or a vanilla Minecraft text component. For styled text, use an object such as <code>{"text":"Welcome","color":"gold"}</code>.</p>
<p>Set <code>typewriter</code> on the object to reveal its text over time. The effect defaults to on for dialogue text and off for names, options, and text attachments. <code>charPerSecond</code> accepts a fractional speed and defaults to the game configuration. For example, <code>{"text":"Welcome","typewriter":true,"charPerSecond":12.5}</code> reveals 12.5 characters per second.</p>
<p>Next, we present the basic framework of the dialogue document:</p><pre language="json" isclosed="false"><code class="language-json">{
  "$introduce": "这是一段介绍本模组的文本",
  "dialogues": {
    "start":[{}, {}, {}],
    "branch1":[{}],
    "branch2":[{}, {}]
  },
  "isEsc": true,
  "isPause": true,
  "isHistoricalSkip": true,
  "hideGui": false,
  "maxTriggerCount": -1,
  "isScreen": true,
  "theme": "",
  "criteria": {},
  "animationFPS": 60,
  "autoPlayTick": 20
}</code></pre>
<div type="info" data-type="admonition" data-admo-type="info">
  <div data-type="admonition-title">INFO</div>
  <div data-type="admonition-content">
    <p>The web editor displays <code>command</code>, <code>condition</code>, event <code>value</code>, and <code>unlockCommand</code> as lists of strings. Use the plus button to add one item or “Edit lines” to enter several at once. Servers that accept arrays save them as arrays. If an older server requires strings, the editor joins the items using the game’s rules before saving. Enter one command per item, for example <code>"command": ["say A", "say B"]</code>. Opening an older file with <code>"say A;say B"</code> produces the same two rows.</p>
<p>The game separates commands and non-MVEL event arguments with semicolons. It concatenates conditions, unlock conditions, and MVEL event arguments directly. Include the spaces and punctuation those fragments need.</p>
  </div>
</div>
<ul>
  <li>
    <p>
      <code>$introduce</code>(Optional): It's purely decorative, but you don't have to write it. I'm writing here as a suggestion: to give the file a general theme to prevent developers from getting lost and unable to find their own text, such as main storyline, side line 1, side line 2, etc.
    </p>
  </li>
  <li>
    <p>
      <code>dialogues</code>(Required): Contains all dialogue text in this file, here<code>start, branch1, branch2</code>It is the unique identifier of the group, where you can write multi-segment group dialogues.
    </p>
  </li>
  <li>
    <p>
      <code>animationFPS</code>(Optional, default 60): Frame rate for character portrait animations in dialogue, default 60 frames per second. Generally, MC's frame rate is unstable. If you don't limit the animation frame rate, different devices will see different animation effects, making timing difficult. If your device's performance is low (unable to maintain above 60 FPS), the animation will play at the actual game frame rate.
    </p>
  </li>
  <li>
    <p><code>autoPlayTick</code>(Optional, default 20): Automatically plays the next sentence's delay, measured in game cubes (1 second = 20 game cubes).</p>
  </li>
  <li>
    <p><code>isEsc</code>(Optional, default.)<code>true</code>): Can players close the dialog box via Esc?</p>
  </li>
  <li>
    <p><code>isPause</code>(Optional, default.)<code>true</code>): Whether to pause the game when the player opens the chat box in a single-player game.</p>
  </li>
  <li>
    <p><code>isHistoricalSkip</code>(Optional, default.)<code>true</code>): Whether the history interface allows rewinding conversations.</p>
  </li>
  <li><p><code>hideGui</code> defaults to <code>false</code>. Enable it to hide the game HUD when the dialogue opens. Closing the dialogue restores the previous HUD setting.</p></li>
  <li>
    <p><code>maxTriggerCount</code>(Optional, default -1): The number of times this dialogue can be triggered, default is infinite.</p>
  </li>
  <li>
    <p>
      <code>isScreen</code>(Optional, default.)<code>true</code>): Whether to enable screen themes,<code>false</code>Render mode.
    </p>
  </li>
  <li>
    <p><code>theme</code>(Optional): Automatically set to this topic when entering a conversation.</p>
  </li>
  <li>
    <p><code>criteria</code>(Optional): Provides a custom progress trigger, with the same format as the original progress. You can refer to it for details<a
        href="https://zh.minecraft.wiki/w/%E8%BF%9B%E5%BA%A6%E5%AE%9A%E4%B9%89%E6%A0%BC%E5%BC%8F"
        target="_blank" rel="noopener noreferrer nofollow">MCwiki</a>You can also take advantage of it<a
        href="https://misode.github.io/advancement/" target="_blank"
        rel="noopener noreferrer nofollow">Progress generator</a>to generate it<code>criteria</code>。
    </p>
  </li>
</ul>
<p>Next, let's introduce the parameters in a single sentence:</p><pre language="json" isclosed="false"><code class="language-json">{
  "renderEvents": [
    {"trigger": "start", "type": "hide", "value": []}
  ],
  "dialogBox": {
    "name": "chatbox.test.name.1",
    "text": "chatbox.test.text.1"
  },
  "portrait": [
    "authors",
    {
      "id": "authors",
      "replace": false,
      "customAnimation": [
        {"time": 360, "angle": -360, "scale": 2}
      ]
    }
  ],
  "options": [
    {
      "text": "对目标造成10点伤害",
      "tooltip": "需要物品栏第一格是下界合金剑",
      "isLock": true,
      "unlockCommand": ["execute if entity @s[nbt={Inventory:[{id:\"minecraft:netherite_sword\",Slot:0b}]}]"],
      "click": {
        "type": "command",
        "value": ["damage &lt;target1.uuid&gt; 10 minecraft:generic by @s from @s", "give @s minecraft:diamond"]
      },
      "next": "this"
    },
    {
      "text": "测试隐藏",
      "isLock": false,
      "unlockCommand": ["execute if entity @s[nbt={Inventory:[{id:\"minecraft:diamond\"}]}]"],
      "click": {
        "type": "command",
        "value": ["say 我有钻石了"]
      },
      "next": "this"
    },
    {
      "text": "退出",
      "next": "-1"
    }
  ],
  "video": {
    "path": "",
    "canControl": false,
    "canSkip": true,
    "loop": false,
    "renderEvents": []
  },
  "sound": "minecraft:ambient.cave",
  "bgm": "",
  "stayTick": 0,
  "command": ["say 你好", "give @s minecraft:iron_ingot"],
  "backgroundImage": "",
  "clearOldPortrait": true,
  "removePortrait": []
}</code></pre>
<p>This passage contains all the parameters in a passage. Next, let's introduce them step by step:</p>
<ul>
  <li>
    <p>Line-level <code>renderEvents</code> can run on <code>start</code> when rendering begins or on each <code>tick</code>. Place click handlers in the portrait’s own <code>renderEvents</code> list. See <a href="?file=&quot;Features.Component-Render-Events&quot;">Component render events</a>.</p>
  </li>
  <li>
    <p><code>sound</code>(Optional): The path of music, for example<code>minecraft:ambient.cave</code> 。</p>
  </li>
  <li>
    <p><code>bgm</code>: Used to control background music playback.</p>
    <ul>
      <li>
        <p>If the value is valid, as long as the player is in the dialog interface, the sound effect will play repeatedly;</p>
      </li>
      <li>
        <p>In consecutive dialogues, if the field value is the same, the background music will not restart;</p>
      </li>
      <li>
        <p>
          Fill it out<strong>Empty string</strong>Yes<strong>Stop</strong>Background music (I don't want to add a field like Stop BGM just for the BGM);
        </p>
      </li>
      <li>
        <p>If you don't write this field (i.e., in null), there will be no action (meaning you can only write this field when you need to play or stop background music).</p>
      </li>
    </ul>
  </li>
  <li>
    <p><code>stayTick</code> sets the minimum wait for this line in game ticks. The default, <code>0</code>, allows ordinary clicks without an extra delay. A positive integer makes the player wait that many ticks. Any negative integer, such as <code>-1</code>, blocks ordinary click-to-advance indefinitely. Regular options still follow their <code>next</code> targets.</p>
  </li>
  <li>
    <p><code>command</code> runs commands at permission level 2 when the line opens. Omit the leading slash. Enter one command per list item.</p>
  </li>
  <li>
    <p><code>backgroundImage</code>(Optional): Background image.</p>
  </li>
</ul>
<div type="important" data-type="admonition" data-admo-type="important">
  <div data-type="admonition-title">IMPORTANT</div>
  <div data-type="admonition-content">
    <p><code>backgroundImage</code>The image has no extra parameters. If you want the background to have animation, you still need to make the background stand upright.</p>
  </div>
</div>
<h4 id="using-a-portrait-as-a-choice" data-toc-id="using-a-portrait-as-a-choice">Using a portrait as a choice</h4>
<p>To use a portrait as a choice, select the line in the web editor and set its stay duration to <code>-1</code> in the basic settings. Add a click event to the portrait, choose the jump action, and add the target group name to the event argument list. This dialogue line uses a portrait named <code>guide</code> from the theme and a group named <code>guide_route</code> from the dialogue file. In screen mode, clicking the background keeps the current line on screen. Clicking the portrait opens the first line of that group.</p>
<pre language="json" isclosed="false"><code class="language-json">{
  "stayTick": -1,
  "portrait": [
    {
      "id": "guide",
      "renderEvents": [
        { "trigger": "click", "type": "jump", "value": ["guide_route"] }
      ]
    }
  ]
}</code></pre>
<h4 id="dialogue-name-and-text" data-toc-id="dialogue-name-and-text">Dialogue name and text</h4>
<ul>
  <li>
    <p><code>name</code>(Optional): Name</p>
  </li>
  <li>
    <p><code>text</code>(Optional): Dialogue text</p>
  </li>
</ul>
<h4 id="portrait-and-illustration-control-system" data-toc-id="portrait-and-illustration-control-system">Portrait and illustration control system</h4>
<ul>
  <li>
    <p>
      <code>portrait</code>(Optional): You can enter a string or JSON here. If filled in as a string, it is the default portrait identifier in the theme file; If it's JSON, it overwrites part of the information on the theme preset illustration, avoiding the need to preset a new portrait in the theme file just by modifying a little information, giving us more freedom in configuration.
    </p>
  </li>
</ul>
<div type="info" data-type="admonition" data-admo-type="info">
  <div data-type="admonition-title">INFO</div>
  <div data-type="admonition-content">
    <p>JSON covering the portrait has two additional parameters:<code>id</code>That is, the portrait identifier you want to modify based on it;<code>replace</code>
      If so<code>true</code>, all existing illustrations with the same name will be removed.</p>
  </div>
</div>
<ul>
  <li>
    <p><code>clearOldPortrait</code>(Optional, default is this.)<code>true</code>): Have you deleted the character art from the previous dialogue?</p>
  </li>
  <li>
    <p>
      <code>removePortrait</code>(Optional): If you don't delete the portrait from the previous dialogue, you can manually enter the one you want to remove, enter the identifier, and all illustrations with the same name will be removed.
    </p>
  </li>
</ul>
<div type="info" data-type="admonition" data-admo-type="info">
  <div data-type="admonition-title">INFO</div>
  <div data-type="admonition-content">
    <p>
      Use cases for these two parameters: Sometimes I want multiple consecutive dialogues to use the same character illustration. In this case, each dialogue uses the same parameters for portrait, which is a bit troublesome. Just set clearOldPortrait to false. Also, if your character animation lasts a long time (especially if the background needs to move slowly), if you fill the same parameter into the portrait, the animation will also replay. removePortrait is also very simple. If clearOldPortrait is set to false, this dialogue will carry over all the portraits from the previous dialogue. If I want to change a specific portrait, I can enter the image icon here and then enter a new portrait in the portrait section.
    </p>
  </div>
</div>
<h4 id="dialogue-options" data-toc-id="dialogue-options">Dialogue options</h4>
<ul>
  <li>
    <p><code>text</code>(Required): Option text.</p>
  </li>
  <li>
    <p>
      <code>isLock</code>(Optional, default.)<code>false</code>): Whether it is locked, and cooperate<code>unlockCommand</code>Usage. If there is no definition,<code>unlockCommand</code>, then this option will always be locked.
    </p>
  </li>
  <li>
    <p>
      <code>unlockCommand</code>(Optional): Used to determine whether the option contains instructions or mvel with special status. The instructions must be based on<code>execute</code>The beginning is what works. If the command passes the test, the option is in a normal selectable state; otherwise, the option will be locked (<code>isLock</code>Yes<code>true</code>) or hide (<code>isLock</code>Yes<code>false</code>or undefined); For details on how to write mvel, refer to the reference<a
        href="?file=&quot;Features.MVEL&quot;">MVEL</a>。</p>
  </li>
</ul>
<div type="important" data-type="admonition" data-admo-type="important">
  <div data-type="admonition-title">About the hidden options</div>
  <div data-type="admonition-content">
    <p>Choose your own options<code>hidden</code>Fields hide and because<code>unlockCommand</code>
      The mechanism hidden after failing a test is different. The former is just a hidden layer at the client rendering level and can be recovered through component rendering events; The latter is server-side hidden, relatively thorough, and cannot be passed through<code>set_normal</code>Restore rendering events for components other than the type.
    </p>
  </div>
</div>
<ul>
  <li>
    <p>
      <code>next</code>(Optional): If the number is filled, it jumps to the dialogue corresponding to the number in the current group. If it is a string, it jumps to the first sentence of the corresponding group. If not filled, it defaults to the next sentence of the current group's current dialogue.<strong>Fill</strong><code>this</code><strong>It stays in the current dialogue; if you fill in a negative number, the conversation ends immediately.</strong>
    </p>
  </li>
  <li>
    <p><code>click</code> defines the event that runs when the player clicks the option. For <code>type</code> set to <code>command</code>, enter one command per item in the <code>value</code> list. These commands run at permission level 2. See <a href="?file=&quot;Features.Component-Render-Events&quot;">Component render events</a> for other event types.</p>
  </li>
  <li>
    <p><code>tooltip</code>(Optional): Text displayed when the mouse is hovering.</p>
  </li>
</ul>
<h4 id="video" data-toc-id="video">Video</h4>
<div type="important" data-type="admonition" data-admo-type="important">
  <div data-type="admonition-title">IMPORTANT</div>
  <div data-type="admonition-content">
    <p>Video playback requires ApricityMedia or a compatible version of <a href="https://modrinth.com/mod/watermedia" target="_blank" rel="noopener noreferrer nofollow">WATERMeDIA</a> 3.x. ChatBox uses ApricityMedia when both are installed.</p>
  </div>
</div>
<ul>
  <li>
    <p>
      <code>path</code>(Required): You can directly fill in the url of an online video (for example, <code>&quot;https://www.bilibili.com/video/BV1vs411W7iK&quot;</code>. In particular, for Bilibili videos you can directly fill in<code>&quot;BV1vs411W7iK&quot;</code>), or the path of a local file. It can be an absolute path (e.g.<code>&quot;D:/games/MC/.minecraft/versions/1.21.1/resourcepacks/video.mp4&quot;</code>), or a relative path starting from the current game version root directory (the path above can be written as<code>&quot;resourcepacks/video.mp4&quot;</code>); using a relative path is recommended.
    </p>
  </li>
  <li>
    <p>
      <code>canControl</code>(Optional, default.)<code>true</code>): Whether you can adjust the video progress, use the left and right arrow keys to adjust playback progress, press spacebar to pause.
    </p>
  </li>
</ul>
<div type="info" data-type="admonition" data-admo-type="info">
  <div data-type="admonition-title">INFO</div>
  <div data-type="admonition-content">
    <p>Video volume can be adjusted no matter what: use the up and down arrow keys to adjust the volume, and the M button to mute.</p>
  </div>
</div>
<ul>
  <li>
    <p><code>canSkip</code>(Optional, default.)<code>true</code>): Whether players are allowed to skip this video.</p>
  </li>
  <li>
    <p><code>loop</code>(Optional, default.)<code>false</code>): Whether to play videos on repeat.</p>
  </li>
  <li>
    <p>
      <code>removeOnEnd</code>(Optional, default.<code>true</code>): Whether to remove the video immediately after it finishes playing. If set to<code>false</code>, the video pauses when it finishes.
    </p>
  </li>
  <li>
    <p>
      <code>removeOnNext</code>(Optional, default.<code>true</code>): Whether to remove the video after entering the next dialogue. If set to<code>false</code>, <strong>the video is only replaced when a new video is played</strong>! If you need the video to be removed at a certain dialogue line, you must manually use<code>renderEvents</code>in the previous dialogue line to set this field to<code>true</code>. It is written as follows:
    </p>
  </li>
</ul><pre language="plaintext" isclosed="false"><code class="language-plaintext">      {...},
      {
        &quot;renderEvents&quot;: [
          {&quot;type&quot;: &quot;mvel&quot;, &quot;value&quot;: [&quot;chatboxScreen.video.removeOnNext = true;&quot;]}
        ],
        &quot;dialogBox&quot;: {...}
      },
      {
        &quot;comment&quot;: &quot;The video will be removed normally after entering this dialogue line&quot;,
        ...
      }</code></pre>
<ul>
  <li>
    <p>
      <code>x</code>(Optional, default is 0),<code>y</code>(Optional, default is 0),<code>width</code>(Optional, default 100)<code>height</code>(Optional, default 100)<code>alignX</code>(Optional, default left alignment)<code>alignY</code>(Optional, aligned by default): The effect matches the parameters of the component, which will not be repeated here.
    </p>
  </li>
</ul>
<h2 id="profile-file" data-toc-id="profile-file">Profile file</h2>
<p>You can modify configuration items through NeoForge's built-in visual interface. Currently, the available options include:</p>
<ul>
  <li>
    <p>History Record Scroll Wheel Speed</p>
  </li>
  <li>
    <p>Next sentence: If there is no new sound effect, should you interrupt the sound currently playing earlier?</p>
  </li>
  <li>
    <p>Number of characters displayed per second in a dialog box</p>
  </li>
  <li>
    <p>Image portrait width scaling ratio</p>
  </li>
  <li>
    <p>Disable mouse scroll wheel actions on the dialog screen</p>
  </li>
  <li>
    <p>Whether to block the Terra creature NPC dialogue system (requires installing the Terra creature mod)</p>
  </li>
</ul>
<h2 id="hidden-key-tips" data-toc-id="hidden-key-tips">Hidden key tips</h2>
<p>In the screen mode of this mod, many convenient shortcut keys inspired by Gal are also hidden, but due to design issues, these buttons cannot be properly prompted in-game, so all of them are listed here.</p>
<table data-type="custom-table" data-with-header-row="true"
  style="min-width: 75px;">
  <tbody>
    <tr>
      <th>interface</th>
      <th>Button</th>
      <th>Function</th>
    </tr>
    <tr>
      <td>dialog box interface</td>
      <td>Ctrl (Cmd for Mac)</td>
      <td>Fast forward to conversations (if possible)</td>
    </tr>
    <tr>
      <td>dialog box interface</td>
      <td>The scroll wheel is downward</td>
      <td>The effect is the same as left-clicking with the mouse</td>
    </tr>
    <tr>
      <td>dialog box interface</td>
      <td>The scroll wheel goes up</td>
      <td>Open the history interface</td>
    </tr>
    <tr>
      <td>dialog box interface</td>
      <td>Right-click</td>
      <td>Hide/Display dialog box</td>
    </tr>
    <tr>
      <td>History recording interface</td>
      <td>Right-click</td>
      <td>Close the history interface and return to the current conversation</td>
    </tr>
  </tbody>
</table>
<div type="info" data-type="admonition" data-admo-type="info">
  <div data-type="admonition-title">INFO</div>
  <div data-type="admonition-content">
    <p>Right-click hides include dialog boxes, options, a portrait rendered on top of the dialog box, and function buttons.</p>
  </div>
</div>
<p>Additionally, in the dialog interface, pressing the F3 key can enable debugging<span data-type="hidden-text">(Drama)</span>Pattern.</p>
<h2 id="did-you-know" data-toc-id="did-you-know">Did you know?</h2>
<ol>
  <li>
    <p>Dialog boxes, options, and function button components are essentially portraits, just with some extra parameters. Therefore, these components can have animations and accessories.</p>
  </li>
  <li>
    <p>
      The text rendering for options and dialog boxes actually borrows the rendering from the attachments, which further proves that they are character illustrations.<span data-type="hidden-text">(Only after version 1.1)</span>
    </p>
  </li>
  <li>
    <p>
      If you find this document too much or very complicated,<span data-type="hidden-text">(Especially character art attachments, animations, component rendering events, etc.)</span>You can send all your documents to AI and let it generate the conversational JSON for you. However, AI cannot fully understand the entire content of the document and must be modified in combination with the document and actual effects.
    </p>
  </li>
  <li><p>To show a dialogue line immediately, set its text to <code>{"text":"Welcome","typewriter":false}</code>.</p></li>
</ol>
<h2 id="features-that-may-be-updated-in-the-future" data-toc-id="features-that-may-be-updated-in-the-future">Features that may be updated in the future</h2>
<ol>
  <li>
    <p>Linked with an NPC mod (the author is currently in development)</p>
  </li>
</ol>
<p></p>
